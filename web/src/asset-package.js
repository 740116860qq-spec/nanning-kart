// 上游分包格式：先按校验值并发下载并拼接，再从 NKS1 包读取按需解压的文件。
// gzip 使用浏览器原生 DecompressionStream（Chrome 80 / Edge 80 / Safari 16.4+）。
import PACKAGES from './asset-manifest.json';
import { assetUrl } from './runtime-assets.js';

const BLOCK = 393216;
const cache = new Map();

function fnv(bytes) {
  let hash = 2166136261;
  for (const byte of bytes) hash = Math.imul(hash ^ byte, 16777619);
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function retry(run) {
  return (async () => {
    for (let attempt = 0; ; attempt++) {
      try { return await run(); }
      catch (error) {
        if (attempt >= 2 || (error.status >= 400 && error.status < 500)) throw error;
        await new Promise(resolve => setTimeout(resolve, 300 * (attempt + 1)));
      }
    }
  })();
}

async function downloadPackage(id, onProgress) {
  const info = PACKAGES[id];
  if (!info) throw new Error('未知资源包: ' + id);
  const bytes = new Uint8Array(info.bytes);
  let next = 0, loaded = 0;
  async function worker() {
    while (next < info.blocks.length) {
      const i = next++, start = i * BLOCK, hash = info.blocks[i];
      const file = './assets/' + id + '/part-' + i + '-' + hash + '.bin';
      const part = await retry(async () => {
        const response = await fetch(assetUrl(file));
        if (!response.ok) throw Object.assign(new Error(file + ' HTTP ' + response.status), { status: response.status });
        return new Uint8Array(await response.arrayBuffer());
      });
      const expected = Math.min(BLOCK, info.bytes - start);
      if (part.byteLength !== expected || fnv(part) !== hash) throw new Error('资源分包校验失败: ' + file);
      bytes.set(part, start);
      loaded += part.byteLength;
      onProgress?.(loaded / info.bytes, '下载 ' + (loaded / 1048576).toFixed(1) + ' / ' + (info.bytes / 1048576).toFixed(1) + ' MB');
    }
  }
  const settled = (await Promise.allSettled(Array.from({ length: Math.min(6, info.blocks.length) }, worker))).find(r => r.status === 'rejected');
  if (settled) throw settled.reason;
  return bytes;
}

export async function openPackage(id, onProgress) {
  if (!cache.has(id)) cache.set(id, downloadPackage(id, onProgress));
  const bytes = await cache.get(id);
  const directoryBytes = new DataView(bytes.buffer, bytes.byteOffset, 4).getUint32(0, true);
  const entry = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + directoryBytes)));
  const body = 4 + directoryBytes;
  const slice = name => {
    if (!Object.hasOwn(entry, name)) throw new Error('资源包中缺少 ' + name + ' (' + id + ')');
    const [offset, length, codec] = entry[name];
    return { codec, data: bytes.subarray(body + offset, body + offset + length) };
  };
  async function decode(name) {
    let { codec, data } = slice(name);
    if (codec) {
      if (typeof DecompressionStream !== 'function') throw new Error('浏览器不支持解压资源，请使用最新版 Chrome、Edge 或 Safari');
      data = new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
      if (codec === 2) data = decodeDeltaNks(data);
    }
    return data;
  }
  return {
    async read(name, type = 'arrayBuffer') {
      const data = await decode(name);
      if (type === 'json') return JSON.parse(new TextDecoder().decode(data));
      return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
    },
    async texture(loader, name) {
      const { data } = slice(name);
      // 离线 file:// 下部分 Chromium 会拦截 <img> 的 blob: 请求；直接转 data: URL 不依赖网络层。
      if (globalThis.__NK_OFFLINE_ASSETS__) {
        let binary = '';
        for (let i = 0; i < data.length; i += 0x8000) binary += String.fromCharCode(...data.subarray(i, i + 0x8000));
        return loader.loadAsync('data:image/webp;base64,' + btoa(binary));
      }
      const url = URL.createObjectURL(new Blob([data], { type: 'image/webp' }));
      try { return await loader.loadAsync(url); }
      finally { URL.revokeObjectURL(url); }
    },
  };
}

// 将上游按顶点/索引列差分编码的 NKS1 还原为标准小端二进制，后续解析完全沿用原代码。
function decodeDeltaNks(input) {
  const view = new DataView(input.buffer, input.byteOffset, input.byteLength);
  const vertexCount = view.getUint32(4, true), indexCount = view.getUint32(8, true);
  const start = 52 + vertexCount * 13 + indexCount * 4;
  if (start + vertexCount * 4 !== input.length) throw new Error('NKS1 差分数据长度不符');
  const output = new Uint8Array(start);
  output.set(input.subarray(0, 52));
  const offsets = new Uint32Array(vertexCount);
  const readColumn = (base, row, stride, width) => {
    let value = 0;
    for (let k = 0; k < width; k++) value += input[base + row + k * stride] << (8 * k);
    return value;
  };
  let total = 0;
  for (let i = 0; i < vertexCount; i++) offsets[i] = total += readColumn(start, i, vertexCount, 4);
  let cursor = 52;
  for (const [width, bytes] of [[3, 2], [3, 1], [2, 2]]) {
    for (let field = 0; field < width; field++) {
      const base = cursor + field * bytes * vertexCount;
      let value = 0;
      for (let i = 0; i < vertexCount; i++) {
        value += readColumn(base, i, vertexCount, bytes);
        const at = cursor + (offsets[i] * width + field) * bytes;
        output[at] = value;
        if (bytes === 2) output[at + 1] = value >>> 8;
      }
    }
    cursor += vertexCount * width * bytes;
  }
  const out = new DataView(output.buffer);
  // 尾表存的是顶点槽位的增量化索引；累加得到槽位，再查表还原真实顶点编号。
  let slot = 0;
  for (let i = 0; i < indexCount; i++) {
    slot += readColumn(cursor, i, indexCount, 4);
    if (slot >= offsets.length) throw new Error('NKS1 索引超出顶点表');
    out.setUint32(cursor + i * 4, offsets[slot], true);
  }
  return output;
}
