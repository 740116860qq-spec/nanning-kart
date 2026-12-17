import * as THREE from 'three'

export async function loadDetails(read,aniso) {
  const [tile,encoded]=await Promise.all(['grain','rubber'].map(name=>read('./assets/track/'+name+'.bin')))
  const data=new Uint8Array(encoded),mask=new Uint8Array(2048*4096)
  let pos=0
  for(let i=0;i<data.length;){
    const b=data[i++]
    if(b)mask[pos++]=b
    else pos+=data[i++]+256*data[i++]
  }
  if(pos!==mask.length||tile.byteLength!==512*512*4)throw Error('Invalid surface detail data')
  function texture(bytes,w,h,fmt,repeat){
    const tex=new THREE.DataTexture(bytes,w,h,fmt)
    if(repeat)tex.wrapS=tex.wrapT=THREE.RepeatWrapping
    tex.generateMipmaps=true
    tex.minFilter=THREE.LinearMipmapLinearFilter
    tex.magFilter=THREE.LinearFilter
    tex.anisotropy=Math.min(aniso,4)
    tex.needsUpdate=true
    return tex
  }
  return {grain:texture(new Uint8Array(tile),512,512,THREE.RGBAFormat,true),
    rubber:texture(mask,2048,4096,THREE.RedFormat,false)}
}

// 静态赛道使用米制 XZ 坐标，避免原图集的 UV 接缝。不同尺度共用一张颗粒图。
const layers={
  road:`
    float tire = texture2D(nkRubber,(nkXZ+vec2(144.,288.))/vec2(256.,512.)).r;
    vec3 base = diffuseColor.rgb;
    float gray = dot(base,vec3(.299,.587,.114));
    base=mix(base,vec3(gray)*vec3(1.015,1.,.975),.72);
    base=mix(base,vec3(.32,.315,.31),.38);
    diffuseColor.rgb=base*(.69+.70*grain+.24*patches)*(1.-tire*.84);
    nkRough=.84-.29*tire+.11*grain;
  `,
  kerb:`
    float chip=smoothstep(.23,.46,grain+patches*.35);
    vec3 paint=diffuseColor.rgb;
    paint=mix(vec3(dot(paint,vec3(.3,.59,.11))),paint,1.2);
    diffuseColor.rgb=mix(max(paint,vec3(.012)),vec3(.28,.25,.21),chip*.72)*(.92+.48*grain+.22*patches);
    nkRough=.68+chip*.23+.14*grain;
  `,
  runoff:`
    float fleck=smoothstep(.19,.45,grain);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),.32)*(.88+.67*grain+.35*patches)+fleck*.045;
    nkRough=.94;
  `,
  outer:`
    float straw=texture2D(nkGrain,nkXZ*.083).a-.5;
    vec3 turf=mix(vec3(.108,.159,.046),vec3(.33,.269,.102),smoothstep(-.32,.43,patches+straw*.54));
    diffuseColor.rgb=mix(diffuseColor.rgb,turf,.76)*(.99+(fine.a-.5)*1.12+grain*.46+patches*.31);
    nkRough=.97;
  `
}
export function detailSurface(mat,details){
  const name=mat.name==='verge'?'outer':mat.name
  if(!details||!layers[name])return
  const tileSize={road:2.45,kerb:1.8,runoff:3.3,outer:3.8}[name]
  mat.customProgramCacheKey=()=> 'nk-surface-'+name
  mat.onBeforeCompile=shader=>{
    shader.uniforms.nkGrain={value:details.grain}
    shader.uniforms.nkRubber={value:details.rubber}
    shader.vertexShader='varying vec2 nkXZ;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nnkXZ=position.xz;')
    shader.fragmentShader='varying vec2 nkXZ; uniform sampler2D nkGrain,nkRubber;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`#include <map_fragment>
        vec4 fine=texture2D(nkGrain,nkXZ/${tileSize});
        float grain=fine.b-.5;
        float patches=texture2D(nkGrain,mat2(.8,-.6,.6,.8)*nkXZ*.023).b-.5;
        float nkRough=.9;
        ${layers[name]}`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor=clamp(mix(roughnessFactor,nkRough,.82),.4,1.);`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        normal=normalize(normal+mat3(viewMatrix)*vec3(fine.r-.5,0.,fine.g-.5)*.39);`)
  }
}
