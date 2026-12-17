(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function du(){const t=new Float32Array(384e3),e=2*Math.PI,n=u=>440*2**((u-69)/12);let s=51;const r=()=>(s=Math.imul(s,1664525)+1013904223|0)/2147483648;function a(u,h,d){const f=Math.round(u*24e3/8);for(let g=0;g<h*24e3;g++){const _=g/24e3;t[(f+g)%t.length]+=d(_)*Math.min(1,(h-_)*70)}}function o(u,h,d,f,g){const _=e*n(h);a(u,d,m=>{const p=_*m;return f*Math.min(1,m*180)*Math.exp(-m*g)*(Math.sin(p)+.34*Math.sin(2.004*p)+.15*Math.sin(3*p)*Math.exp(-9*m))})}const l=[[38,53,57,60,64],[34,53,57,62,65],[41,53,57,60,67],[36,52,55,60,62]],c=[[69,72,76,74],[69,65,62,69],[72,76,79,76],[74,72,67,64],[69,72,77,76],[74,69,65,62],[67,69,72,76],[74,67,64,69]];for(let u=0;u<8;u++){const h=u*16,[d,...f]=l[u%4];for(const g of[0,4,8,12])a(h+g,.33,_=>.48*Math.exp(-13*_)*Math.sin(e*(49*_+1.45*(1-Math.exp(-44*_))))),(g===4||g===12)&&a(h+g,.18,_=>Math.exp(-21*_)*(.24*r()+.09*Math.sin(e*184*_)));for(let g=0;g<16;g+=2){let _=0;a(h+g,.09,m=>{const p=r(),x=p-_;return _=p,x*(g%4?.073:.026)*Math.exp(-49*m)})}for(const g of[0,3,6,8,10,14])o(h+g,d+(g===10?12:0),g===0?.32:.21,.24,4);for(const g of f)o(h+.5,g,1.65,.058,2.4),o(h+9,g,.69,.045,4);c[u].forEach((g,_)=>{const m=h+[2,5,8,14][_];o(m,g,.63,.135,6),o(m+3,g,.52,.042,7)})}return{rate:24e3,data:t}}function fu(){const i=document.getElementById("music-switch"),t=document.getElementById("start"),e=window.AudioContext||window.webkitAudioContext;if(!e){i.hidden=!0;return}let n=!0,s,r,a,o;try{n=localStorage.getItem("nk.garage.music")!=="off"}catch{}function l(){i.textContent=n?"音乐关闭":"音乐开启",i.setAttribute("aria-pressed",String(n))}function c(){if(clearTimeout(a),!(n&&!document.hidden&&!t.classList.contains("hidden"))){s&&(r.gain.setTargetAtTime(0,s.currentTime,.055),a=setTimeout(()=>s.suspend().catch(()=>{}),340)),l();return}if(!s){s=new e,s.onstatechange=l,r=s.createGain(),r.gain.value=0,r.connect(s.destination),o=s.createBufferSource();const{rate:d,data:f}=du();o.buffer=s.createBuffer(1,f.length,d),o.buffer.getChannelData(0).set(f),o.loop=!0,o.connect(r),o.start()}s.state!=="running"&&s.resume().catch(l),r.gain.setTargetAtTime(.32,s.currentTime,.12),l()}i.onclick=()=>{n=!n;try{localStorage.setItem("nk.garage.music",n?"on":"off")}catch{}c()};function u(h){n&&s?.state!=="running"&&!i.contains(h.target)&&c()}return t.addEventListener("pointerup",u,!0),t.addEventListener("click",u,!0),document.addEventListener("keydown",h=>{t.classList.contains("hidden")||u(h)},!0),document.addEventListener("visibilitychange",c),new MutationObserver(c).observe(t,{attributes:!0,attributeFilter:["class"]}),c(),c}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mo="169",pu=0,Ho=1,mu=2,dc=1,gu=2,Xn=3,ci=0,nn=1,Cn=2,oi=0,is=1,Go=2,Vo=3,Wo=4,vu=5,Ai=100,_u=101,xu=102,Mu=103,yu=104,Su=200,bu=201,Eu=202,wu=203,Aa=204,Ra=205,Tu=206,Au=207,Ru=208,Cu=209,Lu=210,Pu=211,Du=212,Iu=213,Uu=214,Ca=0,La=1,Pa=2,os=3,Da=4,Ia=5,Ua=6,Na=7,fc=0,Nu=1,Fu=2,li=0,Ou=1,zu=2,Bu=3,pc=4,ku=5,Hu=6,Gu=7,mc=300,ls=301,cs=302,Fa=303,Oa=304,Nr=306,ui=1e3,Li=1001,za=1002,hn=1003,Vu=1004,Ks=1005,Sn=1006,kr=1007,ai=1008,$n=1009,gc=1010,vc=1011,Os=1012,yo=1013,Pi=1014,Fn=1015,Hs=1016,So=1017,bo=1018,us=1020,_c=35902,xc=1021,Mc=1022,bn=1023,yc=1024,Sc=1025,ss=1026,hs=1027,Fr=1028,Eo=1029,bc=1030,wo=1031,To=1033,Mr=33776,yr=33777,Sr=33778,br=33779,Ba=35840,ka=35841,Ha=35842,Ga=35843,Va=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,Ka=37810,$a=37811,Za=37812,Ja=37813,ja=37814,Qa=37815,to=37816,eo=37817,no=37818,io=37819,so=37820,ro=37821,Er=36492,ao=36494,oo=36495,Ec=36283,lo=36284,co=36285,uo=36286,Wu=3200,Xu=3201,wc=0,qu=1,Nn="",vn="srgb",di="srgb-linear",Ao="display-p3",Or="display-p3-linear",Lr="linear",ye="srgb",Pr="rec709",Dr="p3",Oi=7680,Xo=519,Yu=512,Ku=513,$u=514,Tc=515,Zu=516,Ju=517,ju=518,Qu=519,qo=35044,Yo="300 es",Yn=2e3,Ir=2001;class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ko=1234567;const Is=Math.PI/180,zs=180/Math.PI;function ms(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function Ro(i,t){return(i%t+t)%t}function th(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function eh(i,t,e){return i!==t?(e-i)/(t-i):0}function Us(i,t,e){return(1-e)*i+e*t}function nh(i,t,e,n){return Us(i,t,1-Math.exp(-e*n))}function ih(i,t=1){return t-Math.abs(Ro(i,t*2)-t)}function sh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ah(i,t){return i+Math.floor(Math.random()*(t-i+1))}function oh(i,t){return i+Math.random()*(t-i)}function lh(i){return i*(.5-Math.random())}function ch(i){i!==void 0&&(Ko=i);let t=Ko+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function uh(i){return i*Is}function hh(i){return i*zs}function dh(i){return(i&i-1)===0&&i!==0}function fh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ph(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mh(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ac={DEG2RAD:Is,RAD2DEG:zs,generateUUID:ms,clamp:Ge,euclideanModulo:Ro,mapLinear:th,inverseLerp:eh,lerp:Us,damp:nh,pingpong:ih,smoothstep:sh,smootherstep:rh,randInt:ah,randFloat:oh,randFloatSpread:lh,seededRandom:ch,degToRad:uh,radToDeg:hh,isPowerOfTwo:dh,ceilPowerOfTwo:fh,floorPowerOfTwo:ph,setQuaternionFromProperEuler:mh,normalize:tn,denormalize:Qi};class Ot{constructor(t=0,e=0){Ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t,e,n,s,r,a,o,l,c){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],y=s[4],b=s[7],F=s[2],P=s[5],A=s[8];return r[0]=a*_+o*x+l*F,r[3]=a*m+o*y+l*P,r[6]=a*p+o*b+l*A,r[1]=c*_+u*x+h*F,r[4]=c*m+u*y+h*P,r[7]=c*p+u*b+h*A,r[2]=d*_+f*x+g*F,r[5]=d*m+f*y+g*P,r[8]=d*p+f*b+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Hr.makeScale(t,e)),this}rotate(t){return this.premultiply(Hr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Hr=new se;function Rc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gh(){const i=Bs("canvas");return i.style.display="block",i}const $o={};function wr(i){i in $o||($o[i]=!0,console.warn(i))}function vh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _h(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zo=new se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Jo=new se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),bs={[di]:{transfer:Lr,primaries:Pr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[vn]:{transfer:ye,primaries:Pr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Or]:{transfer:Lr,primaries:Dr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Jo),fromReference:i=>i.applyMatrix3(Zo)},[Ao]:{transfer:ye,primaries:Dr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Jo),fromReference:i=>i.applyMatrix3(Zo).convertLinearToSRGB()}},Mh=new Set([di,Or]),ge={enabled:!0,_workingColorSpace:di,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Mh.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=bs[t].toReference,s=bs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return bs[i].primaries},getTransfer:function(i){return i===Nn?Lr:bs[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(bs[t].luminanceCoefficients)}};function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let zi;class yh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zi===void 0&&(zi=Bs("canvas")),zi.width=t.width,zi.height=t.height;const n=zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Bs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(rs(e[n]/255)*255):e[n]=rs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Sh=0;class Cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vr(s[a].image)):r.push(Vr(s[a]))}else r=Vr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Vr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bh=0;class je extends ps{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=Li,s=Li,r=Sn,a=ai,o=bn,l=$n,c=je.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=ms(),this.name="",this.source=new Cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ui:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ui:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=mc;je.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,b=(f+1)/2,F=(p+1)/2,P=(u+d)/4,A=(h+_)/4,R=(g+m)/4;return y>b&&y>F?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=P/n,r=A/n):b>F?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=P/s,r=R/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=A/r,s=R/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Eh extends ps{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Cc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends Eh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Lc extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wh extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==d||c!==f||u!==g){let m=1-o;const p=l*d+c*f+u*g+h*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const F=Math.sqrt(y),P=Math.atan2(F,p*x);m=Math.sin(m*P)/F,o=Math.sin(o*P)/F}const b=o*x;if(l=l*m+d*b,c=c*m+f*b,u=u*m+g*b,h=h*m+_*b,m===1-o){const F=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=F,c*=F,u*=F,h*=F}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-o*f,t[e+2]=c*g+u*f+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wr.copy(this).projectOnVector(t),this.sub(Wr)}reflect(t){return this.sub(Wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wr=new B,jo=new fi;class Ii{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Es),Zs.subVectors(this.max,Es),Bi.subVectors(t.a,Es),ki.subVectors(t.b,Es),Hi.subVectors(t.c,Es),Jn.subVectors(ki,Bi),jn.subVectors(Hi,ki),_i.subVectors(Bi,Hi);let e=[0,-Jn.z,Jn.y,0,-jn.z,jn.y,0,-_i.z,_i.y,Jn.z,0,-Jn.x,jn.z,0,-jn.x,_i.z,0,-_i.x,-Jn.y,Jn.x,0,-jn.y,jn.x,0,-_i.y,_i.x,0];return!Xr(e,Bi,ki,Hi,Zs)||(e=[1,0,0,0,1,0,0,0,1],!Xr(e,Bi,ki,Hi,Zs))?!1:(Js.crossVectors(Jn,jn),e=[Js.x,Js.y,Js.z],Xr(e,Bi,ki,Hi,Zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new B,new B,new B,new B,new B,new B,new B,new B],Tn=new B,$s=new Ii,Bi=new B,ki=new B,Hi=new B,Jn=new B,jn=new B,_i=new B,Es=new B,Zs=new B,Js=new B,xi=new B;function Xr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),u=n.dot(xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Th=new Ii,ws=new B,qr=new B;class Gs{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Th.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ws.subVectors(t,this.center);const e=ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ws.copy(t.center).add(qr)),this.expandByPoint(ws.copy(t.center).sub(qr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hn=new B,Yr=new B,js=new B,Qn=new B,Kr=new B,Qs=new B,$r=new B;class Ah{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yr.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(Yr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(js),o=Qn.dot(this.direction),l=-Qn.dot(js),c=Qn.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Yr).addScaledVector(js,d),f}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);const n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,r){Kr.subVectors(e,t),Qs.subVectors(n,t),$r.crossVectors(Kr,Qs);let a=this.direction.dot($r),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,t);const l=o*this.direction.dot(Qs.crossVectors(Qn,Qs));if(l<0)return null;const c=o*this.direction.dot(Kr.cross(Qn));if(c<0||l+c>a)return null;const u=-o*Qn.dot($r);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,s,r,a,o,l,c,u,h,d,f,g,_,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,f,g,_,m)}set(t,e,n,s,r,a,o,l,c,u,h,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=a*u,f=a*h,g=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d-_*o,e[4]=-a*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*u,f=a*h,g=o*u,_=o*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=a*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rh,t,Ch)}lookAt(t,e,n){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ti.crossVectors(n,dn),ti.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ti.crossVectors(n,dn)),ti.normalize(),tr.crossVectors(dn,ti),s[0]=ti.x,s[4]=tr.x,s[8]=dn.x,s[1]=ti.y,s[5]=tr.y,s[9]=dn.y,s[2]=ti.z,s[6]=tr.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],y=n[7],b=n[11],F=n[15],P=s[0],A=s[4],R=s[8],Z=s[12],v=s[1],M=s[5],O=s[9],U=s[13],V=s[2],q=s[6],w=s[10],Q=s[14],k=s[3],ct=s[7],yt=s[11],bt=s[15];return r[0]=a*P+o*v+l*V+c*k,r[4]=a*A+o*M+l*q+c*ct,r[8]=a*R+o*O+l*w+c*yt,r[12]=a*Z+o*U+l*Q+c*bt,r[1]=u*P+h*v+d*V+f*k,r[5]=u*A+h*M+d*q+f*ct,r[9]=u*R+h*O+d*w+f*yt,r[13]=u*Z+h*U+d*Q+f*bt,r[2]=g*P+_*v+m*V+p*k,r[6]=g*A+_*M+m*q+p*ct,r[10]=g*R+_*O+m*w+p*yt,r[14]=g*Z+_*U+m*Q+p*bt,r[3]=x*P+y*v+b*V+F*k,r[7]=x*A+y*M+b*q+F*ct,r[11]=x*R+y*O+b*w+F*yt,r[15]=x*Z+y*U+b*Q+F*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*f-n*l*f)+_*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*u-r*l*u)+m*(+e*c*h-e*o*f-r*a*h+n*a*f+r*o*u-n*c*u)+p*(-s*o*u-e*l*h+e*o*d+s*a*h-n*a*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=h*m*c-_*d*c+_*l*f-o*m*f-h*l*p+o*d*p,y=g*d*c-u*m*c-g*l*f+a*m*f+u*l*p-a*d*p,b=u*_*c-g*h*c+g*o*f-a*_*f-u*o*p+a*h*p,F=g*h*l-u*_*l-g*o*d+a*_*d+u*o*m-a*h*m,P=e*x+n*y+s*b+r*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/P;return t[0]=x*A,t[1]=(_*d*r-h*m*r-_*s*f+n*m*f+h*s*p-n*d*p)*A,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*A,t[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*f-n*l*f)*A,t[4]=y*A,t[5]=(u*m*r-g*d*r+g*s*f-e*m*f-u*s*p+e*d*p)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*A,t[7]=(a*d*r-u*l*r+u*s*c-e*d*c-a*s*f+e*l*f)*A,t[8]=b*A,t[9]=(g*h*r-u*_*r-g*n*f+e*_*f+u*n*p-e*h*p)*A,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*A,t[11]=(u*o*r-a*h*r-u*n*c+e*h*c+a*n*f-e*o*f)*A,t[12]=F*A,t[13]=(u*_*s-g*h*s+g*n*d-e*_*d-u*n*m+e*h*m)*A,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*A,t[15]=(a*h*s-u*o*s+u*n*l-e*h*l-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,_=a*u,m=a*h,p=o*h,x=l*c,y=l*u,b=l*h,F=n.x,P=n.y,A=n.z;return s[0]=(1-(_+p))*F,s[1]=(f+b)*F,s[2]=(g-y)*F,s[3]=0,s[4]=(f-b)*P,s[5]=(1-(d+p))*P,s[6]=(m+x)*P,s[7]=0,s[8]=(g+y)*A,s[9]=(m-x)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Gi.set(s[0],s[1],s[2]).length();const a=Gi.set(s[4],s[5],s[6]).length(),o=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);const c=1/r,u=1/a,h=1/o;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,e.setFromRotationMatrix(An),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(o===Yn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ir)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(a-r),d=(e+t)*c,f=(n+s)*u;let g,_;if(o===Yn)g=(a+r)*h,_=-2*h;else if(o===Ir)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new B,An=new xe,Rh=new B(0,0,0),Ch=new B(1,1,1),ti=new B,tr=new B,dn=new B,Qo=new xe,tl=new fi;class Pn{constructor(t=0,e=0,n=0,s=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tl.setFromEuler(this),this.setFromQuaternion(tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Pc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lh=0;const el=new B,Vi=new fi,Gn=new xe,er=new B,Ts=new B,Ph=new B,Dh=new fi,nl=new B(1,0,0),il=new B(0,1,0),sl=new B(0,0,1),rl={type:"added"},Ih={type:"removed"},Wi={type:"childadded",child:null},Zr={type:"childremoved",child:null};class Ye extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new B,e=new Pn,n=new fi,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new se}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(nl,t)}rotateY(t){return this.rotateOnAxis(il,t)}rotateZ(t){return this.rotateOnAxis(sl,t)}translateOnAxis(t,e){return el.copy(t).applyQuaternion(this.quaternion),this.position.add(el.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nl,t)}translateY(t){return this.translateOnAxis(il,t)}translateZ(t){return this.translateOnAxis(sl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Ts,er,this.up):Gn.lookAt(er,Ts,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ih),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,Ph),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Dh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new B(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new B,Vn=new B,Jr=new B,Wn=new B,Xi=new B,qi=new B,al=new B,jr=new B,Qr=new B,ta=new B,ea=new Le,na=new Le,ia=new Le;class Ln{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),Vn.subVectors(n,e),Jr.subVectors(t,e);const a=Rn.dot(Rn),o=Rn.dot(Vn),l=Rn.dot(Jr),c=Vn.dot(Vn),u=Vn.dot(Jr),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ea.setScalar(0),na.setScalar(0),ia.setScalar(0),ea.fromBufferAttribute(t,e),na.fromBufferAttribute(t,n),ia.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ea,r.x),a.addScaledVector(na,r.y),a.addScaledVector(ia,r.z),a}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),Vn.subVectors(t,e),Rn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Rn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Xi.subVectors(s,n),qi.subVectors(r,n),jr.subVectors(t,n);const l=Xi.dot(jr),c=qi.dot(jr);if(l<=0&&c<=0)return e.copy(n);Qr.subVectors(t,s);const u=Xi.dot(Qr),h=qi.dot(Qr);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Xi,a);ta.subVectors(t,r);const f=Xi.dot(ta),g=qi.dot(ta);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(qi,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return al.subVectors(r,s),o=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(al,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},nr={h:0,s:0,l:0};function sa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Ro(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sa(a,r,t+1/3),this.g=sa(a,r,t),this.b=sa(a,r,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){const n=Dc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return ge.fromWorkingColorSpace(Je.copy(this),t),Math.round(Ge(Je.r*255,0,255))*65536+Math.round(Ge(Je.g*255,0,255))*256+Math.round(Ge(Je.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=vn){ge.fromWorkingColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(nr);const n=Us(ei.h,nr.h,e),s=Us(ei.s,nr.s,e),r=Us(ei.l,nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new ee;ee.NAMES=Dc;let Uh=0;class Vs extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=is,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Co extends Vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new B,ir=new Ot;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qo,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qo&&(t.usage=this.usage),t}}class Ic extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Uc extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Te extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Nh=0;const Mn=new xe,ra=new Ye,Yi=new B,fn=new Ii,As=new Ii,ke=new B;class sn extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rc(t)?Uc:Ic)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return ra.lookAt(t),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Te(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(fn.min,As.min),fn.expandByPoint(ke),ke.addVectors(fn.max,As.max),fn.expandByPoint(ke)):(fn.expandByPoint(As.min),fn.expandByPoint(As.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ke.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(t,c),ke.add(Yi)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new B,l[R]=new B;const c=new B,u=new B,h=new B,d=new Ot,f=new Ot,g=new Ot,_=new B,m=new B;function p(R,Z,v){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,Z),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,Z),g.fromBufferAttribute(r,v),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const M=1/(f.x*g.y-g.x*f.y);isFinite(M)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(M),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(M),o[R].add(_),o[Z].add(_),o[v].add(_),l[R].add(m),l[Z].add(m),l[v].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,Z=x.length;R<Z;++R){const v=x[R],M=v.start,O=v.count;for(let U=M,V=M+O;U<V;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const y=new B,b=new B,F=new B,P=new B;function A(R){F.fromBufferAttribute(s,R),P.copy(F);const Z=o[R];y.copy(Z),y.sub(F.multiplyScalar(F.dot(Z))).normalize(),b.crossVectors(P,Z);const M=b.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,M)}for(let R=0,Z=x.length;R<Z;++R){const v=x[R],M=v.start,O=v.count;for(let U=M,V=M+O;U<V;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,h=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Ve(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new sn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ol=new xe,Mi=new Ah,sr=new Gs,ll=new B,rr=new B,ar=new B,or=new B,aa=new B,lr=new B,cl=new B,cr=new B;class ce extends Ye{constructor(t=new sn,e=new Co){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(aa.fromBufferAttribute(h,t),a?lr.addScaledVector(aa,u):lr.addScaledVector(aa.sub(e),u))}e.add(lr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(sr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(sr,ll)===null||Mi.origin.distanceToSquared(ll)>(t.far-t.near)**2))&&(ol.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(ol),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,F=y;b<F;b+=3){const P=o.getX(b),A=o.getX(b+1),R=o.getX(b+2);s=ur(this,p,t,n,c,u,h,P,A,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);s=ur(this,a,t,n,c,u,h,x,y,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,F=y;b<F;b+=3){const P=b,A=b+1,R=b+2;s=ur(this,p,t,n,c,u,h,P,A,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,y=m+1,b=m+2;s=ur(this,a,t,n,c,u,h,x,y,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Fh(i,t,e,n,s,r,a,o){let l;if(t.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ci,o),l===null)return null;cr.copy(o),cr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(cr);return c<e.near||c>e.far?null:{distance:c,point:cr.clone(),object:i}}function ur(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,rr),i.getVertexPosition(l,ar),i.getVertexPosition(c,or);const u=Fh(i,t,e,n,rr,ar,or,cl);if(u){const h=new B;Ln.getBarycoord(cl,rr,ar,or,h),s&&(u.uv=Ln.getInterpolatedAttribute(s,o,l,c,h,new Ot)),r&&(u.uv1=Ln.getInterpolatedAttribute(r,o,l,c,h,new Ot)),a&&(u.normal=Ln.getInterpolatedAttribute(a,o,l,c,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new B,materialIndex:0};Ln.getNormal(rr,ar,or,d.normal),u.face=d,u.barycoord=h}return u}class _n extends sn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(h,2));function g(_,m,p,x,y,b,F,P,A,R,Z){const v=b/A,M=F/R,O=b/2,U=F/2,V=P/2,q=A+1,w=R+1;let Q=0,k=0;const ct=new B;for(let yt=0;yt<w;yt++){const bt=yt*M-U;for(let Gt=0;Gt<q;Gt++){const re=Gt*v-O;ct[_]=re*x,ct[m]=bt*y,ct[p]=V,c.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[p]=P>0?1:-1,u.push(ct.x,ct.y,ct.z),h.push(Gt/A),h.push(1-yt/R),Q+=1}}for(let yt=0;yt<R;yt++)for(let bt=0;bt<A;bt++){const Gt=d+bt+q*yt,re=d+bt+q*(yt+1),it=d+(bt+1)+q*(yt+1),Y=d+(bt+1)+q*yt;l.push(Gt,re,Y),l.push(re,it,Y),k+=6}o.addGroup(f,k,Z),f+=k,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=ds(i[e]);for(const s in n)t[s]=n[s]}return t}function Oh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const zh={clone:ds,merge:en};var Bh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends Vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bh,this.fragmentShader=kh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Oh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Fc extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new B,ul=new Ot,hl=new Ot;class un extends Fc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,ul,hl),e.subVectors(hl,ul)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Is*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ki=-90,$i=1;class Hh extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(Ki,$i,t,e);s.layers=this.layers,this.add(s);const r=new un(Ki,$i,t,e);r.layers=this.layers,this.add(r);const a=new un(Ki,$i,t,e);a.layers=this.layers,this.add(a);const o=new un(Ki,$i,t,e);o.layers=this.layers,this.add(o);const l=new un(Ki,$i,t,e);l.layers=this.layers,this.add(l);const c=new un(Ki,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Oc extends je{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ls,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gh extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _n(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:oi});r.uniforms.tEquirect.value=e;const a=new ce(s,r),o=e.minFilter;return e.minFilter===ai&&(e.minFilter=Sn),new Hh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const oa=new B,Vh=new B,Wh=new se;class wi{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=oa.subVectors(n,e).cross(Vh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(oa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wh.getNormalMatrix(t),s=this.coplanarPoint(oa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new Gs,hr=new B;class Lo{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,a=new wi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],x=s[13],y=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,m-f,b-p).normalize(),n[1].setComponents(l+r,d+c,m+f,b+p).normalize(),n[2].setComponents(l+a,d+u,m+g,b+x).normalize(),n[3].setComponents(l-a,d-u,m-g,b-x).normalize(),n[4].setComponents(l-o,d-h,m-_,b-y).normalize(),e===Yn)n[5].setComponents(l+o,d+h,m+_,b+y).normalize();else if(e===Ir)n[5].setComponents(o,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(hr.x=s.normal.x>0?t.max.x:t.min.x,hr.y=s.normal.y>0?t.max.y:t.min.y,hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xh(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Ws extends sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const x=p*d-a;for(let y=0;y<c;y++){const b=y*h-r;g.push(b,-x,0),_.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const y=x+c*p,b=x+c*(p+1),F=x+1+c*(p+1),P=x+1+c*p;f.push(y,b,P),f.push(b,F,P)}this.setIndex(f),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.width,t.height,t.widthSegments,t.heightSegments)}}var qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Kh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$h=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Qh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,td=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ad=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,md=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Md=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",bd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ed=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Td=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Id=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Od=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$d=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ef=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,af=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_f=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Sf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Af=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Cf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Pf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Df=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,If=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Uf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ff=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Of=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,kf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Xf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$f=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Qf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,tp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ep=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ap=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,op=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,up=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,pp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,vp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_p=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ep=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ie={alphahash_fragment:qh,alphahash_pars_fragment:Yh,alphamap_fragment:Kh,alphamap_pars_fragment:$h,alphatest_fragment:Zh,alphatest_pars_fragment:Jh,aomap_fragment:jh,aomap_pars_fragment:Qh,batching_pars_vertex:td,batching_vertex:ed,begin_vertex:nd,beginnormal_vertex:id,bsdfs:sd,iridescence_fragment:rd,bumpmap_pars_fragment:ad,clipping_planes_fragment:od,clipping_planes_pars_fragment:ld,clipping_planes_pars_vertex:cd,clipping_planes_vertex:ud,color_fragment:hd,color_pars_fragment:dd,color_pars_vertex:fd,color_vertex:pd,common:md,cube_uv_reflection_fragment:gd,defaultnormal_vertex:vd,displacementmap_pars_vertex:_d,displacementmap_vertex:xd,emissivemap_fragment:Md,emissivemap_pars_fragment:yd,colorspace_fragment:Sd,colorspace_pars_fragment:bd,envmap_fragment:Ed,envmap_common_pars_fragment:wd,envmap_pars_fragment:Td,envmap_pars_vertex:Ad,envmap_physical_pars_fragment:zd,envmap_vertex:Rd,fog_vertex:Cd,fog_pars_vertex:Ld,fog_fragment:Pd,fog_pars_fragment:Dd,gradientmap_pars_fragment:Id,lightmap_pars_fragment:Ud,lights_lambert_fragment:Nd,lights_lambert_pars_fragment:Fd,lights_pars_begin:Od,lights_toon_fragment:Bd,lights_toon_pars_fragment:kd,lights_phong_fragment:Hd,lights_phong_pars_fragment:Gd,lights_physical_fragment:Vd,lights_physical_pars_fragment:Wd,lights_fragment_begin:Xd,lights_fragment_maps:qd,lights_fragment_end:Yd,logdepthbuf_fragment:Kd,logdepthbuf_pars_fragment:$d,logdepthbuf_pars_vertex:Zd,logdepthbuf_vertex:Jd,map_fragment:jd,map_pars_fragment:Qd,map_particle_fragment:tf,map_particle_pars_fragment:ef,metalnessmap_fragment:nf,metalnessmap_pars_fragment:sf,morphinstance_vertex:rf,morphcolor_vertex:af,morphnormal_vertex:of,morphtarget_pars_vertex:lf,morphtarget_vertex:cf,normal_fragment_begin:uf,normal_fragment_maps:hf,normal_pars_fragment:df,normal_pars_vertex:ff,normal_vertex:pf,normalmap_pars_fragment:mf,clearcoat_normal_fragment_begin:gf,clearcoat_normal_fragment_maps:vf,clearcoat_pars_fragment:_f,iridescence_pars_fragment:xf,opaque_fragment:Mf,packing:yf,premultiplied_alpha_fragment:Sf,project_vertex:bf,dithering_fragment:Ef,dithering_pars_fragment:wf,roughnessmap_fragment:Tf,roughnessmap_pars_fragment:Af,shadowmap_pars_fragment:Rf,shadowmap_pars_vertex:Cf,shadowmap_vertex:Lf,shadowmask_pars_fragment:Pf,skinbase_vertex:Df,skinning_pars_vertex:If,skinning_vertex:Uf,skinnormal_vertex:Nf,specularmap_fragment:Ff,specularmap_pars_fragment:Of,tonemapping_fragment:zf,tonemapping_pars_fragment:Bf,transmission_fragment:kf,transmission_pars_fragment:Hf,uv_pars_fragment:Gf,uv_pars_vertex:Vf,uv_vertex:Wf,worldpos_vertex:Xf,background_vert:qf,background_frag:Yf,backgroundCube_vert:Kf,backgroundCube_frag:$f,cube_vert:Zf,cube_frag:Jf,depth_vert:jf,depth_frag:Qf,distanceRGBA_vert:tp,distanceRGBA_frag:ep,equirect_vert:np,equirect_frag:ip,linedashed_vert:sp,linedashed_frag:rp,meshbasic_vert:ap,meshbasic_frag:op,meshlambert_vert:lp,meshlambert_frag:cp,meshmatcap_vert:up,meshmatcap_frag:hp,meshnormal_vert:dp,meshnormal_frag:fp,meshphong_vert:pp,meshphong_frag:mp,meshphysical_vert:gp,meshphysical_frag:vp,meshtoon_vert:_p,meshtoon_frag:xp,points_vert:Mp,points_frag:yp,shadow_vert:Sp,shadow_frag:bp,sprite_vert:Ep,sprite_frag:wp},St={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Un={basic:{uniforms:en([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:en([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ee(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:en([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:en([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:en([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new ee(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:en([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:en([St.points,St.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:en([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:en([St.common,St.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:en([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:en([St.sprite,St.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:en([St.common,St.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:en([St.lights,St.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Un.physical={uniforms:en([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const dr={r:0,b:0,g:0},Si=new Pn,Tp=new xe;function Ap(i,t,e,n,s,r,a){const o=new ee(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1;const b=g(x);b===null?p(o,l):b&&b.isColor&&(p(b,1),y=!0);const F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,y){const b=g(y);b&&(b.isCubeTexture||b.mapping===Nr)?(u===void 0&&(u=new ce(new _n(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:ds(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(F,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Si.copy(y.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(Si)),u.material.toneMapped=ge.getTransfer(b.colorSpace)!==ye,(h!==b||d!==b.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ce(new Ws(2,2),new On({name:"BackgroundMaterial",uniforms:ds(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ge.getTransfer(b.colorSpace)!==ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(dr,Nc(i)),n.buffers.color.setClear(dr.r,dr.g,dr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:m}}function Rp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(v,M,O,U,V){let q=!1;const w=h(U,O,M);r!==w&&(r=w,c(r.object)),q=f(v,U,O,V),q&&g(v,U,O,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(v,M,O,U),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,M,O){const U=O.wireframe===!0;let V=n[v.id];V===void 0&&(V={},n[v.id]=V);let q=V[M.id];q===void 0&&(q={},V[M.id]=q);let w=q[U];return w===void 0&&(w=d(l()),q[U]=w),w}function d(v){const M=[],O=[],U=[];for(let V=0;V<e;V++)M[V]=0,O[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:O,attributeDivisors:U,object:v,attributes:{},index:null}}function f(v,M,O,U){const V=r.attributes,q=M.attributes;let w=0;const Q=O.getAttributes();for(const k in Q)if(Q[k].location>=0){const yt=V[k];let bt=q[k];if(bt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(bt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(bt=v.instanceColor)),yt===void 0||yt.attribute!==bt||bt&&yt.data!==bt.data)return!0;w++}return r.attributesNum!==w||r.index!==U}function g(v,M,O,U){const V={},q=M.attributes;let w=0;const Q=O.getAttributes();for(const k in Q)if(Q[k].location>=0){let yt=q[k];yt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(yt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(yt=v.instanceColor));const bt={};bt.attribute=yt,yt&&yt.data&&(bt.data=yt.data),V[k]=bt,w++}r.attributes=V,r.attributesNum=w,r.index=U}function _(){const v=r.newAttributes;for(let M=0,O=v.length;M<O;M++)v[M]=0}function m(v){p(v,0)}function p(v,M){const O=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;O[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),V[v]!==M&&(i.vertexAttribDivisor(v,M),V[v]=M)}function x(){const v=r.newAttributes,M=r.enabledAttributes;for(let O=0,U=M.length;O<U;O++)M[O]!==v[O]&&(i.disableVertexAttribArray(O),M[O]=0)}function y(v,M,O,U,V,q,w){w===!0?i.vertexAttribIPointer(v,M,O,V,q):i.vertexAttribPointer(v,M,O,U,V,q)}function b(v,M,O,U){_();const V=U.attributes,q=O.getAttributes(),w=M.defaultAttributeValues;for(const Q in q){const k=q[Q];if(k.location>=0){let ct=V[Q];if(ct===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor)),ct!==void 0){const yt=ct.normalized,bt=ct.itemSize,Gt=t.get(ct);if(Gt===void 0)continue;const re=Gt.buffer,it=Gt.type,Y=Gt.bytesPerElement,rt=it===i.INT||it===i.UNSIGNED_INT||ct.gpuType===yo;if(ct.isInterleavedBufferAttribute){const ot=ct.data,Et=ot.stride,vt=ct.offset;if(ot.isInstancedInterleavedBuffer){for(let Tt=0;Tt<k.locationSize;Tt++)p(k.location+Tt,ot.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Tt=0;Tt<k.locationSize;Tt++)m(k.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Tt=0;Tt<k.locationSize;Tt++)y(k.location+Tt,bt/k.locationSize,it,yt,Et*Y,(vt+bt/k.locationSize*Tt)*Y,rt)}else{if(ct.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)p(k.location+ot,ct.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ot=0;ot<k.locationSize;ot++)m(k.location+ot);i.bindBuffer(i.ARRAY_BUFFER,re);for(let ot=0;ot<k.locationSize;ot++)y(k.location+ot,bt/k.locationSize,it,yt,bt*Y,bt/k.locationSize*ot*Y,rt)}}else if(w!==void 0){const yt=w[Q];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(k.location,yt);break;case 3:i.vertexAttrib3fv(k.location,yt);break;case 4:i.vertexAttrib4fv(k.location,yt);break;default:i.vertexAttrib1fv(k.location,yt)}}}}x()}function F(){R();for(const v in n){const M=n[v];for(const O in M){const U=M[O];for(const V in U)u(U[V].object),delete U[V];delete M[O]}delete n[v]}}function P(v){if(n[v.id]===void 0)return;const M=n[v.id];for(const O in M){const U=M[O];for(const V in U)u(U[V].object),delete U[V];delete M[O]}delete n[v.id]}function A(v){for(const M in n){const O=n[M];if(O[v.id]===void 0)continue;const U=O[v.id];for(const V in U)u(U[V].object),delete U[V];delete O[v.id]}}function R(){Z(),a=!0,r!==s&&(r=s,c(r.object))}function Z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:Z,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Cp(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_];for(let _=0;_<d.length;_++)e.update(g,n,d[_])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Lp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==bn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===Hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==$n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){const A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:F,maxSamples:P}}function Pp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new wi,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const x=r?0:n,y=x*4;let b=p.clippingState||null;l.value=b,b=u(g,d,y,f);for(let F=0;F!==y;++F)b[F]=e[F];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,b=f;y!==_;++y,b+=4)a.copy(h[y]).applyMatrix4(x,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Dp(i){let t=new WeakMap;function e(a,o){return o===Fa?a.mapping=ls:o===Oa&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Fa||o===Oa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Gh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Bc extends Fc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const es=4,dl=[.125,.215,.35,.446,.526,.582],Ri=20,la=new Bc,fl=new ee;let ca=null,ua=0,ha=0,da=!1;const Ti=(1+Math.sqrt(5))/2,Zi=1/Ti,pl=[new B(-Ti,Zi,0),new B(Ti,Zi,0),new B(-Zi,0,Ti),new B(Zi,0,Ti),new B(0,Ti,-Zi),new B(0,Ti,Zi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class ml{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ca=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),ha=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ca,ua,ha),this._renderer.xr.enabled=da,t.scissorTest=!1,fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ca=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),ha=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Hs,format:bn,colorSpace:di,depthBuffer:!1},s=gl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ip(r)),this._blurMaterial=Up(r,t,e)}return s}_compileMaterial(t){const e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,la)}_sceneToCubeUV(t,e,n,s){const o=new un(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(fl),u.toneMapping=li,u.autoClear=!1;const f=new Co({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new ce(new _n,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(fl),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;fr(s,x*y,p>2?y:0,y,y),u.setRenderTarget(s),_&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ls||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;fr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,la)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pl[(s-r-1)%pl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ce(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const p=[];let x=0;for(let A=0;A<Ri;++A){const R=A/_,Z=Math.exp(-R*R/2);p.push(Z),A===0?x+=Z:A<m&&(x+=2*Z)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const b=this._sizeLods[s],F=3*b*(s>y-es?s-y+es:0),P=4*(this._cubeSize-b);fr(e,F,P,3*b,2*b),l.setRenderTarget(e),l.render(h,la)}}function Ip(i){const t=[],e=[],n=[];let s=i;const r=i-es+1+dl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-es?l=dl[a-i+es-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),y=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let P=0;P<f;P++){const A=P%3*2/3-1,R=P>2?0:-1,Z=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];x.set(Z,_*g*P),y.set(d,m*g*P);const v=[P,P,P,P,P,P];b.set(v,p*g*P)}const F=new sn;F.setAttribute("position",new Ve(x,_)),F.setAttribute("uv",new Ve(y,m)),F.setAttribute("faceIndex",new Ve(b,p)),t.push(F),s>es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gl(i,t,e){const n=new Di(i,t,e);return n.texture.mapping=Nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Up(i,t,e){const n=new Float32Array(Ri),s=new B(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function vl(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function _l(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Po(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Np(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Fa||l===Oa,u=l===ls||l===cs;if(c||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ml(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new ml(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Fp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Op(i,t,e,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let y=0,b=x.length;y<b;y+=3){const F=x[y+0],P=x[y+1],A=x[y+2];d.push(F,P,P,A,A,F)}}else if(g!==void 0){const x=g.array;_=g.version;for(let y=0,b=x.length/3-1;y<b;y+=3){const F=y+0,P=y+1,A=y+2;d.push(F,P,P,A,A,F)}}else return;const m=new(Rc(d)?Uc:Ic)(d,1);m.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function zp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x];for(let x=0;x<_.length;x++)e.update(p,n,_[x])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Bp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kp(i,t,e){const n=new WeakMap,s=new Le;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let v=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var f=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),_===!0&&(b=2),m===!0&&(b=3);let F=o.attributes.position.count*b,P=1;F>t.maxTextureSize&&(P=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const A=new Float32Array(F*P*4*h),R=new Lc(A,F,P,h);R.type=Fn,R.needsUpdate=!0;const Z=b*4;for(let M=0;M<h;M++){const O=p[M],U=x[M],V=y[M],q=F*P*4*M;for(let w=0;w<O.count;w++){const Q=w*Z;g===!0&&(s.fromBufferAttribute(O,w),A[q+Q+0]=s.x,A[q+Q+1]=s.y,A[q+Q+2]=s.z,A[q+Q+3]=0),_===!0&&(s.fromBufferAttribute(U,w),A[q+Q+4]=s.x,A[q+Q+5]=s.y,A[q+Q+6]=s.z,A[q+Q+7]=0),m===!0&&(s.fromBufferAttribute(V,w),A[q+Q+8]=s.x,A[q+Q+9]=s.y,A[q+Q+10]=s.z,A[q+Q+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new Ot(F,P)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class kc extends je{constructor(t,e,n,s,r,a,o,l,c,u=ss){if(u!==ss&&u!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ss&&(n=Pi),n===void 0&&u===hs&&(n=us),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Hc=new je,xl=new kc(1,1),Gc=new Lc,Vc=new wh,Wc=new Oc,Ml=[],yl=[],Sl=new Float32Array(16),bl=new Float32Array(9),El=new Float32Array(4);function gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Ml[s];if(r===void 0&&(r=new Float32Array(s),Ml[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zr(i,t){let e=yl[t];e===void 0&&(e=new Int32Array(t),yl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function Xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function qp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;El.set(n),i.uniformMatrix2fv(this.addr,!1,El),ze(e,n)}}function Yp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;bl.set(n),i.uniformMatrix3fv(this.addr,!1,bl),ze(e,n)}}function Kp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Sl.set(n),i.uniformMatrix4fv(this.addr,!1,Sl),ze(e,n)}}function $p(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function Qp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function im(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xl.compareFunction=Tc,r=xl):r=Hc,e.setTexture2D(t||r,s)}function sm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vc,s)}function rm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wc,s)}function am(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gc,s)}function om(i){switch(i){case 5126:return Gp;case 35664:return Vp;case 35665:return Wp;case 35666:return Xp;case 35674:return qp;case 35675:return Yp;case 35676:return Kp;case 5124:case 35670:return $p;case 35667:case 35671:return Zp;case 35668:case 35672:return Jp;case 35669:case 35673:return jp;case 5125:return Qp;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}function lm(i,t){i.uniform1fv(this.addr,t)}function cm(i,t){const e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function um(i,t){const e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function hm(i,t){const e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function dm(i,t){const e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fm(i,t){const e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pm(i,t){const e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mm(i,t){i.uniform1iv(this.addr,t)}function gm(i,t){i.uniform2iv(this.addr,t)}function vm(i,t){i.uniform3iv(this.addr,t)}function _m(i,t){i.uniform4iv(this.addr,t)}function xm(i,t){i.uniform1uiv(this.addr,t)}function Mm(i,t){i.uniform2uiv(this.addr,t)}function ym(i,t){i.uniform3uiv(this.addr,t)}function Sm(i,t){i.uniform4uiv(this.addr,t)}function bm(i,t,e){const n=this.cache,s=t.length,r=zr(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Hc,r[a])}function Em(i,t,e){const n=this.cache,s=t.length,r=zr(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vc,r[a])}function wm(i,t,e){const n=this.cache,s=t.length,r=zr(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wc,r[a])}function Tm(i,t,e){const n=this.cache,s=t.length,r=zr(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gc,r[a])}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return um;case 35666:return hm;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return vm;case 35669:case 35673:return _m;case 5125:return xm;case 36294:return Mm;case 36295:return ym;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Tm}}class Rm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=om(e.type)}}class Cm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Am(e.type)}}class Lm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const fa=/(\w+)(\])?(\[|\.)?/g;function wl(i,t){i.seq.push(t),i.map[t.id]=t}function Pm(i,t,e){const n=i.name,s=n.length;for(fa.lastIndex=0;;){const r=fa.exec(n),a=fa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wl(e,c===void 0?new Rm(o,i,t):new Cm(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Lm(o),wl(e,h)),e=h}}}class Tr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Pm(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Tl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Dm=37297;let Im=0;function Um(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Nm(i){const t=ge.getPrimaries(ge.workingColorSpace),e=ge.getPrimaries(i);let n;switch(t===e?n="":t===Dr&&e===Pr?n="LinearDisplayP3ToLinearSRGB":t===Pr&&e===Dr&&(n="LinearSRGBToLinearDisplayP3"),i){case di:case Or:return[n,"LinearTransferOETF"];case vn:case Ao:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Al(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Um(i.getShaderSource(t),a)}else return s}function Fm(i,t){const e=Nm(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Om(i,t){let e;switch(t){case Ou:e="Linear";break;case zu:e="Reinhard";break;case Bu:e="Cineon";break;case pc:e="ACESFilmic";break;case Hu:e="AgX";break;case Gu:e="Neutral";break;case ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pr=new B;function zm(){ge.getLuminanceCoefficients(pr);const i=pr.x.toFixed(4),t=pr.y.toFixed(4),e=pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function km(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ds(i){return i!==""}function Rl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ho(i){return i.replace(Gm,Wm)}const Vm=new Map;function Wm(i,t){let e=ie[t];if(e===void 0){const n=Vm.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ho(e)}const Xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ll(i){return i.replace(Xm,qm)}function qm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ym(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Km(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case Nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $m(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function Zm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fc:t="ENVMAP_BLENDING_MULTIPLY";break;case Nu:t="ENVMAP_BLENDING_MIX";break;case Fu:t="ENVMAP_BLENDING_ADD";break}return t}function Jm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function jm(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Ym(e),c=Km(e),u=$m(e),h=Zm(e),d=Jm(e),f=Bm(e),g=km(r),_=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),p.length>0&&(p+=`
`)):(m=[Pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),p=[Pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?ie.tonemapping_pars_fragment:"",e.toneMapping!==li?Om("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Fm("linearToOutputTexel",e.outputColorSpace),zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),a=ho(a),a=Rl(a,e),a=Cl(a,e),o=ho(o),o=Rl(o,e),o=Cl(o,e),a=Ll(a),o=Ll(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+a,b=x+p+o,F=Tl(s,s.VERTEX_SHADER,y),P=Tl(s,s.FRAGMENT_SHADER,b);s.attachShader(_,F),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(M){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(F).trim(),V=s.getShaderInfoLog(P).trim();let q=!0,w=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,F,P);else{const Q=Al(s,F,"vertex"),k=Al(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+O+`
`+Q+`
`+k)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||V==="")&&(w=!1);w&&(M.diagnostics={runnable:q,programLog:O,vertexShader:{log:U,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(F),s.deleteShader(P),R=new Tr(s,_),Z=Hm(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let Z;this.getAttributes=function(){return Z===void 0&&A(this),Z};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Dm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Im++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=F,this.fragmentShader=P,this}let Qm=0;class t0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new e0(t),e.set(t,n)),n}}class e0{constructor(t){this.id=Qm++,this.code=t,this.usedTimes=0}}function n0(i,t,e,n,s,r,a){const o=new Pc,l=new t0,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,M,O,U,V){const q=U.fog,w=V.geometry,Q=v.isMeshStandardMaterial?U.environment:null,k=(v.isMeshStandardMaterial?e:t).get(v.envMap||Q),ct=k&&k.mapping===Nr?k.image.height:null,yt=_[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));const bt=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,Gt=bt!==void 0?bt.length:0;let re=0;w.morphAttributes.position!==void 0&&(re=1),w.morphAttributes.normal!==void 0&&(re=2),w.morphAttributes.color!==void 0&&(re=3);let it,Y,rt,ot;if(yt){const we=Un[yt];it=we.vertexShader,Y=we.fragmentShader}else it=v.vertexShader,Y=v.fragmentShader,l.update(v),rt=l.getVertexShaderID(v),ot=l.getFragmentShaderID(v);const Et=i.getRenderTarget(),vt=V.isInstancedMesh===!0,Tt=V.isBatchedMesh===!0,kt=!!v.map,Rt=!!v.matcap,N=!!k,ae=!!v.aoMap,Qt=!!v.lightMap,qt=!!v.bumpMap,Pt=!!v.normalMap,ne=!!v.displacementMap,Dt=!!v.emissiveMap,C=!!v.metalnessMap,S=!!v.roughnessMap,X=v.anisotropy>0,tt=v.clearcoat>0,st=v.dispersion>0,et=v.iridescence>0,Ct=v.sheen>0,pt=v.transmission>0,xt=X&&!!v.anisotropyMap,Jt=tt&&!!v.clearcoatMap,ut=tt&&!!v.clearcoatNormalMap,ft=tt&&!!v.clearcoatRoughnessMap,Ut=et&&!!v.iridescenceMap,Nt=et&&!!v.iridescenceThicknessMap,_t=Ct&&!!v.sheenColorMap,Yt=Ct&&!!v.sheenRoughnessMap,Ht=!!v.specularMap,Vt=!!v.specularColorMap,z=!!v.specularIntensityMap,mt=pt&&!!v.transmissionMap,K=pt&&!!v.thicknessMap,nt=!!v.gradientMap,ht=!!v.alphaMap,gt=v.alphaTest>0,Kt=!!v.alphaHash,he=!!v.extensions;let ve=li;v.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(ve=i.toneMapping);const te={shaderID:yt,shaderType:v.type,shaderName:v.name,vertexShader:it,fragmentShader:Y,defines:v.defines,customVertexShaderID:rt,customFragmentShaderID:ot,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:Tt,batchingColor:Tt&&V._colorsTexture!==null,instancing:vt,instancingColor:vt&&V.instanceColor!==null,instancingMorph:vt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:di,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:Rt,envMap:N,envMapMode:N&&k.mapping,envMapCubeUVHeight:ct,aoMap:ae,lightMap:Qt,bumpMap:qt,normalMap:Pt,displacementMap:f&&ne,emissiveMap:Dt,normalMapObjectSpace:Pt&&v.normalMapType===qu,normalMapTangentSpace:Pt&&v.normalMapType===wc,metalnessMap:C,roughnessMap:S,anisotropy:X,anisotropyMap:xt,clearcoat:tt,clearcoatMap:Jt,clearcoatNormalMap:ut,clearcoatRoughnessMap:ft,dispersion:st,iridescence:et,iridescenceMap:Ut,iridescenceThicknessMap:Nt,sheen:Ct,sheenColorMap:_t,sheenRoughnessMap:Yt,specularMap:Ht,specularColorMap:Vt,specularIntensityMap:z,transmission:pt,transmissionMap:mt,thicknessMap:K,gradientMap:nt,opaque:v.transparent===!1&&v.blending===is&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:gt,alphaHash:Kt,combine:v.combine,mapUv:kt&&m(v.map.channel),aoMapUv:ae&&m(v.aoMap.channel),lightMapUv:Qt&&m(v.lightMap.channel),bumpMapUv:qt&&m(v.bumpMap.channel),normalMapUv:Pt&&m(v.normalMap.channel),displacementMapUv:ne&&m(v.displacementMap.channel),emissiveMapUv:Dt&&m(v.emissiveMap.channel),metalnessMapUv:C&&m(v.metalnessMap.channel),roughnessMapUv:S&&m(v.roughnessMap.channel),anisotropyMapUv:xt&&m(v.anisotropyMap.channel),clearcoatMapUv:Jt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:ut&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&m(v.sheenRoughnessMap.channel),specularMapUv:Ht&&m(v.specularMap.channel),specularColorMapUv:Vt&&m(v.specularColorMap.channel),specularIntensityMapUv:z&&m(v.specularIntensityMap.channel),transmissionMapUv:mt&&m(v.transmissionMap.channel),thicknessMapUv:K&&m(v.thicknessMap.channel),alphaMapUv:ht&&m(v.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Pt||X),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!w.attributes.uv&&(kt||ht),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:d,skinning:V.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:re,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&ge.getTransfer(v.map.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Cn,flipSided:v.side===nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:he&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&v.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function x(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const O in v.defines)M.push(O),M.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(y(M,v),b(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function y(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function b(v,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),v.push(o.mask)}function F(v){const M=_[v.type];let O;if(M){const U=Un[M];O=zh.clone(U.uniforms)}else O=v.uniforms;return O}function P(v,M){let O;for(let U=0,V=u.length;U<V;U++){const q=u[U];if(q.cacheKey===M){O=q,++O.usedTimes;break}}return O===void 0&&(O=new jm(i,M,v,r),u.push(O)),O}function A(v){if(--v.usedTimes===0){const M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),v.destroy()}}function R(v){l.remove(v)}function Z(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:F,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:Z}}function i0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function s0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Dl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Il(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function o(h,d,f,g,_,m){const p=a(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,g,_,m){const p=a(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||s0),n.length>1&&n.sort(d||Dl),s.length>1&&s.sort(d||Dl)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function r0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Il,i.set(n,[a])):s>=r.length?(a=new Il,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function a0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ee};break;case"SpotLight":e={position:new B,direction:new B,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function o0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let l0=0;function c0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u0(i){const t=new a0,e=o0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,r=new xe,a=new xe;function o(c){let u=0,h=0,d=0;for(let Z=0;Z<9;Z++)n.probe[Z].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,y=0,b=0,F=0,P=0,A=0;c.sort(c0);for(let Z=0,v=c.length;Z<v;Z++){const M=c[Z],O=M.color,U=M.intensity,V=M.distance,q=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=O.r*U,h+=O.g*U,d+=O.b*U;else if(M.isLightProbe){for(let w=0;w<9;w++)n.probe[w].addScaledVector(M.sh.coefficients[w],U);A++}else if(M.isDirectionalLight){const w=t.get(M);if(w.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const Q=M.shadow,k=e.get(M);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=M.shadow.matrix,x++}n.directional[f]=w,f++}else if(M.isSpotLight){const w=t.get(M);w.position.setFromMatrixPosition(M.matrixWorld),w.color.copy(O).multiplyScalar(U),w.distance=V,w.coneCos=Math.cos(M.angle),w.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),w.decay=M.decay,n.spot[_]=w;const Q=M.shadow;if(M.map&&(n.spotLightMap[F]=M.map,F++,Q.updateMatrices(M),M.castShadow&&P++),n.spotLightMatrix[_]=Q.matrix,M.castShadow){const k=e.get(M);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=q,b++}_++}else if(M.isRectAreaLight){const w=t.get(M);w.color.copy(O).multiplyScalar(U),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),n.rectArea[m]=w,m++}else if(M.isPointLight){const w=t.get(M);if(w.color.copy(M.color).multiplyScalar(M.intensity),w.distance=M.distance,w.decay=M.decay,M.castShadow){const Q=M.shadow,k=e.get(M);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,k.shadowCameraNear=Q.camera.near,k.shadowCameraFar=Q.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=M.shadow.matrix,y++}n.point[g]=w,g++}else if(M.isHemisphereLight){const w=t.get(M);w.skyColor.copy(M.color).multiplyScalar(U),w.groundColor.copy(M.groundColor).multiplyScalar(U),n.hemi[p]=w,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==y||R.numSpotShadows!==b||R.numSpotMaps!==F||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+F-P,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=y,R.numSpotShadows=b,R.numSpotMaps=F,R.numLightProbes=A,n.version=l0++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(y.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const b=n.hemi[_];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Ul(i){const t=new u0(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function h0(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Ul(i),t.set(s,[o])):r>=a.length?(o=new Ul(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class d0 extends Vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class f0 extends Vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const p0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function g0(i,t,e){let n=new Lo;const s=new Ot,r=new Ot,a=new Le,o=new d0({depthPacking:Xu}),l=new f0,c={},u=e.maxTextureSize,h={[ci]:nn,[nn]:ci,[Cn]:Cn},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:p0,fragmentShader:m0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new sn;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let p=this.type;this.render=function(P,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const Z=i.getRenderTarget(),v=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),O=i.state;O.setBlending(oi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const U=p!==Xn&&this.type===Xn,V=p===Xn&&this.type!==Xn;for(let q=0,w=P.length;q<w;q++){const Q=P[q],k=Q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const ct=k.getFrameExtents();if(s.multiply(ct),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ct.x),s.x=r.x*ct.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ct.y),s.y=r.y*ct.y,k.mapSize.y=r.y)),k.map===null||U===!0||V===!0){const bt=this.type!==Xn?{minFilter:hn,magFilter:hn}:{};k.map!==null&&k.map.dispose(),k.map=new Di(s.x,s.y,bt),k.map.texture.name=Q.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const yt=k.getViewportCount();for(let bt=0;bt<yt;bt++){const Gt=k.getViewport(bt);a.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),O.viewport(a),k.updateMatrices(Q,bt),n=k.getFrustum(),b(A,R,k.camera,Q,this.type)}k.isPointLightShadow!==!0&&this.type===Xn&&x(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(Z,v,M)};function x(P,A){const R=t.update(_);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Di(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,_,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(A,null,R,f,_,null)}function y(P,A,R,Z){let v=null;const M=R.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(M!==void 0)v=M;else if(v=R.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const O=v.uuid,U=A.uuid;let V=c[O];V===void 0&&(V={},c[O]=V);let q=V[U];q===void 0&&(q=v.clone(),V[U]=q,A.addEventListener("dispose",F)),v=q}if(v.visible=A.visible,v.wireframe=A.wireframe,Z===Xn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:h[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const O=i.properties.get(v);O.light=R}return v}function b(P,A,R,Z,v){if(P.visible===!1)return;if(P.layers.test(A.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===Xn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,P.matrixWorld);const U=t.update(P),V=P.material;if(Array.isArray(V)){const q=U.groups;for(let w=0,Q=q.length;w<Q;w++){const k=q[w],ct=V[k.materialIndex];if(ct&&ct.visible){const yt=y(P,ct,Z,v);P.onBeforeShadow(i,P,A,R,U,yt,k),i.renderBufferDirect(R,null,U,yt,P,k),P.onAfterShadow(i,P,A,R,U,yt,k)}}}else if(V.visible){const q=y(P,V,Z,v);P.onBeforeShadow(i,P,A,R,U,q,null),i.renderBufferDirect(R,null,U,q,P,null),P.onAfterShadow(i,P,A,R,U,q,null)}}const O=P.children;for(let U=0,V=O.length;U<V;U++)b(O[U],A,R,Z,v)}function F(P){P.target.removeEventListener("dispose",F);for(const R in c){const Z=c[R],v=P.target.uuid;v in Z&&(Z[v].dispose(),delete Z[v])}}}const v0={[Ca]:La,[Pa]:Ua,[Da]:Na,[os]:Ia,[La]:Ca,[Ua]:Pa,[Na]:Da,[Ia]:os};function _0(i){function t(){let z=!1;const mt=new Le;let K=null;const nt=new Le(0,0,0,0);return{setMask:function(ht){K!==ht&&!z&&(i.colorMask(ht,ht,ht,ht),K=ht)},setLocked:function(ht){z=ht},setClear:function(ht,gt,Kt,he,ve){ve===!0&&(ht*=he,gt*=he,Kt*=he),mt.set(ht,gt,Kt,he),nt.equals(mt)===!1&&(i.clearColor(ht,gt,Kt,he),nt.copy(mt))},reset:function(){z=!1,K=null,nt.set(-1,0,0,0)}}}function e(){let z=!1,mt=!1,K=null,nt=null,ht=null;return{setReversed:function(gt){mt=gt},setTest:function(gt){gt?rt(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(gt){K!==gt&&!z&&(i.depthMask(gt),K=gt)},setFunc:function(gt){if(mt&&(gt=v0[gt]),nt!==gt){switch(gt){case Ca:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=gt}},setLocked:function(gt){z=gt},setClear:function(gt){ht!==gt&&(i.clearDepth(gt),ht=gt)},reset:function(){z=!1,K=null,nt=null,ht=null}}}function n(){let z=!1,mt=null,K=null,nt=null,ht=null,gt=null,Kt=null,he=null,ve=null;return{setTest:function(te){z||(te?rt(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(te){mt!==te&&!z&&(i.stencilMask(te),mt=te)},setFunc:function(te,we,Be){(K!==te||nt!==we||ht!==Be)&&(i.stencilFunc(te,we,Be),K=te,nt=we,ht=Be)},setOp:function(te,we,Be){(gt!==te||Kt!==we||he!==Be)&&(i.stencilOp(te,we,Be),gt=te,Kt=we,he=Be)},setLocked:function(te){z=te},setClear:function(te){ve!==te&&(i.clearStencil(te),ve=te)},reset:function(){z=!1,mt=null,K=null,nt=null,ht=null,gt=null,Kt=null,he=null,ve=null}}}const s=new t,r=new e,a=new n,o=new WeakMap,l=new WeakMap;let c={},u={},h=new WeakMap,d=[],f=null,g=!1,_=null,m=null,p=null,x=null,y=null,b=null,F=null,P=new ee(0,0,0),A=0,R=!1,Z=null,v=null,M=null,O=null,U=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,w=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(w=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=w>=1):Q.indexOf("OpenGL ES")!==-1&&(w=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=w>=2);let k=null,ct={};const yt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),Gt=new Le().fromArray(yt),re=new Le().fromArray(bt);function it(z,mt,K,nt){const ht=new Uint8Array(4),gt=i.createTexture();i.bindTexture(z,gt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<K;Kt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(mt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return gt}const Y={};Y[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),r.setFunc(os),Qt(!1),qt(Ho),rt(i.CULL_FACE),N(oi);function rt(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function ot(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function Et(z,mt){return u[z]!==mt?(i.bindFramebuffer(z,mt),u[z]=mt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function vt(z,mt){let K=d,nt=!1;if(z){K=h.get(mt),K===void 0&&(K=[],h.set(mt,K));const ht=z.textures;if(K.length!==ht.length||K[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Kt=ht.length;gt<Kt;gt++)K[gt]=i.COLOR_ATTACHMENT0+gt;K.length=ht.length,nt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,nt=!0);nt&&i.drawBuffers(K)}function Tt(z){return f!==z?(i.useProgram(z),f=z,!0):!1}const kt={[Ai]:i.FUNC_ADD,[_u]:i.FUNC_SUBTRACT,[xu]:i.FUNC_REVERSE_SUBTRACT};kt[Mu]=i.MIN,kt[yu]=i.MAX;const Rt={[Su]:i.ZERO,[bu]:i.ONE,[Eu]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[Lu]:i.SRC_ALPHA_SATURATE,[Ru]:i.DST_COLOR,[Tu]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[Cu]:i.ONE_MINUS_DST_COLOR,[Au]:i.ONE_MINUS_DST_ALPHA,[Pu]:i.CONSTANT_COLOR,[Du]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function N(z,mt,K,nt,ht,gt,Kt,he,ve,te){if(z===oi){g===!0&&(ot(i.BLEND),g=!1);return}if(g===!1&&(rt(i.BLEND),g=!0),z!==vu){if(z!==_||te!==R){if((m!==Ai||y!==Ai)&&(i.blendEquation(i.FUNC_ADD),m=Ai,y=Ai),te)switch(z){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Go:i.blendFunc(i.ONE,i.ONE);break;case Vo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Go:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}p=null,x=null,b=null,F=null,P.set(0,0,0),A=0,_=z,R=te}return}ht=ht||mt,gt=gt||K,Kt=Kt||nt,(mt!==m||ht!==y)&&(i.blendEquationSeparate(kt[mt],kt[ht]),m=mt,y=ht),(K!==p||nt!==x||gt!==b||Kt!==F)&&(i.blendFuncSeparate(Rt[K],Rt[nt],Rt[gt],Rt[Kt]),p=K,x=nt,b=gt,F=Kt),(he.equals(P)===!1||ve!==A)&&(i.blendColor(he.r,he.g,he.b,ve),P.copy(he),A=ve),_=z,R=!1}function ae(z,mt){z.side===Cn?ot(i.CULL_FACE):rt(i.CULL_FACE);let K=z.side===nn;mt&&(K=!K),Qt(K),z.blending===is&&z.transparent===!1?N(oi):N(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),s.setMask(z.colorWrite);const nt=z.stencilWrite;a.setTest(nt),nt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ne(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(z){Z!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),Z=z)}function qt(z){z!==pu?(rt(i.CULL_FACE),z!==v&&(z===Ho?i.cullFace(i.BACK):z===mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),v=z}function Pt(z){z!==M&&(q&&i.lineWidth(z),M=z)}function ne(z,mt,K){z?(rt(i.POLYGON_OFFSET_FILL),(O!==mt||U!==K)&&(i.polygonOffset(mt,K),O=mt,U=K)):ot(i.POLYGON_OFFSET_FILL)}function Dt(z){z?rt(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function C(z){z===void 0&&(z=i.TEXTURE0+V-1),k!==z&&(i.activeTexture(z),k=z)}function S(z,mt,K){K===void 0&&(k===null?K=i.TEXTURE0+V-1:K=k);let nt=ct[K];nt===void 0&&(nt={type:void 0,texture:void 0},ct[K]=nt),(nt.type!==z||nt.texture!==mt)&&(k!==K&&(i.activeTexture(K),k=K),i.bindTexture(z,mt||Y[z]),nt.type=z,nt.texture=mt)}function X(){const z=ct[k];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(z){Gt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Gt.copy(z))}function _t(z){re.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),re.copy(z))}function Yt(z,mt){let K=l.get(mt);K===void 0&&(K=new WeakMap,l.set(mt,K));let nt=K.get(z);nt===void 0&&(nt=i.getUniformBlockIndex(mt,z.name),K.set(z,nt))}function Ht(z,mt){const nt=l.get(mt).get(z);o.get(mt)!==nt&&(i.uniformBlockBinding(mt,nt,z.__bindingPointIndex),o.set(mt,nt))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},k=null,ct={},u={},h=new WeakMap,d=[],f=null,g=!1,_=null,m=null,p=null,x=null,y=null,b=null,F=null,P=new ee(0,0,0),A=0,R=!1,Z=null,v=null,M=null,O=null,U=null,Gt.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:rt,disable:ot,bindFramebuffer:Et,drawBuffers:vt,useProgram:Tt,setBlending:N,setMaterial:ae,setFlipSided:Qt,setCullFace:qt,setLineWidth:Pt,setPolygonOffset:ne,setScissorTest:Dt,activeTexture:C,bindTexture:S,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:st,texImage2D:ft,texImage3D:Ut,updateUBOMapping:Yt,uniformBlockBinding:Ht,texStorage2D:Jt,texStorage3D:ut,texSubImage2D:et,texSubImage3D:Ct,compressedTexSubImage2D:pt,compressedTexSubImage3D:xt,scissor:Nt,viewport:_t,reset:Vt}}function Nl(i,t,e,n){const s=x0(n);switch(e){case xc:return i*t;case yc:return i*t;case Sc:return i*t*2;case Fr:return i*t/s.components*s.byteLength;case Eo:return i*t/s.components*s.byteLength;case bc:return i*t*2/s.components*s.byteLength;case wo:return i*t*2/s.components*s.byteLength;case Mc:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case To:return i*t*4/s.components*s.byteLength;case Mr:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:case Ga:return Math.max(i,16)*Math.max(t,8)/4;case Ba:case Ha:return Math.max(i,8)*Math.max(t,8)/2;case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Er:case ao:case oo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ec:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case co:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x0(i){switch(i){case $n:case gc:return{byteLength:1,components:1};case Os:case vc:case Hs:return{byteLength:2,components:1};case So:case bo:return{byteLength:2,components:4};case Pi:case yo:case Fn:return{byteLength:4,components:1};case _c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function M0(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Bs("canvas")}function _(C,S,X){let tt=1;const st=Dt(C);if((st.width>X||st.height>X)&&(tt=X/Math.max(st.width,st.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const et=Math.floor(tt*st.width),Ct=Math.floor(tt*st.height);h===void 0&&(h=g(et,Ct));const pt=S?g(et,Ct):h;return pt.width=et,pt.height=Ct,pt.getContext("2d").drawImage(C,0,0,et,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+et+"x"+Ct+")."),pt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function m(C){return C.generateMipmaps&&C.minFilter!==hn&&C.minFilter!==Sn}function p(C){i.generateMipmap(C)}function x(C,S,X,tt,st=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et=S;if(S===i.RED&&(X===i.FLOAT&&(et=i.R32F),X===i.HALF_FLOAT&&(et=i.R16F),X===i.UNSIGNED_BYTE&&(et=i.R8)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.R8UI),X===i.UNSIGNED_SHORT&&(et=i.R16UI),X===i.UNSIGNED_INT&&(et=i.R32UI),X===i.BYTE&&(et=i.R8I),X===i.SHORT&&(et=i.R16I),X===i.INT&&(et=i.R32I)),S===i.RG&&(X===i.FLOAT&&(et=i.RG32F),X===i.HALF_FLOAT&&(et=i.RG16F),X===i.UNSIGNED_BYTE&&(et=i.RG8)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RG8UI),X===i.UNSIGNED_SHORT&&(et=i.RG16UI),X===i.UNSIGNED_INT&&(et=i.RG32UI),X===i.BYTE&&(et=i.RG8I),X===i.SHORT&&(et=i.RG16I),X===i.INT&&(et=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGB8UI),X===i.UNSIGNED_SHORT&&(et=i.RGB16UI),X===i.UNSIGNED_INT&&(et=i.RGB32UI),X===i.BYTE&&(et=i.RGB8I),X===i.SHORT&&(et=i.RGB16I),X===i.INT&&(et=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),X===i.UNSIGNED_INT&&(et=i.RGBA32UI),X===i.BYTE&&(et=i.RGBA8I),X===i.SHORT&&(et=i.RGBA16I),X===i.INT&&(et=i.RGBA32I)),S===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),S===i.RGBA){const Ct=st?Lr:ge.getTransfer(tt);X===i.FLOAT&&(et=i.RGBA32F),X===i.HALF_FLOAT&&(et=i.RGBA16F),X===i.UNSIGNED_BYTE&&(et=Ct===ye?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(C,S){let X;return C?S===null||S===Pi||S===us?X=i.DEPTH24_STENCIL8:S===Fn?X=i.DEPTH32F_STENCIL8:S===Os&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Pi||S===us?X=i.DEPTH_COMPONENT24:S===Fn?X=i.DEPTH_COMPONENT32F:S===Os&&(X=i.DEPTH_COMPONENT16),X}function b(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==hn&&C.minFilter!==Sn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function F(C){const S=C.target;S.removeEventListener("dispose",F),A(S),S.isVideoTexture&&u.delete(S)}function P(C){const S=C.target;S.removeEventListener("dispose",P),Z(S)}function A(C){const S=n.get(C);if(S.__webglInit===void 0)return;const X=C.source,tt=d.get(X);if(tt){const st=tt[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&R(C),Object.keys(tt).length===0&&d.delete(X)}n.remove(C)}function R(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const X=C.source,tt=d.get(X);delete tt[S.__cacheKey],a.memory.textures--}function Z(C){const S=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let st=0;st<S.__webglFramebuffer[tt].length;st++)i.deleteFramebuffer(S.__webglFramebuffer[tt][st]);else i.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[tt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const X=C.textures;for(let tt=0,st=X.length;tt<st;tt++){const et=n.get(X[tt]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),a.memory.textures--),n.remove(X[tt])}n.remove(C)}let v=0;function M(){v=0}function O(){const C=v;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),v+=1,C}function U(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function V(C,S){const X=n.get(C);if(C.isVideoTexture&&Pt(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){const tt=C.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(X,C,S);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function q(C,S){const X=n.get(C);if(C.version>0&&X.__version!==C.version){re(X,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function w(C,S){const X=n.get(C);if(C.version>0&&X.__version!==C.version){re(X,C,S);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function Q(C,S){const X=n.get(C);if(C.version>0&&X.__version!==C.version){it(X,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}const k={[ui]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},ct={[hn]:i.NEAREST,[Vu]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[kr]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},yt={[Yu]:i.NEVER,[Qu]:i.ALWAYS,[Ku]:i.LESS,[Tc]:i.LEQUAL,[$u]:i.EQUAL,[ju]:i.GEQUAL,[Zu]:i.GREATER,[Ju]:i.NOTEQUAL};function bt(C,S){if(S.type===Fn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Sn||S.magFilter===kr||S.magFilter===Ks||S.magFilter===ai||S.minFilter===Sn||S.minFilter===kr||S.minFilter===Ks||S.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,k[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,k[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,k[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ct[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ct[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==Ks&&S.minFilter!==ai||S.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Gt(C,S){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",F));const tt=S.source;let st=d.get(tt);st===void 0&&(st={},d.set(tt,st));const et=U(S);if(et!==C.__cacheKey){st[et]===void 0&&(st[et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),st[et].usedTimes++;const Ct=st[C.__cacheKey];Ct!==void 0&&(st[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&R(S)),C.__cacheKey=et,C.__webglTexture=st[et].texture}return X}function re(C,S,X){let tt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=i.TEXTURE_3D);const st=Gt(C,S),et=S.source;e.bindTexture(tt,C.__webglTexture,i.TEXTURE0+X);const Ct=n.get(et);if(et.version!==Ct.__version||st===!0){e.activeTexture(i.TEXTURE0+X);const pt=ge.getPrimaries(ge.workingColorSpace),xt=S.colorSpace===Nn?null:ge.getPrimaries(S.colorSpace),Jt=S.colorSpace===Nn||pt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let ut=_(S.image,!1,s.maxTextureSize);ut=ne(S,ut);const ft=r.convert(S.format,S.colorSpace),Ut=r.convert(S.type);let Nt=x(S.internalFormat,ft,Ut,S.colorSpace,S.isVideoTexture);bt(tt,S);let _t;const Yt=S.mipmaps,Ht=S.isVideoTexture!==!0,Vt=Ct.__version===void 0||st===!0,z=et.dataReady,mt=b(S,ut);if(S.isDepthTexture)Nt=y(S.format===hs,S.type),Vt&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Nt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Nt,ut.width,ut.height,0,ft,Ut,null));else if(S.isDataTexture)if(Yt.length>0){Ht&&Vt&&e.texStorage2D(i.TEXTURE_2D,mt,Nt,Yt[0].width,Yt[0].height);for(let K=0,nt=Yt.length;K<nt;K++)_t=Yt[K],Ht?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,_t.width,_t.height,ft,Ut,_t.data):e.texImage2D(i.TEXTURE_2D,K,Nt,_t.width,_t.height,0,ft,Ut,_t.data);S.generateMipmaps=!1}else Ht?(Vt&&e.texStorage2D(i.TEXTURE_2D,mt,Nt,ut.width,ut.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,ft,Ut,ut.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,ut.width,ut.height,0,ft,Ut,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ht&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Nt,Yt[0].width,Yt[0].height,ut.depth);for(let K=0,nt=Yt.length;K<nt;K++)if(_t=Yt[K],S.format!==bn)if(ft!==null)if(Ht){if(z)if(S.layerUpdates.size>0){const ht=Nl(_t.width,_t.height,S.format,S.type);for(const gt of S.layerUpdates){const Kt=_t.data.subarray(gt*ht/_t.data.BYTES_PER_ELEMENT,(gt+1)*ht/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,gt,_t.width,_t.height,1,ft,Kt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,ut.depth,ft,_t.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Nt,_t.width,_t.height,ut.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,ut.depth,ft,Ut,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Nt,_t.width,_t.height,ut.depth,0,ft,Ut,_t.data)}else{Ht&&Vt&&e.texStorage2D(i.TEXTURE_2D,mt,Nt,Yt[0].width,Yt[0].height);for(let K=0,nt=Yt.length;K<nt;K++)_t=Yt[K],S.format!==bn?ft!==null?Ht?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,_t.width,_t.height,ft,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Nt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,_t.width,_t.height,ft,Ut,_t.data):e.texImage2D(i.TEXTURE_2D,K,Nt,_t.width,_t.height,0,ft,Ut,_t.data)}else if(S.isDataArrayTexture)if(Ht){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Nt,ut.width,ut.height,ut.depth),z)if(S.layerUpdates.size>0){const K=Nl(ut.width,ut.height,S.format,S.type);for(const nt of S.layerUpdates){const ht=ut.data.subarray(nt*K/ut.data.BYTES_PER_ELEMENT,(nt+1)*K/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ut.width,ut.height,1,ft,Ut,ht)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,ft,Ut,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,ut.width,ut.height,ut.depth,0,ft,Ut,ut.data);else if(S.isData3DTexture)Ht?(Vt&&e.texStorage3D(i.TEXTURE_3D,mt,Nt,ut.width,ut.height,ut.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,ft,Ut,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,ut.width,ut.height,ut.depth,0,ft,Ut,ut.data);else if(S.isFramebufferTexture){if(Vt)if(Ht)e.texStorage2D(i.TEXTURE_2D,mt,Nt,ut.width,ut.height);else{let K=ut.width,nt=ut.height;for(let ht=0;ht<mt;ht++)e.texImage2D(i.TEXTURE_2D,ht,Nt,K,nt,0,ft,Ut,null),K>>=1,nt>>=1}}else if(Yt.length>0){if(Ht&&Vt){const K=Dt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,mt,Nt,K.width,K.height)}for(let K=0,nt=Yt.length;K<nt;K++)_t=Yt[K],Ht?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,ft,Ut,_t):e.texImage2D(i.TEXTURE_2D,K,Nt,ft,Ut,_t);S.generateMipmaps=!1}else if(Ht){if(Vt){const K=Dt(ut);e.texStorage2D(i.TEXTURE_2D,mt,Nt,K.width,K.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Ut,ut)}else e.texImage2D(i.TEXTURE_2D,0,Nt,ft,Ut,ut);m(S)&&p(tt),Ct.__version=et.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function it(C,S,X){if(S.image.length!==6)return;const tt=Gt(C,S),st=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);const et=n.get(st);if(st.version!==et.__version||tt===!0){e.activeTexture(i.TEXTURE0+X);const Ct=ge.getPrimaries(ge.workingColorSpace),pt=S.colorSpace===Nn?null:ge.getPrimaries(S.colorSpace),xt=S.colorSpace===Nn||Ct===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Jt=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let nt=0;nt<6;nt++)!Jt&&!ut?ft[nt]=_(S.image[nt],!0,s.maxCubemapSize):ft[nt]=ut?S.image[nt].image:S.image[nt],ft[nt]=ne(S,ft[nt]);const Ut=ft[0],Nt=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),Yt=x(S.internalFormat,Nt,_t,S.colorSpace),Ht=S.isVideoTexture!==!0,Vt=et.__version===void 0||tt===!0,z=st.dataReady;let mt=b(S,Ut);bt(i.TEXTURE_CUBE_MAP,S);let K;if(Jt){Ht&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Yt,Ut.width,Ut.height);for(let nt=0;nt<6;nt++){K=ft[nt].mipmaps;for(let ht=0;ht<K.length;ht++){const gt=K[ht];S.format!==bn?Nt!==null?Ht?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht,0,0,gt.width,gt.height,Nt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht,Yt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht,0,0,gt.width,gt.height,Nt,_t,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht,Yt,gt.width,gt.height,0,Nt,_t,gt.data)}}}else{if(K=S.mipmaps,Ht&&Vt){K.length>0&&mt++;const nt=Dt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Yt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ut){Ht?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ft[nt].width,ft[nt].height,Nt,_t,ft[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Yt,ft[nt].width,ft[nt].height,0,Nt,_t,ft[nt].data);for(let ht=0;ht<K.length;ht++){const Kt=K[ht].image[nt].image;Ht?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht+1,0,0,Kt.width,Kt.height,Nt,_t,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht+1,Yt,Kt.width,Kt.height,0,Nt,_t,Kt.data)}}else{Ht?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Nt,_t,ft[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Yt,Nt,_t,ft[nt]);for(let ht=0;ht<K.length;ht++){const gt=K[ht];Ht?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht+1,0,0,Nt,_t,gt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht+1,Yt,Nt,_t,gt.image[nt])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),et.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Y(C,S,X,tt,st,et){const Ct=r.convert(X.format,X.colorSpace),pt=r.convert(X.type),xt=x(X.internalFormat,Ct,pt,X.colorSpace);if(!n.get(S).__hasExternalTextures){const ut=Math.max(1,S.width>>et),ft=Math.max(1,S.height>>et);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,et,xt,ut,ft,S.depth,0,Ct,pt,null):e.texImage2D(st,et,xt,ut,ft,0,Ct,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),qt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,st,n.get(X).__webglTexture,0,Qt(S)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,st,n.get(X).__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(C,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const tt=S.depthTexture,st=tt&&tt.isDepthTexture?tt.type:null,et=y(S.stencilBuffer,st),Ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=Qt(S);qt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,et,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,et,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,et,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,C)}else{const tt=S.textures;for(let st=0;st<tt.length;st++){const et=tt[st],Ct=r.convert(et.format,et.colorSpace),pt=r.convert(et.type),xt=x(et.internalFormat,Ct,pt,et.colorSpace),Jt=Qt(S);X&&qt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,xt,S.width,S.height):qt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,xt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const tt=n.get(S.depthTexture).__webglTexture,st=Qt(S);if(S.depthTexture.format===ss)qt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(S.depthTexture.format===hs)qt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Et(C){const S=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const tt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){const st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",st)};tt.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=tt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ot(S.__webglFramebuffer,C)}else if(X){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=i.createRenderbuffer(),rt(S.__webglDepthbuffer[tt],C,!1);else{const st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),rt(S.__webglDepthbuffer,C,!1);else{const tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(C,S,X){const tt=n.get(C);S!==void 0&&Y(tt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Et(C)}function Tt(C){const S=C.texture,X=n.get(C),tt=n.get(S);C.addEventListener("dispose",P);const st=C.textures,et=C.isWebGLCubeRenderTarget===!0,Ct=st.length>1;if(Ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=S.version,a.memory.textures++),et){X.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[pt]=[];for(let xt=0;xt<S.mipmaps.length;xt++)X.__webglFramebuffer[pt][xt]=i.createFramebuffer()}else X.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)X.__webglFramebuffer[pt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let pt=0,xt=st.length;pt<xt;pt++){const Jt=n.get(st[pt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&qt(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let pt=0;pt<st.length;pt++){const xt=st[pt];X.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[pt]);const Jt=r.convert(xt.format,xt.colorSpace),ut=r.convert(xt.type),ft=x(xt.internalFormat,Jt,ut,xt.colorSpace,C.isXRRenderTarget===!0),Ut=Qt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,ft,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,X.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),bt(i.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)Y(X.__webglFramebuffer[pt][xt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else Y(X.__webglFramebuffer[pt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let pt=0,xt=st.length;pt<xt;pt++){const Jt=st[pt],ut=n.get(Jt);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),bt(i.TEXTURE_2D,Jt),Y(X.__webglFramebuffer,C,Jt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,tt.__webglTexture),bt(pt,S),S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)Y(X.__webglFramebuffer[xt],C,S,i.COLOR_ATTACHMENT0,pt,xt);else Y(X.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,pt,0);m(S)&&p(pt),e.unbindTexture()}C.depthBuffer&&Et(C)}function kt(C){const S=C.textures;for(let X=0,tt=S.length;X<tt;X++){const st=S[X];if(m(st)){const et=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ct=n.get(st).__webglTexture;e.bindTexture(et,Ct),p(et),e.unbindTexture()}}}const Rt=[],N=[];function ae(C){if(C.samples>0){if(qt(C)===!1){const S=C.textures,X=C.width,tt=C.height;let st=i.COLOR_BUFFER_BIT;const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(C),pt=S.length>1;if(pt)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[xt]);const Jt=n.get(S[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,X,tt,0,0,X,tt,st,i.NEAREST),l===!0&&(Rt.length=0,N.length=0,Rt.push(i.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Rt.push(et),N.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[xt]);const Jt=n.get(S[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Qt(C){return Math.min(s.maxSamples,C.samples)}function qt(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pt(C){const S=a.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function ne(C,S){const X=C.colorSpace,tt=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==di&&X!==Nn&&(ge.getTransfer(X)===ye?(tt!==bn||st!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function Dt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=M,this.setTexture2D=V,this.setTexture2DArray=q,this.setTexture3D=w,this.setTextureCube=Q,this.rebindTextures=vt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=qt}function y0(i,t){function e(n,s=Nn){let r;const a=ge.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===So)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.BYTE;if(n===vc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===yo)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Hs)return i.HALF_FLOAT;if(n===xc)return i.ALPHA;if(n===Mc)return i.RGB;if(n===bn)return i.RGBA;if(n===yc)return i.LUMINANCE;if(n===Sc)return i.LUMINANCE_ALPHA;if(n===ss)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===Fr)return i.RED;if(n===Eo)return i.RED_INTEGER;if(n===bc)return i.RG;if(n===wo)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===Mr||n===yr||n===Sr||n===br)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===ka||n===Ha||n===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Wa)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qa||n===Ya||n===Ka||n===$a||n===Za||n===Ja||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Za)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===to)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===no)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===io)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===so)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ro)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Er||n===ao||n===oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Er)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===lo||n===co||n===uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Er)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class S0 extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ce extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const b0={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const E0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class T0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new On({vertexShader:E0,fragmentShader:w0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class A0 extends ps{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const _=new T0,m=e.getContextAttributes();let p=null,x=null;const y=[],b=[],F=new Ot;let P=null;const A=new un;A.layers.enable(1),A.viewport=new Le;const R=new un;R.layers.enable(2),R.viewport=new Le;const Z=[A,R],v=new S0;v.layers.enable(1),v.layers.enable(2);let M=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let Y=y[it];return Y===void 0&&(Y=new pa,y[it]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(it){let Y=y[it];return Y===void 0&&(Y=new pa,y[it]=Y),Y.getGripSpace()},this.getHand=function(it){let Y=y[it];return Y===void 0&&(Y=new pa,y[it]=Y),Y.getHandSpace()};function U(it){const Y=b.indexOf(it.inputSource);if(Y===-1)return;const rt=y[Y];rt!==void 0&&(rt.update(it.inputSource,it.frame,c||a),rt.dispatchEvent({type:it.type,data:it.inputSource}))}function V(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",q);for(let it=0;it<y.length;it++){const Y=b[it];Y!==null&&(b[it]=null,y[it].disconnect(Y))}M=null,O=null,_.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,x=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",V),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){const Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Di(f.framebufferWidth,f.framebufferHeight,{format:bn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,rt=null,ot=null;m.depth&&(ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=m.stencil?hs:ss,rt=m.stencil?us:Pi);const Et={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Di(d.textureWidth,d.textureHeight,{format:bn,type:$n,depthTexture:new kc(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(it){for(let Y=0;Y<it.removed.length;Y++){const rt=it.removed[Y],ot=b.indexOf(rt);ot>=0&&(b[ot]=null,y[ot].disconnect(rt))}for(let Y=0;Y<it.added.length;Y++){const rt=it.added[Y];let ot=b.indexOf(rt);if(ot===-1){for(let vt=0;vt<y.length;vt++)if(vt>=b.length){b.push(rt),ot=vt;break}else if(b[vt]===null){b[vt]=rt,ot=vt;break}if(ot===-1)break}const Et=y[ot];Et&&Et.connect(rt)}}const w=new B,Q=new B;function k(it,Y,rt){w.setFromMatrixPosition(Y.matrixWorld),Q.setFromMatrixPosition(rt.matrixWorld);const ot=w.distanceTo(Q),Et=Y.projectionMatrix.elements,vt=rt.projectionMatrix.elements,Tt=Et[14]/(Et[10]-1),kt=Et[14]/(Et[10]+1),Rt=(Et[9]+1)/Et[5],N=(Et[9]-1)/Et[5],ae=(Et[8]-1)/Et[0],Qt=(vt[8]+1)/vt[0],qt=Tt*ae,Pt=Tt*Qt,ne=ot/(-ae+Qt),Dt=ne*-ae;if(Y.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Dt),it.translateZ(ne),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Et[10]===-1)it.projectionMatrix.copy(Y.projectionMatrix),it.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const C=Tt+ne,S=kt+ne,X=qt-Dt,tt=Pt+(ot-Dt),st=Rt*kt/S*C,et=N*kt/S*C;it.projectionMatrix.makePerspective(X,tt,st,et,C,S),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function ct(it,Y){Y===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(Y.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let Y=it.near,rt=it.far;_.texture!==null&&(_.depthNear>0&&(Y=_.depthNear),_.depthFar>0&&(rt=_.depthFar)),v.near=R.near=A.near=Y,v.far=R.far=A.far=rt,(M!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),M=v.near,O=v.far);const ot=it.parent,Et=v.cameras;ct(v,ot);for(let vt=0;vt<Et.length;vt++)ct(Et[vt],ot);Et.length===2?k(v,A,R):v.projectionMatrix.copy(A.projectionMatrix),yt(it,v,ot)};function yt(it,Y,rt){rt===null?it.matrix.copy(Y.matrixWorld):(it.matrix.copy(rt.matrixWorld),it.matrix.invert(),it.matrix.multiply(Y.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(Y.projectionMatrix),it.projectionMatrixInverse.copy(Y.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=zs*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(it){l=it,d!==null&&(d.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let bt=null;function Gt(it,Y){if(u=Y.getViewerPose(c||a),g=Y,u!==null){const rt=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ot=!1;rt.length!==v.cameras.length&&(v.cameras.length=0,ot=!0);for(let vt=0;vt<rt.length;vt++){const Tt=rt[vt];let kt=null;if(f!==null)kt=f.getViewport(Tt);else{const N=h.getViewSubImage(d,Tt);kt=N.viewport,vt===0&&(t.setRenderTargetTextures(x,N.colorTexture,d.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(x))}let Rt=Z[vt];Rt===void 0&&(Rt=new un,Rt.layers.enable(vt),Rt.viewport=new Le,Z[vt]=Rt),Rt.matrix.fromArray(Tt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Tt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(kt.x,kt.y,kt.width,kt.height),vt===0&&(v.matrix.copy(Rt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ot===!0&&v.cameras.push(Rt)}const Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){const vt=h.getDepthInformation(rt[0]);vt&&vt.isValid&&vt.texture&&_.init(t,vt,s.renderState)}}for(let rt=0;rt<y.length;rt++){const ot=b[rt],Et=y[rt];ot!==null&&Et!==void 0&&Et.update(ot,Y,c||a)}bt&&bt(it,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const re=new zc;re.setAnimationLoop(Gt),this.setAnimationLoop=function(it){bt=it},this.dispose=function(){}}}const bi=new Pn,R0=new xe;function C0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Nc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,b=x.envMapRotation;y&&(m.envMap.value=y,bi.copy(b),bi.x*=-1,bi.y*=-1,bi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),m.envMapRotation.value.setFromMatrix4(R0.makeRotationFromEuler(bi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L0(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const b=y.program;n.uniformBlockBinding(x,b)}function c(x,y){let b=s[x.id];b===void 0&&(g(x),b=u(x),s[x.id]=b,x.addEventListener("dispose",m));const F=y.program;n.updateUBOMapping(x,F);const P=t.render.frame;r[x.id]!==P&&(d(x),r[x.id]=P)}function u(x){const y=h();x.__bindingPointIndex=y;const b=i.createBuffer(),F=x.__size,P=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,F,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=s[x.id],b=x.uniforms,F=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let P=0,A=b.length;P<A;P++){const R=Array.isArray(b[P])?b[P]:[b[P]];for(let Z=0,v=R.length;Z<v;Z++){const M=R[Z];if(f(M,P,Z,F)===!0){const O=M.__offset,U=Array.isArray(M.value)?M.value:[M.value];let V=0;for(let q=0;q<U.length;q++){const w=U[q],Q=_(w);typeof w=="number"||typeof w=="boolean"?(M.__data[0]=w,i.bufferSubData(i.UNIFORM_BUFFER,O+V,M.__data)):w.isMatrix3?(M.__data[0]=w.elements[0],M.__data[1]=w.elements[1],M.__data[2]=w.elements[2],M.__data[3]=0,M.__data[4]=w.elements[3],M.__data[5]=w.elements[4],M.__data[6]=w.elements[5],M.__data[7]=0,M.__data[8]=w.elements[6],M.__data[9]=w.elements[7],M.__data[10]=w.elements[8],M.__data[11]=0):(w.toArray(M.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,y,b,F){const P=x.value,A=y+"_"+b;if(F[A]===void 0)return typeof P=="number"||typeof P=="boolean"?F[A]=P:F[A]=P.clone(),!0;{const R=F[A];if(typeof P=="number"||typeof P=="boolean"){if(R!==P)return F[A]=P,!0}else if(R.equals(P)===!1)return R.copy(P),!0}return!1}function g(x){const y=x.uniforms;let b=0;const F=16;for(let A=0,R=y.length;A<R;A++){const Z=Array.isArray(y[A])?y[A]:[y[A]];for(let v=0,M=Z.length;v<M;v++){const O=Z[v],U=Array.isArray(O.value)?O.value:[O.value];for(let V=0,q=U.length;V<q;V++){const w=U[V],Q=_(w),k=b%F,ct=k%Q.boundary,yt=k+ct;b+=ct,yt!==0&&F-yt<Q.storage&&(b+=F-yt),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=b,b+=Q.storage}}}const P=b%F;return P>0&&(b+=F-P),x.__size=b,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class P0{constructor(t={}){const{canvas:e=gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=li,this.toneMappingExposure=1;const y=this;let b=!1,F=0,P=0,A=null,R=-1,Z=null;const v=new Le,M=new Le;let O=null;const U=new ee(0);let V=0,q=e.width,w=e.height,Q=1,k=null,ct=null;const yt=new Le(0,0,q,w),bt=new Le(0,0,q,w);let Gt=!1;const re=new Lo;let it=!1,Y=!1;const rt=new xe,ot=new xe,Et=new B,vt=new Le,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function Rt(){return A===null?Q:1}let N=n;function ae(E,G){return e.getContext(E,G)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mo}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",gt,!1),N===null){const G="webgl2";if(N=ae(G,E),N===null)throw ae(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Qt,qt,Pt,ne,Dt,C,S,X,tt,st,et,Ct,pt,xt,Jt,ut,ft,Ut,Nt,_t,Yt,Ht,Vt,z;function mt(){Qt=new Fp(N),Qt.init(),Ht=new y0(N,Qt),qt=new Lp(N,Qt,t,Ht),Pt=new _0(N),qt.reverseDepthBuffer&&Pt.buffers.depth.setReversed(!0),ne=new Bp(N),Dt=new i0,C=new M0(N,Qt,Pt,Dt,qt,Ht,ne),S=new Dp(y),X=new Np(y),tt=new Xh(N),Vt=new Rp(N,tt),st=new Op(N,tt,ne,Vt),et=new Hp(N,st,tt,ne),Nt=new kp(N,qt,C),ut=new Pp(Dt),Ct=new n0(y,S,X,Qt,qt,Vt,ut),pt=new C0(y,Dt),xt=new r0,Jt=new h0(Qt),Ut=new Ap(y,S,X,Pt,et,d,l),ft=new g0(y,et,qt),z=new L0(N,ne,qt,Pt),_t=new Cp(N,Qt,ne),Yt=new zp(N,Qt,ne),ne.programs=Ct.programs,y.capabilities=qt,y.extensions=Qt,y.properties=Dt,y.renderLists=xt,y.shadowMap=ft,y.state=Pt,y.info=ne}mt();const K=new A0(y,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=Qt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Qt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E!==void 0&&(Q=E,this.setSize(q,w,!1))},this.getSize=function(E){return E.set(q,w)},this.setSize=function(E,G,$=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,w=G,e.width=Math.floor(E*Q),e.height=Math.floor(G*Q),$===!0&&(e.style.width=E+"px",e.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(q*Q,w*Q).floor()},this.setDrawingBufferSize=function(E,G,$){q=E,w=G,Q=$,e.width=Math.floor(E*$),e.height=Math.floor(G*$),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(v)},this.getViewport=function(E){return E.copy(yt)},this.setViewport=function(E,G,$,j){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,G,$,j),Pt.viewport(v.copy(yt).multiplyScalar(Q).round())},this.getScissor=function(E){return E.copy(bt)},this.setScissor=function(E,G,$,j){E.isVector4?bt.set(E.x,E.y,E.z,E.w):bt.set(E,G,$,j),Pt.scissor(M.copy(bt).multiplyScalar(Q).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(E){Pt.setScissorTest(Gt=E)},this.setOpaqueSort=function(E){k=E},this.setTransparentSort=function(E){ct=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(E=!0,G=!0,$=!0){let j=0;if(E){let W=!1;if(A!==null){const dt=A.texture.format;W=dt===To||dt===wo||dt===Eo}if(W){const dt=A.texture.type,wt=dt===$n||dt===Pi||dt===Os||dt===us||dt===So||dt===bo,It=Ut.getClearColor(),Ft=Ut.getClearAlpha(),Wt=It.r,$t=It.g,zt=It.b;wt?(f[0]=Wt,f[1]=$t,f[2]=zt,f[3]=Ft,N.clearBufferuiv(N.COLOR,0,f)):(g[0]=Wt,g[1]=$t,g[2]=zt,g[3]=Ft,N.clearBufferiv(N.COLOR,0,g))}else j|=N.COLOR_BUFFER_BIT}G&&(j|=N.DEPTH_BUFFER_BIT,N.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),$&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),xt.dispose(),Jt.dispose(),Dt.dispose(),S.dispose(),X.dispose(),et.dispose(),Vt.dispose(),z.dispose(),Ct.dispose(),K.dispose(),K.removeEventListener("sessionstart",me),K.removeEventListener("sessionend",L),rn.stop()};function nt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const E=ne.autoReset,G=ft.enabled,$=ft.autoUpdate,j=ft.needsUpdate,W=ft.type;mt(),ne.autoReset=E,ft.enabled=G,ft.autoUpdate=$,ft.needsUpdate=j,ft.type=W}function gt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Kt(E){const G=E.target;G.removeEventListener("dispose",Kt),he(G)}function he(E){ve(E),Dt.remove(E)}function ve(E){const G=Dt.get(E).programs;G!==void 0&&(G.forEach(function($){Ct.releaseProgram($)}),E.isShaderMaterial&&Ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,$,j,W,dt){G===null&&(G=Tt);const wt=W.isMesh&&W.matrixWorld.determinant()<0,It=gi(E,G,$,j,W);Pt.setMaterial(j,wt);let Ft=$.index,Wt=1;if(j.wireframe===!0){if(Ft=st.getWireframeAttribute($),Ft===void 0)return;Wt=2}const $t=$.drawRange,zt=$.attributes.position;let oe=$t.start*Wt,_e=($t.start+$t.count)*Wt;dt!==null&&(oe=Math.max(oe,dt.start*Wt),_e=Math.min(_e,(dt.start+dt.count)*Wt)),Ft!==null?(oe=Math.max(oe,0),_e=Math.min(_e,Ft.count)):zt!=null&&(oe=Math.max(oe,0),_e=Math.min(_e,zt.count));const Se=_e-oe;if(Se<0||Se===1/0)return;Vt.setup(W,j,It,$,Ft);let We,de=_t;if(Ft!==null&&(We=tt.get(Ft),de=Yt,de.setIndex(We)),W.isMesh)j.wireframe===!0?(Pt.setLineWidth(j.wireframeLinewidth*Rt()),de.setMode(N.LINES)):de.setMode(N.TRIANGLES);else if(W.isLine){let Bt=j.linewidth;Bt===void 0&&(Bt=1),Pt.setLineWidth(Bt*Rt()),W.isLineSegments?de.setMode(N.LINES):W.isLineLoop?de.setMode(N.LINE_LOOP):de.setMode(N.LINE_STRIP)}else W.isPoints?de.setMode(N.POINTS):W.isSprite&&de.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)de.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))de.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Bt=W._multiDrawStarts,Ue=W._multiDrawCounts,fe=W._multiDrawCount,an=Ft?tt.get(Ft).bytesPerElement:1,Bn=Dt.get(j).currentProgram.getUniforms();for(let Xe=0;Xe<fe;Xe++)Bn.setValue(N,"_gl_DrawID",Xe),de.render(Bt[Xe]/an,Ue[Xe])}else if(W.isInstancedMesh)de.renderInstances(oe,Se,W.count);else if($.isInstancedBufferGeometry){const Bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ue=Math.min($.instanceCount,Bt);de.renderInstances(oe,Se,Ue)}else de.render(oe,Se)};function te(E,G,$){E.transparent===!0&&E.side===Cn&&E.forceSinglePass===!1?(E.side=nn,E.needsUpdate=!0,pi(E,G,$),E.side=ci,E.needsUpdate=!0,pi(E,G,$),E.side=Cn):pi(E,G,$)}this.compile=function(E,G,$=null){$===null&&($=E),m=Jt.get($),m.init(G),x.push(m),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),E!==$&&E.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();const j=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const dt=W.material;if(dt)if(Array.isArray(dt))for(let wt=0;wt<dt.length;wt++){const It=dt[wt];te(It,$,W),j.add(It)}else te(dt,$,W),j.add(dt)}),x.pop(),m=null,j},this.compileAsync=function(E,G,$=null){const j=this.compile(E,G,$);return new Promise(W=>{function dt(){if(j.forEach(function(wt){Dt.get(wt).currentProgram.isReady()&&j.delete(wt)}),j.size===0){W(E);return}setTimeout(dt,10)}Qt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let we=null;function Be(E){we&&we(E)}function me(){rn.stop()}function L(){rn.start()}const rn=new zc;rn.setAnimationLoop(Be),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(E){we=E,K.setAnimationLoop(E),E===null?rn.stop():rn.start()},K.addEventListener("sessionstart",me),K.addEventListener("sessionend",L),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(G),G=K.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,G,A),m=Jt.get(E,x.length),m.init(G),x.push(m),ot.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),re.setFromProjectionMatrix(ot),Y=this.localClippingEnabled,it=ut.init(this.clippingPlanes,Y),_=xt.get(E,p.length),_.init(),p.push(_),K.enabled===!0&&K.isPresenting===!0){const dt=y.xr.getDepthSensingMesh();dt!==null&&xn(dt,G,-1/0,y.sortObjects)}xn(E,G,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(k,ct),kt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,kt&&Ut.addToRenderList(_,E),this.info.render.frame++,it===!0&&ut.beginShadows();const $=m.state.shadowsArray;ft.render($,E,G),it===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=_.opaque,W=_.transmissive;if(m.setupLights(),G.isArrayCamera){const dt=G.cameras;if(W.length>0)for(let wt=0,It=dt.length;wt<It;wt++){const Ft=dt[wt];Ni(j,W,E,Ft)}kt&&Ut.render(E);for(let wt=0,It=dt.length;wt<It;wt++){const Ft=dt[wt];Ui(_,E,Ft,Ft.viewport)}}else W.length>0&&Ni(j,W,E,G),kt&&Ut.render(E),Ui(_,E,G);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(y,E,G),Vt.resetDefaultState(),R=-1,Z=null,x.pop(),x.length>0?(m=x[x.length-1],it===!0&&ut.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function xn(E,G,$,j){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||re.intersectsSprite(E)){j&&vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ot);const wt=et.update(E),It=E.material;It.visible&&_.push(E,wt,It,$,vt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||re.intersectsObject(E))){const wt=et.update(E),It=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),vt.copy(E.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),vt.copy(wt.boundingSphere.center)),vt.applyMatrix4(E.matrixWorld).applyMatrix4(ot)),Array.isArray(It)){const Ft=wt.groups;for(let Wt=0,$t=Ft.length;Wt<$t;Wt++){const zt=Ft[Wt],oe=It[zt.materialIndex];oe&&oe.visible&&_.push(E,wt,oe,$,vt.z,zt)}}else It.visible&&_.push(E,wt,It,$,vt.z,null)}}const dt=E.children;for(let wt=0,It=dt.length;wt<It;wt++)xn(dt[wt],G,$,j)}function Ui(E,G,$,j){const W=E.opaque,dt=E.transmissive,wt=E.transparent;m.setupLightsView($),it===!0&&ut.setGlobalState(y.clippingPlanes,$),j&&Pt.viewport(v.copy(j)),W.length>0&&Qe(W,G,$),dt.length>0&&Qe(dt,G,$),wt.length>0&&Qe(wt,G,$),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Ni(E,G,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Di(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Hs:$n,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const dt=m.state.transmissionRenderTarget[j.id],wt=j.viewport||v;dt.setSize(wt.z,wt.w);const It=y.getRenderTarget();y.setRenderTarget(dt),y.getClearColor(U),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),kt&&Ut.render($);const Ft=y.toneMapping;y.toneMapping=li;const Wt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),it===!0&&ut.setGlobalState(y.clippingPlanes,j),Qe(E,$,j),C.updateMultisampleRenderTarget(dt),C.updateRenderTargetMipmap(dt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let zt=0,oe=G.length;zt<oe;zt++){const _e=G[zt],Se=_e.object,We=_e.geometry,de=_e.material,Bt=_e.group;if(de.side===Cn&&Se.layers.test(j.layers)){const Ue=de.side;de.side=nn,de.needsUpdate=!0,vs(Se,$,j,We,de,Bt),de.side=Ue,de.needsUpdate=!0,$t=!0}}$t===!0&&(C.updateMultisampleRenderTarget(dt),C.updateRenderTargetMipmap(dt))}y.setRenderTarget(It),y.setClearColor(U,V),Wt!==void 0&&(j.viewport=Wt),y.toneMapping=Ft}function Qe(E,G,$){const j=G.isScene===!0?G.overrideMaterial:null;for(let W=0,dt=E.length;W<dt;W++){const wt=E[W],It=wt.object,Ft=wt.geometry,Wt=j===null?wt.material:j,$t=wt.group;It.layers.test($.layers)&&vs(It,G,$,Ft,Wt,$t)}}function vs(E,G,$,j,W,dt){E.onBeforeRender(y,G,$,j,W,dt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(y,G,$,j,E,dt),W.transparent===!0&&W.side===Cn&&W.forceSinglePass===!1?(W.side=nn,W.needsUpdate=!0,y.renderBufferDirect($,G,j,W,E,dt),W.side=ci,W.needsUpdate=!0,y.renderBufferDirect($,G,j,W,E,dt),W.side=Cn):y.renderBufferDirect($,G,j,W,E,dt),E.onAfterRender(y,G,$,j,W,dt)}function pi(E,G,$){G.isScene!==!0&&(G=Tt);const j=Dt.get(E),W=m.state.lights,dt=m.state.shadowsArray,wt=W.state.version,It=Ct.getParameters(E,W.state,dt,G,$),Ft=Ct.getProgramCacheKey(It);let Wt=j.programs;j.environment=E.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(E.isMeshStandardMaterial?X:S).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",Kt),Wt=new Map,j.programs=Wt);let $t=Wt.get(Ft);if($t!==void 0){if(j.currentProgram===$t&&j.lightsStateVersion===wt)return mi(E,It),$t}else It.uniforms=Ct.getUniforms(E),E.onBeforeCompile(It,y),$t=Ct.acquireProgram(It,Ft),Wt.set(Ft,$t),j.uniforms=It.uniforms;const zt=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=ut.uniform),mi(E,It),j.needsLights=Fi(E),j.lightsStateVersion=wt,j.needsLights&&(zt.ambientLightColor.value=W.state.ambient,zt.lightProbe.value=W.state.probe,zt.directionalLights.value=W.state.directional,zt.directionalLightShadows.value=W.state.directionalShadow,zt.spotLights.value=W.state.spot,zt.spotLightShadows.value=W.state.spotShadow,zt.rectAreaLights.value=W.state.rectArea,zt.ltc_1.value=W.state.rectAreaLTC1,zt.ltc_2.value=W.state.rectAreaLTC2,zt.pointLights.value=W.state.point,zt.pointLightShadows.value=W.state.pointShadow,zt.hemisphereLights.value=W.state.hemi,zt.directionalShadowMap.value=W.state.directionalShadowMap,zt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,zt.spotShadowMap.value=W.state.spotShadowMap,zt.spotLightMatrix.value=W.state.spotLightMatrix,zt.spotLightMap.value=W.state.spotLightMap,zt.pointShadowMap.value=W.state.pointShadowMap,zt.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=$t,j.uniformsList=null,$t}function Zn(E){if(E.uniformsList===null){const G=E.currentProgram.getUniforms();E.uniformsList=Tr.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function mi(E,G){const $=Dt.get(E);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function gi(E,G,$,j,W){G.isScene!==!0&&(G=Tt),C.resetTextureUnits();const dt=G.fog,wt=j.isMeshStandardMaterial?G.environment:null,It=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:di,Ft=(j.isMeshStandardMaterial?X:S).get(j.envMap||wt),Wt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,$t=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),zt=!!$.morphAttributes.position,oe=!!$.morphAttributes.normal,_e=!!$.morphAttributes.color;let Se=li;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Se=y.toneMapping);const We=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,de=We!==void 0?We.length:0,Bt=Dt.get(j),Ue=m.state.lights;if(it===!0&&(Y===!0||E!==Z)){const Ke=E===Z&&j.id===R;ut.setState(j,E,Ke)}let fe=!1;j.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Ue.state.version||Bt.outputColorSpace!==It||W.isBatchedMesh&&Bt.batching===!1||!W.isBatchedMesh&&Bt.batching===!0||W.isBatchedMesh&&Bt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Bt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Bt.instancing===!1||!W.isInstancedMesh&&Bt.instancing===!0||W.isSkinnedMesh&&Bt.skinning===!1||!W.isSkinnedMesh&&Bt.skinning===!0||W.isInstancedMesh&&Bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Bt.instancingMorph===!1&&W.morphTexture!==null||Bt.envMap!==Ft||j.fog===!0&&Bt.fog!==dt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ut.numPlanes||Bt.numIntersection!==ut.numIntersection)||Bt.vertexAlphas!==Wt||Bt.vertexTangents!==$t||Bt.morphTargets!==zt||Bt.morphNormals!==oe||Bt.morphColors!==_e||Bt.toneMapping!==Se||Bt.morphTargetsCount!==de)&&(fe=!0):(fe=!0,Bt.__version=j.version);let an=Bt.currentProgram;fe===!0&&(an=pi(j,G,W));let Bn=!1,Xe=!1,vi=!1;const be=an.getUniforms(),En=Bt.uniforms;if(Pt.useProgram(an.program)&&(Bn=!0,Xe=!0,vi=!0),j.id!==R&&(R=j.id,Xe=!0),Bn||Z!==E){qt.reverseDepthBuffer?(rt.copy(E.projectionMatrix),_h(rt),xh(rt),be.setValue(N,"projectionMatrix",rt)):be.setValue(N,"projectionMatrix",E.projectionMatrix),be.setValue(N,"viewMatrix",E.matrixWorldInverse);const Ke=be.map.cameraPosition;Ke!==void 0&&Ke.setValue(N,Et.setFromMatrixPosition(E.matrixWorld)),qt.logarithmicDepthBuffer&&be.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&be.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,Xe=!0,vi=!0)}if(W.isSkinnedMesh){be.setOptional(N,W,"bindMatrix"),be.setOptional(N,W,"bindMatrixInverse");const Ke=W.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),be.setValue(N,"boneTexture",Ke.boneTexture,C))}W.isBatchedMesh&&(be.setOptional(N,W,"batchingTexture"),be.setValue(N,"batchingTexture",W._matricesTexture,C),be.setOptional(N,W,"batchingIdTexture"),be.setValue(N,"batchingIdTexture",W._indirectTexture,C),be.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&be.setValue(N,"batchingColorTexture",W._colorsTexture,C));const _s=$.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&Nt.update(W,$,an),(Xe||Bt.receiveShadow!==W.receiveShadow)&&(Bt.receiveShadow=W.receiveShadow,be.setValue(N,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(En.envMap.value=Ft,En.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(En.envMapIntensity.value=G.environmentIntensity),Xe&&(be.setValue(N,"toneMappingExposure",y.toneMappingExposure),Bt.needsLights&&Br(En,vi),dt&&j.fog===!0&&pt.refreshFogUniforms(En,dt),pt.refreshMaterialUniforms(En,j,Q,w,m.state.transmissionRenderTarget[E.id]),Tr.upload(N,Zn(Bt),En,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Tr.upload(N,Zn(Bt),En,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&be.setValue(N,"center",W.center),be.setValue(N,"modelViewMatrix",W.modelViewMatrix),be.setValue(N,"normalMatrix",W.normalMatrix),be.setValue(N,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Ke=j.uniformsGroups;for(let xs=0,Ms=Ke.length;xs<Ms;xs++){const qs=Ke[xs];z.update(qs,an),z.bind(qs,an)}}return an}function Br(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Fi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,G,$){Dt.get(E.texture).__webglTexture=G,Dt.get(E.depthTexture).__webglTexture=$;const j=Dt.get(E);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=$===void 0,j.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,G){const $=Dt.get(E);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,$=0){A=E,F=G,P=$;let j=!0,W=null,dt=!1,wt=!1;if(E){const Ft=Dt.get(E);if(Ft.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(Ft.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Ft.__hasExternalTextures)C.rebindTextures(E,Dt.get(E.texture).__webglTexture,Dt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const zt=E.depthTexture;if(Ft.__boundDepthTexture!==zt){if(zt!==null&&Dt.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Wt=E.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(wt=!0);const $t=Dt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($t[G])?W=$t[G][$]:W=$t[G],dt=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?W=Dt.get(E).__webglMultisampledFramebuffer:Array.isArray($t)?W=$t[$]:W=$t,v.copy(E.viewport),M.copy(E.scissor),O=E.scissorTest}else v.copy(yt).multiplyScalar(Q).floor(),M.copy(bt).multiplyScalar(Q).floor(),O=Gt;if(Pt.bindFramebuffer(N.FRAMEBUFFER,W)&&j&&Pt.drawBuffers(E,W),Pt.viewport(v),Pt.scissor(M),Pt.setScissorTest(O),dt){const Ft=Dt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ft.__webglTexture,$)}else if(wt){const Ft=Dt.get(E.texture),Wt=G||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.__webglTexture,$||0,Wt)}R=-1},this.readRenderTargetPixels=function(E,G,$,j,W,dt,wt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(It=It[wt]),It){Pt.bindFramebuffer(N.FRAMEBUFFER,It);try{const Ft=E.texture,Wt=Ft.format,$t=Ft.type;if(!qt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-j&&$>=0&&$<=E.height-W&&N.readPixels(G,$,j,W,Ht.convert(Wt),Ht.convert($t),dt)}finally{const Ft=A!==null?Dt.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(N.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,G,$,j,W,dt,wt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(It=It[wt]),It){const Ft=E.texture,Wt=Ft.format,$t=Ft.type;if(!qt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=E.width-j&&$>=0&&$<=E.height-W){Pt.bindFramebuffer(N.FRAMEBUFFER,It);const zt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,zt),N.bufferData(N.PIXEL_PACK_BUFFER,dt.byteLength,N.STREAM_READ),N.readPixels(G,$,j,W,Ht.convert(Wt),Ht.convert($t),0);const oe=A!==null?Dt.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(N.FRAMEBUFFER,oe);const _e=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await vh(N,_e,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,zt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,dt),N.deleteBuffer(zt),N.deleteSync(_e),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,G=null,$=0){E.isTexture!==!0&&(wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1]);const j=Math.pow(2,-$),W=Math.floor(E.image.width*j),dt=Math.floor(E.image.height*j),wt=G!==null?G.x:0,It=G!==null?G.y:0;C.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,wt,It,W,dt),Pt.unbindTexture()},this.copyTextureToTexture=function(E,G,$=null,j=null,W=0){E.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,E=arguments[1],G=arguments[2],W=arguments[3]||0,$=null);let dt,wt,It,Ft,Wt,$t;$!==null?(dt=$.max.x-$.min.x,wt=$.max.y-$.min.y,It=$.min.x,Ft=$.min.y):(dt=E.image.width,wt=E.image.height,It=0,Ft=0),j!==null?(Wt=j.x,$t=j.y):(Wt=0,$t=0);const zt=Ht.convert(G.format),oe=Ht.convert(G.type);C.setTexture2D(G,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);const _e=N.getParameter(N.UNPACK_ROW_LENGTH),Se=N.getParameter(N.UNPACK_IMAGE_HEIGHT),We=N.getParameter(N.UNPACK_SKIP_PIXELS),de=N.getParameter(N.UNPACK_SKIP_ROWS),Bt=N.getParameter(N.UNPACK_SKIP_IMAGES),Ue=E.isCompressedTexture?E.mipmaps[W]:E.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,Ue.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ue.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,It),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ft),E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,W,Wt,$t,dt,wt,zt,oe,Ue.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,W,Wt,$t,Ue.width,Ue.height,zt,Ue.data):N.texSubImage2D(N.TEXTURE_2D,W,Wt,$t,dt,wt,zt,oe,Ue),N.pixelStorei(N.UNPACK_ROW_LENGTH,_e),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Se),N.pixelStorei(N.UNPACK_SKIP_PIXELS,We),N.pixelStorei(N.UNPACK_SKIP_ROWS,de),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bt),W===0&&G.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),Pt.unbindTexture()},this.copyTextureToTexture3D=function(E,G,$=null,j=null,W=0){E.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,j=arguments[1]||null,E=arguments[2],G=arguments[3],W=arguments[4]||0);let dt,wt,It,Ft,Wt,$t,zt,oe,_e;const Se=E.isCompressedTexture?E.mipmaps[W]:E.image;$!==null?(dt=$.max.x-$.min.x,wt=$.max.y-$.min.y,It=$.max.z-$.min.z,Ft=$.min.x,Wt=$.min.y,$t=$.min.z):(dt=Se.width,wt=Se.height,It=Se.depth,Ft=0,Wt=0,$t=0),j!==null?(zt=j.x,oe=j.y,_e=j.z):(zt=0,oe=0,_e=0);const We=Ht.convert(G.format),de=Ht.convert(G.type);let Bt;if(G.isData3DTexture)C.setTexture3D(G,0),Bt=N.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)C.setTexture2DArray(G,0),Bt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);const Ue=N.getParameter(N.UNPACK_ROW_LENGTH),fe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),an=N.getParameter(N.UNPACK_SKIP_PIXELS),Bn=N.getParameter(N.UNPACK_SKIP_ROWS),Xe=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Se.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Se.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),N.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,$t),E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Bt,W,zt,oe,_e,dt,wt,It,We,de,Se.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Bt,W,zt,oe,_e,dt,wt,It,We,Se.data):N.texSubImage3D(Bt,W,zt,oe,_e,dt,wt,It,We,de,Se),N.pixelStorei(N.UNPACK_ROW_LENGTH,Ue),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,an),N.pixelStorei(N.UNPACK_SKIP_ROWS,Bn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xe),W===0&&G.generateMipmaps&&N.generateMipmap(Bt),Pt.unbindTexture()},this.initRenderTarget=function(E){Dt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),Pt.unbindTexture()},this.resetState=function(){F=0,P=0,A=null,Pt.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Ao?"display-p3":"srgb",e.unpackColorSpace=ge.workingColorSpace===Or?"display-p3":"srgb"}}class Do{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ee(t),this.density=e}clone(){return new Do(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xc extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class qc extends je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=hn,u=hn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fo extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ji=new xe,Fl=new xe,mr=[],Ol=new Ii,D0=new xe,Rs=new ce,Cs=new Gs;class I0 extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,D0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Ol.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(Ol)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Cs.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),Fl.multiplyMatrices(n,Ji),Rs.matrixWorld=Fl,Rs.raycast(t,mr);for(let a=0,o=mr.length;a<o;a++){const l=mr[a];l.instanceId=r,l.object=this,e.push(l)}mr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qc(new Float32Array(s*this.count),s,this.count,Fr,Fn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class zn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ot:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new B,s=[],r=[],a=[],o=new B,l=new xe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ge(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ge(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Io extends zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class U0 extends Io{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Uo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const gr=new B,ma=new Uo,ga=new Uo,va=new Uo;class N0 extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(gr.subVectors(s[0],s[1]).add(s[0]),c=gr);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(gr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ma.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,m),ga.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,m),va.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(ma.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ga.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),va.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ma.calc(l),ga.calc(l),va.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function F0(i,t){const e=1-i;return e*e*t}function O0(i,t){return 2*(1-i)*i*t}function z0(i,t){return i*i*t}function Ns(i,t,e,n){return F0(i,t)+O0(i,e)+z0(i,n)}function B0(i,t){const e=1-i;return e*e*e*t}function k0(i,t){const e=1-i;return 3*e*e*i*t}function H0(i,t){return 3*(1-i)*i*i*t}function G0(i,t){return i*i*i*t}function Fs(i,t,e,n,s){return B0(i,t)+k0(i,e)+H0(i,n)+G0(i,s)}class Yc extends zn{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fs(t,s.x,r.x,a.x,o.x),Fs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class V0 extends zn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fs(t,s.x,r.x,a.x,o.x),Fs(t,s.y,r.y,a.y,o.y),Fs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Kc extends zn{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class W0 extends zn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $c extends zn{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class X0 extends zn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y),Ns(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zc extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(zl(o,l.x,c.x,u.x,h.x),zl(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}}var Bl=Object.freeze({__proto__:null,ArcCurve:U0,CatmullRomCurve3:N0,CubicBezierCurve:Yc,CubicBezierCurve3:V0,EllipseCurve:Io,LineCurve:Kc,LineCurve3:W0,QuadraticBezierCurve:$c,QuadraticBezierCurve3:X0,SplineCurve:Zc});class q0 extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Bl[s.type]().fromJSON(s))}return this}}class Y0 extends q0{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Kc(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new $c(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Yc(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s),new Ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Zc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Io(t,e,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class No extends sn{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ge(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/e,h=new B,d=new Ot,f=new B,g=new B,_=new B;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){const y=n+x*u*s,b=Math.sin(y),F=Math.cos(y);for(let P=0;P<=t.length-1;P++){h.x=t[P].x*b,h.y=t[P].y,h.z=t[P].x*F,a.push(h.x,h.y,h.z),d.x=x/e,d.y=P/(t.length-1),o.push(d.x,d.y);const A=l[3*P+0]*b,R=l[3*P+1],Z=l[3*P+0]*F;c.push(A,R,Z)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const b=y+x*t.length,F=b,P=b+t.length,A=b+t.length+1,R=b+1;r.push(F,P,R),r.push(A,R,P)}this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.points,t.segments,t.phiStart,t.phiLength)}}class fs extends No{constructor(t=1,e=1,n=4,s=8){const r=new Y0;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new fs(t.radius,t.length,t.capSegments,t.radialSegments)}}class Fo extends sn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new B,u=new Ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class gn extends sn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2));function x(){const b=new B,F=new B;let P=0;const A=(e-t)/n;for(let R=0;R<=r;R++){const Z=[],v=R/r,M=v*(e-t)+t;for(let O=0;O<=s;O++){const U=O/s,V=U*l+o,q=Math.sin(V),w=Math.cos(V);F.x=M*q,F.y=-v*n+m,F.z=M*w,h.push(F.x,F.y,F.z),b.set(q,A,w).normalize(),d.push(b.x,b.y,b.z),f.push(U,1-v),Z.push(g++)}_.push(Z)}for(let R=0;R<s;R++)for(let Z=0;Z<r;Z++){const v=_[Z][R],M=_[Z+1][R],O=_[Z+1][R+1],U=_[Z][R+1];t>0&&(u.push(v,M,U),P+=3),e>0&&(u.push(M,O,U),P+=3)}c.addGroup(p,P,0),p+=P}function y(b){const F=g,P=new Ot,A=new B;let R=0;const Z=b===!0?t:e,v=b===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;const M=g;for(let O=0;O<=s;O++){const V=O/s*l+o,q=Math.cos(V),w=Math.sin(V);A.x=Z*w,A.y=m*v,A.z=Z*q,h.push(A.x,A.y,A.z),d.push(0,v,0),P.x=q*.5+.5,P.y=w*.5*v+.5,f.push(P.x,P.y),g++}for(let O=0;O<s;O++){const U=F+O,V=M+O;b===!0?u.push(V,V+1,U):u.push(V+1,V,U),R+=3}c.addGroup(p,R,b===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hi extends sn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new B,d=new B,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let b=0;p===0&&a===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let F=0;F<=e;F++){const P=F/e;h.x=-t*Math.cos(s+P*r)*Math.sin(a+y*o),h.y=t*Math.cos(a+y*o),h.z=t*Math.sin(s+P*r)*Math.sin(a+y*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(P+b,1-y),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const y=u[p][x+1],b=u[p][x],F=u[p+1][x],P=u[p+1][x+1];(p!==0||a>0)&&f.push(y,b,P),(p!==n-1||l<Math.PI)&&f.push(b,F,P)}this.setIndex(f),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ks extends sn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new B,h=new B,d=new B;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;a.push(_,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Kn extends Vs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const kl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class K0{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const $0=new K0;class Oo{constructor(t){this.manager=t!==void 0?t:$0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";class Z0 extends Oo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=kl.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Bs("img");function l(){u(),kl.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Jc extends Oo{constructor(t){super(t)}load(t,e,n,s){const r=new je,a=new Z0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class jc extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Qc extends jc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _a=new xe,Hl=new B,Gl=new B;class J0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lo,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hl),Gl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gl),e.updateMatrixWorld(),_a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class j0 extends J0{constructor(){super(new Bc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class po extends jc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new j0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mo);function tu(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new sn;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Vl(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][d]);const g=Vl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Vl(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new Ve(a,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<e;g++){const _=u.getComponent(d,g);o.setComponent(d+h,g,_)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const Ee=B,eu=new Ee(0,1,0),yn=1581101,ii=3622490,ln=856859,Dn=15725558,Ls=14631985,qe=(i,t,e,n,s,r)=>new hi(1,12,8).scale(n,s,r).translate(i,t,e);function Pe(i,t=20,e=0,n=Math.PI*2,s=null){const r=[],a=[],o=n-e>6.28,l=o?t:t+1;i.forEach(([u,h,d,f=0],g)=>{for(let _=0;_<l;_++){const m=e+(n-e)*_/t;if(r.push(h*Math.sin(m),u+(s?s(m):0),f+d*Math.cos(m)),g&&_<t){const p=(g-1)*l+_,x=(g-1)*l+(_+1)%l;a.push(p,x,p+l,x,x+l,p+l)}}});const c=new sn;return c.setAttribute("position",new Te(r,3)),c.setIndex(a),c.computeVertexNormals(),c}function si(i,t,e,n=e){const s=t.clone().sub(i),r=i.clone().lerp(t,.5);return new fs(e,s.length(),3,10).scale(1,1,n/e).applyQuaternion(new fi().setFromUnitVectors(eu,s.normalize())).translate(r.x,r.y,r.z)}function Ei(i,t,e,n){const s=n.map(([a,o])=>{a.deleteAttribute("uv");const l=new ee(o),c=new Ve(new Float32Array(a.attributes.position.count*3),3);for(let u=0;u<c.count;u++)c.setXYZ(u,l.r,l.g,l.b);return a.setAttribute("color",c)}),r=new ce(tu(s),e);return r.name=t,i.add(r),r}function Q0(i){const t=new Ce;t.name="driver";const e=new Kn({vertexColors:!0,roughness:.83}),n=new Kn({vertexColors:!0,roughness:.29,metalness:.09}),s=[[Pe([[.12,.1,.07,-.24],[.2,.155,.112,-.245],[.32,.132,.102,-.27],[.43,.153,.104,-.275],[.522,.194,.108,-.267],[.558,.181,.1,-.264],[.588,.099,.085,-.258],[.59,.05,.05,-.258]]),yn],[Pe([[.36,.143,.111,-.272],[.43,.16,.111,-.275],[.496,.183,.113,-.27]],20),ii],[Pe([[.5,.19,.114,-.27],[.532,.197,.114,-.267],[.556,.186,.106,-.264],[.576,.14,.088,-.261]],20),Dn],[Pe([[.471,.178,.116,-.27],[.492,.187,.116,-.27]],20),Ls],[Pe([[.27,.152,.113,-.257],[.311,.145,.11,-.269]]),ln],[qe(0,.59,-.25,.092,.084,.085),ln],[Pe([[.556,.138,.107,-.258],[.575,.126,.103,-.257],[.605,.102,.093,-.247]]),yn],[si(new Ee(0,.325,-.166),new Ee(0,.51,-.151),.0055),ln],[si(new Ee(0,.509,-.15),new Ee(0,.554,-.152),.004),ii],[Pe([[.6,.106,.096,-.247],[.61,.099,.091,-.247]]),Dn]];for(const x of[-1,1]){const y=new Ee(.101*x,.184,-.213),b=new Ee(.175*x,.321,.113),F=new Ee(.187*x,.135,.48);s.push([si(y,b,.081),yn],[si(b,F,.055,.061),ii],[qe(b.x,.326,.124,.08,.066,.081),ln],[si(new Ee(.175*x,.229,-.16),new Ee(.248*x,.343,.105),.011),Dn],[si(new Ee(.24*x,.299,.12),new Ee(.242*x,.161,.458),.008),Ls],[Pe([[.062,.043,.088],[.072,.053,.1],[.098,.058,.095],[.145,.052,.082],[.192,.048,.048],[.213,.035,.038]],12).rotateX(-.55).translate(F.x,.033,.556),ln],[qe(F.x,.18,.51,.054,.024,.044),Ls],[qe(F.x,.188,.533,.052,.018,.024),Dn],[si(new Ee(.118*x,.362,-.206),new Ee(.135*x,.477,-.195),.006),yn],[si(new Ee(.117*x,.36,-.336),new Ee(.142*x,.489,-.343),.005),yn],[qe(x*.184,.516,-.251,.071,.071,.079),yn],[qe(x*.18,.554,-.253,.065,.037,.074),Dn])}Ei(t,"suit",e,s);const r=new Ce;r.name="helmet",r.position.set(0,.733,-.243),t.add(r);const a=[[-.136,.064,.083,.012],[-.127,.104,.123,.02],[-.087,.122,.152,.027],[-.035,.13,.15,.016],[.036,.133,.149,.004],[.084,.12,.132,.001],[.118,.091,.099,0],[.138,.052,.059,0],[.146,.001,.001,0]];function o(x,y,b,F=()=>0,P=.0018){const A=Math.max(8,Math.ceil((b-y)*10)),R=Pe(x.map(v=>[v,1,1]),A,y,b,F),Z=R.attributes.position;for(let v=0;v<Z.count;v++){const M=Z.getY(v),O=a.findIndex(Q=>Q[0]>=M),U=a[O-1],V=a[O],q=(M-U[0])/(V[0]-U[0]),w=Q=>U[Q]+(V[Q]-U[Q])*q;Z.setXYZ(v,Z.getX(v)*(w(1)+P),M,Z.getZ(v)*(w(2)+P)+w(3))}return R.computeVertexNormals(),R}const l=[[Pe(a,48),Dn],[Pe([[-.146,.067,.088,.012],[-.137,.093,.11,.018],[-.121,.111,.134,.02]],36),ln],[Pe([[-.059,.13,.157,.021],[-.043,.134,.156,.016],[.052,.137,.151,.002],[.064,.132,.147,.002]],32,-1.47,1.47),ln],[o([-.107,-.091,-.077],-.305,.305),ln],[o([-.099,-.095],-.237,.237,void 0,.0035),ii],[o([-.088,-.084],-.244,.244,void 0,.0035),ii],[o([.058,.066,.074],-1.27,1.27,void 0,.003),yn],[Pe([[.042,.136,.154,.002],[.063,.14,.165,.002],[.068,.128,.145,.002]],16,2.14,4.14),ln]];for(const x of[-1,1])l.push([qe(.131*x,.004,.021,.011,.029,.03),ln],[qe(.141*x,.004,.021,.006,.014,.014),ii],[qe(.145*x,.004,.021,.004,.006,.006),Dn],[qe(.057*x,.103,.08,.018,.009,.027),ln],[o([-.065,-.061],x*.8-.112,x*.8+.112),yn],[qe(.05*x,.024,-.135,.02,.007,.012),ln]);Ei(r,"helmetShell",n,l);const c=new Kn({color:16759332,vertexColors:!0,roughness:.32,metalness:.1}),u=x=>.02*Math.cos(2*x),h=[.073,.084,.093,.107,.118,.125,.138,.145];Ei(r,"helmetLivery",c,[[o([-.068,-.057,-.044],1.49,4.793,u),16777215],[o([-.038,-.03],1.49,4.793,u),16777215],[o(h,-.25,.25),16777215],[o(h,Math.PI-.25,Math.PI+.25),16777215],[o([-.118,-.108],-1.12,1.12),16777215]]);const d=Pe([[-.043,.135,.162,.015],[-.026,.139,.166,.012],[.035,.14,.162,.006],[.05,.136,.156,.005]],32,-1.31,1.31),f=new Kn({vertexColors:!0,roughness:.16,metalness:.1}),g=Ei(r,"visor",f,[[d,16777215]]),_=g.geometry.attributes.color,m=g.geometry.attributes.position,p=[1122871,2506329,6721961,2439501].map(x=>new ee(x));for(let x=0;x<_.count;x++){const y=p[Math.floor(x/33)],b=1-.6*Math.abs(m.getX(x))/.14;_.setXYZ(x,y.r*b,y.g*b,y.b*b)}for(const x of[-1,1])Ei(t,"upper"+x,e,[[Pe([[-.14,.033,.031],[0,.068,.068],[.35,.065,.067],[.9,.05,.053],[1.14,.024,.024]],12),yn],[Pe([[.18,.069,.069],[.34,.068,.069]],12),Dn],[Pe([[.39,.067,.068],[.47,.066,.068]],12),Ls]]),Ei(t,"lower"+x,e,[[qe(0,0,0,.056,.195,.056),yn],[Pe([[-.1,.042,.042],[.07,.055,.055],[.35,.052,.052],[1,.035,.035]],12),ii],[Pe([[.29,.055,.055],[.325,.055,.055]],12),yn],[Pe([[.66,.046,.046],[.88,.041,.041]],12),ln],[Pe([[.75,.045,.045],[.8,.044,.044]],12),Dn]]),Ei(t,"glove"+x,e,[[qe(0,0,0,.048,.067,.048),ln],[qe(x*.014,.005,-.018,.04,.05,.036),Dn],[qe(-x*.033,.016,-.024,.024,.04,.022),yn],[qe(0,.046,.007,.041,.022,.038),Ls],...[-.032,-.01,.012,.034].map(y=>[qe(-x*.012,y,.029,.035,.012,.024),ii])]);return t}function nu(i,t){const e=new Ee().fromArray(t.parts.find(h=>h.name==="steer").pivot),n=new Ee().fromArray(t.steer.axis).normalize(),s=Ac.degToRad(t.steer.maxDeg),r=i.getObjectByName("helmet"),a=new Ee,o=new Ee,l=new Ee,c=[-1,1].map(h=>({s:h,shoulder:new Ee(.189*h,.518,-.25),grip:e.y>.36?new Ee(.155*h,.043,-.052):new Ee(.137*h,.192,-.222),glove:i.getObjectByName("glove"+h),upper:i.getObjectByName("upper"+h),lower:i.getObjectByName("lower"+h)}));function u(h,d,f){a.subVectors(f,d),h.position.copy(d),h.scale.y=a.length(),h.quaternion.setFromUnitVectors(eu,a.normalize())}return h=>{r.rotation.set(.045,-h*.23,h*.09,"YXZ");for(const{s:d,shoulder:f,grip:g,glove:_,upper:m,lower:p}of c){_.quaternion.setFromAxisAngle(n,h*s);const x=_.position.copy(g).applyQuaternion(_.quaternion).add(e);a.subVectors(x,f);const y=a.length()*.5;a.normalize(),o.set(d*.6,-1,-.15),o.addScaledVector(a,-o.dot(a)).normalize(),l.lerpVectors(f,x,.5).addScaledVector(o,Math.sqrt(Math.max(.001,.278**2-y**2))),u(m,f,l),u(p,l,x)}}}async function tg(i,t){const[e,n]=await Promise.all(["grain","rubber"].map(l=>i("./assets/track/"+l+".bin"))),s=new Uint8Array(n),r=new Uint8Array(2048*4096);let a=0;for(let l=0;l<s.length;){const c=s[l++];c?r[a++]=c:a+=s[l++]+256*s[l++]}if(a!==r.length||e.byteLength!==512*512*4)throw Error("Invalid surface detail data");function o(l,c,u,h,d){const f=new qc(l,c,u,h);return d&&(f.wrapS=f.wrapT=ui),f.generateMipmaps=!0,f.minFilter=ai,f.magFilter=Sn,f.anisotropy=Math.min(t,4),f.needsUpdate=!0,f}return{grain:o(new Uint8Array(e),512,512,bn,!0),rubber:o(r,2048,4096,Fr,!1)}}const Wl={road:`
    float tire = texture2D(nkRubber,(nkXZ+vec2(144.,288.))/vec2(256.,512.)).r;
    vec3 base = diffuseColor.rgb;
    float gray = dot(base,vec3(.299,.587,.114));
    base=mix(base,vec3(gray)*vec3(1.015,1.,.975),.72);
    base=mix(base,vec3(.32,.315,.31),.38);
    diffuseColor.rgb=base*(.69+.70*grain+.24*patches)*(1.-tire*.84);
    nkRough=.84-.29*tire+.11*grain;
  `,kerb:`
    float chip=smoothstep(.23,.46,grain+patches*.35);
    vec3 paint=diffuseColor.rgb;
    paint=mix(vec3(dot(paint,vec3(.3,.59,.11))),paint,1.2);
    diffuseColor.rgb=mix(max(paint,vec3(.012)),vec3(.28,.25,.21),chip*.72)*(.92+.48*grain+.22*patches);
    nkRough=.68+chip*.23+.14*grain;
  `,runoff:`
    float fleck=smoothstep(.19,.45,grain);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),.32)*(.88+.67*grain+.35*patches)+fleck*.045;
    nkRough=.94;
  `,outer:`
    float straw=texture2D(nkGrain,nkXZ*.083).a-.5;
    vec3 turf=mix(vec3(.108,.159,.046),vec3(.33,.269,.102),smoothstep(-.32,.43,patches+straw*.54));
    diffuseColor.rgb=mix(diffuseColor.rgb,turf,.76)*(.99+(fine.a-.5)*1.12+grain*.46+patches*.31);
    nkRough=.97;
  `};function eg(i,t){const e=i.name==="verge"?"outer":i.name;if(!t||!Wl[e])return;const n={road:2.45,kerb:1.8,runoff:3.3,outer:3.8}[e];i.customProgramCacheKey=()=>"nk-surface-"+e,i.onBeforeCompile=s=>{s.uniforms.nkGrain={value:t.grain},s.uniforms.nkRubber={value:t.rubber},s.vertexShader=`varying vec2 nkXZ;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
nkXZ=position.xz;`),s.fragmentShader=`varying vec2 nkXZ; uniform sampler2D nkGrain,nkRubber;
`+s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        vec4 fine=texture2D(nkGrain,nkXZ/${n});
        float grain=fine.b-.5;
        float patches=texture2D(nkGrain,mat2(.8,-.6,.6,.8)*nkXZ*.023).b-.5;
        float nkRough=.9;
        ${Wl[e]}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor=clamp(mix(roughnessFactor,nkRough,.82),.4,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal=normalize(normal+mat3(viewMatrix)*vec3(fine.r-.5,0.,fine.g-.5)*.39);`)}}function zo(i){const t=globalThis.__NK_OFFLINE_ASSETS__;if(!t)return i;const e=i.replace(/^\.\//,"");return t[e]||i}const ng={bytes:12034587,blocks:["69c5dd85","7e48855b","4abcf4c9","919171ff","4534f9c4","5e8b644d","6f0516fb","63fa7bc5","396f9b00","a88bfb19","c3b7732f","fbcfbbb8","a1c88c51","358c6698","3e3e0338","131737af","c1782721","2011ab43","3e65c5ce","c199a6a4","8f06008b","7bdd5134","3f9f842a","97ae5c90","b59b3378","1db5fdc3","fcfea4e3","675bcfee","22ad7c97","4299877a","4de595a5"]},ig={"kart/acfl":{bytes:3814315,blocks:["734b5571","49bb962a","dfe659a9","d702523f","20f682ee","7fe63ca2","d56bd844","6aedcc28","4decb876","b2bc26d6"]},"kart/otk_kz":{bytes:3067483,blocks:["e93dacb8","e5997d88","7fc3d2c8","071e5e48","fb79dc37","3362ed9e","66db0eeb","d4686ff9"]},"kart/trkg":{bytes:3706610,blocks:["d4ce0735","a8e9128b","72b73269","e189e2d5","2d3c765d","1471ca58","455900aa","0db1ccfe","1de49299","4683c7df"]},track:ng},Xl=393216,xa=new Map;function sg(i){let t=2166136261;for(const e of i)t=Math.imul(t^e,16777619);return(t>>>0).toString(16).padStart(8,"0")}function rg(i){return(async()=>{for(let t=0;;t++)try{return await i()}catch(e){if(t>=2||e.status>=400&&e.status<500)throw e;await new Promise(n=>setTimeout(n,300*(t+1)))}})()}async function ag(i,t){const e=ig[i];if(!e)throw new Error("未知资源包: "+i);const n=new Uint8Array(e.bytes);let s=0,r=0;async function a(){for(;s<e.blocks.length;){const l=s++,c=l*Xl,u=e.blocks[l],h="./assets/"+i+"/part-"+l+"-"+u+".bin",d=await rg(async()=>{const g=await fetch(zo(h));if(!g.ok)throw Object.assign(new Error(h+" HTTP "+g.status),{status:g.status});return new Uint8Array(await g.arrayBuffer())}),f=Math.min(Xl,e.bytes-c);if(d.byteLength!==f||sg(d)!==u)throw new Error("资源分包校验失败: "+h);n.set(d,c),r+=d.byteLength,t?.(r/e.bytes,"下载 "+(r/1048576).toFixed(1)+" / "+(e.bytes/1048576).toFixed(1)+" MB")}}const o=(await Promise.allSettled(Array.from({length:Math.min(6,e.blocks.length)},a))).find(l=>l.status==="rejected");if(o)throw o.reason;return n}async function iu(i,t){xa.has(i)||xa.set(i,ag(i,t));const e=await xa.get(i),n=new DataView(e.buffer,e.byteOffset,4).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+n))),r=4+n,a=l=>{if(!Object.hasOwn(s,l))throw new Error("资源包中缺少 "+l+" ("+i+")");const[c,u,h]=s[l];return{codec:h,data:e.subarray(r+c,r+c+u)}};async function o(l){let{codec:c,data:u}=a(l);if(c){if(typeof DecompressionStream!="function")throw new Error("浏览器不支持解压资源，请使用最新版 Chrome、Edge 或 Safari");u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),c===2&&(u=og(u))}return u}return{async read(l,c="arrayBuffer"){const u=await o(l);return c==="json"?JSON.parse(new TextDecoder().decode(u)):u.buffer.slice(u.byteOffset,u.byteOffset+u.byteLength)},async texture(l,c){const{data:u}=a(c);if(globalThis.__NK_OFFLINE_ASSETS__){let d="";for(let f=0;f<u.length;f+=32768)d+=String.fromCharCode(...u.subarray(f,f+32768));return l.loadAsync("data:image/webp;base64,"+btoa(d))}const h=URL.createObjectURL(new Blob([u],{type:"image/webp"}));try{return await l.loadAsync(h)}finally{URL.revokeObjectURL(h)}}}}function og(i){const t=new DataView(i.buffer,i.byteOffset,i.byteLength),e=t.getUint32(4,!0),n=t.getUint32(8,!0),s=52+e*13+n*4;if(s+e*4!==i.length)throw new Error("NKS1 差分数据长度不符");const r=new Uint8Array(s);r.set(i.subarray(0,52));const a=new Uint32Array(e),o=(d,f,g,_)=>{let m=0;for(let p=0;p<_;p++)m+=i[d+f+p*g]<<8*p;return m};let l=0;for(let d=0;d<e;d++)a[d]=l+=o(s,d,e,4);let c=52;for(const[d,f]of[[3,2],[3,1],[2,2]]){for(let g=0;g<d;g++){const _=c+g*f*e;let m=0;for(let p=0;p<e;p++){m+=o(_,p,e,f);const x=c+(a[p]*d+g)*f;r[x]=m,f===2&&(r[x+1]=m>>>8)}}c+=e*d*f}const u=new DataView(r.buffer);let h=0;for(let d=0;d<n;d++){if(h+=o(c,d,n,4),h>=a.length)throw new Error("NKS1 索引超出顶点表");u.setUint32(c+d*4,a[h],!0)}return r}const ql="./assets/track/";function Bo(i,t){const e=new DataView(i);if(e.getUint32(0,!0)!==827542350)throw new Error("NKS1 magic 不符: "+t.name);const n=e.getUint32(4,!0),s=e.getUint32(8,!0),r=[e.getFloat32(12,!0),e.getFloat32(16,!0),e.getFloat32(20,!0)],a=[e.getFloat32(24,!0),e.getFloat32(28,!0),e.getFloat32(32,!0)];if(e.getFloat32(36,!0),e.getFloat32(40,!0),e.getFloat32(44,!0),e.getFloat32(48,!0),t&&(n!==t.vertices||s!==t.triangles*3))throw new Error("NKS1 计数不符: "+t.name);const o=[a[0]-r[0],a[1]-r[1],a[2]-r[2]];let l=52;const c=new Float32Array(n*3);for(let g=0;g<n;g++){const _=l+g*6;for(let m=0;m<3;m++){const p=e.getInt16(_+m*2,!0);c[g*3+m]=r[m]+(p+32768)/65535*o[m]}}l+=n*6;const u=new Int8Array(i.slice(l,l+n*3));l+=n*3;const h=new Uint16Array(n*2);for(let g=0;g<n*2;g++)h[g]=e.getUint16(l+g*2,!0);l+=n*4;const d=new Uint32Array(s);for(let g=0;g<s;g++)d[g]=e.getUint32(l+g*4,!0);const f=new sn;return f.setAttribute("position",new Ve(c,3)),f.setAttribute("normal",new Ve(u,3,!0)),f.setAttribute("uv",new Ve(h,2,!0)),f.setIndex(new Ve(d,1)),f.computeBoundingSphere(),f.computeBoundingBox(),f}function lg(i,t){const e=new DataView(i);if(e.getUint32(0,!0)!==826886990)throw new Error("NKI1 magic 不符");const n=e.getUint32(4,!0),s=e.getUint32(8,!0);let r=16;const a=[];for(let g=0;g<n;g++,r+=4)a.push(e.getUint32(r,!0));const o=a.map(g=>{const _=Bo(i.slice(r,r+g),null);return r+=g,_});if(r+s*44!==i.byteLength)throw new Error("NKI1 计数不符");const l=Array.from({length:n},()=>[]);for(let g=0;g<s;g++,r+=44){const _=e.getUint16(r,!0);if(!o[_])throw new Error("NKI1 实例引用了不存在的形状: "+_);l[_].push([e.getFloat32(r+4,!0),e.getFloat32(r+8,!0),e.getFloat32(r+12,!0),e.getFloat32(r+16,!0),e.getFloat32(r+20,!0),e.getFloat32(r+24,!0),e.getFloat32(r+28,!0),e.getFloat32(r+32,!0),e.getFloat32(r+36,!0),e.getFloat32(r+40,!0)])}t.onBeforeCompile=g=>{const _=[["MAP","vMapUv = ( mapTransform * vec3( MAP_UV + uvOffset, 1 ) ).xy;"],["NORMALMAP","vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV + uvOffset, 1 ) ).xy;"],["ROUGHNESSMAP","vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV + uvOffset, 1 ) ).xy;"],["AOMAP","vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV + uvOffset, 1 ) ).xy;"]].map(([m,p])=>"#ifdef USE_"+m+`
  `+p+`
#endif`).join(`
`);g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uvOffset;`).replace("#include <uv_vertex>",`#include <uv_vertex>
`+_)},t.customProgramCacheKey=()=>"nk-instanced-uv",t.needsUpdate=!0;const c=new B,u=new fi,h=new B,d=new xe,f=[];return l.forEach((g,_)=>{if(!g.length)return;const m=new I0(o[_],t,g.length),p=new Float32Array(g.length*2);g.forEach(([x,y,b,F,P,A,R,Z,v,M],O)=>{c.set(x,y,b),u.set(F,P,A,R),h.setScalar(Z),m.setMatrixAt(O,d.compose(c,u,h)),p[O*2]=v,p[O*2+1]=M}),o[_].setAttribute("uvOffset",new fo(p,2)),m.instanceMatrix.needsUpdate=!0,m.name="vis_"+t.name+"_"+_,m.matrixAutoUpdate=!1,m.frustumCulled=!1,f.push(m)}),f}async function cg(i){for(let t=0;;t++)try{return await i()}catch(e){if(t>=2||e.status>=400&&e.status<500)throw e;await new Promise(n=>setTimeout(n,300*(t+1)))}}function Ma(i,t="arrayBuffer"){return cg(async()=>{const e=await fetch(zo(i));if(!e.ok)throw Object.assign(new Error(i+" HTTP "+e.status),{status:e.status});return e[t]()})}async function ug(i,t){const e=await iu("track",(A,R)=>t&&t(A*.8,R)),[n,s]=await Promise.all([Ma(ql+"manifest.json","json"),Ma(ql+"track.json","json")]),r=e.read("collision.bin").catch(A=>({error:A})),a=new Jc,o=Math.min(8,i.capabilities.getMaxAnisotropy()),l=tg(Ma,o).catch(A=>(console.warn("Surface fallback",A),null)),c=n.materials.length*2;let u=0;const h=A=>{u++,t&&t(.8+u/c*.19,A)},d=new Map;function f(A,R){let Z=d.get(A);return Z||(Z=e.texture(a,A).then(v=>(v.colorSpace=R?vn:Nn,v.wrapS=ui,v.wrapT=ui,v.anisotropy=o,v.channel=0,v.needsUpdate=!0,v)),d.set(A,Z)),Z}const g=6,_=new Array(n.materials.length);let m=0;async function p(){for(;m<n.materials.length;){const A=m++,R=n.materials[A],Z=e.read(R.file),v=R.textures||{},M={name:R.name,color:16777215,roughness:.86,metalness:0},O=[];v.BaseColor&&O.push(f(v.BaseColor,!0).then(w=>{M.map=w})),v.Normal&&O.push(f(v.Normal,!1).then(w=>{M.normalMap=w})),v.Roughness&&O.push(f(v.Roughness,!1).then(w=>{M.roughnessMap=w,M.roughness=1})),v.AO&&O.push(f(v.AO,!1).then(w=>{M.aoMap=w,M.aoMapIntensity=.9})),v.Metallic&&O.push(f(v.Metallic,!1).then(w=>{M.metalnessMap=w,M.metalness=1})),v.Alpha&&O.push(f(v.Alpha,!1).then(w=>{M.alphaMap=w})),R.alphaTest&&(M.alphaTest=R.alphaTest),R.transparent&&(M.transparent=!0),R.side==="DoubleSide"&&(M.side=Cn);const[U]=await Promise.all([Z,...O]);h(R.name);const V=new Kn(M);if(R.uvRange&&R.uvMin)for(const w of["map","normalMap","roughnessMap","aoMap","metalnessMap","alphaMap"])V[w]&&(V[w].repeat.set(R.uvRange[0],R.uvRange[1]),V[w].offset.set(R.uvMin[0],R.uvMin[1]));eg(V,await l);let q;if(R.instanced)q=lg(U,V);else{const w=new ce(Bo(U,R),V);w.name="vis_"+R.name,w.matrixAutoUpdate=!1,q=[w]}_[A]={meshes:q,meta:R},h("mesh:"+R.name)}}const y=(await Promise.allSettled(Array.from({length:Math.min(g,n.materials.length)},p))).find(A=>A.status==="rejected");if(y)throw y.reason;const b=_.filter(Boolean),F=await r;if(F.error)throw F.error;t&&t(1,"完成");const P=new Ce;P.name="trackVisual";for(const A of b)for(const R of A.meshes)P.add(R);return{manifest:n,track:s,group:P,meshes:b,collisionBuffer:F}}function as(i){const t=new Set;i.root.traverse(e=>{if(e.isMesh){t.add(e.geometry),t.add(e.material);for(const n of Object.values(e.material))n?.isTexture&&t.add(n)}});for(const e of t)e.dispose()}async function mo(i,t,e,n){const s=await iu(`kart/${t}`,(R,Z)=>n&&n(R*.7,Z)),r=await s.read("manifest.json","json"),a=e||{},o=Math.min(8,i.capabilities.getMaxAnisotropy()),l=new Jc,c=r.parts.reduce((R,Z)=>R+Z.bins.length,0)+r.materials.length;let u=0;const h=R=>{u++,n&&n(.7+u/c*.3,R)},d=new Map;async function f(R,Z){if(!R)return null;if(!d.has(R)){const v=s.texture(l,R).then(M=>(M.colorSpace=Z?vn:Nn,M.wrapS=ui,M.wrapT=ui,M.anisotropy=o,M.needsUpdate=!0,M));d.set(R,v)}return d.get(R)}const g={};for(const R of r.materials){const Z=R.textures||{},v={name:R.name,color:R.color?Number(R.color):16777215,roughness:R.roughness,metalness:R.metalness},M=V=>V&&(V.repeat.set(R.uvRange[0],R.uvRange[1]),V.offset.set(R.uvMin[0],R.uvMin[1]),V),O=a[R.name+".BaseColor"]||Z.BaseColor,U=a[R.name+".Normal"]||Z.Normal;O&&(v.map=M(await f(O,!0))),U&&(v.normalMap=M(await f(U,!1)),v.normalScale=new Ot(.85,.85)),R.emissive&&(v.emissive=new ee(16777215),v.emissiveIntensity=R.emissive,v.map&&(v.emissiveMap=v.map)),R.side==="DoubleSide"&&(v.side=Cn),g[R.id]=new Kn(v),h("kart mat "+R.name)}const _=new Ce;_.name="kartModel";const m=new Ce;m.name="kartBody",_.add(m);let p=null;const x={};for(const R of r.parts){const Z=new Ce;Z.name=R.name;for(const v of R.bins){const M=await s.read(v.file),O=Bo(M,{...v,name:R.name+"_"+v.material}),U=new ce(O,g[v.material]);U.name=R.name+"_"+v.material,Z.add(U),h("kart "+R.name)}if(R.name==="body")m.add(Z);else if(R.name==="steer")p=new Ce,p.position.fromArray(R.pivot),p.add(Z),_.add(p);else if(R.name.startsWith("wheel_")){const v=R.name.slice(6),M=new Ce;M.position.fromArray(R.pivot);const O=new Ce,U=new Ce;O.add(U),U.add(Z),M.add(O),_.add(M),x[v]={pivot:M,steerWrap:O,spinWrap:U,front:v[0]==="F"}}}const y=Q0(),b=nu(y,r);_.add(y),b(0);const F=new B().fromArray(r.steer.axis).normalize(),P=r.steer.maxDeg*Math.PI/180,A=new fi;return{root:_,modelId:t,camera:r.camera,manifest:r,groundOffsetY:r.groundOffsetY||0,setPose(R,Z,v,M,O,U){_.position.set(R,Z,v),_.rotation.order="YXZ",_.rotation.set(O,M,U)},update(R,Z,v){v!=="cockpit"&&b(R),p&&(A.setFromAxisAngle(F,R*P),p.quaternion.copy(A));for(const M of Object.keys(x)){const O=x[M];O.front&&(O.steerWrap.rotation.y=-R*.45),O.spinWrap.rotation.x=Z}y.visible=v!=="cockpit"},setDriverColor(R){y.getObjectByName("helmetLivery").material.color.setHex(R)},setView(R){y.visible=R!=="cockpit"}}}function hg(i){const t=new Xc,e=new un(32,1,.05,30);t.background=new ee(1252649),t.add(new Qc(15397887,13818595,2));for(const[g,_,m,p,x]of[[4,6,3,16774625,3],[-3,3,-4,9882367,4]]){const y=new po(p,x);y.position.set(g,_,m),t.add(y)}const n=new ce(new Ws(50,50),new On({vertexShader:`varying vec2 ground;
      void main(){ground=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 ground;
      void main(){
        vec2 p=ground;
        float pool=exp(-dot(p,p)*.19);
        vec2 cell=abs(fract(p+.5)-.5)/max(fwidth(p),vec2(.0001));
        float grid=1.-min(min(cell.x,cell.y),1.);
        float r=length(p);
        float ring=1.-smoothstep(.003,.012,abs(r-1.61));
        vec3 col=mix(vec3(.036,.054,.084),vec3(.261,.326,.404),pool);
        col+=.045*grid*pool+ring*vec3(.19,.21,.22);
        vec2 q=p*vec2(1.4,1.);
        col*=1.-.94*exp(-pow(dot(q,q)*1.22,2.));
        gl_FragColor=vec4(col,1.);
      }`}));n.rotation.x=-Math.PI/2,t.add(n);let s,r,a,o,l=!0;function c(g){if(s?.id===g.id)return;l=!0;const _=s;_?.model&&(t.remove(_.model.root),as(_.model));const m=s={id:g.id},p=document.getElementById("model-note");p.textContent="装载车辆…",m.promise=mo(i,g.model,g.overrides||{}).then(x=>{if(m.claimed)return x;if(m!==s){as(x);return}return m.model=x,x.setPose(0,x.groundOffsetY,0,0,0,0),x.setView("cockpit"),t.add(x.root),p.textContent="",x}).catch(()=>{m===s&&(p.textContent="预览暂不可用，开始驾驶时重试")})}async function u(g,_){if(s?.id===g.id){const m=s;m.claimed=!0,s=null;const p=await m.promise;if(p)return t.remove(p.root),p}return mo(i,g.model,g.overrides||{},_)}function h(){const g=innerWidth,_=innerHeight,m=g/_;if(!l&&r===s?.model&&g===a&&_===o)return;l=!1,r=s?.model,a=g,o=_;const p=Math.max(1,1.55/m);e.position.set(-2.95*p,1.96*p,3.38*p),e.lookAt(0,.24,0),e.setViewOffset(g,_,-.175*g,0,g,_),i.render(t,e)}const d=new un(43,1,.04,4e3);function f(g,_,m){const p=innerWidth,x=innerHeight,y=s?.model;if(!l&&r===y&&p===a&&x===o)return;r=y,a=p,o=x,l=!1;const b=_.lane.at(-16),F=_.tangents.at(-16),A=m.groundAt(b.x,b.z,b.y+1)?.y??b.y,R=Math.max(1,1.82*x/p);d.position.set(b.x-2*R,A+.87*R,b.z-2.16*R),d.lookAt(b.x,A+.48,b.z),d.setViewOffset(p,x,-.192*p,-.045*x,p,x),y&&(g.add(y.root),y.setPose(b.x,A+y.groundOffsetY,b.z,Math.atan2(F.x,F.z),0,0),y.setDriverColor(16759332),y.setView("chase")),i.render(g,d),y&&(t.add(y.root),y.setPose(0,y.groundOffsetY,0,0,0,0),y.setView("cockpit"))}return{select:c,take:u,draw:h,drawWelcome:f,invalidate(){l=!0}}}function dg(i,t){const e=document.documentElement,n=()=>document.fullscreenElement||document.webkitFullscreenElement,s=e.requestFullscreen||e.webkitRequestFullscreen,r=document.exitFullscreen||document.webkitExitFullscreen,a=s&&r&&(document.fullscreenEnabled??document.webkitFullscreenEnabled??!0),o=[...document.querySelectorAll("[data-fullscreen]")],l=matchMedia("(pointer: coarse)");let c=!1,u=!1,h=!0;function d(){for(const g of o)g.disabled=!a,g.hidden=!a,g.textContent=a?n()?"退出全屏":"进入全屏":"当前浏览器不支持全屏",g.setAttribute("aria-pressed",String(!!n()));if(!n()&&u){try{screen.orientation.unlock()}catch{}u=!1}requestAnimationFrame(t)}async function f(){if(!(!a||c)){c=!0;try{if(n())h=!1,await r.call(document);else if(await s.call(e),n()&&l.matches&&screen.orientation?.lock)try{await screen.orientation.lock("landscape"),u=!0}catch{}}catch{const g=document.getElementById("display-note");g.textContent="浏览器未允许全屏，可继续窗口驾驶或点击全屏按钮重试",g.hidden=!1,setTimeout(()=>{g.hidden=!0},3200)}finally{c=!1,d()}}}o.forEach(g=>g.addEventListener("click",f)),document.addEventListener("fullscreenchange",d),document.addEventListener("webkitfullscreenchange",d),window.addEventListener("keydown",g=>{g.code!=="KeyF"||g.repeat||g.altKey||g.ctrlKey||g.metaKey||g.target.closest("input,textarea,select,[contenteditable]")||(g.preventDefault(),f())}),document.getElementById("btn-start").addEventListener("click",g=>{h&&l.matches&&g.isTrusted&&!n()&&i.state==="start"&&f()},!0);for(const g of["contextmenu","selectstart","dblclick","gesturestart","gesturechange","touchmove"])document.addEventListener(g,_=>{i.state==="drive"&&_.cancelable&&_.target.closest?.("#app")&&_.preventDefault()},{capture:!0,passive:!1});d()}const Re={magnetic:0,dead:12,curve:140,time:420,speed:15,gas:100,brake:100,rumble:65},ko=[["magnetic","磁轴键盘",0,1,1,""],["dead","摇杆死区",0,40,1,"%"],["curve","转向曲线",100,250,5,""],["speed","高速柔化",0,50,5,"%"],["gas","油门曲线",50,200,5,""],["brake","刹车曲线",50,200,5,""],["rumble","震动强度",0,100,5,"%"],["time","键盘打满",140,800,10," ms"]],su="nk.controls.v1";try{const i=JSON.parse(localStorage.getItem(su));for(const[t,,e,n]of ko)Number.isFinite(i?.[t])&&i[t]>=e&&i[t]<=n&&(Re[t]=i[t])}catch{}const fg=['<aside class="magnetic-help"><strong>磁轴键盘设置须知</strong>',"<br>先在键盘驱动中启用 Xbox 模拟手柄（XInput）。仅开启快速触发无法读取行程。","<br>W → RT（油门）　S → LT（刹车）<br>A / D → 左摇杆向左 / 向右","<br>开启后按行程线性控制，忽略普通 WASD 和手柄曲线、死区及高速柔化。方向键仍可用。","<br>轻按按键查看上方百分比。无响应时请断开其他手柄并检查映射。换回普通键盘或手柄时请关闭此项。</aside>"].join(""),Xs=[];function ru(){for(const i of Xs)for(const[t,,,,,e]of ko){const n=i.querySelector("."+t);n.value=Re[t],n.nextElementSibling.textContent=t==="magnetic"?Re[t]?"开":"关":e?Re[t]+e:(Re[t]/100).toFixed(2)}}for(const i of["#ctl-tabs","#ctl-tabs-pause"]){const t=document.createElement("details"),e=document.querySelector(i),n=e.closest(".card");if(t.className="tune",t.innerHTML='<summary><b>操控设置</b><span></span></summary><div class="tune-grid"><section class="adjust"><h2>操控设置</h2><div class="live"></div>'+ko.map(([s,r,a,o,l])=>"<label>"+r+'<input type="range" class="'+s+'" min="'+a+'" max="'+o+'" step="'+l+'"><output></output></label>'+(s==="magnetic"?fg:"")).join("")+'<p>左右调节，A 确认，B 撤销或返回。曲线越大，前段越柔和。</p></section><section class="manual"><h3>触屏</h3><p>左侧转向，点按右侧推杆选择开度，顶部满格，上下滑动微调，松开回位。</p><h3>手柄</h3><p>左摇杆转向 · RT 油门 · LT 刹车<br>X 复位 · Y 视角 · Start 暂停</p><h3>键盘</h3><p>W / S 油门和刹车 · A / D 转向<br>R 复位 · C 视角 · M 音效 · Esc 暂停</p><h3>计时规则</h3><p>通过起终点开表，按序过三道计时门。四轮出界超过 0.3 秒、逆行或漏门会使本圈无效。</p></section></div>',e.after(t),i==="#ctl-tabs"){const s=document.getElementById("open-tune");s.onclick=()=>{t.open=!0,t.querySelector("summary").focus()},t.addEventListener("toggle",()=>{!t.open&&s.getClientRects().length&&(s.focus({preventScroll:!0}),Ie&&t.contains(Ie)&&ri(s))})}t.querySelector("h3").after(e),i==="#ctl-tabs-pause"&&t.querySelector(".manual").append(document.getElementById("btn-clear")),t.addEventListener("toggle",()=>{t.querySelector("summary b").textContent=t.open?"← 返回":"操控设置",n.scrollTop=0,qn=null}),Xs.push(t),t.oninput=s=>{Re[s.target.classList[0]]=s.target.valueAsNumber,ru();try{localStorage.setItem(su,JSON.stringify(Re))}catch{}},t.onkeydown=s=>{s.key.startsWith("Arrow")&&s.stopPropagation()}}ru();function Ar(){for(const i of Xs)i.open=!1;qn=null}window.addEventListener("keydown",i=>{if(!Xs.find(e=>e.open)){i.code==="Enter"&&i.target.matches("summary,button:focus-visible")&&i.stopImmediatePropagation();return}i.code==="Escape"&&(Ar(),i.preventDefault()),i.code!=="KeyF"&&i.stopImmediatePropagation()},!0);let In=0,ns=0,go=0,vo=0,Yl=0,Kl=null;function pg(i){return Re.magnetic&&/^Key[WASD]$/.test(i)}function mg(){In=0}function gg(i,t,e,n){const s=t.state;let r,a=!0;try{a=!!navigator.getGamepads,a&&document.hasFocus()&&(r=Array.from(navigator.getGamepads()).find(u=>u?.connected&&u.mapping==="standard"))}catch{a=!1}const o=Math.max(-1,Math.min(1,r?.axes[0]||0)),l=Re.magnetic?0:Re.dead/100;ns=Math.sign(o)*Math.pow(Math.max(0,Math.abs(o)-l)/(1-l),Re.magnetic?1:Re.curve/100),Re.magnetic||(ns*=1-Re.speed/100*Math.min(1,Math.max(0,(n-45)/65))*(1-Math.abs(ns))),go=(r?.buttons[7]?.value||0)**(Re.magnetic?1:Re.gas/100),vo=(r?.buttons[6]?.value||0)**(Re.magnetic?1:Re.brake/100);const c=r?.buttons.reduce((u,h,d)=>h.pressed?u|1<<d:u,0)||0;if(au=Kl===r?.index?c&~Yl:s==="welcome"?c&1:0,Yl=c,Kl=r?.index,Ur=r?.vibrationActuator,(!r||s!=="paused"&&s!=="start"||Ci(9))&&(Ie&&ri(null),_o=null,qn=null,Rr=0),s==="welcome"){Ci(0)&&i.emit("welcome");return}if(Ci(9)?i.emit(s==="start"?"confirm":"pause"):s==="drive"?(Ci(3)&&i.emit("camera"),Ci(2)&&i.emit("reset")):r&&(s==="start"||s==="paused")&&_g(r,s,i,t,e),s==="start"||s==="paused"){const u=h=>Math.round(h*100)+"%";for(const h of Xs){if(!h.getClientRects().length)continue;const d=h.querySelector("summary span"),f=r?Ur?.playEffect?"手柄已连接 · 支持震动":"手柄已连接 · 未检测到震动":a?"按任意键激活标准手柄":"浏览器未提供手柄接口";d.textContent!==f&&(d.textContent=f),h.open&&(h.querySelector(".live").textContent=r?"摇杆 "+u(o)+" → 转向 "+u(ns)+"　油门 "+u(go)+"　刹车 "+u(vo):Re.magnetic?"未检测到标准手柄，请检查键盘映射":f)}}}function vg(i,t){const e=i.keys,n=Number(e.has("KeyD")||e.has("ArrowRight"))-Number(e.has("KeyA")||e.has("ArrowLeft"));let s=t;In*n<0&&(s=Math.max(0,t-Math.abs(In)*.16),In=Math.sign(In)*Math.max(0,Math.abs(In)-t/.16));const r=s/(n?Re.time/1e3:.16);In+=Math.max(-r,Math.min(r,n-In));const a=i.wheel.steer+i.tiltSteer,o=n||In?In:Math.abs(a)>Math.abs(ns)?a:ns;return{steer:Math.max(-1,Math.min(1,o)),throttle:Math.max(i.throttle,go),brake:Math.max(i.brake,vo)}}let Ie,_o,Rr=0,$l=0,qn;function ri(i){Ie?.classList.remove("pad-focus"),Ie=i,i&&(i.classList.add("pad-focus"),i.scrollIntoView({block:"nearest",inline:"nearest"}))}function _g(i,t,e,n,s){const r=document.getElementById(t==="start"?"start":"pause"),a=r.querySelector("details[open] summary")||r.querySelector(t==="start"?"#btn-start":"#btn-resume"),o=()=>[...r.querySelectorAll("button:enabled,summary,input[type=range]")].filter(m=>m.getClientRects().length&&(m.tagName==="SUMMARY"||!m.closest("details:not([open])")));(_o!==t||!Ie?.isConnected||!Ie.getClientRects().length||Ie.tagName!=="SUMMARY"&&Ie.closest("details:not([open])"))&&(ri(a),_o=t);const l=m=>i.buttons[m]?.pressed,c=i.axes[0]||0,u=i.axes[1]||0,h=l(12)?-1:l(13)?1:l(14)?-2:l(15)?2:Math.max(Math.abs(c),Math.abs(u))<.58?0:Math.abs(c)>Math.abs(u)?2*Math.sign(c):Math.sign(u),d=performance.now(),f=h&&(h!==Rr||d>=$l);if(f&&($l=d+(h===Rr?110:370)),Rr=h,!Ie)return;const g=Ie.type==="range",_=()=>Ie.dispatchEvent(new Event("input",{bubbles:!0}));if(Ci(1)){if(n.clearArmed){s();return}if(qn){Ie.value=qn.value,_(),qn=null;return}const m=r.querySelector("details[open]");m?(m.open=!1,ri(m.querySelector("summary"))):t==="paused"?e.emit("pause"):ri(a)}else if(Ci(0))if(qn=null,g)ri(Ie);else{const m=Ie.dataset.vehicle;Ie.click(),m&&ri(o().find(p=>p.dataset.vehicle===m))}else if(f)if(g&&Math.abs(h)===2)qn??(qn={value:Ie.value}),h>0?Ie.stepUp():Ie.stepDown(),_();else{s(),qn=null;const m=o(),p=m.indexOf(Ie);ri(m[(p+Math.sign(h)+m.length)%m.length])}}let au=0,Ur,Zl=0;const Ci=i=>au&1<<i;function xg(i,t){const e=performance.now();if(!Ur?.playEffect||!Re.rumble)return;const n=t.find(o=>o.type==="wall")?.impact||0;if(!n&&e<Zl)return;const s=Re.rumble/100,r=Math.min(1,n/9+i.kerb*.56)*s,a=Math.min(1,i.kerb+i.slip*.65+Math.abs(i.bump)*12)*s;if(!(r+a<.035)){Zl=e+55;try{Ur.playEffect("dual-rumble",{duration:n?135:65,startDelay:0,strongMagnitude:r,weakMagnitude:a})?.catch(()=>{})}catch{}}}const ue={trackId:"nanning_kart_v8.2.0",storageKey:"nk_ta_v1:nanning_kart_v8.2.0:phys3",physicsHz:240,maxFrameDt:.05,kart:{mass:145,wheelbase:1.05,trackWidth:1.3,wheelRadius:.139,gears:[4.149,3.5,3.1,2.7,2.149,1.8],finalDrive:2.7,reverseRatio:-2.298,torqueLut:[[0,0],[1e3,5],[6e3,11],[8500,15],[10500,17],[12e3,18],[13200,20],[14400,14],[15700,6],[16500,5]],idleRpm:3e3,launchRpm:8e3,limiterRpm:14e3,shiftUpRpm:13400,shiftDownRpm:9500,downshiftCoastRpm:8e3,shiftUpTime:.13,shiftDownTime:.14,driveEfficiency:.92,coastTorqueRef:4,coastRpmRef:12500,tractionAccel:11,cdA:.715,airDensity:1.2,crr:.015,brakeDecel:8.4,latGripAccel:14.8,steerAssist:.95,maxSteer:28*Math.PI/180,steerBuildRate:7.5,steerReturnRate:10,reverseMaxSpeed:8/3.6,reverseAccel:2.5,reverseHoldTime:.35,bodyRadius:.42,bodyCircleOffset:.45},spawnMatrix:"AC_HOTLAP_START_0",gateKeys:["AC_TIME_0","AC_TIME_1","AC_TIME_2"],surfaces:{ROAD:{key:"ROAD",friction:.99,damping:.003,valid:!0,drivable:!0},CONCRETE:{key:"CONCRETE",friction:.96,damping:.005,valid:!0,drivable:!0},PIT:{key:"PIT",friction:.96,damping:.005,valid:!0,drivable:!0,pitLane:!0},KERB:{key:"KERB",friction:.97,damping:.015,valid:!1,drivable:!0,rumble:!0},RUMBLE:{key:"RUMBLE",friction:.93,damping:.007,valid:!1,drivable:!0,rumble:!0},GRASS:{key:"GRASS",friction:.67,damping:.065,valid:!1,drivable:!0,rough:!0},RUNOFF:{key:"RUNOFF",friction:.88,damping:.014,valid:!1,drivable:!0,rough:!0},WALL:{key:"WALL",friction:.5,damping:0,valid:!1,drivable:!1,solid:!0}}},Zt=(i,t,e)=>i<t?t:i>e?e:i;function Mg(i,t=ue.kart.torqueLut){if(i<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(i<=t[e][0]){const[n,s]=t[e-1],[r,a]=t[e];return s+(a-s)*(i-n)/(r-n)}return t[t.length-1][1]}const pn=4;function yg(i,t){const e=t.meshes,n=new Map,s=[],r=Y=>{let rt=n.get(Y);return rt===void 0&&(rt=s.length,n.set(Y,rt),s.push(Y)),rt};let a=0,o=0;for(const Y of e)a+=Y.vertexCount,o+=Y.indexCount;const l=o/3,c=new Uint8Array(l);let u=0;for(const Y of e){const rt=Y.indexCount/3;c.fill(r(Y.surface),u,u+rt),u+=rt}const h=Sg(i,t,a,o);let d,f;if(h)({positions:d,indices:f}=h);else{d=new Float32Array(a*3),f=new Uint32Array(o);let Y=0,rt=0;for(const ot of e){const Et=new Float32Array(i,ot.vertexOffset,ot.vertexCount*3);d.set(Et,Y*3);const vt=new Uint16Array(i,ot.indexOffset,ot.indexCount);for(let Tt=0;Tt<ot.indexCount;Tt++)f[rt+Tt]=vt[Tt]+Y;Y+=ot.vertexCount,rt+=ot.indexCount}}let g=1/0,_=-1/0,m=1/0,p=-1/0,x=1/0,y=-1/0;for(let Y=0;Y<d.length;Y+=3){const rt=d[Y],ot=d[Y+1],Et=d[Y+2];rt<g&&(g=rt),rt>_&&(_=rt),Et<m&&(m=Et),Et>p&&(p=Et),ot<x&&(x=ot),ot>y&&(y=ot)}const b=Math.floor(g)-2,F=Math.floor(m)-2,P=Math.ceil((_-b+2)/pn),A=Math.ceil((p-F+2)/pn),R=P*A,Z=new Uint32Array(R),v=new Uint16Array(l*4),M=new Uint8Array(l),O=new Uint8Array(l);for(let Y=0;Y<l;Y++)O[Y]=c[Y];const U=new Set,V=n.get("CONCRETE"),q=n.get("WALL");V!==void 0&&U.add(V),q!==void 0&&U.add(q);let w=0;for(let Y=0;Y<l;Y++){const rt=f[Y*3]*3,ot=f[Y*3+1]*3,Et=f[Y*3+2]*3,vt=d[rt],Tt=d[rt+2],kt=d[ot],Rt=d[ot+2],N=d[Et],ae=d[Et+2];let Qt=vt<kt?vt<N?vt:N:kt<N?kt:N,qt=vt>kt?vt>N?vt:N:kt>N?kt:N,Pt=Tt<Rt?Tt<ae?Tt:ae:Rt<ae?Rt:ae,ne=Tt>Rt?Tt>ae?Tt:ae:Rt>ae?Rt:ae,Dt=Math.floor((Qt-b)/pn),C=Math.floor((qt-b)/pn),S=Math.floor((Pt-F)/pn),X=Math.floor((ne-F)/pn);Dt<0&&(Dt=0),S<0&&(S=0),C>=P&&(C=P-1),X>=A&&(X=A-1),C<Dt&&(C=Dt),X<S&&(X=S),v[Y*4]=Dt,v[Y*4+1]=C,v[Y*4+2]=S,v[Y*4+3]=X;for(let tt=S;tt<=X;tt++){const st=tt*P;for(let et=Dt;et<=C;et++)Z[st+et]++}if(w+=(C-Dt+1)*(X-S+1),U.has(c[Y])){const tt=d[rt+1],st=d[ot+1],et=d[Et+1],Ct=kt-vt,pt=st-tt,xt=Rt-Tt,Jt=N-vt,ut=et-tt,ft=ae-Tt,Ut=pt*ft-xt*ut,Nt=xt*Jt-Ct*ft,_t=Ct*ut-pt*Jt,Yt=Math.hypot(Ut,Nt,_t);Yt>1e-12&&Math.abs(Nt)/Yt<.55&&(M[Y]=1)}}const Q=new Uint32Array(R+1);for(let Y=0;Y<R;Y++)Q[Y+1]=Q[Y]+Z[Y];const k=Q.slice(),ct=new Uint32Array(w);for(let Y=0;Y<l;Y++){const rt=v[Y*4],ot=v[Y*4+1],Et=v[Y*4+2],vt=v[Y*4+3];for(let Tt=Et;Tt<=vt;Tt++){const kt=Tt*P;for(let Rt=rt;Rt<=ot;Rt++){const N=kt+Rt;ct[k[N]++]=Y}}}const yt=(Y,rt)=>{let ot=Math.floor((Y-b)/pn),Et=Math.floor((rt-F)/pn);return ot<0?ot=0:ot>=P&&(ot=P-1),Et<0?Et=0:Et>=A&&(Et=A-1),Et*P+ot},bt=n.get("WALL");function Gt(Y,rt,ot=1/0){const Et=yt(Y,rt),vt=Q[Et],Tt=Q[Et+1];let kt=-1/0,Rt=-1;for(let Ht=vt;Ht<Tt;Ht++){const Vt=ct[Ht];if(c[Vt]===bt)continue;const mt=f[Vt*3]*3,K=f[Vt*3+1]*3,nt=f[Vt*3+2]*3,ht=d[mt],gt=d[mt+2],Kt=d[K],he=d[K+2],ve=d[nt],te=d[nt+2],we=(he-te)*(ht-ve)+(ve-Kt)*(gt-te);if(we===0)continue;const Be=((he-te)*(Y-ve)+(ve-Kt)*(rt-te))/we,me=((te-gt)*(Y-ve)+(ht-ve)*(rt-te))/we,L=1-Be-me;if(Be<-.002||me<-.002||L<-.002)continue;const rn=Be*d[mt+1]+me*d[K+1]+L*d[nt+1];rn<=ot&&rn>kt&&(kt=rn,Rt=Vt)}if(Rt<0)return null;const N=f[Rt*3]*3,ae=f[Rt*3+1]*3,Qt=f[Rt*3+2]*3,qt=d[N],Pt=d[N+1],ne=d[N+2],Dt=d[ae],C=d[ae+1],S=d[ae+2],X=d[Qt],tt=d[Qt+1],st=d[Qt+2],et=Dt-qt,Ct=C-Pt,pt=S-ne,xt=X-qt,Jt=tt-Pt,ut=st-ne;let ft=Ct*ut-pt*Jt,Ut=pt*xt-et*ut,Nt=et*Jt-Ct*xt;Ut<0&&(ft=-ft,Ut=-Ut,Nt=-Nt);const _t=Math.hypot(ft,Ut,Nt)||1,Yt=s[c[Rt]];return{y:kt,nx:ft/_t,ny:Ut/_t,nz:Nt/_t,surface:Yt,surfaceId:c[Rt]}}function re(Y,rt,ot){let Et=null,vt=Y,Tt=rt;for(let kt=0;kt<2;kt++){let Rt=!1,N=Math.floor((vt-ot-b)/pn),ae=Math.floor((vt+ot-b)/pn),Qt=Math.floor((Tt-ot-F)/pn),qt=Math.floor((Tt+ot-F)/pn);N<0&&(N=0),Qt<0&&(Qt=0),ae>=P&&(ae=P-1),qt>=A&&(qt=A-1);for(let Pt=Qt;Pt<=qt;Pt++){const ne=Pt*P;for(let Dt=N;Dt<=ae;Dt++){const C=ne+Dt,S=Q[C],X=Q[C+1];for(let tt=S;tt<X;tt++){const st=ct[tt];if(!M[st])continue;const et=f[st*3]*3,Ct=f[st*3+1]*3,pt=f[st*3+2]*3,xt=d[et],Jt=d[et+2],ut=d[Ct],ft=d[Ct+2],Ut=d[pt],Nt=d[pt+2];let _t=1/0,Yt=0,Ht=0,Vt=ut-xt,z=ft-Jt,mt=Vt*Vt+z*z,K=mt>1e-12?((vt-xt)*Vt+(Tt-Jt)*z)/mt:0;K=K<0?0:K>1?1:K;let nt=xt+Vt*K,ht=Jt+z*K,gt=(vt-nt)*(vt-nt)+(Tt-ht)*(Tt-ht);if(gt<_t&&(_t=gt,Yt=nt,Ht=ht),Vt=Ut-ut,z=Nt-ft,mt=Vt*Vt+z*z,K=mt>1e-12?((vt-ut)*Vt+(Tt-ft)*z)/mt:0,K=K<0?0:K>1?1:K,nt=ut+Vt*K,ht=ft+z*K,gt=(vt-nt)*(vt-nt)+(Tt-ht)*(Tt-ht),gt<_t&&(_t=gt,Yt=nt,Ht=ht),Vt=xt-Ut,z=Jt-Nt,mt=Vt*Vt+z*z,K=mt>1e-12?((vt-Ut)*Vt+(Tt-Nt)*z)/mt:0,K=K<0?0:K>1?1:K,nt=Ut+Vt*K,ht=Nt+z*K,gt=(vt-nt)*(vt-nt)+(Tt-ht)*(Tt-ht),gt<_t&&(_t=gt,Yt=nt,Ht=ht),_t<ot*ot){let Kt=Math.sqrt(_t),he,ve;if(Kt>1e-6)he=(vt-Yt)/Kt,ve=(Tt-Ht)/Kt;else{const we=ut-xt,Be=ft-Jt,me=Math.hypot(we,Be)||1;he=-Be/me,ve=we/me,Kt=0}const te=ot-Kt+.001;vt+=he*te,Tt+=ve*te,Et={x:vt,z:Tt,nx:he,nz:ve,depth:te,surface:s[c[st]]},Rt=!0}}}}if(!Rt)break}return Et}const it={vertices:a,triangles:l,sections:e.length,surfaces:Object.fromEntries(s.map(Y=>[Y,0])),grid:{nx:P,nz:A,cell:pn,registrations:w,wallFaces:M.reduce((Y,rt)=>Y+rt,0)}};for(let Y=0;Y<l;Y++)it.surfaces[s[c[Y]]]++;return{groundAt:Gt,resolveCircle:re,stats:it,bounds:{minX:g,maxX:_,minY:x,maxY:y,minZ:m,maxZ:p},surfaceKeys:s}}function Sg(i,t,e,n){const s=new DataView(i);if(s.getUint32(0,!0)!==826493774)return null;const r=s.getUint32(4,!0),a=s.getUint32(8,!0),o=s.getUint32(12,!0),l=t.collision?.positionScale||1e4,c=new Uint8Array(i),u=16+r*32;if(a!==e||o!==n||u>c.length)throw new Error("NKC1 counts do not match track manifest");const h=new Float32Array(e*3),d=new Uint32Array(n);let f=0,g=0;for(let _=0;_<r;_++){const m=16+_*32,p=s.getFloat32(m,!0),x=s.getFloat32(m+4,!0),y=s.getFloat32(m+8,!0),b=s.getUint32(m+12,!0),F=s.getUint32(m+16,!0);if(f+b>e||g+F>n)throw new Error("Invalid NKC1 group counts");let P=u+s.getUint32(m+20,!0),A=0,R=0,Z=0;const v=()=>{let O=0,U=0,V;do{if(P>=c.length)throw new Error("Truncated NKC1 vertex data");V=c[P++],O|=(V&127)<<U,U+=7}while(V&128);return O>>>1^-(O&1)};for(let O=0;O<b;O++){A+=v(),R+=v(),Z+=v();const U=(f+O)*3;h[U]=p+A/l,h[U+1]=x+R/l,h[U+2]=y+Z/l}P=u+s.getUint32(m+24,!0);let M=0;for(let O=0;O<F;O++)M+=v(),d[g+O]=M+f;f+=b,g+=F}if(f!==e||g!==n)throw new Error("NKC1 groups are incomplete");return{positions:h,indices:d}}function bg(i){const e=i.routes.fast_lane.map(h=>({x:h[0],y:h[1],z:h[2],s:h[3],id:h[4]})),n=e.length,s=e.map((h,d)=>{const f=e[Math.max(0,d-1)],g=e[Math.min(n-1,d+1)],_=g.x-f.x,m=g.z-f.z,p=Math.hypot(_,m)||1;return{x:_/p,z:m/p}});let r=1/0,a=-1/0,o=1/0,l=-1/0;for(const h of e)h.x<r&&(r=h.x),h.x>a&&(a=h.x),h.z<o&&(o=h.z),h.z>l&&(l=h.z);const c=e[n-1].s;function u(h,d,f=null,g=15){if(f==null){let p=0,x=1/0;for(let y=0;y<n;y++){const b=e[y].x-h,F=e[y].z-d,P=b*b+F*F;P<x&&(x=P,p=y)}return p}let _=f,m=1/0;for(let p=-g;p<=g;p++){const x=((f+p)%n+n)%n,y=e[x].x-h,b=e[x].z-d,F=y*y+b*b;F<m&&(m=F,_=x)}return _}return{lane:e,tangents:s,nearestIndex:u,bounds:{minX:r,maxX:a,minZ:o,maxZ:l},total:c}}const Eg=2,Jl=60,jl=180,Ql=.5;class wg{constructor(t,e){this.course=e,this.gates=ue.gateKeys.map((n,s)=>{const r=t.matrices[n+"_L"],a=t.matrices[n+"_R"];if(!r||!a)throw new Error("缺少门线矩阵 "+n);const o={x:r[12],z:r[14]},l={x:a[12],z:a[14]};let c=r[8],u=r[10];const h=Math.hypot(c,u)||1;c/=h,u/=h;const d=l.x-o.x,f=l.z-o.z,g=Math.hypot(d,f),_=e.nearestIndex((o.x+l.x)/2,(o.z+l.z)/2);return{index:s,key:n,L:o,R:l,width:g,gx:d/g,gz:f/g,nx:c,nz:u,nearest:_,s:e.lane[_].s,armed:!1,lastEvent:-1/0,tangentDot:c*e.tangents[_].x+u*e.tangents[_].z}}),this.resetAll()}resetAll(){this.state="runout",this.expected=0,this.lapNo=0,this.lapStart=0,this.sectorStart=0,this.sectors=[],this.invalid=new Set,this.lastLap=null;for(const t of this.gates)t.armed=!1,t.lastEvent=-1/0}resync(t){for(const e of this.gates){const n=(t.x-e.L.x)*e.nx+(t.z-e.L.z)*e.nz;e.armed=n<=-.8,e.lastEvent=-1/0}}addInvalid(t){this.state==="timing"&&this.invalid.add(t)}signedDist(t,e,n){return(e-t.L.x)*t.nx+(n-t.L.z)*t.nz}update(t,e,n,s,r=!1){const a=[],o=e.x-t.x,l=e.z-t.z,c=Math.hypot(o,l),u=Math.max(1,Math.ceil(c/.5));for(let h=0;h<u;h++){const d=h/u,f=(h+1)/u,g=t.x+o*d,_=t.z+l*d,m=t.x+o*f,p=t.z+l*f,x=n+(s-n)*d,y=n+(s-n)*f;for(const b of this.gates){const F=this.signedDist(b,g,_),P=this.signedDist(b,m,p);if(F<=-.8&&(b.armed=!0),F<0&&P>=0){const A=F/(F-P),R=g+(m-g)*A,Z=_+(p-_)*A,v=(R-b.L.x)*b.gx+(Z-b.L.z)*b.gz;v>=-Ql&&v<=b.width+Ql?b.armed&&!r&&x-b.lastEvent>=Eg-1e-6&&y>b.lastEvent&&(b.lastEvent=x+(y-x)*A,b.armed=!1,this.handleGate(b,b.lastEvent,a)):b.armed=!1}else P<=-.8&&(b.armed=!0)}}return a}handleGate(t,e,n){const s=t.index;if(s===0){if(this.state==="runout"){this.startLap(e,n);return}this.expected!==0&&this.invalid.add("cut"),this.finishLap(e,n),this.startLap(e,n);return}this.state==="timing"&&(this.expected===s?(this.sectors.push(e-this.sectorStart),this.sectorStart=e,this.expected=(s+1)%3,n.push({type:"sector",gate:s,time:e,sectorMs:Math.round((e-this.lapStart)*1e3)})):(this.invalid.add("cut"),this.expected=(s+1)%3))}startLap(t,e){this.state="timing",this.lapNo+=1,this.lapStart=t,this.sectorStart=t,this.sectors=[],this.invalid=new Set,this.expected=1,e.push({type:"lapStart",lapNo:this.lapNo,time:t})}finishLap(t,e){const n=t-this.lapStart,s=[...this.invalid],r=s.length===0&&n>=Jl&&n<=jl;s.length===0&&(n<Jl||n>jl)&&s.push("time");const a=this.sectors.slice();this.state==="timing"&&a.push(t-this.sectorStart);const o={type:"lap",lapNo:this.lapNo,lapTimeMs:Math.round(n*1e3),valid:r,reasons:s,sectorsMs:a.map(l=>Math.round(l*1e3)),time:t};this.lastLap=o,e.push(o)}snapshot(t){const e=this.state==="timing";return{state:this.state,lapNo:this.lapNo,timing:e,currentMs:e?Math.max(0,Math.round((t-this.lapStart)*1e3)):0,sectorMs:e?Math.max(0,Math.round((t-this.sectorStart)*1e3)):0,sectors:this.sectors.slice(),invalidReasons:[...this.invalid],lastLap:this.lastLap,expected:this.expected}}}function tc(i){i.tireLoad=i.kerb=i.bump=i.slip=i.travel=i.kerbLoad=0,i.frontGrip=i.rearGrip=1,i.wheelHits=[]}function Tg(i,t,e,n){const s=i.wheelHits,r=Math.abs(i.speed);let a=0;for(let d=0;d<4;d++){const f=d%2?-.52:.52,g=d<2?.48:-.48;s[d]=i.world.groundAt(i.pos.x+e*f+t*g,i.pos.z-t*f+e*g,i.pos.y+.8),ue.surfaces[s[d]?.surface]?.rumble&&a++}i.travel+=r*n;const o=Math.min(1,r/16);i.kerbLoad=a/4,i.kerb=Math.sqrt(i.kerbLoad)*o;function l(d){const f=ue.surfaces[d?.surface];return f?.drivable?f.friction/.99*(f.rumble?.81-.22*o:1):.25}i.frontGrip=(l(s[0])+l(s[1]))/2,i.rearGrip=(l(s[2])+l(s[3]))/2;const c=i.travel,h=o*(.0025*Math.sin(c*2.7)+.0015*Math.sin(c*5.1))+i.kerb*(.017*Math.sin(c*6.8)+.009);i.bump+=(h-i.bump)*Math.min(1,n*85)}function Ag(i,t,e,n){const[s,r,a,o]=i.wheelHits;if(!s||!r||!a||!o)return t;const l=(s.y+r.y+a.y+o.y)/4;if(Math.abs(l-t.y)>.18)return t;const c=Zt((s.y+a.y-r.y-o.y)/2.08,-.25,.25),u=Zt((s.y+r.y-a.y-o.y)/1.92,-.25,.25),h=1/Math.hypot(c,1,u);return{y:l,nx:-(c*n+u*e)*h,ny:h,nz:(c*e-u*n)*h,surface:t.surface}}function Rg(i,t,e,n,s,r){const a=ue.kart,o=Math.abs(t),l=a.wheelbase/2,c=Zt(n*.006,-.06,.09),u=a.latGripAccel*i.frontGrip*(1-c)*(1-.15*s**2),h=a.latGripAccel*i.rearGrip*(1+c)*(1-.045*s**2-.1*Math.max(0,n/11)**2),d=Zt(s*3,0,1),f=a.latGripAccel+d*(Math.min(u,h,a.latGripAccel)*.96-a.latGripAccel),g=-i.steer*Math.min(a.maxSteer,Math.atan(a.wheelbase*f*a.steerAssist/Math.max(t*t,2.25))),_=o>.12?t*Math.tan(g)/a.wheelbase:0,m=Zt((t-2)/3,0,1),p=t*Math.tan(g)-e-l*i.yawRate,x=l*i.yawRate-e,y=Zt(48*p,-u,u),b=Zt(48*x,-h,h);i.cornerDrag=m*Math.max(0,y*Math.tan(g))*.5,i.tireLoad=m*Math.max(Math.abs(y)/Math.max(u,.01),Math.abs(b)/Math.max(h,.01));const F=(y-b)*l/(2*.31)+d*9*(_-i.yawRate),P=1.26*a.latGripAccel/Math.max(o,4);i.yawRate=Zt(i.yawRate+r*(m*F+(1-m)*30*(_-i.yawRate)),-P,P),i.slip=m*Zt((Math.max(Math.abs(p),Math.abs(x))-.32)*1.3,0,1);const A=Zt(-e/r,-h,h);return e+r*(m*(y+b)/2+(1-m)*A)}const ya=9.81,ec=60/(2*Math.PI);class Cg{constructor(t){this.brakePressure=0,this.world=t,tc(this),this.pos={x:0,y:0,z:0},this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.surface="ROAD",this.normal={x:0,y:1,z:0},this.grounded=!0,this.contacts=0,this.lastWallHit=null,this.airTime=0,this.gear=1,this.rpm=ue.kart.idleRpm,this.shiftTimer=0,this.shiftTotal=0,this.shiftTarget=1,this.reverseHold=0,this.shiftCount=0,this.limiterHits=0,this._driveFactor=0}placeAt(t,e,n,s=null){this.brakePressure=0,tc(this),this.pos.x=t,this.pos.z=e,this.yaw=n,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.gear=1,this.rpm=ue.kart.idleRpm,this.shiftTimer=0,this.shiftTarget=1,this.reverseHold=0;const r=s!==null?s+2:500,a=this.world.groundAt(t,e,r)||this.world.groundAt(t,e,500);a?(this.pos.y=a.y,this.normal={x:a.nx,y:a.ny,z:a.nz},this.surface=a.surface,this.grounded=!0,this.airTime=0):this.grounded=!1}get speed(){return this.vx*Math.sin(this.yaw)+this.vz*Math.cos(this.yaw)}get speedKmh(){return Math.abs(this.speed)*3.6}get gearLabel(){return this.gear<0?"R":String(this.gear)}_beginShift(t,e,n,s){return this.shiftTimer>0?!1:(this.shiftTarget=t,this.shiftTimer=e,this.shiftTotal=e,this.shiftCount++,s.push({type:"shift",dir:n,from:this.gear,to:t}),!0)}step(t,e){const n=ue.kart,s=[],r=Zt(e.steer,-1,1),a=r-this.steer,l=(Math.abs(r)>Math.abs(this.steer)?n.steerBuildRate:n.steerReturnRate)*t;this.steer+=Math.abs(a)<=l?a:Math.sign(a)*l;const c=Math.sin(this.yaw),u=Math.cos(this.yaw);let h=this.vx*c+this.vz*u,d=this.vx*u-this.vz*c;const f=ue.surfaces[this.surface]||ue.surfaces.ROAD,g=f.friction/.99;Tg(this,c,u,t);let _=1;f.key==="GRASS"?_=7:f.key==="RUNOFF"?_=2.2:(f.key==="KERB"||f.key==="RUMBLE")&&(_=1.15);const m=n.crr*_,p=Zt(e.throttle,0,1),x=Zt(e.brake,0,1);this.brakePressure=Math.min(x,this.brakePressure+t/.14);const y=this.brakePressure;let b=0;if(this.gear<0?p>.05&&h>-.4&&(this.gear=1,this.shiftTimer=0,this.reverseHold=0,this.rpm=n.idleRpm):h<.35&&y>.3&&p<.05?(this.reverseHold+=t,this.reverseHold>=n.reverseHoldTime&&(this.gear=-1,this.shiftTimer=0,this.reverseHold=0,s.push({type:"shift",dir:"reverse",from:1,to:-1}))):this.reverseHold=0,this.gear<0){this.shiftTimer=0,y>.02&&h>-n.reverseMaxSpeed&&(b-=y*n.reverseAccel);const U=Math.abs(h)/n.wheelRadius*Math.abs(n.reverseRatio)*n.finalDrive*ec;this.rpm=Zt(Math.max(U,n.idleRpm),0,n.limiterRpm+400),this._driveFactor=y>.02?.5:0}else{this.shiftTimer>0&&(this.shiftTimer-=t,this.shiftTimer<=0&&(this.shiftTimer=0,this.gear=this.shiftTarget,s.push({type:"gear",gear:this.gear})));const U=n.gears[this.gear-1],V=Math.abs(h)/n.wheelRadius*U*n.finalDrive*ec;if(this.shiftTimer<=0&&h>.8){if(V>=n.shiftUpRpm&&this.gear<n.gears.length&&p>.05)this._beginShift(this.gear+1,n.shiftUpTime,"up",s);else if(this.gear>1){const q=p>.05?n.shiftDownRpm:n.downshiftCoastRpm;V<q&&this._beginShift(this.gear-1,n.shiftDownTime,"down",s)}}if(this.shiftTimer<=0){const q=Math.max(V,n.launchRpm);if(p>0&&h>=-.3&&q<n.limiterRpm){const w=Mg(q);let Q=p*w*U*n.finalDrive/n.wheelRadius*n.driveEfficiency/n.mass;const k=f.drivable?g:g*.55,ct=n.tractionAccel*Math.min(k,this.rearGrip);Q>ct&&(Q=ct),b+=Q}else q>=n.limiterRpm&&p>.05&&this.limiterHits++;if(p<.02&&h>.4){const w=n.coastTorqueRef*(.35+Math.min(1,V/n.coastRpmRef));b-=(1-.75*y)*(w*U*n.finalDrive)/n.wheelRadius/n.mass}this.rpm=Zt(Math.max(V,p>.05?n.launchRpm:n.idleRpm),0,n.limiterRpm+400),this._driveFactor=p>.05?1:0}else this.rpm=Zt(this.rpm-9e3*t,n.idleRpm,n.limiterRpm),this._driveFactor=0;y>0&&h>.05&&(b-=y*n.brakeDecel*(f.drivable?1:.55))}const F=.5*n.airDensity*n.cdA*h*Math.abs(h)/n.mass;let P=0;Math.abs(h)>.05?P=Math.sign(h)*m*ya:p<.02&&y<.02&&(h=0),b-=F+P+Math.sign(h)*this.kerbLoad*Math.min(4,Math.abs(h)*.19),p<.02&&y<.02&&Math.abs(h)<4&&(b-=Math.sign(h)*2.4*(1-Math.abs(h)/4));const A=h;h+=b*t,this.gear>0&&y>0&&p<.05&&A>0&&h<0&&(h=0),this.gear<0&&h<-n.reverseMaxSpeed&&(h=-n.reverseMaxSpeed),p<.02&&y<.02&&Math.abs(h)<.22&&(h=0),d=Rg(this,h,d,b,y,t),h-=this.cornerDrag*t,this.vx=h*c+d*u,this.vz=h*u-d*c,this.yaw+=this.yawRate*t,this.pos.x+=this.vx*t,this.pos.z+=this.vz*t;const R=Math.sin(this.yaw),Z=Math.cos(this.yaw);let v=null;for(const U of[n.bodyCircleOffset,-n.bodyCircleOffset]){const V=this.pos.x+R*U,q=this.pos.z+Z*U,w=this.world.resolveCircle(V,q,n.bodyRadius);if(w){this.pos.x+=w.x-V,this.pos.z+=w.z-q;const Q=this.vx*w.nx+this.vz*w.nz;if(Q<0){const k=-Q;this.vx-=1.12*Q*w.nx,this.vz-=1.12*Q*w.nz,this.vx*=.965,this.vz*=.965,v={nx:w.nx,nz:w.nz,depth:w.depth,impact:k,surface:w.surface}}}}v&&(this.contacts++,this.yawRate*=.55,v.impact>1.2&&(s.push({type:"wall",...v}),this.lastWallHit=v));const M=this.world.groundAt(this.pos.x,this.pos.z,this.pos.y+.9),O=M&&Ag(this,M,c,u);if(O){const U=O.y-this.pos.y,V=(1.5+Math.abs(h)*.22)*t;this.pos.y+=Math.abs(U)<=V?U:Math.sign(U)*V,this.normal.x+=(O.nx-this.normal.x)*Math.min(1,12*t),this.normal.y+=(O.ny-this.normal.y)*Math.min(1,12*t),this.normal.z+=(O.nz-this.normal.z)*Math.min(1,12*t);const q=Math.hypot(this.normal.x,this.normal.y,this.normal.z)||1;this.normal.x/=q,this.normal.y/=q,this.normal.z/=q,this.surface=O.surface,this.grounded=!0,this.airTime=0,this.vx+=ya*this.normal.y*this.normal.x*t,this.vz+=ya*this.normal.y*this.normal.z*t}else this.grounded=!1,this.airTime+=t;return s}}const Lg={radius:.58,offset:.36,hitMargin:.18,maxPush:.1,restitution:.3,friction:.06,yawKick:.5,maxYawKick:2.4,maxYawNudge:.05,maxHeightGap:1.6,impulseCooldown:.1,impulseCooldownSteps:24},nc=(i,t,e)=>i<t?t:i>e?e:i;function Pg(i,t,e,n,s,r,a,o,l){let c=null;for(const u of[l.offset,-l.offset]){const h=i+e*u,d=t+n*u;for(const f of[l.offset,-l.offset]){const g=s+a*f,_=r+o*f,m=h-g,p=d-_,x=Math.hypot(m,p);(!c||x<c.d)&&(c={d:x,dx:m,dz:p,cx:(h+g)/2,cz:(d+_)/2})}}return c}function Dg(i,t,e=Lg,n=null){const s=[];if(!t||!t.length)return s;const r=e.radius*2,a=r+e.hitMargin+e.offset*2+.5,o=ue.kart.mass*(1.9*1.9+1.3*1.3)/12,l=i._kartBump||(i._kartBump={calls:0,last:new Map});l.calls++;const c=n!=null&&Number.isFinite(n)?n:l.calls;for(const u of t){if(!u||!Number.isFinite(u.x)||!Number.isFinite(u.z)||!Number.isFinite(u.yaw)||u.y!=null&&Number.isFinite(u.y)&&Math.abs(u.y-i.pos.y)>e.maxHeightGap||Math.hypot(u.x-i.pos.x,u.z-i.pos.z)>a)continue;const h=Math.sin(i.yaw),d=Math.cos(i.yaw),f=Math.sin(u.yaw),g=Math.cos(u.yaw),_=Pg(i.pos.x,i.pos.z,h,d,u.x,u.z,f,g,e);if(!_)continue;const m=r-_.d;if(m<=-e.hitMargin)continue;let p=h,x=d;_.d>1e-4&&(p=_.dx/_.d,x=_.dz/_.d);const y=m>0,b=y?Math.min(m,e.maxPush):0;i.pos.x+=p*b,i.pos.z+=x*b;let F=u.vx,P=u.vz;if(!Number.isFinite(F)||!Number.isFinite(P)){const k=Math.max(0,Number(u.kmh)||0)/3.6;F=f*k,P=g*k}const A=i.vx-F,R=i.vz-P,Z=A*p+R*x;let v=0,M=0,O=!1;if(Z<0){v=-Z;const k=l.last.get(u.id);if(!(k!=null&&(n!=null&&Number.isFinite(n)?c-k<e.impulseCooldown:c-k<e.impulseCooldownSteps))){M=-(1+e.restitution)*Z*.5,i.vx+=M*p,i.vz+=M*x;const yt=-x,bt=p,Gt=A*yt+R*bt;i.vx-=yt*Gt*e.friction,i.vz-=bt*Gt*e.friction,l.last.set(u.id,c),O=!0}}if(!y&&v<=0)continue;const U=_.cx-i.pos.x,V=_.cz-i.pos.z,q=v>0?M:b*30,w=V*q*p-U*q*x,Q=nc(w*ue.kart.mass/o*e.yawKick,-e.maxYawKick,e.maxYawKick);i.yawRate+=Q,i.yaw+=nc(Q*.02,-e.maxYawNudge,e.maxYawNudge),s.push({type:"kart",id:u.id,impact:v,nx:p,nz:x,depth:m,overlapping:y,applied:O})}return s}function He(i,t=.6,e=.2){return new Kn({color:i,roughness:t,metalness:e})}function Fe(i,t,e,n,s,r,a,o=0,l=0,c=0){const u=new ce(new _n(i,t,e),n);return u.position.set(s,r,a),u.rotation.set(o,l,c),u}function Ig(){const i=new Ce;i.name="kart";const t=He(1579808,.55,.35),e=He(3422788,.5,.55),n=He(16761370,.42,.2),s=He(855568,.92,.02),r=He(789775,.9,.02),a=He(10134189,.32,.85),o=He(15922680,.3,.15),l=He(792096,.1,.6);i.add(Fe(.82,.045,1.72,t,0,.085,0)),i.add(Fe(.08,.07,1.78,e,.28,.125,0)),i.add(Fe(.08,.07,1.78,e,-.28,.125,0));for(const U of[-1,1])i.add(Fe(.17,.15,.86,e,U*.55,.17,-.04)),i.add(Fe(.18,.022,.78,n,U*.55,.252,-.04));i.add(Fe(.56,.11,.42,e,0,.155,.84)),i.add(Fe(.36,.04,.3,n,0,.22,.86));const c=new ce(new gn(.032,.032,.96,10),n);c.rotation.z=Math.PI/2,c.position.set(0,.16,1.02),i.add(c);const u=new ce(new gn(.036,.036,1.1,10),e);u.rotation.z=Math.PI/2,u.position.set(0,.2,-1),i.add(u),i.add(Fe(.34,.3,.36,a,.26,.3,-.6)),i.add(Fe(.12,.1,.22,t,.44,.38,-.52));const h=new ce(new gn(.05,.06,.42,10),a);h.rotation.x=Math.PI/2-.25,h.position.set(.34,.36,-.86),i.add(h),i.add(Fe(.42,.08,.44,r,0,.2,-.3)),i.add(Fe(.42,.52,.07,r,0,.46,-.52,-.22,0,0));const d=new ce(new fs(.16,.3,6,12),t);d.position.set(0,.62,-.26),d.rotation.x=-.2,i.add(d);const f=new ce(new hi(.148,20,14),o);f.position.set(0,1,-.2),i.add(f);const g=new ce(new hi(.152,16,10,0,Math.PI*.9,Math.PI*.32,Math.PI*.26),l);g.position.set(0,1,-.2),g.rotation.y=-Math.PI*.1,i.add(g);const _=Fe(.05,.05,.3,n,0,1.13,-.17);i.add(_);const m=new Ce;m.position.set(0,.78,.18),m.rotation.x=-.6;const p=new ce(new ks(.125,.02,8,20),t);m.add(p);const x=new ce(new gn(.035,.035,.05,10),a);x.rotation.x=Math.PI/2,m.add(x),m.add(Fe(.22,.028,.028,n,0,0,0)),i.add(m);const y=[],b=(U,V,q,w,Q)=>{const k=new gn(q,q,w,18);k.rotateZ(Math.PI/2);const ct=new ce(k,s),yt=new gn(q*.55,q*.55,w+.012,12);yt.rotateZ(Math.PI/2),ct.add(new ce(yt,a));const bt=new Ce;bt.position.set(U,q,V),bt.add(ct),i.add(bt),y.push({pivot:bt,mesh:ct,r:q,front:Q})};b(.65,.525,.135,.13,!0),b(-.65,.525,.135,.13,!0),b(.66,-.525,.16,.17,!1),b(-.66,-.525,.16,.17,!1);const F=new ce(new Fo(.95,24),new Co({color:0,transparent:!0,opacity:.3,depthWrite:!1}));F.rotation.x=-Math.PI/2,F.position.y=.025,i.add(F);const P=new Ce;P.name="cockpit";const A=new Ce;A.position.set(0,-.3,-.56),A.rotation.x=-.5;const R=new Ce,Z=new ce(new ks(.112,.019,10,28),He(1184792,.62,.25));R.add(Z);for(const U of[-1,1]){const V=new ce(new fs(.022,.055,4,8),He(1777445,.7,.05));V.rotation.z=Math.PI/2,V.position.set(U*.112,0,0),R.add(V)}R.add(Fe(.21,.022,.02,He(2896184,.4,.65),0,0,0)),R.add(Fe(.022,.1,.02,He(2896184,.4,.65),0,.05,0));const v=new ce(new gn(.03,.03,.035,12),He(16761370,.42,.35));v.rotation.x=Math.PI/2,R.add(v),A.add(R),P.add(A);const M=Fe(.96,.1,.6,He(1843238,.6,.3),0,-.68,-1.18,.06,0,0);P.add(M),P.add(Fe(.38,.016,.12,He(16761370,.45,.2),0,-.615,-.99,.06,0,0));const O=Fe(.24,.06,.025,He(790549,.35,.4),0,-.415,-.82,-.5,0,0);P.add(O);for(let U=0;U<5;U++){const V=Fe(.022,.015,.01,He(3093562,.3,.2),-.064+U*.032,-.405,-.806,-.5,0,0);V.name="led"+U,P.add(V)}for(const U of[-1,1]){const V=new ce(new gn(.12,.12,.11,16),He(855568,.9,.02));V.geometry.rotateZ(Math.PI/2),V.position.set(U*.62,-.76,-1.26),V.name="frontWheel"+U,P.add(V)}return P.visible=!1,{kart:i,overlay:P,wheels:y,steerWheelSpin:R,cockpitLeds:[0,1,2,3,4].map(U=>P.getObjectByName("led"+U))}}class ic{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.loading=null,this.profile=null}async start(t){if(this.ready){this.resume();return}return this.loading?this.loading:(this.profile=t,this.loading=this._init(t).catch(e=>{console.warn("[audio] init failed",e),this.ready=!1}),this.loading)}async _init(t){const e=window.AudioContext||window.webkitAudioContext;if(!e)throw new Error("no AudioContext");const n=new e;this.ctx=n;const s=Object.entries(t.files||{}),r={};await Promise.all(s.map(async([c,u])=>{const h=await(await fetch(zo(`./assets/kart/${t.dir}/${u}.ogg`))).arrayBuffer();r[c]=await n.decodeAudioData(h)})),this.buffers=r,this.master=n.createGain(),this.master.gain.value=1e-4,this.master.connect(n.destination),this.loops={};for(const c of["idle","mid","high","off","skid","roll"]){if(!r[c])continue;const u=n.createBufferSource();u.buffer=r[c],u.loop=!0;const h=n.createGain();h.gain.value=0,u.connect(h),h.connect(this.master),u.start(0),this.loops[c]={src:u,g:h}}const a=n.createBuffer(1,n.sampleRate*2,n.sampleRate),o=a.getChannelData(0);for(let c=0;c<o.length;c++)o[c]=Math.random()*2-1;this.scrub=n.createGain(),this.scrub.gain.value=0,this.band=n.createBiquadFilter(),this.band.type="bandpass",this.band.Q.value=1.4;const l=n.createBufferSource();l.loop=!0,l.buffer=a,l.connect(this.band).connect(this.scrub).connect(this.master),l.start(),this.ready=!0,this.resume()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}setMuted(t){this.muted=!!t}_set(t,e,n=.04){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,n)}update(t,e){if(!this.ready||!this.ctx||this.ctx.state!=="running"||!this.profile)return;const n=ue.kart,s=t.rpm,r=e.throttle,a=Math.max(1,n.limiterRpm-n.idleRpm),o=Zt((s-n.idleRpm)/a,0,1.05),l={idle:0,mid:0,high:0};if(o<.3)l.idle=1;else if(o<.45){const M=(o-.3)/.15;l.idle=1-M,l.mid=M}else if(o<.68)l.mid=1;else if(o<.82){const M=(o-.68)/.14;l.mid=1-M,l.high=M}else l.high=1;const c=t.shiftTimer>0?0:Zt(r,0,1),u=this.ctx.currentTime,h=Zt(u-(this.lastMixTime??u),0,.1);this.lastMixTime=u,this.slowLoad=c+((this.slowLoad??0)-c)*Math.exp(-h/.19);const d=Math.max(0,c-this.slowLoad),f=Zt(1-o/.55,0,1),g=c*f*.74;l.idle*=1-g,l.mid+=(1-l.mid)*g;const _=r<.05&&o>.35?.85:t.gear<0?.45:0,m=(.72+.38*c+.14*d)*(1-.5*_),p=this.muted?0:1;this._set(this.master.gain,p*.85,.06);const x=this.profile.refs||{idle:3600,mid:8500,high:12e3,off:1e4};this.loops.idle&&(this._set(this.loops.idle.g.gain,l.idle*.62*m),this._set(this.loops.idle.src.playbackRate,Zt(s/x.idle,.65,1.45),.03)),this.loops.mid&&(this._set(this.loops.mid.g.gain,l.mid*.55*m),this._set(this.loops.mid.src.playbackRate,Zt(s/x.mid+f*(.08*c+.08*d),.68,1.45),.03)),this.loops.high&&(this._set(this.loops.high.g.gain,l.high*.52*m),this._set(this.loops.high.src.playbackRate,Zt(s/x.high,.72,1.3),.03)),this.loops.off&&(this._set(this.loops.off.g.gain,_*.58),this._set(this.loops.off.src.playbackRate,Zt(s/x.off,.65,1.4),.03));const y=Math.abs(t.vx*Math.cos(t.yaw)-t.vz*Math.sin(t.yaw)),b=Zt((t.speedKmh-5)/29,0,1),F=t.gear>0?t.brakePressure:0,P=Math.hypot(t.tireLoad,F*.77),A=b*Zt((P-.25)/.8,0,1),R=Math.max(t.slip,Zt((y-.65)/2.5,0,1)),Z=b*Zt(.38*Zt((P-.78)/.32,0,1)+R,0,1);this._set(this.scrub.gain,.14*A+.07*t.kerb,.035),this._set(this.band.frequency,550+b*450+650*R,.05),this.loops.skid&&(this._set(this.loops.skid.g.gain,Z*.62),this._set(this.loops.skid.src.playbackRate,Zt(.67+t.speedKmh/220+.23*R,.67,1.45),.05));const v=Zt(t.speedKmh/120,0,1)*.3*(t.surface==="ROAD"?1:.4);this.loops.roll&&(this._set(this.loops.roll.g.gain,v),this._set(this.loops.roll.src.playbackRate,Zt(t.speedKmh/70,.45,1.9),.05))}oneShot(t,e=.5,n=1){if(!this.ready||this.muted||!this.buffers||!this.buffers[t])return;const s=this.ctx,r=s.createBufferSource();r.buffer=this.buffers[t],r.playbackRate.value=n;const a=s.createGain();a.gain.value=e,r.connect(a),a.connect(this.master),r.start()}onShift(t){t.dir==="up"?this.oneShot("up",.5,.95):t.dir==="down"?this.oneShot("down",.45,1):t.dir==="reverse"&&this.oneShot("down",.4,.8)}onWall(t){this.oneShot("down",Zt(t/18,.15,.55),.55)}}const ou=new Set(["KeyW","ArrowUp"]),Ug=new Set(["KeyS","ArrowDown","Space"]),Ng=new Set(["KeyA","ArrowLeft"]),Fg=new Set(["KeyD","ArrowRight"]),Og=new Set([...ou,...Ug,...Ng,...Fg]),zg=85,vr=6,sc="nkv1:controlMode",Bg=32,Sa=2.5,kg=16,Hg=1500,Gg={gas:9,brake:12},ba=Math.PI/180;function Vg(i,t,e){const n=i*ba,s=t*ba,r=Math.sin(s)*Math.cos(n),a=-Math.sin(n);let o=r,l=a;const c=(Math.round(e)%360+360)%360;return c===90?(o=-a,l=r):c===270?(o=a,l=-r):c===180&&(o=-r,l=-a),Math.atan2(o,Math.max(.25,-l))/ba}class Wg{constructor(){this.keys=new Set,this.analog={gas:{value:0,pointerId:null,startY:0,travel:50,visTravel:80},brake:{value:0,pointerId:null,startY:0,travel:50,visTravel:80}},this.wheel={steer:0,angleDeg:0,dragging:!1,pointerId:null,prevAngle:0,radius:90,maxDeg:zg},this.controlMode="wheel",this.restoreTilt=!1;try{const t=typeof localStorage<"u"?localStorage.getItem(sc):null;this.restoreTilt=t==="tilt"}catch{}this.hold={gas:{value:0,on:!1,pointerId:null},brake:{value:0,on:!1,pointerId:null}},this.tilt={listening:!1,active:!1,source:"",error:"",rawDeg:0,offset:0,value:0,lastEvent:-1/0,nextProbe:0,needOffset:!0,pending:!1},this.handlers={},this.touchSeen=!1,this.screenAngleOverride=null,this._onOrient=t=>{if(!Number.isFinite(t.beta)||!Number.isFinite(t.gamma)||Math.abs(t.beta)>180||Math.abs(t.gamma)>90)return;const e=typeof window<"u"?window.screen:null,n=this.screenAngleOverride!=null?this.screenAngleOverride:e&&e.orientation&&typeof e.orientation.angle=="number"?e.orientation.angle:typeof window<"u"&&typeof window.orientation=="number"?window.orientation:0;this.tilt.rawDeg=Vg(t.beta,t.gamma,n),this.tilt.lastEvent=performance.now()}}on(t,e){var n;((n=this.handlers)[t]||(n[t]=[])).push(e)}emit(t,e){for(const n of this.handlers[t]||[])n(e)}attach(){document.body.classList.toggle("ctl-tilt",this.controlMode==="tilt"),document.body.classList.toggle("ctl-wheel",this.controlMode!=="tilt"),window.addEventListener("keydown",e=>{const n=e.target;if(n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.tagName==="SELECT"||n.isContentEditable))return;const s=e.code;if(Og.has(s)){if(e.preventDefault(),!e.repeat){if(pg(s))return;this.keys.add(s),this.playing||this.maybeStart(s)}return}e.repeat||(s==="KeyR"?(e.preventDefault(),this.emit("reset")):s==="KeyC"?(e.preventDefault(),this.emit("camera")):s==="Escape"||s==="KeyP"?(e.preventDefault(),this.emit("pause")):s==="KeyM"?(e.preventDefault(),this.emit("audio")):s==="Enter"&&(e.preventDefault(),this.emit("confirm")))}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)});const t=()=>{this.keys.clear(),this._releasePush("gas"),this._releasePush("brake"),this._releaseWheel(),this._releaseHold(),this._syncPushes&&this._syncPushes();const e=document.getElementById("wheel-zone");e&&e.classList.remove("grabbing")};window.addEventListener("blur",()=>{t(),this.emit("blur")}),window.addEventListener("orientationchange",t),document.addEventListener("visibilitychange",()=>{document.hidden&&(t(),this.emit("hidden"))}),this._attachTouch(),this.tiltStatus().needsPermission||this._listenTilt()}maybeStart(t){(ou.has(t)||t==="Enter"||t==="Space")&&this.emit("startKey")}setControlMode(t){if(t!=="wheel"&&t!=="tilt"||t==="tilt"&&(!this.tilt.active||this._readTilt(performance.now())===null))return!1;this.restoreTilt=!1;try{localStorage.setItem(sc,t)}catch{}return this.controlMode===t||(this.clear(),this.recalibrate(),this.controlMode=t,document.body.classList.toggle("ctl-tilt",t==="tilt"),document.body.classList.toggle("ctl-wheel",t==="wheel"),this.emit("controlmode",t)),!0}_listenTilt(){this.tilt.listening||(this.tilt.listening=!0,window.addEventListener("deviceorientation",this._onOrient))}async requestTiltPermission(){const t=this.tilt;if(!(t.pending||!this.tiltStatus().needsPermission)){t.pending=!0,this.emit("tilt");try{await window.DeviceOrientationEvent.requestPermission()==="granted"?(t.error="",this._listenTilt()):t.error="未获体感权限"}catch{t.error="体感授权失败"}finally{t.pending=!1,this.emit("tilt")}}}_readTilt(t){const e=this.tilt;if(t-e.lastEvent<Hg)return e.source="sensor",e.rawDeg;const n=window.KartApp;if(n&&typeof n.getTilt=="function")try{const s=n.getTilt();if(Number.isFinite(s)&&Math.abs(s)<=180)return e.source="bridge",e.rawDeg=s,s}catch{}return e.source="",null}recalibrate(){this.tilt.needOffset=!0,this.tilt.value=0}tiltStatus(){const t=this.tilt;return{controlMode:this.controlMode,listening:t.listening,active:t.active,source:t.source,pending:t.pending,error:t.error,needsPermission:!t.listening&&!t.active&&window.isSecureContext&&typeof window.DeviceOrientationEvent?.requestPermission=="function"}}update(t,e=!1){const n=this.tilt,s=performance.now();if(e||(this.restoreTilt=!1),this.controlMode==="tilt"||s>=n.nextProbe){n.nextProbe=s+200;const r=n.source,a=this._readTilt(s);if(r!==n.source&&this.recalibrate(),n.active!==(a!==null)&&(n.active=a!==null,n.active&&this.restoreTilt&&this.setControlMode("tilt"),!n.active&&this.controlMode==="tilt"&&(this.setControlMode("wheel"),this.emit("tiltlost")),this.emit("tilt")),this.controlMode==="tilt"&&a!==null){n.needOffset&&(n.offset=a,n.needOffset=!1);const o=a-n.offset,l=Math.abs(o),c=l<=Sa?0:Math.sign(o)*Math.min(1,(l-Sa)/(Bg-Sa));n.value+=(c-n.value)*Math.min(1,kg*t)}}for(const r of["gas","brake"]){const a=this.hold[r];a.value=a.on?Math.min(1,a.value+Gg[r]*t):0,this._syncHold(r)}}_releaseWheel(){this.wheel.dragging=!1,this.wheel.pointerId=null,this.wheel.steer=0,this.wheel.angleDeg=0}_releasePush(t){const e=this.analog[t];e&&(e.pointerId=null,e.value=0)}_releaseHold(){for(const t of["gas","brake"]){const e=this.hold[t];e.on=!1,e.pointerId=null,e.value=0,this._syncHold(t)}}_syncHold(t){const e=this._holdEls&&this._holdEls[t];if(!e)return;const n=this.hold[t];if(e.value===n.value&&e.down===n.on)return;e.value=n.value,e.down=n.on;const s=vr+n.value*(e.travel||0);e.el.classList.toggle("pushing",n.on),e.el.setAttribute("aria-valuenow",n.value.toFixed(2)),e.knob.style.bottom=s+"px",e.fill.style.height=s+"px"}_pushTravel(t){const e=this._pushEls&&this._pushEls[t];if(!e)return 80;const n=e.track.clientHeight-e.knob.offsetHeight-vr*2;return Math.max(44,n)}_syncPushes(){if(this._pushEls)for(const t of["gas","brake"]){const e=this._pushEls[t];if(!e)continue;const n=this.analog[t],s=vr+n.value*(n.visTravel||n.travel);e.knob.style.bottom=`${s.toFixed(1)}px`,e.fill.style.height=`${s.toFixed(1)}px`,e.el.setAttribute("aria-valuenow",n.value.toFixed(2)),e.el.classList.toggle("pushing",n.pointerId!==null)}}_attachTouch(){const t=()=>{document.body.classList.contains("touch")||document.body.classList.add("touch"),this.touchSeen||(this.touchSeen=!0,this.emit("touchdetected"))};window.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&t()},!0),window.addEventListener("touchstart",t,{capture:!0,passive:!0}),this._pushEls={};for(const n of document.querySelectorAll("[data-push]")){const s=n.dataset.push,r={el:n,track:n.querySelector(".push-track"),knob:n.querySelector(".push-knob"),fill:n.querySelector(".push-fill")};this._pushEls[s]=r;const a=this.analog[s];n.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.pointerType==="touch"&&t(),a.pointerId!==null)return;try{n.setPointerCapture(l.pointerId)}catch{}a.pointerId=l.pointerId;const c=r.track.getBoundingClientRect();a.travel=a.visTravel=this._pushTravel(s),a.bottomY=c.top+(c.height+a.travel)/2,a.value=Zt((a.bottomY-l.clientY)/a.travel,0,1),this._syncPushes(),this.playing||this.maybeStart(s==="gas"?"KeyW":"Enter")}),n.addEventListener("pointermove",l=>{a.pointerId===l.pointerId&&(l.preventDefault(),a.value=Zt((a.bottomY-l.clientY)/a.travel,0,1),this._syncPushes())});const o=l=>{a.pointerId===l.pointerId&&(a.pointerId=null,a.value=0,this._syncPushes())};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("lostpointercapture",o)}this._syncPushes(),this._holdEls={};for(const n of document.querySelectorAll("[data-hold]")){const s=n.dataset.hold,r=this._holdEls[s]={el:n,track:n.querySelector(".push-track"),knob:n.querySelector(".push-knob"),fill:n.querySelector(".push-fill")},a=this.hold[s];n.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.pointerType==="touch"&&t(),!(a.pointerId!==null&&a.pointerId!==l.pointerId)){try{n.setPointerCapture(l.pointerId)}catch{}a.pointerId=l.pointerId,r.travel=Math.max(0,r.track.clientHeight-r.knob.offsetHeight-vr*2),a.on=!0,this._syncHold(s),this.playing||this.maybeStart(s==="gas"?"KeyW":"Enter")}});const o=l=>{a.pointerId===l.pointerId&&(a.pointerId=null,a.on=!1,a.value=0,this._syncHold(s))};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("lostpointercapture",o),n.addEventListener("contextmenu",l=>l.preventDefault())}const e=document.getElementById("wheel-zone");if(e){const n=()=>{const a=e.getBoundingClientRect();return{x:a.left+a.width/2,y:a.top+a.height/2}},s=(a,o)=>Math.atan2(a.clientY-o.y,a.clientX-o.x)*(180/Math.PI);e.addEventListener("pointerdown",a=>{if(a.preventDefault(),this.wheel.dragging)return;a.pointerType==="touch"&&t();try{e.setPointerCapture(a.pointerId)}catch{}const o=n();this.wheel.dragging=!0,this.wheel.pointerId=a.pointerId,this.wheel.prevAngle=s(a,o),this.wheel.radius=e.getBoundingClientRect().width/2,e.classList.add("grabbing")}),e.addEventListener("pointermove",a=>{if(!this.wheel.dragging||a.pointerId!==this.wheel.pointerId)return;a.preventDefault();const o=n(),l=s(a,o);let c=l-this.wheel.prevAngle;for(;c>180;)c-=360;for(;c<-180;)c+=360;this.wheel.prevAngle=l;const u=Math.hypot(a.clientX-o.x,a.clientY-o.y),h=Math.max(u,this.wheel.radius*.45);c*=u/h,this.wheel.angleDeg=Zt(this.wheel.angleDeg+c,-this.wheel.maxDeg,this.wheel.maxDeg),this.wheel.steer=this.wheel.angleDeg/this.wheel.maxDeg});const r=a=>{a.pointerId===this.wheel.pointerId&&(this._releaseWheel(),e.classList.remove("grabbing"))};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("lostpointercapture",r)}}get tiltSteer(){return this.controlMode==="tilt"?this.tilt.value:0}get steer(){const t=(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0);return Zt(t+this.wheel.steer+this.tiltSteer,-1,1)}get throttle(){const t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0;return Math.max(t,this.analog.gas.value,this.hold.gas.value)}get brake(){const t=this.keys.has("KeyS")||this.keys.has("ArrowDown")||this.keys.has("Space")?1:0;return Math.max(t,this.analog.brake.value,this.hold.brake.value)}snapshot(){return{steer:this.steer,throttle:this.throttle,brake:this.brake}}clear(){mg(),this.keys.clear(),this._releasePush("gas"),this._releasePush("brake"),this._releaseWheel(),this._releaseHold();const t=document.getElementById("wheel-zone");t&&t.classList.remove("grabbing"),this._syncPushes&&this._syncPushes()}}const lu=1,rc=6e4,ac=18e4;function Cr(){return{v:lu,trackId:ue.trackId,best:null,top5:[],view:"cockpit",stats:{laps:0,valid:0,invalid:0,resets:0}}}function Xg(i){if(!i||i.v!==lu||i.trackId!==ue.trackId)return null;const t=Cr();if(i.best&&typeof i.best.ms=="number"&&i.best.ms>=rc&&i.best.ms<=ac&&(t.best={ms:Math.round(i.best.ms),sectorsMs:Array.isArray(i.best.sectorsMs)?i.best.sectorsMs.slice(0,3):[],at:i.best.at||Date.now()},t.best.sectorsMs.length===3)){const e=t.best.sectorsMs.reduce((n,s)=>n+s,0);Math.abs(e-t.best.ms)>50&&(t.best=null)}return Array.isArray(i.top5)&&(t.top5=i.top5.filter(e=>e&&typeof e.ms=="number"&&e.ms>=rc&&e.ms<=ac).slice(0,5)),(i.view==="cockpit"||i.view==="chase")&&(t.view=i.view),i.stats&&typeof i.stats=="object"&&(t.stats={laps:i.stats.laps|0,valid:i.stats.valid|0,invalid:i.stats.invalid|0,resets:i.stats.resets|0}),t}function oc(i){return i==="otk_kz"?ue.storageKey:`${ue.storageKey}:${i}`}function lc(i=ue.storageKey){let t=!0;try{const e=localStorage.getItem(i);return e?{store:Xg(JSON.parse(e))||Cr(),ok:!0}:{store:Cr(),ok:!0}}catch{return t=!1,{store:Cr(),ok:t}}}function Ps(i,t=ue.storageKey){try{return localStorage.setItem(t,JSON.stringify(i)),!0}catch{return!1}}function qg(i,t){i.stats.laps+=1;const e={ms:t.lapTimeMs,sectorsMs:t.sectorsMs,at:Date.now()};if(t.valid){i.stats.valid+=1;const n=i.best?i.best.ms:1/0,s=e.ms<n;return s&&(i.best={ms:e.ms,sectorsMs:e.sectorsMs,at:e.at}),i.top5=[...i.top5,e].sort((r,a)=>r.ms-a.ms).slice(0,5),{isBest:s,prevBest:Number.isFinite(n)?n:null}}return i.stats.invalid+=1,{isBest:!1,prevBest:null}}function Yg(i){i.best=null,i.top5=[],i.stats.laps=0,i.stats.valid=0,i.stats.invalid=0}const ts=[{id:"otk_kz",name:"Tony Kart OTK KZ",tag:"二冲 125 · 6 挡序列式",gearsLabel:"6 挡自动",topKmh:130,desc:"厂队竞技 KZ：4.149–1.8 六挡、14,000 rpm，极速约 130 km/h。",model:"otk_kz",audioSet:"otk_kz",camera:{eye:[0,.68846,-.403113],pitchDeg:-6,fov:62},params:{mass:145,wheelRadius:.139,gears:[4.149,3.5,3.1,2.7,2.149,1.8],finalDrive:2.7,reverseRatio:-2.298,torqueLut:[[0,0],[1e3,5],[6e3,11],[8500,15],[10500,17],[12e3,18],[13200,20],[14400,14],[15700,6],[16500,5]],idleRpm:3e3,launchRpm:8e3,limiterRpm:14e3,shiftUpRpm:13400,shiftDownRpm:9500,downshiftCoastRpm:8e3,shiftUpTime:.13,shiftDownTime:.14,coastTorqueRef:4,coastRpmRef:12500,cdA:.715},audio:{dir:"otk_kz/audio",files:{idle:"kz_idle",mid:"kz_mid",high:"kz_high",off:"kz_off",skid:"skid",roll:"rolling",up:"gearup",down:"geardn"},refs:{idle:3600,mid:8500,high:12e3,off:1e4}}},{id:"acfl",name:"ACFL Gokart",tag:"二冲 IAME X30 · 单挡",gearsLabel:"单挡直驱",topKmh:97,desc:"高转二冲竞赛车：X30 扭矩曲线到 16,000 rpm，单齿比 2.855，极速约 97 km/h。",model:"acfl",audioSet:"acfl",camera:{eye:[-.00186553,.752096,-.460256],pitchDeg:0,fov:62},params:{mass:155,wheelRadius:.1275,gears:[2.855],finalDrive:2.77,reverseRatio:-2.5,torqueLut:[[0,0],[1e3,8],[2e3,8],[3e3,8],[4e3,8.4],[5e3,8.8],[6e3,9],[7e3,9.4],[8e3,10],[9e3,10.2],[1e4,12],[11e3,13.7],[12e3,14.1],[13e3,14],[13500,13.5],[14e3,13],[15e3,11.2],[16e3,9],[16050,0],[17e3,0]],idleRpm:3e3,launchRpm:1e4,limiterRpm:16e3,shiftUpRpm:17e3,shiftDownRpm:0,downshiftCoastRpm:0,shiftUpTime:0,shiftDownTime:0,coastTorqueRef:2.5,coastRpmRef:12e3,cdA:.55},audio:{dir:"acfl/audio",files:{idle:"idle",mid:"mid",high:"high",off:"off",skid:"skid",roll:"roll"},refs:{idle:5200,mid:9500,high:15200,off:9500}}},{id:"trkg200",name:"TRKG NO.200",tag:"四冲 200 · 单挡",gearsLabel:"单挡自动",topKmh:56,desc:"入门四冲：齿比 0.838 × 3.7，3,700 rpm 断油，极速约 56 km/h。",model:"trkg",audioSet:"gx270",camera:{eye:[-.004944,.655514,-.295577],pitchDeg:-6,fov:62},params:{mass:155,wheelRadius:.1275,gears:[.838],finalDrive:3.7,reverseRatio:-2.5,torqueLut:[[0,0],[1e3,1],[1400,12],[1600,14],[2e3,18.231],[2500,18.847],[2750,17.639],[3e3,16.131],[3400,13.581],[3650,3],[3700,0]],idleRpm:1500,launchRpm:2200,limiterRpm:3700,shiftUpRpm:3701,shiftDownRpm:0,downshiftCoastRpm:0,shiftUpTime:0,shiftDownTime:0,coastTorqueRef:1.2,coastRpmRef:3e3,cdA:.75},audio:{dir:"gx270/audio",files:{idle:"idle",mid:"mid",high:"high",off:"off",skid:"skid",roll:"roll"},refs:{idle:1500,mid:2600,high:3500,off:1500}}},{id:"trkg206",name:"TRKG NO.206",tag:"四冲 206 · 单挡",gearsLabel:"单挡自动",topKmh:65,desc:"中阶四冲：齿比 1.149 × 3.7，6,100 rpm 断油，极速约 65 km/h。",model:"trkg",audioSet:"kart4t",overrides:{"BODY.BaseColor":"tex/body_206.webp"},camera:{eye:[-.004944,.655514,-.295577],pitchDeg:-6,fov:62},params:{mass:155,wheelRadius:.1275,gears:[1.149],finalDrive:3.7,reverseRatio:-2.5,torqueLut:[[0,0],[500,6],[1e3,10],[1300,11],[2e3,12],[4300,16],[5200,11],[5500,10],[5700,6],[6100,2]],idleRpm:1500,launchRpm:3e3,limiterRpm:6100,shiftUpRpm:6101,shiftDownRpm:0,downshiftCoastRpm:0,shiftUpTime:0,shiftDownTime:0,coastTorqueRef:2,coastRpmRef:4800,cdA:.75},audio:{dir:"kart4t/audio",files:{idle:"idle",mid:"mid",high:"high",off:"off",skid:"skid",roll:"roll"},refs:{idle:1600,mid:3300,high:5400,off:5e3}}},{id:"trkg225",name:"TRKG NO.225",tag:"四冲 225 · 单挡",gearsLabel:"单挡自动",topKmh:73,desc:"高阶四冲：齿比 1.149 × 3.7，6,500 rpm 断油，极速约 73 km/h。",model:"trkg",audioSet:"kart4t",overrides:{"BODY.BaseColor":"tex/body_225.webp"},camera:{eye:[-.004944,.699756,-.400412],pitchDeg:-6,fov:62},params:{mass:155,wheelRadius:.1275,gears:[1.149],finalDrive:3.7,reverseRatio:-2.5,torqueLut:[[0,0],[500,6],[1e3,10],[1300,11],[2e3,12],[4500,20],[5500,19],[6e3,13],[6500,6.5]],idleRpm:1500,launchRpm:3500,limiterRpm:6500,shiftUpRpm:6501,shiftDownRpm:0,downshiftCoastRpm:0,shiftUpTime:0,shiftDownTime:0,coastTorqueRef:2.2,coastRpmRef:5e3,cdA:.75},audio:{dir:"kart4t/audio",files:{idle:"idle",mid:"mid",high:"high",off:"off",skid:"skid",roll:"roll"},refs:{idle:1600,mid:3300,high:5400,off:5e3}}}];function xo(i){return ts.find(t=>t.id===i)||null}function cc(i){return{wheelbase:1.05,trackWidth:1.3,airDensity:1.2,crr:.015,tractionAccel:11,brakeDecel:8.4,latGripAccel:14.8,steerAssist:.95,maxSteer:28*Math.PI/180,steerBuildRate:7.5,steerReturnRate:10,reverseMaxSpeed:8/3.6,reverseAccel:2.2,reverseHoldTime:.35,bodyRadius:.42,bodyCircleOffset:.45,driveEfficiency:.92,...i.params}}function cu(i,t){const e=String(i??"").trim(),n=typeof location<"u"?location:{protocol:"http:",host:"127.0.0.1:4173"};if(!e)return`${n.protocol==="https:"?"wss://":"ws://"}${n.host}/ws`;const s=e.replace(/：/g,":"),r=!/^[a-z]+:\/\//i.test(s);if(/\s/.test(s)||/^[:/]/.test(s))throw new Error("bad host");const a=new URL(r?"ws://"+s:s);if(!/^(?:https?|wss?):$/.test(a.protocol)||a.username||a.password||!a.hostname||a.port==="0")throw new Error("bad host");return r&&!/:\d+$/.test(s.split(/[/?#]/)[0])&&(a.port="4173"),a.protocol=/^(https|wss):$/.test(a.protocol)?"wss:":"ws:",a.pathname="/ws",a.search=a.hash="",a.href}function uc(i,t){try{const e=new URL(cu(i,t));return/^(?:localhost\.?|127\..*|0\.0\.0\.0|\[::1?\])$/i.test(e.hostname)?"":(e.protocol=e.protocol==="wss:"?"https:":"http:",e.pathname="/",e.search="?lan=1",e.href)}catch{return""}}class Kg{constructor(){this.ws=null,this.desired=!1,this.connected=!1,this.id=null,this.color=null,this.host="",this.url="",this.profile={name:"车手",vehicle:"otk_kz"},this.handlers={},this.retryTimer=null,this.retryMs=0}on(t,e){var n;((n=this.handlers)[t]||(n[t]=[])).push(e)}emit(t,e){for(const n of this.handlers[t]||[])try{n(e)}catch(s){console.error("[lan] handler",t,s)}}connect(t,e){if(e!==void 0&&(this.host=String(e??"").trim()),this.profile={...this.profile,...t},this.desired=!0,this.retryMs=0,this.ws&&(this.ws.readyState===WebSocket.OPEN||this.ws.readyState===WebSocket.CONNECTING)){this.ws.readyState===WebSocket.OPEN&&this.send({t:"join",...this.profile});return}this._open()}reconnect(t,e){this.disconnect(),this.connect(t,e)}_open(){}_scheduleRetry(){!this.desired||this.retryTimer||(this.retryMs=Math.min(3e3,this.retryMs?Math.round(this.retryMs*1.6):800),this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.desired&&this._open()},this.retryMs))}disconnect(){clearTimeout(this.openTimer),this.desired=!1,this.retryTimer&&(clearTimeout(this.retryTimer),this.retryTimer=null),this.retryMs=0;const t=this.ws;this.ws=null,this.connected=!1,this.id=null,this.color=null;try{t&&t.close()}catch{}}send(t){if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{return this.ws.send(JSON.stringify(t)),!0}catch{}return!1}updateProfile(t){this.profile={...this.profile,...t},this.connected&&this.send({t:"join",...this.profile})}setReady(t){return this.send({t:"ready",on:!!t,gridSync:!0})}sendState(t){return this.send({t:"state",...t})}sendFinish(t){return this.send({t:"finish",...t})}sendSettings(t){return this.send({t:"settings",...t})}requestLobby(){return this.send({t:"lobby"})}}const Ea=new xe,_r=new ee;function mn(i,t,e,n,s,r=0,a=0,o=0){const l=i.index?i.toNonIndexed():i;Ea.makeRotationFromEuler(new Pn(r,a,o)),Ea.setPosition(e,n,s),l.applyMatrix4(Ea),_r.setHex(t);const c=l.attributes.position.count,u=new Float32Array(c*3);for(let h=0;h<c;h++)u[h*3]=_r.r,u[h*3+1]=_r.g,u[h*3+2]=_r.b;return l.setAttribute("color",new Ve(u,3)),l.attributes.uv&&l.deleteAttribute("uv"),l}let ji=null,xr=null,hc=0;function $g(i){const t=i||16765503,e=1843238,n=3159615,s=987412,l=[mn(new _n(.82,.05,1.7),e,0,.09,0),mn(new _n(.18,.15,.86),t,.55,.17,-.04),mn(new _n(.18,.15,.86),t,-.55,.17,-.04),mn(new _n(.56,.12,.44),t,0,.16,.84),mn(new _n(.34,.28,.34),9147293,.25,.29,-.58),mn(new gn(.032,.032,.96,8),n,0,.17,1.02,0,0,Math.PI/2),mn(new gn(.036,.036,1.08,8),e,0,.2,-.98,0,0,Math.PI/2),mn(new _n(.42,.08,.44),s,0,.2,-.3),mn(new _n(.42,.52,.07),s,0,.46,-.52,-.22,0,0),mn(new fs(.16,.3,4,10),1777445,0,.62,-.26,-.2,0,0),mn(new hi(.148,14,10),15659766,0,1,-.2),mn(new hi(.15,14,8,0,Math.PI*2,Math.PI*.36,Math.PI*.22),t,0,1,-.2),mn(new ks(.125,.02,6,14),e,0,.78,.18,-.6,0,0)],c=tu(l,!1);l.forEach(f=>f.dispose());const u=new ce(c,new Kn({vertexColors:!0,roughness:.62,metalness:.18}));ji||(ji=new gn(.145,.145,.15,12),ji.rotateZ(Math.PI/2),xr=new Kn({color:855568,roughness:.92,metalness:.02})),hc++;const h=new Ce;h.name="remoteProxy",h.add(u);const d=[];for(const[f,g,_,m]of[[.63,.52,.135,.13],[-.63,.52,.135,.13],[.64,-.52,.16,.17],[-.64,-.52,.16,.17]]){const p=new ce(ji,xr);p.rotation.order="YXZ",p.scale.set(m/.15,_/.145,_/.145),p.position.set(f,_,g),h.add(p),d.push({mesh:p,r:_,front:g>0})}return{group:h,update(f,g){for(const _ of d)_.front&&(_.mesh.rotation.y=-f*.45),_.mesh.rotation.x=g},dispose(){c.dispose(),u.material.dispose(),--hc===0&&(ji.dispose(),xr.dispose(),ji=xr=null)}}}const wa=new WeakMap;function Zg(i,t,e){if(e?.modelId===t.model)return{ready:Promise.resolve(e),release(){}};wa.has(i)||wa.set(i,new Map);const n=wa.get(i);let s=n.get(t.id);return s||(s={refs:0,ready:mo(i,t.model,t.overrides)},n.set(t.id,s)),s.refs++,{ready:s.ready,release(){--s.refs||(n.delete(t.id),s.ready.then(as,()=>{}))}}}function Jg(i,t){const e=i.root.clone();e.position.set(0,i.groundOffsetY,0),e.quaternion.identity(),e.visible=!0;const n=e.getObjectByName("driver");n.visible=!0;const s=nu(n,i.manifest),r=n.getObjectByName("helmetLivery");r&&(r.material=r.material.clone(),r.material.color.setHex(t));const a=e.getObjectByName("steer")?.parent,o=new B().fromArray(i.manifest.steer.axis).normalize(),l=Ac.degToRad(i.manifest.steer.maxDeg),c=i.manifest.parts.filter(u=>u.name.startsWith("wheel_")).map(u=>({spinWrap:e.getObjectByName(u.name).parent,front:u.name.startsWith("wheel_F")}));return{root:e,update(u,h){s(u),a&&a.quaternion.setFromAxisAngle(o,u*l);for(const{spinWrap:d,front:f}of c)f&&(d.parent.rotation.y=-u*.45),d.rotation.x=h},dispose(){r?.material.dispose()}}}function jg(i=16765503,t,e,n=null){const s=xo(t),r=new Ce,a=$g(i);r.add(a.group);let o=null,l=null,c=null,u=!1,h=!1;async function d(){try{l=Zg(e,s,n);const f=await l.ready;if(h)return;o=Jg(f,i),o.root.visible=u,a.group.visible=!u,r.add(o.root)}catch(f){h||console.warn("远端车模加载失败，使用轻量车",s.id,f)}}return{group:r,radius:s?.params.wheelRadius||.145,get ready(){return c},get realModel(){return o?.root??null},update(f,g,_,m,p,x,y,b){if(h)return;r.position.set(f,g,_),u=r.position.distanceToSquared(y)<=(u?36*36:28*28),u&&!c&&s&&e&&(c=d());const F=u&&b?.groundAt(f,_,g+.8);let P=0,A=0;if(F){const R=Math.sin(m),Z=Math.cos(m);P=Math.atan2(F.nx*R+F.nz*Z,F.ny),A=-Math.atan2(F.nx*Z-F.nz*R,F.ny)}r.rotation.set(P,m,A,"YXZ"),o&&(o.root.visible=u),a.group.visible=!o||!u,(a.group.visible?a:o).update(p,x)},dispose(){h||(h=!0,r.clear(),a.dispose(),o?.dispose(),o=null,l?.release(),l=null)}}}const J=i=>document.getElementById(i),cn=i=>{if(i==null||!Number.isFinite(i))return"--:--.---";const t=Math.max(0,Math.round(i)),e=Math.floor(t/6e4),n=Math.floor(t%6e4/1e3),s=t%1e3;return`${e}:${String(n).padStart(2,"0")}.${String(s).padStart(3,"0")}`},Ta=i=>{const t={out:"出界",reverse:"逆行",cut:"切角/漏门",time:"时长超限"};return i.map(e=>t[e]||e).join(" · ")},I={state:"loading",view:"cockpit",simTime:0,gateSuppressUntil:0,offTimer:0,revTime:0,revDist:0,toastUntil:0,lastLap:null,frameMs:16.7,frames:0,fps:60,fpsAcc:0,fpsFrames:0,portraitBlocked:!1,hasTouch:!1,saveOk:!0,storeDirtyAt:0,clearArmed:0,audioOn:!0,vehicleId:null,mode:"single",lan:{connected:!1,id:null,color:null,colorIdx:0,phase:"lobby",laps:3,max:7,players:[],timeLimit:0,hostId:null,goAt:0,myReady:!1,inGrid:!1,slot:-1,active:!1,finished:!1,lapsDone:0,bestMs:null,lastLap:null,rank:0,fieldSize:0,startSim:0,finishMs:null,lastSend:0,error:"",remotes:new Map,preparing:!1,tickSeen:null,hostOverride:""}},Lt=window.__diag={state:"loading",view:"cockpit",fps:0,ms:0,calls:0,tris:0,kmh:0,lapMs:0,lapState:"runout",surface:"ROAD",simTime:0,pos:[0,0,0],yaw:0,laps:0,offTrack:!1,gateEvents:0};async function Qg(){const i=new URLSearchParams(location.search),t=typeof window<"u"&&window.KartApp?window.KartApp:null;t&&document.body.classList.add("app");{document.querySelector('#mode-tabs .tab[data-mode="lan"]')?.remove();const T=document.querySelector(".brand-sub");T&&(T.textContent=T.textContent.replace(" / 局域网对战","")),"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}const e=T=>!!(window.matchMedia&&window.matchMedia(T).matches),n=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||""),s=(navigator.maxTouchPoints||0)>0||"ontouchstart"in window;(i.has("touch")||e("(pointer: coarse)")||e("(hover: none)")&&s||n&&s)&&(document.body.classList.add("touch"),I.hasTouch=!0);const a=new Wg;a.attach(),a.on("touchdetected",()=>{I.hasTouch=!0});function o(){const T=a.controlMode,D=a.tiltStatus();document.querySelectorAll("[data-ctl]").forEach(lt=>{lt.classList.toggle("active",lt.dataset.ctl===T),lt.dataset.ctl==="tilt"&&(lt.disabled=!D.active,lt.classList.toggle("hidden",D.needsPermission),lt.textContent=D.active?"按钮 + 体感":"体感不可用")}),document.querySelectorAll("[data-tilt-permission]").forEach(lt=>{lt.classList.toggle("hidden",!D.needsPermission),lt.disabled=D.pending,lt.textContent=D.pending?"等待授权…":D.error?"重新授权体感":"允许体感"});const H=J("ctl-hint");H.textContent=T==="tilt"?"左刹车 · 右油门 · 倾斜手机转向（可点校准）":D.needsPermission?D.error:"",H.classList.toggle("warn",!!D.error&&D.needsPermission)}document.querySelectorAll("[data-ctl], [data-tilt-permission]").forEach(T=>{T.addEventListener("click",()=>{I.state!=="start"&&I.state!=="paused"||(T.hasAttribute("data-tilt-permission")?a.requestTiltPermission():a.setControlMode(T.dataset.ctl))})}),J("btn-tilt-cal").addEventListener("click",()=>a.recalibrate()),a.on("tiltlost",()=>{I.state==="drive"&&Kt({kind:"warn",title:"体感信号中断",sub:"已切换到方向盘和推杆"})}),a.on("controlmode",o),a.on("tilt",o),o();let l=null;try{l=localStorage.getItem("nkv1:vehicle")}catch{}let c=xo(l)||ts[0],u=oc(c.id),h=lc(u),d=h.store;I.saveOk=h.ok,I.vehicleId=c.id,Object.assign(ue.kart,cc(c));const f=J("gl"),g=new P0({canvas:f,antialias:!0,powerPreference:"high-performance"}),_=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);g.setPixelRatio(Math.min(window.devicePixelRatio||1,_?1.25:2)),g.setSize(window.innerWidth,window.innerHeight,!1),g.outputColorSpace=vn,g.toneMapping=pc,g.toneMappingExposure=1.08;const m=new Xc;m.background=new ee(14279660),m.fog=new Do(14542574,75e-5);const p=new un(62,window.innerWidth/window.innerHeight,.05,4e3);m.add(p);const x=70*Math.PI/180,y=180*Math.PI/180,b=new B(Math.sin(y)*Math.cos(x),Math.sin(x),Math.cos(y)*Math.cos(x)).normalize(),F=new Qc(14674687,10262146,1.35);m.add(F);const P=new po(16773594,2.6);P.position.copy(b).multiplyScalar(400),m.add(P);const A=new po(12375295,.45);A.position.set(-b.x*300,180,-b.z*300),m.add(A);const R=new ce(new hi(2600,24,12),new On({side:nn,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new ee(6262730)},horizonColor:{value:new ee(15331316)},sunDir:{value:b.clone()},sunColor:{value:new ee(16774098)}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:["uniform vec3 topColor; uniform vec3 horizonColor; uniform vec3 sunDir; uniform vec3 sunColor; varying vec3 vDir;","void main(){","  vec3 d = normalize(vDir);","  float h = clamp(d.y, 0.0, 1.0);","  vec3 col = mix(horizonColor, topColor, pow(h, 0.55));","  float s = max(dot(d, normalize(sunDir)), 0.0);","  col += sunColor * (pow(s, 500.0) * 0.9 + pow(s, 10.0) * 0.12);","  gl_FragColor = vec4(col, 1.0);","}"].join(`
`)}));R.frustumCulled=!1,m.add(R);const Z=(T,D)=>{J("loadbar-fill").style.width=`${Math.round(Zt(T,0,1)*100)}%`,D&&(J("loadtext").textContent=`正在装载 ${D} … ${Math.round(T*100)}%`)};let v;try{v=await ug(g,Z)}catch(T){console.error(T),I.state="error",J("loadtext").textContent="赛道加载中断，请确认主机仍在前台、两台设备连着同一 Wi-Fi";const D=J("loaderr");D.classList.remove("hidden"),D.textContent=String(T.message||T)+" ";const H=document.createElement("button");H.className="tab",H.textContent="重新加载",H.onclick=()=>location.reload(),D.appendChild(H);return}Z(1,"赛道"),m.add(v.group);const M=yg(v.collisionBuffer,v.track),O=bg(v.track);let U=new wg(v.track,O);const V=v.track.matrices[ue.spawnMatrix],q={x:V[12],y:V[13],z:V[14],yaw:Math.atan2(V[8],V[10])},w=new Cg(M);w.placeAt(q.x,q.z,q.yaw,q.y),U.resync(w.pos);let Q=O.nearestIndex(w.pos.x,w.pos.z),k=null,ct=null,yt=null,bt=!1,Gt=new ic;const re=hg(g);async function it(T){bt=!0,I.state="loadingVehicle",J("start").classList.add("hidden"),J("hud").classList.add("hidden"),J("loading").classList.remove("hidden"),J("loadbar-fill").style.width="0%",J("loadtext").textContent=`正在装载 ${T.name} …`;try{const D=await re.take(T,(H,lt)=>{J("loadbar-fill").style.width=`${Math.round(Zt(H,0,1)*100)}%`,lt&&(J("loadtext").textContent=`正在装载 ${T.name} · ${lt}`)});ct&&(m.remove(ct.kart),p.remove(ct.overlay),ct=null),k&&(m.remove(k.root),as(k),k=null),k=D,k.camera={...k.camera,...T.camera||{}},m.add(k.root),k.setPose(w.pos.x,w.pos.y+k.groundOffsetY,w.pos.z,q.yaw,0,0),k.setView(I.view)}catch(D){console.warn("[kart] 模型加载失败，回退程序化占位车",D),k&&(m.remove(k.root),as(k),k=null),ct||(ct=Ig(),m.add(ct.kart),p.add(ct.overlay),Ht())}J("loading").classList.add("hidden"),I.state="start",yt=k?T.id:null,bt=!1,ne=performance.now()}I.view=d.view==="chase"?"chase":"cockpit",Ht();const Y=J("minimap"),rt=Y.getContext("2d"),ot=Y.width,Et=Y.height,vt=document.createElement("canvas");vt.width=ot,vt.height=Et;const Tt=18,kt=O.bounds,Rt=Math.min((ot-Tt*2)/(kt.maxX-kt.minX),(Et-Tt*2)/(kt.maxZ-kt.minZ)),N=(ot-(kt.maxX-kt.minX)*Rt)/2-kt.minX*Rt,ae=(Et-(kt.maxZ-kt.minZ)*Rt)/2-kt.minZ*Rt;{const T=vt.getContext("2d");T.lineJoin="round",T.lineCap="round",T.strokeStyle="rgba(255,255,255,0.22)",T.lineWidth=10,T.beginPath(),O.lane.forEach((Mt,at)=>{const At=N+Mt.x*Rt,Xt=ae+Mt.z*Rt;at===0?T.moveTo(At,Xt):T.lineTo(At,Xt)}),T.closePath(),T.stroke(),T.strokeStyle="rgba(255,255,255,0.88)",T.lineWidth=4.5,T.stroke();const D=U.gates[0],H=N+(D.L.x+D.R.x)/2*Rt,lt=ae+(D.L.z+D.R.z)/2*Rt;T.fillStyle="#ffd23f",T.beginPath(),T.arc(H,lt,5,0,Math.PI*2),T.fill()}const Qt=()=>{rt.clearRect(0,0,ot,Et),rt.drawImage(vt,0,0);for(const H of L.remotes.values())rt.fillStyle=H.label.style.borderColor,rt.strokeStyle="#17242b",rt.lineWidth=2,rt.beginPath(),rt.arc(N+H.group.position.x*Rt,ae+H.group.position.z*Rt,5,0,Math.PI*2),rt.fill(),rt.stroke();const T=N+w.pos.x*Rt,D=ae+w.pos.z*Rt;rt.fillStyle=I.offTimer>.05?"#ff6b6b":"#ff7a3d",rt.strokeStyle="#fff",rt.lineWidth=2.5,rt.beginPath(),rt.arc(T,D,6.5,0,Math.PI*2),rt.fill(),rt.stroke()},qt=1/ue.physicsHz;let Pt=0,ne=performance.now(),Dt=new B,C=!0,S=!1;const X=new B;let tt=0,st=0,et=0;function Ct(){w.placeAt(q.x,q.z,q.yaw,q.y),U.resync(w.pos),Q=O.nearestIndex(w.pos.x,w.pos.z),I.offTimer=0,I.revTime=0,I.revDist=0,I.gateSuppressUntil=0,I.lastLap=null,Pt=0,C=!0,he()}function pt(){const T=J("vehicle-grid");I.mode==="single"&&re.select(c),J("car-title").textContent=c.name,J("car-index").textContent="0"+(ts.indexOf(c)+1)+" / 05",J("car-stats").innerHTML="<span>极速估计<b>"+c.topKmh+" km/h</b></span><span>传动<b>"+c.gearsLabel+"</b></span><span>个人最佳<b>"+(d.best?cn(d.best.ms):"--:--.---")+"</b></span>",T.innerHTML="";for(const D of ts){const H=document.createElement("button");H.type="button",H.className="vcard"+(D.id===c.id?" selected":""),H.dataset.vehicle=D.id,H.setAttribute("aria-pressed",String(D.id===c.id)),H.innerHTML="<em>0"+(ts.indexOf(D)+1)+"</em><span><b>"+D.name+"</b><small>"+D.tag+"</small></span><strong>"+D.topKmh+" <small>km/h</small></strong>",H.addEventListener("click",()=>{I.state==="start"&&!bt&&xt(D)}),T.appendChild(H)}}function xt(T){c=T;try{localStorage.setItem("nkv1:vehicle",T.id)}catch{}u=oc(T.id);const D=lc(u);d=D.store,I.saveOk=D.ok,I.vehicleId=T.id,I.lastLap=null,Object.assign(ue.kart,cc(T)),Ct(),U.resetAll(),U.resync(w.pos),pt(),J("vehicle-name").textContent=T.name,I.mode==="lan"&&j()}function Jt(){if(Ps(d,u),I.state==="paused"){Ar(),a.clear(),ht(),Gt.ctx?.close().catch(()=>{}),Gt=new ic,k&&(m.remove(k.root),as(k),k=null),yt=null,I.state="start",J("pause").classList.add("hidden"),J("hud").classList.add("hidden"),J("toast").classList.add("hidden"),J("start").classList.remove("hidden"),xt(c);return}!t&&I.mode,location.reload()}async function ut(){I.state!=="start"||bt||I.mode!=="single"||(Ar(),Vt(),!(yt!==c.id&&(await it(c),I.state!=="start"))&&(k?.setDriverColor(16759332),J("vehicle-name").textContent=c.name,I.state="drive",J("start").classList.add("hidden"),J("hud").classList.remove("hidden"),ne=performance.now(),Pt=0,I.saveOk||Kt({kind:"warn",title:"本地存档不可用",sub:"本次成绩不会保留"})))}function ft(){if(!(I.mode==="lan"&&I.state==="drive"))if(I.state==="drive"){I.state="paused",a.clear(),Gt.suspend(),J("pause").classList.remove("hidden");const T=d.stats;J("pause-info").textContent=`已完成 ${T.laps} 圈 · 有效 ${T.valid} · 无效 ${T.invalid} · 复位 ${T.resets} 次`,ht()}else I.state==="paused"&&(Ar(),I.state="drive",J("pause").classList.add("hidden"),Gt.resume(),a.clear(),ne=performance.now(),Pt=0)}const Ut=["gas","brake"].map(T=>J("meter-"+T));function Nt(T,D){Lt.gasInput=Math.round(T*1e3)/1e3,Lt.brakeInput=Math.round(D*1e3)/1e3;for(const H of Ut){const lt=H===Ut[0]?T:D,Mt=Math.round(lt*100)+"%";H.lastElementChild.textContent!==Mt&&(H.lastElementChild.textContent=Mt,H.querySelector("i").style.transform="scaleY("+lt+")")}}function _t(){Ct(),U.resetAll(),U.resync(w.pos),I.state==="paused"?ft():a.clear(),Pt=0,Nt(0,0),J("toast").classList.add("hidden")}function Yt(){I.view=I.view==="cockpit"?"chase":"cockpit",d.view=I.view,Ps(d,u),Ht(),C=!0;for(let T=0;T<6;T++)he()}function Ht(){const T=I.view==="cockpit";k&&k.setView(I.view),ct&&(ct.kart.visible=!T,ct.overlay.visible=T),J("camera-label").textContent=T?"驾驶舱":"追尾"}function Vt(){if(!window.AudioContext&&!window.webkitAudioContext){J("audio-label").textContent="无音频",J("btn-audio").disabled=!0,I.audioOn=!1;return}const T=Gt;T.start(c.audio).then(()=>T.setMuted(!I.audioOn))}function z(){J("btn-audio").disabled||(I.audioOn=!I.audioOn,Gt.setMuted(!I.audioOn),J("audio-label").textContent=I.audioOn?"音效开":"音效关")}function mt(){const T=J("flash");T.classList.add("on"),requestAnimationFrame(()=>T.classList.remove("on"))}function K(){if(I.state!=="drive"||I.mode==="lan"&&!I.lan.active)return;const T=O.lane.length;let D=null;for(let H=0;H<=9;H++){const lt=((Q-H)%T+T)%T,Mt=O.lane[lt],at=Mt.s;if(at>O.total-6||at<6)continue;const Xt=M.groundAt(Mt.x,Mt.z,Mt.y+3)||M.groundAt(Mt.x,Mt.z,500);if(Xt&&ue.surfaces[Xt.surface]&&ue.surfaces[Xt.surface].valid){D={i:lt,x:Mt.x,z:Mt.z,yaw:Math.atan2(O.tangents[lt].x,O.tangents[lt].z),hintY:Xt.y};break}}D||(D={i:O.nearestIndex(q.x,q.z),x:q.x,z:q.z,yaw:q.yaw,hintY:q.y}),w.placeAt(D.x,D.z,D.yaw,D.hintY),Q=D.i,U.resync(w.pos),I.gateSuppressUntil=I.simTime+1,I.offTimer=0,I.revTime=0,I.revDist=0,a.clear(),Pt=0,C=!0,mt(),d.stats.resets+=1,Ps(d,u)}function nt(){const T=J("btn-clear"),D=performance.now();if(!I.clearArmed||D-I.clearArmed>3e3){I.clearArmed=D,T.textContent="再点一次确认清空";return}if(Yg(d),I.lastLap=null,Ps(d,u),ht(),I.state==="paused"){const H=d.stats;J("pause-info").textContent=`已完成 ${H.laps} 圈 · 有效 ${H.valid} · 无效 ${H.invalid} · 复位 ${H.resets} 次`}}function ht(){I.clearArmed=0,J("btn-clear").textContent="清空本地记录"}function gt(T){for(const D of T)if(D.type==="lapStart")Lt.gateEvents++,J("toast").classList.add("hidden");else if(D.type==="lap"){if(Lt.gateEvents++,I.mode==="lan"){if(!L.inGrid||!L.active||L.finished)continue;I.lastLap=D,L.lastLap=D,L.lapsDone+=1,D.valid&&(L.bestMs==null||D.lapTimeMs<L.bestMs)&&(L.bestMs=D.lapTimeMs),Kt({kind:D.valid?"ok":"bad",title:`第 ${L.lapsDone}/${L.laps} 圈${D.valid?"":" · 无效"}`,time:cn(D.lapTimeMs),sub:D.valid?L.bestMs===D.lapTimeMs?"本场最快圈":`本场最快 ${cn(L.bestMs)}`:`无效原因：${Ta(D.reasons)}`}),L.lapsDone>=L.laps&&(L.finished=!0,L.finishMs=Math.round((D.time-L.startSim)*1e3),me.sendFinish({totalMs:L.finishMs,bestMs:L.bestMs,lapsDone:L.lapsDone}),a.clear(),Kt({kind:"best",title:"完赛！等待其他车手…",time:cn(L.finishMs),sub:L.bestMs!=null?`本场最快圈 ${cn(L.bestMs)}`:""}));continue}const H=qg(d,D);Ps(d,u),I.lastLap=D,Kt({kind:D.valid?H.isBest?"best":"ok":"bad",title:D.valid?H.isBest?"新纪录！":"有效圈":`无效圈 · ${Ta(D.reasons)}`,time:cn(D.lapTimeMs),sub:H.isBest&&H.prevBest?`旧最佳 ${cn(H.prevBest)} → ${cn(D.lapTimeMs)}`:D.sectorsMs&&D.sectorsMs.length===3?`分段 ${D.sectorsMs.map(lt=>(lt/1e3).toFixed(2)).join(" / ")} s`:""})}}function Kt({kind:T,title:D,time:H,sub:lt}){const Mt=J("toast");Mt.className=T,Mt.innerHTML=`<div class="tt">${D}</div>${H?`<div class="tm mono">${H}</div>`:""}${lt?`<div class="td">${lt}</div>`:""}`,I.toastUntil=performance.now()+3200}function he(T){if(Math.sin(w.yaw),Math.cos(w.yaw),!!ct)for(const D of ct.wheels){const H=D.front;D.pivot.rotation.y=H?-w.steer*.42:0,D.mesh.rotation.x=H?tt:st}}function ve(T){Math.sin(w.yaw),Math.cos(w.yaw),w.wheelHits.length===4&&!w.wheelHits.some(at=>ue.surfaces[at?.surface]?.valid)?I.offTimer=Math.min(2,I.offTimer+T):I.offTimer=Math.max(0,I.offTimer-T*3),I.offTimer>.3&&U.addInvalid("out"),Q=O.nearestIndex(w.pos.x,w.pos.z,Q,15);const H=O.tangents[Q],lt=w.vx*H.x+w.vz*H.z;Math.abs(w.speed)>2&&lt<-1?(I.revTime+=T,I.revDist+=Math.max(0,-lt)*T,(I.revTime>=2.5||I.revDist>=20)&&U.addInvalid("reverse")):(I.revTime=Math.max(0,I.revTime-T*1.5),lt>=-.2&&(I.revDist=Math.max(0,I.revDist-T*2)))}function te(T){const D=Math.sin(w.yaw),H=Math.cos(w.yaw),lt=w.normal,Mt=Math.atan2(lt.x*D+lt.z*H,lt.y),at=-Math.atan2(lt.x*H-lt.z*D,lt.y);k?(k.setPose(w.pos.x,w.pos.y+w.bump*.6+(k.groundOffsetY||0),w.pos.z,w.yaw,Mt,at),k.update(w.steer,tt,S?"chase":I.view)):ct&&(ct.kart.position.set(w.pos.x,w.pos.y,w.pos.z),ct.kart.rotation.order="YXZ",ct.kart.rotation.set(Mt,w.yaw,at),I.view==="chase"&&he())}function we(T){const D=Math.sin(w.yaw),H=Math.cos(w.yaw),lt=ue.surfaces[w.surface]||ue.surfaces.ROAD,Mt=w.speedKmh,at=I.mode==="lan"&&L.inGrid&&!L.active&&L.phase==="countdown";if(at!==S){S=at;const At=at?"chase":I.view;k&&k.setView(At),ct&&(ct.kart.visible=At==="chase",ct.overlay.visible=At==="cockpit"),C=!0}if(te(),!at&&I.view==="cockpit"){const At=Math.atan2(w.normal.x*D+w.normal.z*H,w.normal.y),Xt=w.bump+Math.sin(I.simTime*31)*Math.min(.004,Mt*5e-5)+(lt.rumble?Math.sin(I.simTime*64)*.006*Math.min(1,Mt/40):0);if(k){const jt=k.camera.eye,le=w.pos.x+H*jt[0]+D*jt[2],pe=w.pos.z-D*jt[0]+H*jt[2],Me=w.pos.y+jt[1]+Xt;p.position.set(le,Me,pe),p.up.set(0,1,0);const Ne=-At+k.camera.pitchDeg*Math.PI/180+Zt(-w.yawRate*.012,-.03,.03),wn=Math.cos(Ne),Ae=Math.sin(Ne),on=20;p.lookAt(le+D*wn*on,Me+Ae*on,pe+H*wn*on),p.rotateZ(.55*(w.normal.x*H-w.normal.z*D)-w.steer*.011*Math.min(1,Mt/25)-Zt(w.yawRate*.011,-.035,.035)),p.fov!==k.camera.fov&&(p.fov=k.camera.fov,p.updateProjectionMatrix())}else{const jt=.98+Xt,le=w.pos.x+D*.06,pe=w.pos.z+H*.06,Me=w.pos.y+jt;p.position.set(le,Me,pe),p.up.set(0,1,0),p.lookAt(le+D*14,Me-.34+Math.abs(w.yawRate)*.12,pe+H*14),p.rotateZ(-w.steer*.024*Math.min(1,Mt/25)-Zt(w.yawRate*.018,-.05,.05)),p.fov!==62&&(p.fov=62,p.updateProjectionMatrix());const Ne=ct.cockpitLeds,wn=Math.round(Zt(Mt/130,0,1)*5);for(let Ae=0;Ae<Ne.length;Ae++){if(!Ne[Ae])continue;const on=Ae<3?6219432:Ae===3?16765503:16739179;Ne[Ae].material.color.setHex(Ae<wn?on:3093562)}ct.steerWheelSpin.rotation.z=-w.steer*2;for(const Ae of ct.overlay.children)Ae.name&&Ae.name.startsWith("frontWheel")&&(Ae.rotation.y=-w.steer*.42)}}else{const At=at?X:w.pos,Xt=at?Math.max(6,10.4/p.aspect):3,jt=at?3:1.3,le=At.x-D*Xt,pe=At.y+jt,Me=At.z-H*Xt;if(C)Dt.set(le,pe,Me),C=!1;else{const Ne=1-Math.exp(-T*9);Dt.x+=(le-Dt.x)*Ne,Dt.y+=(pe-Dt.y)*Ne,Dt.z+=(Me-Dt.z)*Ne}p.position.copy(Dt),p.up.set(0,1,0),p.lookAt(At.x+D*.5,At.y+.5,At.z+H*.5),p.fov!==64&&(p.fov=64,p.updateProjectionMatrix())}R.position.copy(p.position)}function Be(T){for(const D of T)D.type==="wall"?(Lt.lastWallMs=Math.round(performance.now()),Gt.onWall(D.impact||5)):D.type==="kart"?(Lt.kartContacts=(Lt.kartContacts||0)+1,D.applied&&(Lt.kartHits=(Lt.kartHits||0)+1,Lt.lastKartHitMs=Math.round(performance.now()),Lt.lastKartImpact=Math.round((D.impact||0)*100)/100),D.applied&&D.impact>.5&&Gt.onWall(Math.min(D.impact,12))):D.type==="shift"&&(Gt.onShift(D),Lt.gearShifts=(Lt.gearShifts||0)+1)}const me=new Kg,L=I.lan,rn=v.track.matrices,xn=new B;function Ui(T){const D=rn[`AC_START_${T}`]||rn.AC_START_0,H=D[12],lt=D[14],Mt=Math.atan2(D[8],D[10]),at=M.groundAt(H,lt,(D[13]||0)+5)||M.groundAt(H,lt,500);return{x:H,y:at?at.y:D[13],z:lt,yaw:Mt}}const Ni=T=>"#"+((Number(T)||0)>>>0).toString(16).padStart(6,"0").slice(-6);function Qe(T,D){const H=J("lan-status");H&&(H.textContent=T,H.className="lan-status "+(D||"off"))}function vs(){const T=J("lan-name");return(T&&T.value?T.value:"").replace(/[<>]/g,"").trim().slice(0,10)||"车手"}function pi(T){const D=xo(T);return D?D.name:String(T||"")}const Zn=[0,180,300,480,600,900],mi=T=>T>0?`${Math.round(T/60)} 分钟`:"不限时",gi=()=>L.connected&&L.id!=null&&L.hostId===L.id;function Br(){const T=J("lan-settings");if(!T)return;T.classList.toggle("readonly",!gi());const D=J("ls-laps");D&&(D.textContent=String(L.laps));const H=J("ls-time");H&&(H.textContent=mi(L.timeLimit));const lt=J("ls-owner");if(lt)if(!L.connected)lt.textContent="";else if(gi())lt.textContent="你是房主，可修改";else{const at=(L.players||[]).find(At=>At.id===L.hostId);lt.textContent=at?`房主：${at.name} 设置中`:"等待房主"}const Mt=J("lan-hint");Mt&&(Mt.textContent=`同一 Wi-Fi 最多 7 人 · 至少 2 人，全员准备后发车 · ${L.laps} 圈${L.timeLimit?" · 限时 "+mi(L.timeLimit):""}`)}function Fi(T){I.mode!=="lan"||!gi()||L.phase!=="lobby"||me.sendSettings(T)}function E(T){let D=Zn.indexOf(L.timeLimit);D<0&&(D=Zn.findIndex(lt=>lt>=L.timeLimit)),D<0&&(D=Zn.length-1);const H=Zn[Zt(D+T,0,Zn.length-1)];H!==L.timeLimit&&Fi({timeLimitSec:H})}function G(){const T=J("lan-roster");if(!T)return;const D=L.players||[];if(!D.length){T.innerHTML='<div class="lan-empty">暂无车手：同一 Wi-Fi 下其他手机/电脑打开本页即可加入</div>';return}T.innerHTML="";for(const H of D){const lt=document.createElement("div");lt.className="lan-player"+(H.id===L.id?" me":"")+(H.ready?" ready":"");let Mt;L.phase==="lobby"||L.phase==="finished"?Mt=H.ready?"已准备":"未准备":H.spectator?Mt="下局":H.finished?Mt="完赛":Mt=`圈 ${H.lapsDone||0}`,lt.innerHTML=`<span class="dot" style="background:${Ni(H.color)}"></span><span class="pname"></span><span class="pveh"></span><span class="pstate"></span>`,lt.querySelector(".pname").textContent=H.name+(H.id===L.id?"（我）":""),lt.querySelector(".pname").classList.toggle("host",H.id===L.hostId),lt.querySelector(".pveh").textContent=pi(H.vehicle),lt.querySelector(".pstate").textContent=Mt,T.appendChild(lt)}}function $(){G(),Br();const T=J("btn-ready");if(!T)return;const D=I.mode==="lan"&&L.connected&&L.phase==="lobby"&&!L.inGrid;if(T.disabled=!D,T.textContent=L.myReady?"取消准备":"准备",T.classList.toggle("accent-ready",!!L.myReady),L.error){Qe(L.error,"off");return}L.connected&&(L.phase==="countdown"||L.phase==="racing"?Qe(L.inGrid?"比赛中":"比赛进行中 · 等待下一局","wait"):L.phase==="finished"?Qe("结算中","wait"):L.connected&&Qe(`已连接${Wt()} · ${L.players.length}/${L.max} 人`,"ok"))}function j(){if(!(I.mode!=="lan"||!L.connected)){me.updateProfile({name:vs(),vehicle:c.id});try{localStorage.setItem("nkv1:playerName",vs())}catch{}}}function W(){if(!t)return null;let T="",D=4173;try{T=String(t.getLanIp&&t.getLanIp()||"")}catch{}try{D=Number(t.getPort?t.getPort():0)||4173}catch{}return{ip:T,port:D}}let dt;const wt=()=>t&&!L.hostOverride?"朋友用同一 Wi-Fi 在浏览器打开 · 请保持主机在前台":"将网址发给同一 Wi-Fi 下的朋友，用浏览器打开";function It(){J("lan-host-row").classList.toggle("hidden",!t);const T=t&&!L.hostOverride?W():null,D=T?T.ip&&uc(T.ip+":"+T.port):uc(L.hostOverride),H=J("lan-self-addr"),lt=J("lan-link");H.classList.toggle("hidden",!D&&!T),H.classList.toggle("off",!D),J("btn-lan-copy").classList.toggle("hidden",!D),(lt.textContent!==D||!D)&&(clearTimeout(dt),lt.textContent=D,J("lan-copy-status").textContent=D?wt():"未检测到局域网地址，请连接 Wi-Fi 或开启手机热点")}async function Ft(){It();const T=J("lan-link"),D=T.textContent;if(!D)return;let H=!1;try{t?.copyLanUrl&&(H=t.copyLanUrl(D)===!0),!H&&navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(D),H=!0)}catch{}if(!H){const lt=window.getSelection(),Mt=document.createRange();Mt.selectNodeContents(T),lt.removeAllRanges(),lt.addRange(Mt);try{H=document.execCommand("copy")}catch{}H&&lt.removeAllRanges()}T.textContent===D&&(J("lan-copy-status").textContent=H?"已复制网址，发给朋友用浏览器打开":"请长按上方网址，选择复制",clearTimeout(dt),dt=setTimeout(()=>{J("lan-copy-status").textContent=wt()},3200))}const Wt=()=>L.hostOverride?" "+new URL(cu(L.hostOverride)).host:"";function $t(T){}function zt(T){const D=L.remotes.get(T);D&&(m.remove(D.group),D.vis.dispose(),D.label&&D.label.parentNode&&D.label.parentNode.removeChild(D.label),L.remotes.delete(T))}function oe(){for(const D of[...L.remotes.keys()])zt(D);const T=J("lan-labels");T&&(T.innerHTML="")}function _e(T,D,H){const lt=jg(D?.color??16777215,D?.vehicle,g,c.id===D?.vehicle?k:null);lt.group.position.set(H.x,H.y,H.z),lt.group.rotation.order="YXZ",lt.group.rotation.set(0,H.yaw,0),m.add(lt.group);const Mt=document.createElement("div");Mt.className="lan-tag",Mt.style.borderColor=Ni(D?D.color:16777215),Mt.textContent=D?D.name:"车手",Mt.style.display="none",J("lan-labels").appendChild(Mt);const at={id:T,vis:lt,group:lt.group,label:Mt,samples:[{t:performance.now(),x:H.x,y:H.y,z:H.z,yaw:H.yaw,steer:0,kmh:0}],spin:0,lastSeen:performance.now(),name:D?D.name:T};return L.remotes.set(T,at),at}function Se(T){if(!L.remotes.size)return;const D=performance.now(),H=D-110,lt=window.innerWidth,Mt=window.innerHeight;let at=null,At=15;p.updateMatrixWorld();for(const Xt of L.remotes.values()){const jt=Xt.samples;if(!jt.length)continue;let le=jt[0],pe=jt[0];if(D-jt[jt.length-1].t>450||jt.length===1)pe=jt[jt.length-1],le=pe;else{for(let $e=0;$e<jt.length-1;$e++)if(jt[$e].t<=H&&jt[$e+1].t>=H){le=jt[$e],pe=jt[$e+1];break}le===pe&&(pe=jt[jt.length-1],le=jt[Math.max(0,jt.length-2)])}const Me=pe.t>le.t?Zt((H-le.t)/(pe.t-le.t),0,1):1,Ne=le.x+(pe.x-le.x)*Me,wn=le.y+(pe.y-le.y)*Me,Ae=le.z+(pe.z-le.z)*Me;let on=pe.yaw-le.yaw;for(;on>Math.PI;)on-=Math.PI*2;for(;on<-Math.PI;)on+=Math.PI*2;const Ys=le.yaw+on*Me;if(Xt.spin+=(pe.kmh||0)/3.6/Xt.vis.radius*T,Xt.vis.update(Ne,wn,Ae,Ys,(le.steer||0)*(1-Me)+(pe.steer||0)*Me,Xt.spin,p.position,M),xn.set(Ne,wn+1.22,Ae).project(p),xn.z>-1&&xn.z<1&&Math.abs(xn.x)<1&&Math.abs(xn.y)<1)Xt.label.hasAttribute("data-arrow")&&(delete Xt.label.dataset.arrow,delete Xt.label.dataset.distance),Xt.label.style.display="block",Xt.label.style.left=`${((xn.x*.5+.5)*lt).toFixed(1)}px`,Xt.label.style.top=`${((-xn.y*.5+.5)*Mt).toFixed(1)}px`;else{Xt.label.style.display="none";const $e=Math.hypot(Ne-w.pos.x,Ae-w.pos.z);L.active&&$e<At&&(at=Xt,At=$e)}}if(at){const Xt=xn.copy(at.group.position).applyMatrix4(p.matrixWorldInverse),jt=Xt.x<0,le=Xt.z>Math.abs(Xt.x)*2?"↓":jt?Xt.z>0?"↙":"←":Xt.z>0?"↘":"→",pe=Math.round(At)+" m";at.label.dataset.arrow!==le&&(at.label.dataset.arrow=le),at.label.dataset.distance!==pe&&(at.label.dataset.distance=pe),at.label.style.display="block",at.label.style.left="50%",at.label.style.top="12%"}}const We=[];function de(){We.length=0;const T=performance.now();for(const D of L.remotes.values()){if(T-D.lastSeen>600)continue;const H=D.samples[D.samples.length-1];if(!H)continue;const lt=Math.min(.2,Math.max(0,(T-H.t)/1e3)),Mt=Math.max(0,(H.kmh||0)/3.6),at=Math.sin(H.yaw),At=Math.cos(H.yaw);We.push({id:D.id,x:H.x+at*Mt*lt,y:H.y,z:H.z+At*Mt*lt,yaw:H.yaw,vx:at*Mt,vz:At*Mt})}return We}function Bt(){L.inGrid=!1,L.active=!1,L.preparing=!1,L.tickSeen=null,L.finished=!1,L.lapsDone=0,L.bestMs=null,L.lastLap=null,L.rank=0,L.fieldSize=0,oe(),a.clear(),J("lan-results").classList.add("hidden"),J("lan-countdown").classList.add("hidden"),J("pause").classList.add("hidden"),J("hud").classList.add("hidden"),J("start").classList.remove("hidden"),J("toast").classList.add("hidden"),I.state="start",$()}function Ue(T){I.mode==="lan"&&(L.inGrid=!1,L.active=!1,L.preparing=!1,L.tickSeen=null,L.finished=!1,oe(),a.clear(),J("lan-countdown").classList.add("hidden"),J("lan-results").classList.add("hidden"),J("hud").classList.add("hidden"),J("start").classList.remove("hidden"),I.state="start",Qe(T,"off"),$())}async function fe(T){I.mode="lan";const D=(T.grid||[]).find(At=>At.id===L.id);if(L.slot=D?D.slot:-1,L.inGrid=!!D,L.laps=T.laps||L.laps,L.timeLimit=T.timeLimit||0,L.round=T.round,L.fiveLights=T.lights===5,L.phase="countdown",L.tickSeen=null,L.preparing=!1,!D){$();return}if(yt!==c.id){L.preparing=!0;try{await it(c)}finally{L.preparing=!1}}if(L.phase!=="countdown"&&L.phase!=="racing"||!L.inGrid||T.round!==L.round)return;oe(),k?.setDriverColor(L.color??16759332);const H=Ui(D.slot),lt=T.grid.find(At=>At.slot===(D.slot^1)),Mt=lt?Ui(lt.slot):H;X.set((H.x+Mt.x)/2,H.y,(H.z+Mt.z)/2),w.placeAt(H.x,H.z,H.yaw,H.y),U.resetAll(),U.resync(w.pos),Q=O.nearestIndex(w.pos.x,w.pos.z),I.lastLap=null,I.offTimer=0,I.revTime=0,I.revDist=0,I.gateSuppressUntil=0,I.offTimer=0,Pt=0,C=!0,tt=0,st=0,a.clear(),L.active=!1,L.finished=!1,L.lapsDone=0,L.bestMs=null,L.lastLap=null,L.rank=0,L.fieldSize=(T.grid||[]).length,L.finishMs=null,L.startSim=I.simTime,L.lastSend=0,J("start").classList.add("hidden"),J("lan-results").classList.add("hidden"),J("hud").classList.remove("hidden"),J("hint-center").classList.add("hidden"),I.state="drive";for(const At of T.grid||[]){if(At.id===L.id)continue;const Xt=(L.players||[]).find(le=>le.id===At.id)||null,jt=Ui(At.slot);_e(At.id,Xt,{x:jt.x,y:jt.y,z:jt.z,yaw:jt.yaw})}L.tickSeen===0||L.phase==="racing"?vi():(Xe(L.fiveLights?0:6-(L.tickSeen||T.secs||3)),L.fiveLights&&me.send({t:"gridReady",round:T.round})),ne=performance.now();const at=H.yaw;p.position.set(H.x,H.y+.9,H.z),p.lookAt(H.x+Math.sin(at)*14,H.y+.64,H.z+Math.cos(at)*14)}const an=Array.from(document.querySelectorAll("#lan-lights i"));let Bn;function Xe(T,D=!1){clearTimeout(Bn);const H=J("lan-countdown");H.classList.remove("hidden"),H.classList.toggle("go",D),an.forEach((Mt,at)=>Mt.classList.toggle("lit",at<T));const lt=D?"熄灯发车":T?"红灯 "+T+" / 5":"等待车手就位";J("lan-lights").setAttribute("aria-label",lt),J("lan-count-sub").textContent=D?"":T?"熄灯发车 · "+L.laps+" 圈"+(L.timeLimit?" · "+mi(L.timeLimit):""):"等待车手就位",D&&(Bn=setTimeout(()=>H.classList.add("hidden"),460))}function vi(){L.active||(Xe(0,!0),L.active=!0,L.phase="racing",L.startSim=I.simTime,L.goAt=performance.now(),ne=performance.now(),Pt=0,Vt())}me.on("status",T=>{I.mode==="lan"&&(L.connected=T.state==="open",T.state==="connecting"?L.error||Qe(L.hostOverride?"连接"+Wt()+" …":t?"连接本机房间…":"连接中…","wait"):T.state==="closed"?(L.players=[],L.id=null,L.myReady=!1,L.error||(L.error="重连中，请检查同一 Wi-Fi、主机前台和设备隔离设置"),(L.inGrid||I.state==="drive"||I.state==="results")&&Ue("与房间断开，已退出本局")):T.state==="error"?(L.error=T.error||"连接失败",Qe(L.error,"off")):T.state==="open"&&(L.error="",Qe("已连接","ok")),$())}),me.on("welcome",T=>{L.id=T.id,L.color=T.color,L.colorIdx=T.colorIdx,L.laps=T.laps||3,L.max=T.max||7,L.phase=T.phase||"lobby",L.timeLimit=T.timeLimit||0,L.hostId=T.hostId||null,L.error="",$()}),me.on("lobby",T=>{L.phase=T.phase||L.phase,L.laps=T.laps||L.laps,L.timeLimit=T.timeLimit||0,L.hostId=T.hostId||null,L.players=T.players||[];const D=L.players.find(H=>H.id===L.id);L.myReady=!!(D&&D.ready),T.phase==="lobby"&&Bt(),$()}),me.on("countdown",T=>{I.mode==="lan"&&(L.phase="countdown",L.laps=T.laps||L.laps,L.timeLimit=T.timeLimit||0,J("lan-countdown").classList.add("hidden"),fe(T).catch(D=>{console.error(D),Qe("进入比赛失败","off")}))}),me.on("tick",T=>{!L.inGrid||L.phase!=="countdown"||T.round!==L.round||(T.n>0?(L.tickSeen=T.n,L.preparing||Xe(T.lit??6-T.n)):L.fiveLights||(L.tickSeen=0,L.preparing||vi()))}),me.on("go",T=>{!L.inGrid||L.phase!=="countdown"||T.round!==L.round||(L.tickSeen=0,L.preparing||vi())}),me.on("state",T=>{if(I.mode!=="lan"||!L.inGrid||L.preparing)return;const D=T.p||[],H=T.order||[],lt=H.indexOf(L.id);lt>=0&&(L.rank=lt+1),L.fieldSize=H.length||L.fieldSize;const Mt=performance.now();for(const at of D){if(at.id===L.id||at.hasState===!1||![at.x,at.y,at.z,at.yaw].every(Number.isFinite)||at.x===0&&at.y===0&&at.z===0)continue;let At=L.remotes.get(at.id);if(!At){const Xt=L.players.find(jt=>jt.id===at.id)||at;At=_e(at.id,Xt,at)}At.samples.push({t:Mt,x:at.x,y:at.y,z:at.z,yaw:at.yaw,steer:at.steer,kmh:at.kmh,finished:at.finished}),At.samples.length>12&&At.samples.shift(),At.lastSeen=Mt}for(const at of[...L.remotes.keys()])!D.some(At=>At.id===at)&&Mt-L.remotes.get(at).lastSeen>3e3&&zt(at)}),me.on("playerLeft",T=>zt(T.id)),me.on("error",T=>{L.error=T.error||"房间错误",Qe(L.error,"off"),$()}),me.on("raceEnd",T=>{if(I.mode!=="lan")return;L.phase="finished",L.active=!1,L.preparing=!1,L.inGrid=!1,a.clear(),J("lan-countdown").classList.add("hidden"),J("hud").classList.add("hidden"),oe();const D=J("lan-results-list");D.innerHTML="";const H=document.createElement("div");H.className="res-sub";const lt={all:"全员完赛",grace:"完赛宽限到时",timeout:"比赛时间到"}[T.reason]||"";T.timeLimit&&(L.timeLimit=T.timeLimit),H.textContent=`${T.laps||L.laps} 圈${L.timeLimit?" · 限时 "+mi(L.timeLimit):""} · ${(T.results||[]).length} 人${lt?" · "+lt:""}`,D.appendChild(H);let Mt=null;for(const at of T.results||[]){const At=document.createElement("div");At.className="res-row"+(at.id===L.id?" me":"")+(at.finished?"":" dnf"),At.innerHTML=`<span class="res-rank">${at.rank}</span><span class="res-dot" style="background:${Ni(at.color)}"></span><span class="res-name"></span><span class="res-veh"></span><span class="res-time"></span><span class="res-best"></span>`,At.querySelector(".res-name").textContent=at.name+(at.id===L.id?"（我）":""),At.querySelector(".res-veh").textContent=pi(at.vehicle),At.querySelector(".res-time").textContent=at.finished&&at.totalMs!=null?cn(at.totalMs):`未完成 ${at.lapsDone||0}/${T.laps||L.laps}`,At.querySelector(".res-best").textContent=at.bestMs!=null?`最快 ${cn(at.bestMs)}`:"最快 --",D.appendChild(At),at.id===L.id&&(Mt=at.rank)}if(Mt){const at=document.createElement("div");at.className="res-sub",at.style.marginTop="8px",at.textContent=`你的名次：第 ${Mt} 名`,D.appendChild(at)}J("lan-results").classList.remove("hidden"),I.state="results",$()});function be(T){if(re.invalidate(),T==="lan"||T!=="single"&&T!=="lan"||I.mode===T||I.state!=="start")return;I.mode=T,document.querySelectorAll("#mode-tabs .tab").forEach(H=>H.classList.toggle("active",H.dataset.mode===T));const D=document.querySelector(".start-card");if(D&&D.classList.toggle("lan-mode",T==="lan"),J("single-actions").classList.toggle("hidden",T==="lan"),J("lan-panel").classList.toggle("hidden",T!=="lan"),T==="lan"){if(t){const H=J("lan-host");H&&(H.value=L.hostOverride||"")}t&&L.hostOverride}else me.disconnect(),L.connected=!1,L.inGrid=!1,L.active=!1,L.finished=!1,L.myReady=!1,L.players=[],oe(),J("lan-countdown").classList.add("hidden"),J("lan-results").classList.add("hidden"),Ct(),U.resetAll(),U.resync(w.pos),I.lastLap=null,$()}function En(T){requestAnimationFrame(En);const D=Math.min(Math.max((T-ne)/1e3,.001),ue.maxFrameDt);ne=T,gg(a,I,ht,w.speedKmh),a.update(D,I.state==="start"),I.frames++,I.frameMs+=(D*1e3-I.frameMs)*.08,I.fpsAcc+=D,I.fpsFrames++,I.fpsAcc>=.5&&(I.fps=I.fpsFrames/I.fpsAcc,I.fpsAcc=0,I.fpsFrames=0);const H=I.mode==="lan"&&I.state==="drive"&&!L.active,lt=I.state==="drive"&&!I.portraitBlocked&&!H;if(lt){Pt+=D;let At=0;const Xt=I.mode==="lan"&&L.finished?{steer:0,throttle:0,brake:.4}:vg(a,D),jt=I.mode==="lan"&&L.inGrid&&L.remotes.size?de():null;for(;Pt>=qt&&At<16;){const le=w.pos.x,pe=w.pos.z,Me=w.step(qt,Xt);if(jt&&jt.length)for(const Ae of Dg(w,jt,void 0,I.simTime))Me.push(Ae);I.simTime+=qt;const Ne=I.simTime<I.gateSuppressUntil,wn=U.update({x:le,z:pe},{x:w.pos.x,z:w.pos.z},I.simTime-qt,I.simTime,Ne);gt(wn),Be(Me),xg(w,Me),Pt-=qt,At++}Pt>qt*8&&(Pt=0,et++),ve(D),tt+=w.speed/ue.kart.wheelRadius*D,st=tt,Nt(Xt.throttle,Xt.brake),Gt.update(w,Xt)}if((I.state==="drive"||I.state==="paused"||I.state==="start")&&(k||ct)?we(lt?D:0):(I.state==="loading"||I.state==="loadingVehicle"||!k&&!ct)&&(p.position.set(q.x,q.y+.9,q.z),p.lookAt(q.x+Math.sin(q.yaw)*14,q.y+.64,q.z+Math.cos(q.yaw)*14)),I.mode==="lan"&&L.inGrid&&L.active){const At=performance.now();if(At-L.lastSend>=50){L.lastSend=At;const Xt=O.lane[Q]?O.lane[Q].s:0;me.sendState({x:w.pos.x,y:w.pos.y,z:w.pos.z,yaw:Math.atan2(Math.sin(w.yaw),Math.cos(w.yaw)),steer:w.steer,kmh:w.speedKmh,s:Xt,lapsDone:L.lapsDone,finished:L.finished})}}if(I.mode==="lan"&&Se(I.state==="drive"?D:0),a.controlMode==="tilt"){const At=J("tilt-dot");At&&(At.style.left=`${(50+a.tilt.value*46).toFixed(1)}%`);const Xt=J("tilt-text");if(Xt){const jt=`体感转向 ${a.tilt.value>.02?"右":a.tilt.value<-.02?"左":""} ${Math.round(Math.abs(a.tilt.value)*100)}%`;Xt.textContent!==jt&&(Xt.textContent=jt)}}_s(),I.state==="welcome"?re.drawWelcome(m,O,M):I.mode==="single"&&I.state==="start"?re.draw():I.state!=="error"&&g.render(m,p),Lt.state=I.state,Lt.view=I.view,Lt.fps=Math.round(I.fps*10)/10,Lt.ms=Math.round(I.frameMs*100)/100,Lt.calls=g.info.render.calls,Lt.tris=g.info.render.triangles,Lt.kmh=Math.round(w.speedKmh*10)/10,Lt.lapState=U.state,Lt.lapMs=U.state==="timing"?Math.round((I.simTime-U.lapStart)*1e3):0,Lt.lapNo=U.lapNo,Lt.surface=w.surface,Lt.simTime=Math.round(I.simTime*1e3)/1e3,Lt.pos=[Math.round(w.pos.x*100)/100,Math.round(w.pos.y*100)/100,Math.round(w.pos.z*100)/100],Lt.yaw=Math.round(w.yaw*1e3)/1e3,Lt.yawRate=Math.round(w.yawRate*1e3)/1e3,Lt.yawRate=Math.round(w.yawRate*1e3)/1e3,Lt.offTrack=I.offTimer>.05,Lt.gear=w.gear,Lt.rpm=Math.round(w.rpm),Lt.shifts=w.shiftCount;const Mt=J("steer-wheel"),at=a.wheel.dragging?a.wheel.angleDeg:w.steer*a.wheel.maxDeg;Mt&&(Mt.style.transform=`rotate(${at.toFixed(1)}deg)`),Lt.wheelSteer=Math.round(a.wheel.steer*1e3)/1e3,Lt.wheelDeg=Math.round(at*10)/10,Lt.controlMode=a.controlMode,Lt.tiltActive=a.tilt.active,Lt.tiltSource=a.tilt.source,Lt.tiltValue=Math.round(a.tilt.value*1e3)/1e3,Lt.tiltDeg=Math.round(a.tilt.rawDeg*10)/10,Lt.tiltOffset=Math.round(a.tilt.offset*10)/10,Lt.holdGas=Math.round(a.hold.gas.value*1e3)/1e3,Lt.holdBrake=Math.round(a.hold.brake.value*1e3)/1e3,Lt.kartHits=Lt.kartHits||0,Lt.audio=Gt.ready&&Gt.ctx&&Gt.ctx.state==="running"?"running":Gt.ready?Gt.ctx&&Gt.ctx.state:"off",Lt.mode=I.mode,Lt.lanHost=L.hostOverride,Lt.lanUrl=me.url||"",Lt.app=!!t,Lt.lanPhase=L.phase,Lt.lanActive=L.active,Lt.lanRemotes=L.remotes.size,Lt.lanRealModels=0;for(const At of L.remotes.values())At.vis.realModel?.visible&&Lt.lanRealModels++;Lt.lanRank=L.rank,Lt.lanTimeLimit=L.timeLimit,Lt.lanHostId=L.hostId,Lt.lanIsHost=gi(),Lt.lanLapsDone=L.lapsDone,Lt.lanFinished=L.finished,Lt.lanCountdown=J("lan-countdown").classList.contains("hidden")?"":J("lan-lights").getAttribute("aria-label"),Lt.lanLights=Lt.lanCountdown?an.filter(At=>At.classList.contains("lit")).length:0,Lt.vehicle=I.vehicleId,Lt.modelId=k?k.modelId:null,Lt.laps=d.stats.laps,Lt.stepOverflow=et}function _s(){if(I.state==="welcome"||I.state==="loading"||I.state==="start"||I.state==="loadingVehicle"||I.state==="error")return;const T=U.snapshot(I.simTime),D=J("t-cur"),H=J("timing");T.timing?D.textContent=cn(T.currentMs):D.textContent="--:--.---";const lt=T.timing&&T.invalidReasons.length>0;H.classList.toggle("invalid",lt);const Mt=I.mode==="lan"&&L.inGrid;J("t-best").textContent=Mt?L.bestMs!=null?cn(L.bestMs):"--:--.---":d.best?cn(d.best.ms):"--:--.---";const at=Mt?L.lastLap:I.lastLap;J("t-last").textContent=at?`${cn(at.lapTimeMs)}${at.valid?"":" ✕"}`:"--:--.---",J("t-last").style.color=at&&!at.valid?"#ff9c9c":"";const At=J("chip-state"),Xt=J("chip-off"),jt=J("chip-invalid"),le=I.mode==="lan"&&I.state==="drive"&&!L.active;I.mode==="lan"&&L.finished?At.textContent="已完赛 · 等待其他车手":T.timing?At.textContent=`第 ${T.lapNo} 圈 · 计时中`:le?At.textContent="等待发车":w.speedKmh<1.5?At.textContent="踩油门起步":At.textContent="助跑中 · 过线开表";const pe=J("chip-rank");if(I.mode==="lan"&&I.state==="drive"&&L.inGrid&&L.rank>0){const Ss=L.fieldSize||(L.players?L.players.length:0),hu=L.finished?"已完赛":le?"发车准备":`圈 ${Math.min(L.lapsDone,L.laps)}/${L.laps}`;pe.textContent=`第 ${L.rank}/${Ss} 名 · ${hu}`,pe.classList.remove("hidden")}else pe.classList.add("hidden");Xt.classList.toggle("hidden",!(I.offTimer>.06));const Me=J("chip-time");if(Me)if(I.mode==="lan"&&L.inGrid&&L.active&&L.timeLimit>0){const Ss=Math.max(0,L.timeLimit-(performance.now()-L.goAt)/1e3);Me.textContent=`剩余 ${Math.floor(Ss/60)}:${String(Math.floor(Ss%60)).padStart(2,"0")}`,Me.classList.toggle("warn",Ss<30),Me.classList.remove("hidden")}else Me.classList.add("hidden");T.timing&&T.invalidReasons.length?(jt.classList.remove("hidden"),jt.textContent=`无效: ${Ta(T.invalidReasons)}`):jt.classList.add("hidden"),J("speed").textContent=String(Math.round(w.speedKmh)),J("gear").textContent=w.gearLabel,J("rpm").textContent=String(Math.round(w.rpm));const Ne=ue.kart.idleRpm||0,wn=Math.max(1,ue.kart.limiterRpm||1),Ae=Zt((w.rpm-Ne)/Math.max(1,wn-Ne),0,1),on=J("rpmfill");on.style.width=`${Math.round(Ae*100)}%`,on.classList.toggle("hot",Ae>.92);const Ys=J("surface-chip"),ys=ue.surfaces[w.surface]||ue.surfaces.ROAD;Ys.textContent=ys.valid?ys.key:`${ys.key} · 无效路面`,Ys.classList.toggle("off",!ys.valid);const $e=J("hint-center");I.mode==="lan"?$e.classList.add("hidden"):I.state==="drive"&&T.state==="runout"&&w.speedKmh<1.5?($e.classList.remove("hidden"),$e.textContent="踩油门起步"):I.state==="drive"&&T.state==="runout"?($e.classList.remove("hidden"),$e.textContent="冲向起终点线开始计时"):$e.classList.add("hidden");const uu=J("toast");I.toastUntil&&performance.now()>I.toastUntil&&(uu.classList.add("hidden"),I.toastUntil=0),I.state==="drive"&&Qt()}a.on("startKey",()=>{I.state==="start"?ut():I.state==="paused"&&ft()}),a.on("reset",K),a.on("camera",()=>{I.state==="drive"&&Yt()}),a.on("pause",()=>{(I.state==="drive"||I.state==="paused")&&ft()}),a.on("confirm",()=>{I.state==="start"?ut():I.state==="paused"&&ft()}),a.on("blur",()=>{I.state==="drive"&&ft()}),a.on("hidden",()=>{I.state==="drive"&&ft()}),a.on("audio",()=>{I.state==="drive"&&z()}),J("btn-start").addEventListener("click",ut),J("btn-camera").addEventListener("click",()=>{I.state==="drive"&&Yt()}),J("btn-reset").addEventListener("click",K),J("btn-pause").addEventListener("click",ft),J("btn-audio").addEventListener("click",()=>{I.state==="drive"&&z()}),J("btn-resume").addEventListener("click",ft),J("btn-togrid").addEventListener("click",_t),J("btn-clear").addEventListener("click",nt),J("btn-change-car").addEventListener("click",Jt),document.querySelectorAll("#mode-tabs .tab").forEach(T=>{T.addEventListener("click",()=>{I.state==="start"&&!bt&&be(T.dataset.mode)})}),J("btn-ready").addEventListener("click",()=>{I.mode==="lan"&&L.connected&&L.phase==="lobby"&&!L.inGrid&&(Vt(),me.setReady(!L.myReady))}),J("lan-name").addEventListener("input",()=>j()),J("ls-laps-dec").addEventListener("click",()=>Fi({laps:Zt(L.laps-1,1,9)})),J("ls-laps-inc").addEventListener("click",()=>Fi({laps:Zt(L.laps+1,1,9)})),J("ls-time-dec").addEventListener("click",()=>E(-1)),J("ls-time-inc").addEventListener("click",()=>E(1)),J("btn-lan-lobby").addEventListener("click",()=>{I.mode==="lan"&&me.requestLobby()}),J("btn-lan-join").addEventListener("click",()=>{I.mode!=="lan"||I.state!=="start"||(J("lan-host")&&J("lan-host").value,void 0)}),J("btn-lan-self").addEventListener("click",()=>{I.mode!=="lan"||I.state!=="start"||J("lan-host")&&(J("lan-host").value="")}),J("lan-host").addEventListener("keydown",T=>{T.key==="Enter"&&(T.preventDefault(),J("btn-lan-join").click())}),J("btn-lan-copy").addEventListener("click",Ft),t&&(document.addEventListener("visibilitychange",()=>{!document.hidden&&I.mode==="lan"&&It()}),It(),setInterval(()=>{I.mode==="lan"&&I.state==="start"&&It()},4e3));{let T="";try{T=localStorage.getItem("nkv1:playerName")||""}catch{}T&&(J("lan-name").value=T.replace(/[<>]/g,"").slice(0,10))}const Ke=()=>{re.invalidate();const T=window.innerWidth,D=window.innerHeight;g.setSize(T,D,!1),p.aspect=T/D,p.updateProjectionMatrix();const H=D>T*1.05&&Math.min(T,D)<700;I.portraitBlocked=H,J("portrait").classList.toggle("hidden",!H)};window.addEventListener("resize",Ke),Ke(),dg(I,Ke);const xs=fu();function Ms(){I.state!=="welcome"||I.portraitBlocked||(a.clear(),I.state="start",J("welcome").classList.add("hidden"),J("start").classList.remove("hidden"),re.invalidate(),xs?.())}J("welcome").addEventListener("click",Ms),a.on("welcome",Ms),window.addEventListener("keydown",T=>{I.state!=="welcome"||T.repeat||T.metaKey||T.ctrlKey||T.altKey||["Enter","NumpadEnter","Space","KeyW","ArrowUp"].includes(T.code)&&(T.preventDefault(),T.stopImmediatePropagation(),Ms())},!0),window.__game={get state(){return I.state},get view(){return I.view},get ready(){return I.state==="welcome"||I.state==="start"||I.state==="drive"||I.state==="paused"},diag:Lt,input:a,kart:w,world:M,course:O,lap:()=>U,store:()=>d,app:I,start:ut,reset:K,toggleCamera:Yt,togglePause:ft,returnToGrid:_t,worldStats:M.stats,get kartModelLoaded(){return!!k},get vehicleId(){return I.vehicleId},get mode(){return I.mode},setMode:be,connectLanRoom:$t,get lanHost(){return L.hostOverride},get lanIsHost(){return gi()},sendLanSettings:Fi,setControlMode(T){a.setControlMode(T),o()},lanClient:me,get lan(){return L},vehicles:ts,kartModel:()=>k,changeVehicle:Jt,audioReady:()=>Gt.ready,setView(T){(T==="cockpit"||T==="chase")&&(I.view=T,Ht(),C=!0)},debugPlace(T,D=0){let H=0;for(let at=0;at<O.lane.length;at++)O.lane[at].s<=T&&(H=at);const lt=O.lane[H],Mt=O.tangents[H];return w.placeAt(lt.x,lt.z,Math.atan2(Mt.x,Mt.z),lt.y+3),Q=H,U.resync(w.pos),C=!0,D>0&&(w.vx=Mt.x*(D/3.6),w.vz=Mt.z*(D/3.6)),{idx:H,s:lt.s,pos:[w.pos.x,w.pos.y,w.pos.z]}},forceLap(T,D=!0){const H=Math.round(T/3),lt={type:"lap",lapNo:1,lapTimeMs:T,valid:D,reasons:D?[]:["out"],sectorsMs:[H,H,T-2*H],time:I.simTime};return gt([lt]),lt}},pt(),J("vehicle-name").textContent=c.name,I.state="start",J("loading").classList.add("hidden"),J("start").classList.remove("hidden");const qs=!1;I.state="welcome",J("start").classList.add("hidden"),J("welcome").classList.remove("hidden"),ne=performance.now(),requestAnimationFrame(En)}Qg().catch(i=>{console.error(i),I.state="error",document.body.innerHTML=`<div style="padding:40px;color:#ff9c9c;font-family:monospace;white-space:pre-wrap">初始化失败：${String(i&&i.stack||i)}</div>`});
