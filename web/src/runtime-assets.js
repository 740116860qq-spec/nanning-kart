// 离线单文件版在启动前注入资源表。联网和本地服务器版继续使用相对路径。
export function assetUrl(file) {
  const embedded = globalThis.__NK_OFFLINE_ASSETS__;
  if (!embedded) return file;
  const key = file.replace(/^\.\//, '');
  return embedded[key] || file;
}
