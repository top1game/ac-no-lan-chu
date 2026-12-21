import{c as Yh,W as Dr,d as $h,M as Vc,S as _n,E as ks,N as ta,g as Tl,s as Ue,a as Kh,C as Zh,b as Al}from"./index-qo3swu1m.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Io="188",Jh=0,Rl=1,Qh=2,Ss=1,jh=2,Ms=3,An=0,ei=1,Re=2,wn=0,Tn=1,Me=2,Cl=3,Pl=4,tu=5,Jn=100,eu=101,iu=102,nu=103,su=104,ru=200,au=201,ou=202,lu=203,Wc=204,Xc=205,cu=206,hu=207,uu=208,du=209,fu=210,pu=211,mu=212,gu=213,_u=214,za=0,Ba=1,ka=2,Ts=3,Ha=4,Ga=5,Va=6,Wa=7,No=0,vu=1,xu=2,$i=0,Fo=1,Oo=2,zo=3,Xr=4,Bo=5,ko=6,Ho=7,qc=300,on=301,Rn=302,Sr=303,br=304,jn=1e3,qi=1001,Xa=1002,ve=1003,ea=1004,Ll=1005,Ge=1006,Mu=1007,ln=1008,oi=1009,Yc=1010,$c=1011,As=1012,Go=1013,Oi=1014,gi=1015,ii=1016,Vo=1017,Wo=1018,ts=1020,Kc=35902,Zc=35899,Jc=1021,Qc=1022,Ni=1023,Zi=1026,Wi=1027,jc=1028,Xo=1029,Cn=1030,qo=1031,Yo=1033,Er=33776,wr=33777,Tr=33778,Ar=33779,qa=35840,Ya=35841,$a=35842,Ka=35843,Za=36196,Ja=37492,Qa=37496,ja=37488,to=37489,Ur=37490,eo=37491,io=37808,no=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,ho=37816,uo=37817,fo=37818,po=37819,mo=37820,go=37821,_o=36492,vo=36494,xo=36495,Mo=36283,yo=36284,Ir=36285,So=36286,yu=3200,bo=0,Su=1,rn="",ti="srgb",Nr="srgb-linear",Fr="linear",jt="srgb",ia=7680,bu=519,Eu=512,wu=513,Tu=514,th=515,Au=516,Ru=517,eh=518,ih=519,nh=35044,na=35048,Dl="300 es",Ei=2e3,Rs=2001;function Cu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pu(){const s=Or("canvas");return s.style.display="block",s}const Ul={};function zr(...s){const t="THREE."+s.shift();console.log(t,...s)}function sh(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function It(...s){s=sh(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Jt(...s){s=sh(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Yi(...s){const t=s.join(" ");t in Ul||(Ul[t]=!0,It(...s))}function Lu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Du={[za]:za,[ka]:Va,[Ha]:Ha,[Ts]:Ga,[Ba]:Ba,[Va]:ka,[Wa]:Wa,[Ga]:Ts};class Pn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Il=1234567;const bs=Math.PI/180,Cs=180/Math.PI;function dn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[s&255]+qe[s>>8&255]+qe[s>>16&255]+qe[s>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function qt(s,t,e){return Math.max(t,Math.min(e,s))}function $o(s,t){return(s%t+t)%t}function Uu(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Iu(s,t,e){return s!==t?(e-s)/(t-s):0}function Es(s,t,e){return(1-e)*s+e*t}function Nu(s,t,e,i){return Es(s,t,1-Math.exp(-e*i))}function Fu(s,t=1){return t-Math.abs($o(s,t*2)-t)}function Ou(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function zu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Bu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ku(s,t){return s+Math.random()*(t-s)}function Hu(s){return s*(.5-Math.random())}function Gu(s){s!==void 0&&(Il=s);let t=Il+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vu(s){return s*bs}function Wu(s){return s*Cs}function Xu(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function qu(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Br(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Yu(s,t,e,i,n){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+i)/2),c=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":s.set(o*c,l*u,l*d,o*h);break;case"YZY":s.set(l*d,o*c,l*u,o*h);break;case"ZXZ":s.set(l*u,l*d,o*c,o*h);break;case"XZX":s.set(o*c,l*p,l*f,o*h);break;case"YXY":s.set(l*f,o*c,l*p,o*h);break;case"ZYZ":s.set(l*p,l*f,o*c,o*h);break;default:It("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function qr(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ko(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=qr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Zo(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=qr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const rh={DEG2RAD:bs,RAD2DEG:Cs,generateUUID:dn,clamp:qt,euclideanModulo:$o,mapLinear:Uu,inverseLerp:Iu,lerp:Es,damp:Nu,pingpong:Fu,smoothstep:Ou,smootherstep:zu,randInt:Bu,randFloat:ku,randFloatSpread:Hu,seededRandom:Gu,degToRad:Vu,radToDeg:Wu,isPowerOfTwo:Xu,ceilPowerOfTwo:qu,floorPowerOfTwo:Br,setQuaternionFromProperEuler:Yu,normalize:Zo,denormalize:Ko},ul=class ul{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ul.prototype.isVector2=!0;let bt=ul;class Ln{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==d||h!==f||c!==p){let g=l*d+h*f+c*p+u*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){const x=Math.acos(g),T=Math.sin(x);m=Math.sin(m*x)/T,o=Math.sin(o*x)/T,l=l*m+d*o,h=h*m+f*o,c=c*m+p*o,u=u*m+v*o}else{l=l*m+d*o,h=h*m+f*o,c=c*m+p*o,u=u*m+v*o;const x=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=x,h*=x,c*=x,u*=x}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-o*f,t[e+2]=h*p+c*f+o*d-l*u,t[e+3]=c*p-o*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-n)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+h)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-h)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+n*h-r*l,this._y=n*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const dl=class dl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),c=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=n+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return sa.copy(this).projectOnVector(t),this.sub(sa)}reflect(t){return this.sub(sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dl.prototype.isVector3=!0;let C=dl;const sa=new C,Nl=new Ln,fl=class fl{constructor(t,e,i,n,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h)}set(t,e,i,n,r,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=n[0],g=n[3],m=n[6],x=n[1],T=n[4],E=n[7],w=n[2],M=n[5],_=n[8];return r[0]=a*v+o*x+l*w,r[3]=a*g+o*T+l*M,r[6]=a*m+o*E+l*_,r[1]=h*v+c*x+u*w,r[4]=h*g+c*T+u*M,r[7]=h*m+c*E+u*_,r[2]=d*v+f*x+p*w,r[5]=d*g+f*T+p*M,r[8]=d*m+f*E+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*r*c+i*o*l+n*r*h-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=o*l-c*r,f=h*r-a*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(n*h-c*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(c*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*l-h*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ra.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ra.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};fl.prototype.isMatrix3=!0;let Ft=fl;const ra=new Ft,Fl=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ol=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $u(){const s={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(n.r=Ki(n.r),n.g=Ki(n.g),n.b=Ki(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(n.r=Qn(n.r),n.g=Qn(n.g),n.b=Qn(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===rn?Fr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Nr]:{primaries:t,whitePoint:i,transfer:Fr,toXYZ:Fl,fromXYZ:Ol,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:t,whitePoint:i,transfer:jt,toXYZ:Fl,fromXYZ:Ol,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),s}const Kt=$u();function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Un;class Ku{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Un===void 0&&(Un=Or("canvas")),Un.width=t.width,Un.height=t.height;const n=Un.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Un}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Or("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zu=0;class Jo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=dn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(aa(n[a].image)):r.push(aa(n[a]))}else r=aa(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function aa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ku.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}let Ju=0;const oa=new C;class $e extends Pn{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=qi,n=qi,r=Ge,a=ln,o=Ni,l=oi,h=$e.DEFAULT_ANISOTROPY,c=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=dn(),this.name="",this.source=new Jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oa).x}get height(){return this.source.getSize(oa).y}get depth(){return this.source.getSize(oa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=qc;$e.DEFAULT_ANISOTROPY=1;const pl=class pl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=qt(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(h+1)/2,E=(f+1)/2,w=(m+1)/2,M=(c+d)/4,_=(u+v)/4,b=(p+g)/4;return T>E&&T>w?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=M/i,r=_/i):E>w?E<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(E),i=M/n,r=b/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=_/r,n=b/r),this.set(i,n,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-v)/x,this.z=(d-c)/x,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pl.prototype.isVector4=!0;let oe=pl;class Qu extends Pn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];const n=i.count;for(let r=0;r<n;r++)this.textures[r]=new $e({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Jo(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends Qu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class ah extends $e{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ve,this.minFilter=ve,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ju extends $e{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ve,this.minFilter=ve,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Wr=class Wr{constructor(t,e,i,n,r,a,o,l,h,c,u,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h,c,u,d,f,p,v,g)}set(t,e,i,n,r,a,o,l,h,c,u,d,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/In.setFromMatrixColumn(t,0).length(),r=1/In.setFromMatrixColumn(t,1).length(),a=1/In.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*c,f=a*u,p=o*c,v=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-v*h,e[9]=-o*l,e[2]=v-d*h,e[6]=p+f*h,e[10]=a*l}else if(t.order==="YXZ"){const d=l*c,f=l*u,p=h*c,v=h*u;e[0]=d+v*o,e[4]=p*o-f,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=f*o-p,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*c,f=l*u,p=h*c,v=h*u;e[0]=d-v*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*c,e[9]=v-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*c,f=a*u,p=o*c,v=o*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+v,e[1]=l*u,e[5]=v*h+d,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*h,p=o*l,v=o*h;e[0]=l*c,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*h,p=o*l,v=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+v,e[5]=a*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*c,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(td,t,ed)}lookAt(t,e,i){const n=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Qi.crossVectors(i,ri),Qi.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Qi.crossVectors(i,ri)),Qi.normalize(),Hs.crossVectors(ri,Qi),n[0]=Qi.x,n[4]=Hs.x,n[8]=ri.x,n[1]=Qi.y,n[5]=Hs.y,n[9]=ri.y,n[2]=Qi.z,n[6]=Hs.z,n[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],T=i[7],E=i[11],w=i[15],M=n[0],_=n[4],b=n[8],L=n[12],R=n[1],N=n[5],F=n[9],U=n[13],B=n[2],V=n[6],$=n[10],H=n[14],J=n[3],W=n[7],Q=n[11],_t=n[15];return r[0]=a*M+o*R+l*B+h*J,r[4]=a*_+o*N+l*V+h*W,r[8]=a*b+o*F+l*$+h*Q,r[12]=a*L+o*U+l*H+h*_t,r[1]=c*M+u*R+d*B+f*J,r[5]=c*_+u*N+d*V+f*W,r[9]=c*b+u*F+d*$+f*Q,r[13]=c*L+u*U+d*H+f*_t,r[2]=p*M+v*R+g*B+m*J,r[6]=p*_+v*N+g*V+m*W,r[10]=p*b+v*F+g*$+m*Q,r[14]=p*L+v*U+g*H+m*_t,r[3]=x*M+T*R+E*B+w*J,r[7]=x*_+T*N+E*V+w*W,r[11]=x*b+T*F+E*$+w*Q,r[15]=x*L+T*U+E*H+w*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=l*f-h*d,T=o*f-h*u,E=o*d-l*u,w=a*f-h*c,M=a*d-l*c,_=a*u-o*c;return e*(v*x-g*T+m*E)-i*(p*x-g*w+m*M)+n*(p*T-v*w+m*_)-r*(p*E-v*M+g*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-i*(r*c-o*l)+n*(r*h-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*o-i*a,T=e*l-n*a,E=e*h-r*a,w=i*l-n*o,M=i*h-r*o,_=n*h-r*l,b=c*v-u*p,L=c*g-d*p,R=c*m-f*p,N=u*g-d*v,F=u*m-f*v,U=d*m-f*g,B=x*U-T*F+E*N+w*R-M*L+_*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/B;return t[0]=(o*U-l*F+h*N)*V,t[1]=(n*F-i*U-r*N)*V,t[2]=(v*_-g*M+m*w)*V,t[3]=(d*M-u*_-f*w)*V,t[4]=(l*R-a*U-h*L)*V,t[5]=(e*U-n*R+r*L)*V,t[6]=(g*E-p*_-m*T)*V,t[7]=(c*_-d*E+f*T)*V,t[8]=(a*F-o*R+h*b)*V,t[9]=(i*R-e*F-r*b)*V,t[10]=(p*M-v*E+m*x)*V,t[11]=(u*E-c*M-f*x)*V,t[12]=(o*L-a*N-l*b)*V,t[13]=(e*N-i*L+n*b)*V,t[14]=(v*T-p*w-g*x)*V,t[15]=(c*w-u*T+d*x)*V,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,d=r*h,f=r*c,p=r*u,v=a*c,g=a*u,m=o*u,x=l*h,T=l*c,E=l*u,w=i.x,M=i.y,_=i.z;return n[0]=(1-(v+m))*w,n[1]=(f+E)*w,n[2]=(p-T)*w,n[3]=0,n[4]=(f-E)*M,n[5]=(1-(d+m))*M,n[6]=(g+x)*M,n[7]=0,n[8]=(p+T)*_,n[9]=(g-x)*_,n[10]=(1-(d+v))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=In.set(n[0],n[1],n[2]).length();const o=In.set(n[4],n[5],n[6]).length(),l=In.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Mi.copy(this);const h=1/a,c=1/o,u=1/l;return Mi.elements[0]*=h,Mi.elements[1]*=h,Mi.elements[2]*=h,Mi.elements[4]*=c,Mi.elements[5]*=c,Mi.elements[6]*=c,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,e.setFromRotationMatrix(Mi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ei,l=!1){const h=this.elements,c=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n);let p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Ei)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Rs)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ei,l=!1){const h=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n);let p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Ei)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Rs)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Wr.prototype.isMatrix4=!0;let se=Wr;const In=new C,Mi=new se,td=new C(0,0,0),ed=new C(1,1,1),Qi=new C,Hs=new C,ri=new C,zl=new se,Bl=new Ln;class cn{constructor(t=0,e=0,i=0,n=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class Qo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let id=0;const kl=new C,Nn=new Ln,zi=new se,Gs=new C,cs=new C,nd=new C,sd=new Ln,Hl=new C(1,0,0),Gl=new C(0,1,0),Vl=new C(0,0,1),Wl={type:"added"},rd={type:"removed"},Fn={type:"childadded",child:null},la={type:"childremoved",child:null};let ca=!0,ha=!0;class Ze extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new C,e=new cn,i=new Ln,n=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new se},normalMatrix:{value:new Ft}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=ca,this.matrixWorldAutoUpdate=ha,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.premultiply(Nn),this}rotateX(t){return this.rotateOnAxis(Hl,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return kl.copy(t).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hl,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Gs.copy(t):Gs.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(cs,Gs,this.up):zi.lookAt(Gs,cs,this.up),this.quaternion.setFromRotationMatrix(zi),n&&(zi.extractRotation(n.matrixWorld),Nn.setFromRotationMatrix(zi),this.quaternion.premultiply(Nn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wl),Fn.child=t,this.dispatchEvent(Fn),Fn.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rd),la.child=t,this.dispatchEvent(la),la.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wl),Fn.child=t,this.dispatchEvent(Fn),Fn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ca}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ca=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ha}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ha=t}}Ze.DEFAULT_UP=new C(0,1,0);class Ve extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ad={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),m=this._getHandJoint(h,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ad)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},vn={h:0,s:0,l:0};function da(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ut{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=$o(t,1),e=qt(e,0,1),i=qt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=da(a,r,t+1/3),this.g=da(a,r,t),this.b=da(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,n),this}setStyle(t,e=ti){function i(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ti){const i=oh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ti){return Kt.workingToColorSpace(Ye.copy(this),t),Math.round(qt(Ye.r*255,0,255))*65536+Math.round(qt(Ye.g*255,0,255))*256+Math.round(qt(Ye.b*255,0,255))}getHexString(t=ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Ye.copy(this),e);const i=Ye.r,n=Ye.g,r=Ye.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=ti){Kt.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,n=Ye.b;return t!==ti?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(vn),yi.s===0&&(yi.h=vn.h),vn.s===0&&(vn.h=yi.h);const i=Es(yi.h,vn.h,e),n=Es(yi.s,vn.s,e),r=Es(yi.l,vn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new ut;ut.NAMES=oh;class jo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ut(t),this.density=e}clone(){return new jo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class od extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Si=new C,Bi=new C,fa=new C,ki=new C,On=new C,zn=new C,Xl=new C,pa=new C,ma=new C,ga=new C,_a=new oe,va=new oe,xa=new oe;class Xi{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Si.subVectors(t,e),n.cross(Si);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Si.subVectors(n,e),Bi.subVectors(i,e),fa.subVectors(t,e);const a=Si.dot(Si),o=Si.dot(Bi),l=Si.dot(fa),h=Bi.dot(Bi),c=Bi.dot(fa),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(h*l-o*c)*d,p=(a*c-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return _a.setScalar(0),va.setScalar(0),xa.setScalar(0),_a.fromBufferAttribute(t,e),va.fromBufferAttribute(t,i),xa.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(_a,r.x),a.addScaledVector(va,r.y),a.addScaledVector(xa,r.z),a}static isFrontFacing(t,e,i,n){return Si.subVectors(i,e),Bi.subVectors(t,e),Si.cross(Bi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),Si.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return Xi.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return Xi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;On.subVectors(n,i),zn.subVectors(r,i),pa.subVectors(t,i);const l=On.dot(pa),h=zn.dot(pa);if(l<=0&&h<=0)return e.copy(i);ma.subVectors(t,n);const c=On.dot(ma),u=zn.dot(ma);if(c>=0&&u<=c)return e.copy(n);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(i).addScaledVector(On,a);ga.subVectors(t,r);const f=On.dot(ga),p=zn.dot(ga);if(p>=0&&f<=p)return e.copy(r);const v=f*h-l*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(zn,o);const g=c*p-f*u;if(g<=0&&u-c>=0&&f-p>=0)return Xl.subVectors(r,n),o=(u-c)/(u-c+(f-p)),e.copy(n).addScaledVector(Xl,o);const m=1/(g+v+d);return a=v*m,o=d*m,e.copy(i).addScaledVector(On,a).addScaledVector(zn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ds{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vs.copy(i.boundingBox)),Vs.applyMatrix4(t.matrixWorld),this.union(Vs)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hs),Ws.subVectors(this.max,hs),Bn.subVectors(t.a,hs),kn.subVectors(t.b,hs),Hn.subVectors(t.c,hs),!Ma(ld,Bn,kn,Hn,Ws)))return!1;ji.subVectors(kn,Bn),tn.subVectors(Hn,kn),xn.subVectors(Bn,Hn);let e=[0,-ji.z,ji.y,0,-tn.z,tn.y,0,-xn.z,xn.y,ji.z,0,-ji.x,tn.z,0,-tn.x,xn.z,0,-xn.x,-ji.y,ji.x,0,-tn.y,tn.x,0,-xn.y,xn.x,0];return Ma(e,Bn,kn,Hn,Ws)?(Xs.crossVectors(ji,tn),e=[Xs.x,Xs.y,Xs.z],Ma(e,Bn,kn,Hn,Ws)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Hi=[new C,new C,new C,new C,new C,new C,new C,new C],bi=new C,Vs=new Ds,Bn=new C,kn=new C,Hn=new C,ji=new C,tn=new C,xn=new C,hs=new C,Ws=new C,Xs=new C,Mn=new C,ld=[1,0,0,0,1,0,0,0,1];function Ma(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Mn.fromArray(s,r);const o=n.x*Math.abs(Mn.x)+n.y*Math.abs(Mn.y)+n.z*Math.abs(Mn.z),l=t.dot(Mn),h=e.dot(Mn),c=i.dot(Mn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Ee=new C,qs=new bt;let cd=0;class Ke extends Pn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nh,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?qr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ko(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zo(t,this.array)}}class lh extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ch extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}}const hd=new Ds,us=new C,ya=new C;class Yr{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):hd.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(us,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(ya)),this.expandByPoint(us.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let ud=0;const di=new se,Sa=new Ze,Gn=new C,ai=new Ds,ds=new Ds,Ci=new C,Ys=new C,$s=new C;class ye extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cu(t)?ch:lh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,i){return di.makeTranslation(t,e,i),this.applyMatrix4(di),this}scale(t,e,i){return di.makeScale(t,e,i),this.applyMatrix4(di),this}lookAt(t){return Sa.lookAt(t),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gn).negate(),this.translate(Gn.x,Gn.y,Gn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Ys.addVectors(this.boundingBox.min,ai.min),$s.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Ys),this.boundingBox.expandByPoint($s)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const i=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ys.addVectors(ai.min,ds.min),$s.addVectors(ai.max,ds.max),ai.expandByPoint(Ys),ai.expandByPoint($s)):(ai.expandByPoint(ds.min),ai.expandByPoint(ds.max))}ai.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ci.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ci));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ci.fromBufferAttribute(o,h),l&&(Gn.fromBufferAttribute(t,h),Ci.add(Gn)),n=Math.max(n,i.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],h=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new C,l[L]=new C;const c=new C,u=new C,d=new C,f=new bt,p=new bt,v=new bt,g=new C,m=new C;function x(L,R,N){h[L]=h[R]=h[N]=1,c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),u.sub(c),d.sub(c),p.sub(f),v.sub(f);const F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(F),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(F),o[L].add(g),o[R].add(g),o[N].add(g),l[L].add(m),l[R].add(m),l[N].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,R=T.length;L<R;++L){const N=T[L],F=N.start,U=N.count;for(let B=F,V=Math.min(t.count,F+U);B<V;B+=3)x(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const E=new C,w=new C,M=new C,_=new C;function b(L){M.fromBufferAttribute(n,L),_.copy(M);const R=o[L];E.copy(R),E.sub(M.multiplyScalar(M.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(_.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(_,E).normalize()),w.crossVectors(_,R);const F=w.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,F)}for(let L=0,R=i.count;L<R;++L)h[L]&&b(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new C,r=new C,a=new C,o=new C,l=new C,h=new C,c=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),o.add(c),l.add(c),h.add(c),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let m=0;m<c;m++)d[p++]=h[f++]}return new Ke(d,c,u)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],h=t(l,i);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const h=i[l];t.data.attributes[l]=h.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(n[l]=c,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const h in n){const c=n[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=ql(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=ql(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function ql(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=dn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Qe=new C;class kr{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?qr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new kr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ko(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zo(t,this.data.array)}}const ba=new C,fd=new C,pd=new Ft;class Vi{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=ba.subVectors(i,e).cross(fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(ba),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||pd.getNormalMatrix(t),n=this.coplanarPoint(ba).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let md=0;class Dn extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=dn(),this.name="",this.type="Material",this.blending=Tn,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Vi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class an extends Dn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vn;const fs=new C,Wn=new C,Xn=new C,qn=new bt,ps=new bt,hh=new se,Ks=new C,ms=new C,Zs=new C,Yl=new bt,Ea=new bt,$l=new bt;class En extends Ze{constructor(t=new an){if(super(),this.isSprite=!0,this.type="Sprite",Vn===void 0){Vn=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new dd(e,5);Vn.setIndex([0,1,2,0,2,3]),Vn.setAttribute("position",new kr(i,3,0,!1)),Vn.setAttribute("uv",new kr(i,2,3,!1))}this.geometry=Vn,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wn.setFromMatrixScale(this.matrixWorld),hh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wn.multiplyScalar(-Xn.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const a=this.center;Js(Ks.set(-.5,-.5,0),Xn,a,Wn,n,r),Js(ms.set(.5,-.5,0),Xn,a,Wn,n,r),Js(Zs.set(.5,.5,0),Xn,a,Wn,n,r),Yl.set(0,0),Ea.set(1,0),$l.set(1,1);let o=t.ray.intersectTriangle(Ks,ms,Zs,!1,fs);if(o===null&&(Js(ms.set(-.5,.5,0),Xn,a,Wn,n,r),Ea.set(0,1),o=t.ray.intersectTriangle(Ks,Zs,ms,!1,fs),o===null))return;const l=t.ray.origin.distanceTo(fs);l<t.near||l>t.far||e.push({distance:l,point:fs.clone(),uv:Xi.getInterpolation(fs,Ks,ms,Zs,Yl,Ea,$l,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Js(s,t,e,i,n,r){qn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(ps.x=r*qn.x-n*qn.y,ps.y=n*qn.x+r*qn.y):ps.copy(qn),s.copy(t),s.x+=ps.x,s.y+=ps.y,s.applyMatrix4(hh)}const Gi=new C,wa=new C,Qs=new C,js=new C;class tl{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){wa.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),js.copy(this.origin).sub(wa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Qs),o=js.dot(this.direction),l=-js.dot(Qs),h=js.lengthSq(),c=Math.abs(1-a*a);let u,d,f,p;if(c>0)if(u=a*l-o,d=a*o-l,p=r*c,u>=0)if(d>=-p)if(d<=p){const v=1/c;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(wa).addScaledVector(Qs,d),f}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);const i=Gi.dot(this.direction),n=Gi.dot(Gi)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,i,n,r){const a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=i.x-a.x,x=i.y-a.y,T=i.z-a.z,E=Math.abs(l),w=Math.abs(h),M=Math.abs(c);let _,b,L,R,N,F,U,B,V,$,H,J;if(E>=w&&E>=M?(L=l,F=u,V=p,J=m,l>=0?(_=h,b=c,R=d,N=f,U=v,B=g,$=x,H=T):(_=c,b=h,R=f,N=d,U=g,B=v,$=T,H=x)):w>=M?(L=h,F=d,V=v,J=x,h>=0?(_=c,b=l,R=f,N=u,U=g,B=p,$=T,H=m):(_=l,b=c,R=u,N=f,U=p,B=g,$=m,H=T)):(L=c,F=f,V=g,J=T,c>=0?(_=l,b=h,R=u,N=d,U=p,B=v,$=m,H=x):(_=h,b=l,R=d,N=u,U=v,B=p,$=x,H=m)),L===0)return null;const W=_/L,Q=b/L,_t=1/L,vt=R-W*F,Xt=N-Q*F,K=U-W*V,pt=B-Q*V,Mt=$-W*J,Rt=H-Q*J,mt=Mt*pt-Rt*K,Ot=vt*Rt-Xt*Mt,Se=K*Xt-pt*vt;if(n){if(mt<0||Ot<0||Se<0)return null}else if((mt<0||Ot<0||Se<0)&&(mt>0||Ot>0||Se>0))return null;const Ct=mt+Ot+Se;if(Ct===0)return null;const ee=_t*(mt*F+Ot*V+Se*J);return(Ct>0?ee<0:ee>0)?null:this.at(ee/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Kl=new se,yn=new tl,tr=new Yr,Zl=new C,er=new C,ir=new C,nr=new C,Jl=new C,Ql=new C,jl=new C,sr=new bt,rr=new bt,ar=new bt,Ta=new oe,or=new oe,tc=new C,lr=new C;class Ut extends Ze{constructor(t=new ye,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){or.setScalar(0);for(let h=0,c=a.length;h<c;h++){const u=l[h];u!==0&&(Ta.fromBufferAttribute(a[h],e),o?or.addScaledVector(Ta,u):or.addScaledVector(Ta.sub(i),u))}i.add(or)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tr.copy(i.boundingSphere),tr.applyMatrix4(r),yn.copy(t.ray).recast(t.near),!(tr.containsPoint(yn.origin)===!1&&(yn.intersectSphere(tr,Zl)===null||yn.origin.distanceToSquared(Zl)>(t.far-t.near)**2))&&(Kl.copy(r).invert(),yn.copy(t.ray).applyMatrix4(Kl),!(i.boundingBox!==null&&yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,yn)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let E=x,w=T;E<w;E+=3){const M=o.getX(E),_=o.getX(E+1),b=o.getX(E+2);n=cr(this,m,t,i,h,c,u,M,_,b),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=o.getX(g),T=o.getX(g+1),E=o.getX(g+2);n=cr(this,a,t,i,h,c,u,x,T,E),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let E=x,w=T;E<w;E+=3){const M=E,_=E+1,b=E+2;n=cr(this,m,t,i,h,c,u,M,_,b),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=g,T=g+1,E=g+2;n=cr(this,a,t,i,h,c,u,x,T,E),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function gd(s,t,e,i,n,r,a,o){let l;if(t.side===ei?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===An,o),l===null)return null;lr.copy(o),lr.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(lr);return h<e.near||h>e.far?null:{distance:h,point:lr.clone(),object:s}}function cr(s,t,e,i,n,r,a,o,l,h){s.getVertexAttribute("position",o,er),s.getVertexAttribute("position",l,ir),s.getVertexAttribute("position",h,nr);const c=gd(s,t,e,i,er,ir,nr,tc);if(c){const u=new C;Xi.getBarycoord(tc,er,ir,nr,u),n&&(s.getVertexAttribute("uv",o,sr),s.getVertexAttribute("uv",l,rr),s.getVertexAttribute("uv",h,ar),c.uv=new bt().addScaledVector(sr,u.x).addScaledVector(rr,u.y).addScaledVector(ar,u.z)),r&&(s.getVertexAttribute("uv1",o,sr),s.getVertexAttribute("uv1",l,rr),s.getVertexAttribute("uv1",h,ar),c.uv1=new bt().addScaledVector(sr,u.x).addScaledVector(rr,u.y).addScaledVector(ar,u.z)),a&&(s.getVertexAttribute("normal",o,Jl),s.getVertexAttribute("normal",l,Ql),s.getVertexAttribute("normal",h,jl),c.normal=new C().addScaledVector(Jl,u.x).addScaledVector(Ql,u.y).addScaledVector(jl,u.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new C,materialIndex:0};Xi.getNormal(er,ir,nr,d.normal),c.face=d,c.barycoord=u}return c}class _d extends $e{constructor(t=null,e=1,i=1,n,r,a,o,l,h=ve,c=ve,u,d){super(null,a,o,l,h,c,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Sn=new Yr,vd=new bt(.5,.5),hr=new C;class Ps{constructor(t=new Vi,e=new Vi,i=new Vi,n=new Vi,r=new Vi,a=new Vi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){const n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],T=r[13],E=r[14],w=r[15];if(n[0].setComponents(h-a,f-c,m-p,w-x).normalize(),n[1].setComponents(h+a,f+c,m+p,w+x).normalize(),n[2].setComponents(h+o,f+u,m+v,w+T).normalize(),n[3].setComponents(h-o,f-u,m-v,w-T).normalize(),i)n[4].setComponents(l,d,g,E).normalize(),n[5].setComponents(h-l,f-d,m-g,w-E).normalize();else if(n[4].setComponents(h-l,f-d,m-g,w-E).normalize(),e===Ei)n[5].setComponents(h+l,f+d,m+g,w+E).normalize();else if(e===Rs)n[5].setComponents(l,d,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sn)}intersectsSprite(t){Sn.center.set(0,0,0);const e=vd.distanceTo(t.center);return Sn.radius=.7071067811865476+e,Sn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(hr.x=n.normal.x>0?t.max.x:t.min.x,hr.y=n.normal.y>0?t.max.y:t.min.y,hr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ec=new se;class el{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const r=e[n];ec.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ps),i[n].setFromProjectionMatrix(ec,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ps),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new el().copy(this)}}class xd extends Dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ic=new se,Eo=new tl,ur=new Yr,dr=new C;class uh extends Ze{constructor(t=new ye,e=new xd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ur.copy(i.boundingSphere),ur.applyMatrix4(n),ur.radius+=r,t.ray.intersectsSphere(ur)===!1)return;ic.copy(n).invert(),Eo.copy(t.ray).applyMatrix4(ic);const o=r/n.getMaxScaleOnAxis(),l=o*o,h=i.index,u=i.attributes.position;if(h!==null){const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,v=f;p<v;p++){const g=h.getX(p);dr.fromBufferAttribute(u,g),nc(dr,g,l,n,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,v=f;p<v;p++)dr.fromBufferAttribute(u,p),nc(dr,p,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function nc(s,t,e,i,n,r,a){const o=Eo.distanceSqToPoint(s);if(o<e){const l=new C;Eo.closestPointToPoint(s,l),l.applyMatrix4(i);const h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class dh extends $e{constructor(t=[],e=on,i,n,r,a,o,l,h,c){super(t,e,i,n,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fh extends $e{constructor(t,e,i,n,r,a,o,l,h){super(t,e,i,n,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class es extends $e{constructor(t,e,i=Oi,n,r,a,o=ve,l=ve,h,c=Zi,u=1){if(c!==Zi&&c!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,n,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ph extends es{constructor(t,e=Oi,i=on,n,r,a=ve,o=ve,l,h=Zi){const c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,n,r,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class mh extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class fn extends ye{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(u,2));function p(v,g,m,x,T,E,w,M,_,b,L){const R=E/_,N=w/b,F=E/2,U=w/2,B=M/2,V=_+1,$=b+1;let H=0,J=0;const W=new C;for(let Q=0;Q<$;Q++){const _t=Q*N-U;for(let vt=0;vt<V;vt++){const Xt=vt*R-F;W[v]=Xt*x,W[g]=_t*T,W[m]=B,h.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=M>0?1:-1,c.push(W.x,W.y,W.z),u.push(vt/_),u.push(1-Q/b),H+=1}}for(let Q=0;Q<b;Q++)for(let _t=0;_t<_;_t++){const vt=d+_t+V*Q,Xt=d+_t+V*(Q+1),K=d+(_t+1)+V*(Q+1),pt=d+(_t+1)+V*Q;l.push(vt,Xt,pt),l.push(Xt,K,pt),J+=6}o.addGroup(f,J,L),f+=J,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class hn extends ye{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;n=Math.floor(n),r=Math.floor(r);const c=[],u=[],d=[],f=[];let p=0;const v=[],g=i/2;let m=0;x(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(c),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function x(){const E=new C,w=new C;let M=0;const _=(e-t)/i;for(let b=0;b<=r;b++){const L=[],R=b/r,N=R*(e-t)+t;for(let F=0;F<=n;F++){const U=F/n,B=U*l+o,V=Math.sin(B),$=Math.cos(B);w.x=N*V,w.y=-R*i+g,w.z=N*$,u.push(w.x,w.y,w.z),E.set(V,_,$).normalize(),d.push(E.x,E.y,E.z),f.push(U,1-R),L.push(p++)}v.push(L)}for(let b=0;b<n;b++)for(let L=0;L<r;L++){const R=v[L][b],N=v[L+1][b],F=v[L+1][b+1],U=v[L][b+1];(t>0||L!==0)&&(c.push(R,N,U),M+=3),(e>0||L!==r-1)&&(c.push(N,F,U),M+=3)}h.addGroup(m,M,0),m+=M}function T(E){const w=p,M=new bt,_=new C;let b=0;const L=E===!0?t:e,R=E===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;const N=p;for(let F=0;F<=n;F++){const B=F/n*l+o,V=Math.cos(B),$=Math.sin(B);_.x=L*$,_.y=g*R,_.z=L*V,u.push(_.x,_.y,_.z),d.push(0,R,0),M.x=V*.5+.5,M.y=$*.5*R+.5,f.push(M.x,M.y),p++}for(let F=0;F<n;F++){const U=w+F,B=N+F;E===!0?c.push(B,B+1,U):c.push(B+1,B,U),b+=3}h.addGroup(m,b,E===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class is extends hn{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new is(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Us extends ye{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],a=[];o(n),h(i),c(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const T=new C,E=new C,w=new C;for(let M=0;M<e.length;M+=3)f(e[M+0],T),f(e[M+1],E),f(e[M+2],w),l(T,E,w,x)}function l(x,T,E,w){const M=w+1,_=[];for(let b=0;b<=M;b++){_[b]=[];const L=x.clone().lerp(E,b/M),R=T.clone().lerp(E,b/M),N=M-b;for(let F=0;F<=N;F++)F===0&&b===M?_[b][F]=L:_[b][F]=L.clone().lerp(R,F/N)}for(let b=0;b<M;b++)for(let L=0;L<2*(M-b)-1;L++){const R=Math.floor(L/2);L%2===0?(d(_[b][R+1]),d(_[b+1][R]),d(_[b][R])):(d(_[b][R+1]),d(_[b+1][R+1]),d(_[b+1][R]))}}function h(x){const T=new C;for(let E=0;E<r.length;E+=3)T.x=r[E+0],T.y=r[E+1],T.z=r[E+2],T.normalize().multiplyScalar(x),r[E+0]=T.x,r[E+1]=T.y,r[E+2]=T.z}function c(){const x=new C;for(let T=0;T<r.length;T+=3){x.x=r[T+0],x.y=r[T+1],x.z=r[T+2];const E=g(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;a.push(E,1-w)}p(),u()}function u(){for(let x=0;x<a.length;x+=6){const T=a[x+0],E=a[x+2],w=a[x+4],M=Math.max(T,E,w),_=Math.min(T,E,w);M>.9&&_<.1&&(T<.2&&(a[x+0]+=1),E<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,T){const E=x*3;T.x=t[E+0],T.y=t[E+1],T.z=t[E+2]}function p(){const x=new C,T=new C,E=new C,w=new C,M=new bt,_=new bt,b=new bt;for(let L=0,R=0;L<r.length;L+=9,R+=6){x.set(r[L+0],r[L+1],r[L+2]),T.set(r[L+3],r[L+4],r[L+5]),E.set(r[L+6],r[L+7],r[L+8]),M.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),w.copy(x).add(T).add(E).divideScalar(3);const N=g(w);v(M,R+0,x,N),v(_,R+2,T,N),v(b,R+4,E,N)}}function v(x,T,E,w){w<0&&x.x===1&&(a[T]=x.x-1),E.x===0&&E.z===0&&(a[T]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Us(t.vertices,t.indices,t.radius,t.detail)}}class il extends Us{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new il(t.radius,t.detail)}}class nl extends Us{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nl(t.radius,t.detail)}}class $r extends Us{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $r(t.radius,t.detail)}}class ze extends ye{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=t/o,d=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<c;m++){const x=m*d-a;for(let T=0;T<h;T++){const E=T*u-r;p.push(E,-x,0),v.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){const T=x+h*m,E=x+h*(m+1),w=x+1+h*(m+1),M=x+1+h*m;f.push(T,E,M),f.push(E,w,M)}this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ls extends ye{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let h=0;const c=[],u=new C,d=new C,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){const x=[],T=m/i,E=a+T*o,w=t*Math.cos(E),M=Math.sqrt(t*t-w*w);let _=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const L=b/e,R=n+L*r;u.x=-M*Math.cos(R),u.y=w,u.z=M*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(L+_,1-T),x.push(h++)}c.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){const T=c[m][x+1],E=c[m][x],w=c[m+1][x],M=c[m+1][x+1];(m!==0||a>0)&&f.push(T,E,M),(m!==i-1||l<Math.PI)&&f.push(E,w,M)}this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Kr extends ye{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],h=[],c=[],u=[],d=new C,f=new C,p=new C;for(let v=0;v<=i;v++){const g=a+v/i*o;for(let m=0;m<=n;m++){const x=m/n*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),h.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),p.subVectors(f,d).normalize(),c.push(p.x,p.y,p.z),u.push(m/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=n;g++){const m=(n+1)*v+g-1,x=(n+1)*(v-1)+g-1,T=(n+1)*(v-1)+g,E=(n+1)*v+g;l.push(m,x,E),l.push(x,T,E)}this.setIndex(l),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ns(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(sc(n))n.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(sc(n[0])){const r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function je(s){const t={};for(let e=0;e<s.length;e++){const i=ns(s[e]);for(const n in i)t[n]=i[n]}return t}function sc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Md(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function gh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const un={clone:ns,merge:je};var yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ce extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new ut().setHex(n.value);break;case"v2":this.uniforms[i].value=new bt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new oe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(n.value);break;case"m4":this.uniforms[i].value=new se().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class _h extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fi extends Dn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=No,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bd extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ed extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class sl extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class wd extends sl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Aa=new se,rc=new C,ac=new C;class vh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;rc.setFromMatrixPosition(t.matrixWorld),e.position.copy(rc),ac.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ac),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Aa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Aa,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,h=n?n.y/r.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Aa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const fr=new C,pr=new Ln,Pi=new C;class xh extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fr,pr,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fr,pr,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(fr,pr,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fr,pr,Pi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}}const en=new C,oc=new bt,lc=new bt;class mi extends xh{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){en.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(en.x,en.y).multiplyScalar(-t/en.z),en.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(en.x,en.y).multiplyScalar(-t/en.z)}getViewSize(t,e){return this.getViewBounds(t,oc,lc),e.subVectors(lc,oc)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Td extends vh{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0}}class Mh extends sl{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Td}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class rl extends xh{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ad extends vh{constructor(){super(new rl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rd extends sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Ad}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Yn=-90,$n=1;class al extends Ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new mi(Yn,$n,t,e);n.layers=this.layers,this.add(n);const r=new mi(Yn,$n,t,e);r.layers=this.layers,this.add(r);const a=new mi(Yn,$n,t,e);a.layers=this.layers,this.add(a);const o=new mi(Yn,$n,t,e);o.layers=this.layers,this.add(o);const l=new mi(Yn,$n,t,e);l.layers=this.layers,this.add(l);const h=new mi(Yn,$n,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const h of e)this.remove(h);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Cd extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Pd{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ld.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Ld(){this._document.hidden===!1&&this.reset()}const cc=new se;class Dd{constructor(t,e,i=0,n=1/0){this.ray=new tl(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Qo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cc),this}intersectObject(t,e=!0,i=[]){return wo(t,this,i,e),i.sort(hc),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)wo(t[n],this,i,e);return i.sort(hc),i}}function hc(s,t){return s.distance-t.distance}function wo(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)wo(r[a],t,e,!0)}}function uc(s,t,e,i){const n=Ud(i);switch(e){case Jc:return s*t;case jc:return s*t/n.components*n.byteLength;case Xo:return s*t/n.components*n.byteLength;case Cn:return s*t*2/n.components*n.byteLength;case qo:return s*t*2/n.components*n.byteLength;case Qc:return s*t*3/n.components*n.byteLength;case Ni:return s*t*4/n.components*n.byteLength;case Yo:return s*t*4/n.components*n.byteLength;case Er:case wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Ka:return Math.max(s,16)*Math.max(t,8)/4;case qa:case $a:return Math.max(s,8)*Math.max(t,8)/2;case Za:case Ja:case ja:case to:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qa:case Ur:case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case so:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ro:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ao:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case oo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case lo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case co:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ho:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case uo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case fo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case po:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case mo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case go:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case _o:case vo:case xo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Mo:case yo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ir:case So:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ud(s){switch(s){case oi:case Yc:return{byteLength:1,components:1};case As:case $c:case ii:return{byteLength:2,components:1};case Vo:case Wo:return{byteLength:2,components:4};case Oi:case Go:case gi:return{byteLength:4,components:1};case Kc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Io}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Io);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yh(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Id(s){const t=new WeakMap;function e(l,h){const c=l.array,u=l.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(h,f),s.bufferData(h,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,h,c){const u=h.array,d=h.updateRanges;if(s.bindBuffer(c,l),d.length===0)s.bufferSubData(c,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){const v=d[f],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){const g=d[p];s.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var Nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fd=`#ifdef USE_ALPHAHASH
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
#endif`,Od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$d=`#ifdef USE_IRIDESCENCE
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
#endif`,Kd=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,af=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ff=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Af=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Uf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,If=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xf=`#if defined( USE_POINTS_UV )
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
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`#ifdef USE_MORPHTARGETS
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
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Mp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cp=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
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
}`,Gp=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Jp=`#define LAMBERT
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
}`,Qp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,jp=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,em=`#define NORMAL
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
}`,im=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nm=`#define PHONG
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
}`,sm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,rm=`#define STANDARD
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
}`,am=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,om=`#define TOON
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
}`,lm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,cm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,fm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Nd,alphahash_pars_fragment:Fd,alphamap_fragment:Od,alphamap_pars_fragment:zd,alphatest_fragment:Bd,alphatest_pars_fragment:kd,aomap_fragment:Hd,aomap_pars_fragment:Gd,batching_pars_vertex:Vd,batching_vertex:Wd,begin_vertex:Xd,beginnormal_vertex:qd,bsdfs:Yd,iridescence_fragment:$d,bumpmap_pars_fragment:Kd,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Jd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:jd,color_fragment:tf,color_pars_fragment:ef,color_pars_vertex:nf,color_vertex:sf,common:rf,defaultnormal_vertex:af,displacementmap_pars_vertex:of,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:hf,colorspace_fragment:uf,colorspace_pars_fragment:df,envmap_fragment:ff,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Af,envmap_vertex:_f,fog_vertex:vf,fog_pars_vertex:xf,fog_fragment:Mf,fog_pars_fragment:yf,gradientmap_pars_fragment:Sf,lightmap_pars_fragment:bf,lights_lambert_fragment:Ef,lights_lambert_pars_fragment:wf,lights_pars_begin:Tf,lights_toon_fragment:Rf,lights_toon_pars_fragment:Cf,lights_phong_fragment:Pf,lights_phong_pars_fragment:Lf,lights_physical_fragment:Df,lights_physical_pars_fragment:Uf,lights_fragment_begin:If,lights_fragment_maps:Nf,lights_fragment_end:Ff,lightprobes_pars_fragment:Of,logdepthbuf_fragment:zf,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:kf,logdepthbuf_vertex:Hf,map_fragment:Gf,map_pars_fragment:Vf,map_particle_fragment:Wf,map_particle_pars_fragment:Xf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:Yf,morphinstance_vertex:$f,morphcolor_vertex:Kf,morphnormal_vertex:Zf,morphtarget_pars_vertex:Jf,morphtarget_vertex:Qf,normal_fragment_begin:jf,normal_fragment_maps:tp,normal_pars_fragment:ep,normal_pars_vertex:ip,normal_vertex:np,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:op,iridescence_pars_fragment:lp,opaque_fragment:cp,packing:hp,premultiplied_alpha_fragment:up,project_vertex:dp,dithering_fragment:fp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:vp,shadowmap_vertex:xp,shadowmask_pars_fragment:Mp,skinbase_vertex:yp,skinning_pars_vertex:Sp,skinning_vertex:bp,skinnormal_vertex:Ep,specularmap_fragment:wp,specularmap_pars_fragment:Tp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Rp,transmission_fragment:Cp,transmission_pars_fragment:Pp,uv_pars_fragment:Lp,uv_pars_vertex:Dp,uv_vertex:Up,worldpos_vertex:Ip,background_vert:Np,background_frag:Fp,backgroundCube_vert:Op,backgroundCube_frag:zp,cube_vert:Bp,cube_frag:kp,depth_vert:Hp,depth_frag:Gp,distance_vert:Vp,distance_frag:Wp,equirect_vert:Xp,equirect_frag:qp,linedashed_vert:Yp,linedashed_frag:$p,meshbasic_vert:Kp,meshbasic_frag:Zp,meshlambert_vert:Jp,meshlambert_frag:Qp,meshmatcap_vert:jp,meshmatcap_frag:tm,meshnormal_vert:em,meshnormal_frag:im,meshphong_vert:nm,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:am,meshtoon_vert:om,meshtoon_frag:lm,points_vert:cm,points_frag:hm,shadow_vert:um,shadow_frag:dm,sprite_vert:fm,sprite_frag:pm};class ol extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new dh(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new fn(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:wn});r.uniforms.tEquirect.value=e;const a=new Ut(n,r),o=e.minFilter;return e.minFilter===ln&&(e.minFilter=Ge),new al(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}class Sh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new al(1,10,null),this._boxMesh=new Ut(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===on||t.mapping===Rn?(this._cubemapMaterial===null&&(this._cubemapMaterial=fc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Hr(s,t,e){return new ol(s,{minFilter:ln,generateMipmaps:t,type:ii,colorSpace:Nr,depthBuffer:e})}function rs(s,t,e){return new Ce({name:s,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:ei,blending:wn,depthTest:!1,depthWrite:!1})}function dc(s){return rs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fc(s){return rs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const mm=256,pc=256,gm=512;class _m{constructor(t){this._cubeMapGenerator=new Sh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Br(6/r),16),mm),o=Math.min(2*a,pc),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Hr(a,!1,!1),i.texture.minFilter=Ge);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vm());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,n=t.mapping===on||t.mapping===Rn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Br(n),pc),gm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function vm(){return rs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const ht={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Di={basic:{uniforms:je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:je([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:je([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new ut(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:je([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:je([ht.points,ht.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:je([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:je([ht.common,ht.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:je([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:je([ht.sprite,ht.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:je([ht.common,ht.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:je([ht.lights,ht.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Di.physical={uniforms:je([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const mr={r:0,b:0,g:0},xm=new se,bh=new Ft;bh.set(-1,0,0,0,1,0,0,0,1);function Mm(s,t,e,i,n,r){const a=new ut(0);let o=n===!0?0:1,l,h,c=null,u=0,d=null,f=new WeakMap,p=null;function v(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){const _=M.mapping;(_===on||_===Rn||_===Sr||_===br)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(w):M=t.get(M)}return M}function g(w){const M=w.background;let _=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));const b=w.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==b){const L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new _m(s)),_.renderTarget=p.fromTexture(M,b,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(w){let M=!1;const _=v(w);_===null?T(a,o):_&&_.isColor&&(T(_,1),M=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(w,M){const _=v(M);_&&_.isCubeTexture?(h===void 0&&(h=new Ut(new fn(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:ns(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(bh),h.material.toneMapped=Kt.getTransfer(_.colorSpace)!==jt,(c!==_||u!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,c=_,u=_.version,d=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ut(new ze(2,2),new Ce({name:"BackgroundMaterial",uniforms:ns(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(_.colorSpace)!==jt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,c=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,M){w.getRGB(mr,gh(s)),e.buffers.color.setClear(mr.r,mr.g,mr.b,M,r)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:m,addToRenderList:x,dispose:E}}function ym(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null);let r=n,a=!1;function o(N,F,U,B,V){let $=!1;const H=u(N,B,U,F);r!==H&&(r=H,h(r.object)),$=f(N,B,U,V),$&&p(N,B,U,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,E(N,F,U,B),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function h(N){return s.bindVertexArray(N)}function c(N){return s.deleteVertexArray(N)}function u(N,F,U,B){const V=B.wireframe===!0;let $=i[F.id];$===void 0&&($={},i[F.id]=$);const H=N.isInstancedMesh===!0?N.id:0;let J=$[H];J===void 0&&(J={},$[H]=J);let W=J[U.id];W===void 0&&(W={},J[U.id]=W);let Q=W[V];return Q===void 0&&(Q=d(l()),W[V]=Q),Q}function d(N){const F=[],U=[],B=[];for(let V=0;V<e;V++)F[V]=0,U[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:B,object:N,attributes:{},index:null}}function f(N,F,U,B){const V=r.attributes,$=F.attributes;let H=0;const J=U.getAttributes();for(const W in J)if(J[W].location>=0){const _t=V[W];let vt=$[W];if(vt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(vt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(vt=N.instanceColor)),_t===void 0||_t.attribute!==vt||vt&&_t.data!==vt.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function p(N,F,U,B){const V={},$=F.attributes;let H=0;const J=U.getAttributes();for(const W in J)if(J[W].location>=0){let _t=$[W];_t===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor));const vt={};vt.attribute=_t,_t&&_t.data&&(vt.data=_t.data),V[W]=vt,H++}r.attributes=V,r.attributesNum=H,r.index=B}function v(){const N=r.newAttributes;for(let F=0,U=N.length;F<U;F++)N[F]=0}function g(N){m(N,0)}function m(N,F){const U=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;U[N]=1,B[N]===0&&(s.enableVertexAttribArray(N),B[N]=1),V[N]!==F&&(s.vertexAttribDivisor(N,F),V[N]=F)}function x(){const N=r.newAttributes,F=r.enabledAttributes;for(let U=0,B=F.length;U<B;U++)F[U]!==N[U]&&(s.disableVertexAttribArray(U),F[U]=0)}function T(N,F,U,B,V,$,H){H===!0?s.vertexAttribIPointer(N,F,U,V,$):s.vertexAttribPointer(N,F,U,B,V,$)}function E(N,F,U,B){v();const V=B.attributes,$=U.getAttributes(),H=F.defaultAttributeValues;for(const J in $){const W=$[J];if(W.location>=0){let Q=V[J];if(Q===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){const _t=Q.normalized,vt=Q.itemSize,Xt=t.get(Q);if(Xt===void 0)continue;const K=Xt.buffer,pt=Xt.type,Mt=Xt.bytesPerElement,Rt=pt===s.INT||pt===s.UNSIGNED_INT||Q.gpuType===Go;if(Q.isInterleavedBufferAttribute){const mt=Q.data,Ot=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Se=Q.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Ct=0;Ct<W.locationSize;Ct++)m(W.location+Ct,mt.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ct=0;Ct<W.locationSize;Ct++)g(W.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Ct=0;Ct<W.locationSize;Ct++)T(W.location+Ct,vt/W.locationSize,pt,_t,Ot*Mt,(Se+vt/W.locationSize*Ct)*Mt,Rt)}else{if(Q.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let mt=0;mt<W.locationSize;mt++)T(W.location+mt,vt/W.locationSize,pt,_t,vt*Mt,vt/W.locationSize*mt*Mt,Rt)}}else if(H!==void 0){const _t=H[J];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(W.location,_t);break;case 3:s.vertexAttrib3fv(W.location,_t);break;case 4:s.vertexAttrib4fv(W.location,_t);break;default:s.vertexAttrib1fv(W.location,_t)}}}}x()}function w(){L();for(const N in i){const F=i[N];for(const U in F){const B=F[U];for(const V in B){const $=B[V];for(const H in $)c($[H].object),delete $[H];delete B[V]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;const F=i[N.id];for(const U in F){const B=F[U];for(const V in B){const $=B[V];for(const H in $)c($[H].object),delete $[H];delete B[V]}}delete i[N.id]}function _(N){for(const F in i){const U=i[F];for(const B in U){const V=U[B];if(V[N.id]===void 0)continue;const $=V[N.id];for(const H in $)c($[H].object),delete $[H];delete V[N.id]}}}function b(N){for(const F in i){const U=i[F],B=N.isInstancedMesh===!0?N.id:0,V=U[B];if(V!==void 0){for(const $ in V){const H=V[$];for(const J in H)c(H[J].object),delete H[J];delete V[$]}delete U[B],Object.keys(U).length===0&&delete i[F]}}}function L(){R(),a=!0,r!==n&&(r=n,h(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Sm(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,c){c!==0&&(s.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==Ni&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==oi&&_!==gi&&!b&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(It("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:E,maxSamples:w,samples:M}}function Em(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new Vi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?c(null):h();else{const x=r?0:i,T=x*4;let E=m.clippingState||null;l.value=E,E=c(p,d,T,f);for(let w=0;w!==T;++w)E[w]=e[w];m.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,E=f;T!==v;++T,E+=4)a.copy(u[T]).applyMatrix4(x,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}const mc=256,wm=3,Tm=20,Eh=256,wh=16,Am=3,Rm=new C,Cm=new ut;class Gr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){const{size:a=256,position:o=Rm}=r,l=this._renderer;this._setSize(a);const h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Cm));const g=new al(i,n,c);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mc,Br(t))}_fromTexture(t,e){t.mapping===on||t.mapping===Rn?this._setSize(t.image.length===0?mc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Hr(t,!1,!1),i=Math.log2(t)-wm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pm(),this._integrationMaterial=Lm());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wh);for(let a=0;a<=i;a++){const o=Gr.lodToRoughness(a,i);if(a>i-Am)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Eh*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dm());const i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}}function Pm(){return rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lm(){return rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dm(){return rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Um(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Sr||f===br)if(t.has(d)){const p=t.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const v=new ol(p.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",h),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===Sr||f===br,v=f===on||f===Rn;if(p||v){let g=e.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Gr(s)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const x=d.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Gr(s)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function o(d,f){return f===Sr?d.mapping=on:f===br&&(d.mapping=Rn),d}function l(d){let f=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Im(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Yi("WebGLRenderer: "+i+" extension not supported."),n}}}function Nm(s,t,e,i){const n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function c(p){const v=p.attributes;for(const g in v)t.update(v[g],s.ARRAY_BUFFER)}function u(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const x=v!==null?v.count:g.count-1,T=g.count>=65535?ch:lh,E=new T(Math.ceil(x/3)*6,1),w=E.array;if(v!==null){const _=v.array;m=v.version;for(let b=0,L=0;b<x;b+=3){const R=_[b+0],N=_[b+1],F=_[b+2];w[L++]=R,w[L++]=N,w[L++]=N,w[L++]=F,w[L++]=F,w[L++]=R}}else{m=g.version;for(let _=0,b=0;_<x;_+=3){const L=_+0,R=_+1,N=_+2;w[b++]=L,w[b++]=R,w[b++]=R,w[b++]=N,w[b++]=N,w[b++]=L}}E.version=m;const M=r.get(p);M&&t.remove(M),r.set(p,E)}function d(p){const v=r.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(const p in n){const v=n[p].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:d,dispose:f}}function Fm(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function h(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function c(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Om(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function zm(s,t,e){const i=new WeakMap,n=new oe;function r(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let L=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let T=0;f===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let E=o.attributes.position.count*T,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const M=new Float32Array(E*w*4*u),_=new ah(M,E,w,u);_.type=gi,_.needsUpdate=!0;const b=T*4;for(let R=0;R<u;R++){const N=g[R],F=m[R],U=x[R],B=E*w*4*R;for(let V=0;V<N.count;V++){const $=V*b;f===!0&&(n.fromBufferAttribute(N,V),M[B+$+0]=n.x,M[B+$+1]=n.y,M[B+$+2]=n.z,M[B+$+3]=0),p===!0&&(n.fromBufferAttribute(F,V),M[B+$+4]=n.x,M[B+$+5]=n.y,M[B+$+6]=n.z,M[B+$+7]=0),v===!0&&(n.fromBufferAttribute(U,V),M[B+$+8]=n.x,M[B+$+9]=n.y,M[B+$+10]=n.z,M[B+$+11]=U.itemSize===4?n.w:1)}}d={count:u,texture:_,size:new bt(E,w)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Bm(s,t,e,i,n){let r=new WeakMap;function a(h){const c=n.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){const f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function l(h){const c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}const km={[Fo]:"LINEAR_TONE_MAPPING",[Oo]:"REINHARD_TONE_MAPPING",[zo]:"CINEON_TONE_MAPPING",[Xr]:"ACES_FILMIC_TONE_MAPPING",[ko]:"AGX_TONE_MAPPING",[Ho]:"NEUTRAL_TONE_MAPPING",[Bo]:"CUSTOM_TONE_MAPPING"};function Hm(s,t,e,i,n,r){const a=new ni(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,h=null;const c=new ye;c.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new te([0,2,0,0,2,0],2));const u=new _h({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ut(c,u),f=new rl(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,x=null,T=[],E=!1,w=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let b=0;b<T.length;b++){const L=T[b];L.setSize&&L.setSize(M,_)}},this.setEffects=function(M){T=M,E=T.length>0&&T[0].isRenderPass===!0;const _=a.width,b=a.height;T.length>0&&o===null&&(o=new ni(_,b,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new ni(_,b,{type:ii,depthBuffer:!1,stencilBuffer:!1}));const L=n===!0&&T.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&h===null&&(h=new es(_,b),r===!0&&(h.format=Wi,h.type=ts)),a.dispose(),a.depthTexture=L?h:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<T.length;R++){const N=T[R];N.setSize&&N.setSize(_,b),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(M,_){if(g||M.toneMapping===$i&&T.length===0)return!1;if(x=_,_!==null){const b=_.width,L=_.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return E===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=$i,!0},this.hasRenderPass=function(){return E},this.end=function(M){M.toneMapping=m,g=!0;const _=performance.now(),b=(_-w)/1e3;w=_;let L=a,R=o;for(let N=0;N<T.length;N++){const F=T[N];F.enabled!==!1&&(F.render(M,R,L,b),F.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,u.defines={},Kt.getTransfer(p)===jt&&(u.defines.SRGB_TRANSFER="");const N=km[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(x),M.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}const Th=new $e,Ah=new es(1,1),Rh=new ph(1),Ch=new ah,Ph=new ju,Lh=new dh,gc=[],_c=[],vc=new Float32Array(16),xc=new Float32Array(9),Mc=new Float32Array(4);function as(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=gc[n];if(r===void 0&&(r=new Float32Array(n),gc[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Zr(s,t){let e=_c[t];e===void 0&&(e=new Int32Array(t),_c[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Gm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function Wm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function Xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function qm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Mc.set(i),s.uniformMatrix2fv(this.addr,!1,Mc),Le(e,i)}}function Ym(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;xc.set(i),s.uniformMatrix3fv(this.addr,!1,xc),Le(e,i)}}function $m(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;vc.set(i),s.uniformMatrix4fv(this.addr,!1,vc),Le(e,i)}}function Km(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function Jm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function Qm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function jm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function t0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function e0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function i0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function Jr(s){return s.version===0&&(s.compareFunction=ih,s.needsUpdate=!0),s}function n0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Jr(Ah):r=Th,e.setTexture2D(t||r,n)}function s0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ph,n)}function r0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Jr(Rh):r=Lh,e.setTextureCube(t||r,n)}function a0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ch,n)}function o0(s){switch(s){case 5126:return Gm;case 35664:return Vm;case 35665:return Wm;case 35666:return Xm;case 35674:return qm;case 35675:return Ym;case 35676:return $m;case 5124:case 35670:return Km;case 35667:case 35671:return Zm;case 35668:case 35672:return Jm;case 35669:case 35673:return Qm;case 5125:return jm;case 36294:return t0;case 36295:return e0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return a0}}function l0(s,t){s.uniform1fv(this.addr,t)}function c0(s,t){const e=as(t,this.size,2);s.uniform2fv(this.addr,e)}function h0(s,t){const e=as(t,this.size,3);s.uniform3fv(this.addr,e)}function u0(s,t){const e=as(t,this.size,4);s.uniform4fv(this.addr,e)}function d0(s,t){const e=as(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function f0(s,t){const e=as(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function p0(s,t){const e=as(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function m0(s,t){s.uniform1iv(this.addr,t)}function g0(s,t){s.uniform2iv(this.addr,t)}function _0(s,t){s.uniform3iv(this.addr,t)}function v0(s,t){s.uniform4iv(this.addr,t)}function x0(s,t){s.uniform1uiv(this.addr,t)}function M0(s,t){s.uniform2uiv(this.addr,t)}function y0(s,t){s.uniform3uiv(this.addr,t)}function S0(s,t){s.uniform4uiv(this.addr,t)}function b0(s,t,e){const i=this.cache,n=t.length,r=Zr(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Jr(Ah):a=Th;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function E0(s,t,e){const i=this.cache,n=t.length,r=Zr(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Ph,r[a])}function w0(s,t,e){const i=this.cache,n=t.length,r=Zr(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Jr(Rh):a=Lh;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function T0(s,t,e){const i=this.cache,n=t.length,r=Zr(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Ch,r[a])}function A0(s){switch(s){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return _0;case 35669:case 35673:return v0;case 5125:return x0;case 36294:return M0;case 36295:return y0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return T0}}class R0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=o0(e.type)}}class C0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A0(e.type)}}class P0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function yc(s,t){s.seq.push(t),s.map[t.id]=t}function L0(s,t,e){const i=s.name,n=i.length;for(Ra.lastIndex=0;;){const r=Ra.exec(i),a=Ra.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){yc(e,h===void 0?new R0(o,s,t):new C0(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new P0(o),yc(e,u)),e=u}}}class Rr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);L0(o,l,this)}const n=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function Sc(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const D0=37297;let U0=0;function I0(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const bc=new Ft;function N0(s){Kt._getMatrix(bc,Kt.workingColorSpace,s);const t=`mat3( ${bc.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(s)){case Fr:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ec(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+I0(s.getShaderSource(t),o)}else return r}function F0(s,t){const e=N0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const O0={[Fo]:"Linear",[Oo]:"Reinhard",[zo]:"Cineon",[Xr]:"ACESFilmic",[ko]:"AgX",[Ho]:"Neutral",[Bo]:"Custom"};function z0(s,t){const e=O0[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const gr=new C;function B0(){Kt.getLuminanceCoefficients(gr);const s=gr.x.toFixed(4),t=gr.y.toFixed(4),e=gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function H0(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function G0(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ys(s){return s!==""}function wc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const V0=/^[ \t]*#include +<([\w\d./]+)>/gm;function To(s){return s.replace(V0,W0)}function W0(s,t){const e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return To(e)}const X0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ac(s){return s.replace(X0,q0)}function q0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Rc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Y0={[Ss]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function $0(s){return Y0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const K0={[Rn]:"ENVMAP_MODE_REFRACTION"};function Z0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":K0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const J0={[No]:"ENVMAP_BLENDING_MULTIPLY",[vu]:"ENVMAP_BLENDING_MIX",[xu]:"ENVMAP_BLENDING_ADD"};function Q0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":J0[s.combine]||"ENVMAP_BLENDING_NONE"}function j0(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=$0(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Z0(e),u=Q0(e),d=k0(e),f=H0(r),p=n.createProgram();let v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ys).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ys).join(`
`),g.length>0&&(g+=`
`)):(v=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),g=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Gt.tonemapping_pars_fragment:"",e.toneMapping!==$i?z0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,F0("linearToOutputTexel",e.outputColorSpace),B0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),a=To(a),a=wc(a,e),a=Tc(a,e),o=To(o),o=wc(o,e),o=Tc(o,e),a=Ac(a),o=Ac(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=m+v+a,T=m+g+o,E=Sc(n,n.VERTEX_SHADER,x),w=Sc(n,n.FRAGMENT_SHADER,T);n.attachShader(p,E),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(R){if(s.debug.checkShaderErrors){const N=n.getProgramInfoLog(p)||"",F=n.getShaderInfoLog(E)||"",U=n.getShaderInfoLog(w)||"",B=N.trim(),V=F.trim(),$=U.trim();let H=!0,J=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,E,w);else{const W=Ec(n,E,"vertex"),Q=Ec(n,w,"fragment");Jt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+W+`
`+Q)}else B!==""?It("WebGLProgram: Program Info Log:",B):(V===""||$==="")&&(J=!1);J&&(R.diagnostics={runnable:H,programLog:B,vertexShader:{log:V,prefix:v},fragmentShader:{log:$,prefix:g}})}n.deleteShader(E),n.deleteShader(w),_=new Rr(n,p),b=G0(n,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(p,D0)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=w,this}let tg=0;class eg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ig(t),e.set(t,i)),i}}class ig{constructor(t){this.id=tg++,this.code=t,this.usedTimes=0}}function ng(s){return s===Cn||s===Ur||s===Ir}function sg(s,t,e,i,n,r){const a=new Qo,o=new eg,l=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,L,R,N,F){const U=R.fog,B=N.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||V,$),J=d[_.type];let W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&It("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,_t=Q!==void 0?Q.length:0;let vt=0;B.morphAttributes.position!==void 0&&(vt=1),B.morphAttributes.normal!==void 0&&(vt=2),B.morphAttributes.color!==void 0&&(vt=3);let Xt,K,pt,Mt;if(J){const ft=Di[J];Xt=ft.vertexShader,K=ft.fragmentShader}else{Xt=_.vertexShader,K=_.fragmentShader;const ft=o.getVertexShaderStage(_),Ht=o.getFragmentShaderStage(_);o.update(_,ft,Ht),pt=ft.id,Mt=Ht.id}const Rt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),Ot=N.isInstancedMesh===!0,Se=N.isBatchedMesh===!0,Ct=!!_.map,ee=!!_.matcap,ce=!!H,Yt=ce&&H.isPMREMTexture===!0,Be=!!_.aoMap,pe=!!_.lightMap,li=!!_.bumpMap&&_.wireframe===!1,he=!!_.normalMap,_i=!!_.displacementMap,ke=!!_.emissiveMap,si=!!_.metalnessMap,ci=!!_.roughnessMap,hi=_.anisotropy>0,I=_.clearcoat>0,ui=_.diffuseRoughness>0,ue=_.dispersion>0,de=_.retroreflectivity>0,rt=_.iridescence>0,Te=_.sheen>0,Pt=_.transmission>0,Nt=hi&&!!_.anisotropyMap,A=I&&!!_.clearcoatMap,y=I&&!!_.clearcoatNormalMap,O=I&&!!_.clearcoatRoughnessMap,j=ui&&!!_.diffuseRoughnessMap,Z=rt&&!!_.iridescenceMap,nt=rt&&!!_.iridescenceThicknessMap,at=Te&&!!_.sheenColorMap,q=Te&&!!_.sheenRoughnessMap,Y=!!_.specularMap,st=!!_.specularColorMap,xt=!!_.specularIntensityMap,P=Pt&&!!_.transmissionMap,X=Pt&&!!_.thicknessMap,tt=!!_.gradientMap,it=!!_.alphaMap,ct=_.alphaTest>0,dt=!!_.alphaHash,Lt=!!_.extensions;let et=$i;_.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(et=s.toneMapping);const Bt=Yt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,wt={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:Xt,fragmentShader:K,defines:_.defines,customVertexShaderID:pt,customFragmentShaderID:Mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Se,batchingColor:Se&&N._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&N.instanceColor!==null,instancingMorph:Ot&&N.morphTexture!==null,outputColorSpace:Rt===null?s.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ct,matcap:ee,envMap:ce,envMapMode:ce&&H.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?Bt.length-1:null,envMapSize:Yt?Bt[0].width:null,aoMap:Be,lightMap:pe,bumpMap:li,normalMap:he,displacementMap:_i,emissiveMap:ke,normalMapObjectSpace:he&&_.normalMapType===Su,normalMapTangentSpace:he&&_.normalMapType===bo,packedNormalMap:he&&_.normalMapType===bo&&ng(_.normalMap.format),metalnessMap:si,roughnessMap:ci,anisotropy:hi,anisotropyMap:Nt,clearcoat:I,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:ui,diffuseRoughnessMap:j,dispersion:ue,retroreflection:de,iridescence:rt,iridescenceMap:Z,iridescenceThicknessMap:nt,sheen:Te,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:xt,transmission:Pt,transmissionMap:P,thicknessMap:X,gradientMap:tt,opaque:_.transparent===!1&&_.blending===Tn&&_.alphaToCoverage===!1,alphaMap:it,alphaTest:ct,alphaHash:dt,combine:_.combine,mapUv:Ct&&f(_.map.channel),aoMapUv:Be&&f(_.aoMap.channel),lightMapUv:pe&&f(_.lightMap.channel),bumpMapUv:li&&f(_.bumpMap.channel),normalMapUv:he&&f(_.normalMap.channel),displacementMapUv:_i&&f(_.displacementMap.channel),emissiveMapUv:ke&&f(_.emissiveMap.channel),metalnessMapUv:si&&f(_.metalnessMap.channel),roughnessMapUv:ci&&f(_.roughnessMap.channel),anisotropyMapUv:Nt&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:at&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(_.sheenRoughnessMap.channel),specularMapUv:Y&&f(_.specularMap.channel),specularColorMapUv:st&&f(_.specularColorMap.channel),specularIntensityMapUv:xt&&f(_.specularIntensityMap.channel),transmissionMapUv:P&&f(_.transmissionMap.channel),thicknessMapUv:X&&f(_.thicknessMap.channel),alphaMapUv:it&&f(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(he||hi),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Ct||it),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&he===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:vt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:Ct&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===jt,decodeVideoTextureEmissive:ke&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===jt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Re,flipSided:_.side===ei,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Lt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&_.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function v(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)b.push(L),b.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const b=d[_.type];let L;if(b){const R=Di[b];L=un.clone(R.uniforms)}else L=_.uniforms;return L}function T(_,b){let L=c.get(b);return L!==void 0?++L.usedTimes:(L=new j0(s,b,_,n),h.push(L),c.set(b,L)),L}function E(_){if(--_.usedTimes===0){const b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),c.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:M}}function rg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function ag(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Cc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pc(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,g,m){let x=s[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},s[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=g,x.group=m),t++,x}function l(d,f,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);const T=o(d,f,p,v,g,m);p.transmission>0?i.push(T):p.transparent===!0?n.push(T):e.push(T)}function h(d,f,p,v,g,m){const x=o(d,f,p,v,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?n.unshift(x):e.unshift(x)}function c(d,f){e.length>1&&e.sort(d||ag),i.length>1&&i.sort(f||Cc),n.length>1&&n.sort(f||Cc)}function u(){for(let d=t,f=s.length;d<f;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:h,finish:u,sort:c}}function og(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new Pc,s.set(i,[a])):n>=r.length?(a=new Pc,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function lg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new ut};break;case"SpotLight":e={position:new C,direction:new C,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function cg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let hg=0;function ug(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function dg(s){const t=new lg,e=cg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new C,r=new se,a=new se;function o(h){let c=0,u=0,d=0,f=0,p=0,v=0,g=0,m=0,x=0,T=0,E=0,w=0,M=0,_=0,b=0,L=0;h.sort(ug);for(let N=0,F=h.length;N<F;N++){const U=h[N],B=U.color,V=U.intensity,$=U.distance;let H=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Cn?H=U.shadow.map.texture:H=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)c+=B.r*V,u+=B.g*V,d+=B.b*V;else if(U.isSunLight){const J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const W=U.shadow,Q=e.get(U);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=H;const _t=W.getViewportCount();for(let vt=0;vt<_t;vt++)i.sunShadowMatrix[v+vt]=W.getMatrix(vt),i.sunShadowCascade[v+vt]=W._cascadeData[vt];v+=_t,p++}i.sun[f]=J,f++}else if(U.isDirectionalLight){const J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const W=U.shadow,Q=e.get(U);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=U.shadow.matrix,w++}i.directional[g]=J,g++}else if(U.isSpotLight){const J=t.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(B).multiplyScalar(V),J.distance=$,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,i.spot[x]=J;const W=U.shadow;if(U.map&&(i.spotLightMap[b]=U.map,b++,W.updateMatrices(U),U.castShadow&&L++),i.spotLightMatrix[x]=W.matrix,U.castShadow){const Q=e.get(U);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.spotShadow[x]=Q,i.spotShadowMap[x]=H,_++}x++}else if(U.isRectAreaLight){const J=t.get(U);J.color.copy(B).multiplyScalar(V),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),i.rectArea[T]=J,T++}else if(U.isPointLight){const J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){const W=U.shadow,Q=e.get(U);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=U.shadow.matrix,M++}i.point[m]=J,m++}else if(U.isHemisphereLight){const J=t.get(U);J.skyColor.copy(U.color).multiplyScalar(V),J.groundColor.copy(U.groundColor).multiplyScalar(V),i.hemi[E]=J,E++}}T>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;const R=i.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==T||R.hemiLength!==E||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=T,i.point.length=m,i.hemi.length=E,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=x,R.rectAreaLength=T,R.hemiLength=E,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=b,i.version=hg++)}function l(h,c){let u=0,d=0,f=0,p=0,v=0,g=0;const m=c.matrixWorldInverse;for(let x=0,T=h.length;x<T;x++){const E=h[x];if(E.isSunLight){const w=i.sun[u];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),u++}else if(E.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(E.matrixWorld),n.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),d++}else if(E.isSpotLight){const w=i.spot[p];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(E.matrixWorld),n.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const w=i.rectArea[v];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Lc(s){const t=new dg(s),e=[],i=[],n=[];function r(u){c.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function fg(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new Lc(s),t.set(n,[o])):r>=a.length?(o=new Lc(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gg=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],_g=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Dc=new se,gs=new C,Ca=new C;function vg(s,t,e){let i=new Ps;const n=new bt,r=new bt,a=new oe,o=new bd,l=new Ed,h={},c=e.maxTextureSize,u={[An]:ei,[ei]:An,[Re]:Re},d=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new ye;p.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ut(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let m=this.type;this.render=function(M,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===jh&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);const L=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(wn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=m!==this.type;U&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=M.length;B<V;B++){const $=M[B],H=$.shadow;if(H===void 0){It("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const J=H.getFrameExtents();n.multiply(J),r.copy(H.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/J.x),n.x=r.x*J.x,H.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/J.y),n.y=r.y*J.y,H.mapSize.y=r.y));const W=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||U===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ms){if($.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ni(n.x,n.y,{format:Cn,type:ii,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new es(n.x,n.y,gi),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=Zi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ve,H.map.depthTexture.magFilter=ve}else $.isPointLight?(H.map=new ol(n.x),H.map.depthTexture=new ph(n.x,Oi)):(H.map=new ni(n.x,n.y),H.map.depthTexture=new es(n.x,n.y,Oi)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=Zi,this.type===Ss?(H.map.depthTexture.compareFunction=W?eh:th,H.map.depthTexture.minFilter=Ge,H.map.depthTexture.magFilter=Ge):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ve,H.map.depthTexture.magFilter=ve);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);const Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,b);const _t=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let vt=0;vt<Q;vt++){const Xt=H.getCamera(vt);if($.isPointLight){const K=H.camera,pt=H.matrix,Mt=$.distance||K.far;Mt!==K.far&&(K.far=Mt,K.updateProjectionMatrix()),gs.setFromMatrixPosition($.matrixWorld),K.position.copy(gs),Ca.copy(K.position),Ca.add(gg[vt]),K.up.copy(_g[vt]),K.lookAt(Ca),K.updateMatrixWorld(),pt.makeTranslation(-gs.x,-gs.y,-gs.z),Dc.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Dc,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,vt),s.clear();else{vt===0&&(s.setRenderTarget(H.map),s.clear());const K=H.getViewport(vt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}i=H.getFrustum(vt),E(_,b,Xt,$,_t,this.type)}H.isPointLightShadow!==!0&&this.type===Ms&&x(H,b),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(L,R,N)};function x(M,_){const b=t.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new ni(n.x,n.y,{format:Cn,type:ii}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(_,null,b,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(_,null,b,f,v,null)}function T(M,_,b,L){let R=null;const N=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const F=R.uuid,U=_.uuid;let B=h[F];B===void 0&&(B={},h[F]=B);let V=B[U];V===void 0&&(V=R.clone(),B[U]=V,_.addEventListener("dispose",w)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,L===Ms?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=s.properties.get(R);F.light=b}return R}function E(M,_,b,L,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===Ms)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);const B=t.update(M),V=M.material;if(Array.isArray(V)){const $=B.groups;for(let H=0,J=$.length;H<J;H++){const W=$[H],Q=V[W.materialIndex];if(Q&&Q.visible){const _t=T(M,Q,L,N);M.onBeforeShadow(s,M,_,b,B,_t,W),s.renderBufferDirect(b,null,B,_t,M,W),M.onAfterShadow(s,M,_,b,B,_t,W)}}}else if(V.visible){const $=T(M,V,L,N);M.onBeforeShadow(s,M,_,b,B,$,null),s.renderBufferDirect(b,null,B,$,M,null),M.onAfterShadow(s,M,_,b,B,$,null)}}const U=M.children;for(let B=0,V=U.length;B<V;B++)E(U[B],_,b,L,R,N)}function w(M){M.target.removeEventListener("dispose",w);for(const b in h){const L=h[b],R=M.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function xg(s,t){function e(){let P=!1;const X=new oe;let tt=null;const it=new oe(0,0,0,0);return{setMask:function(ct){tt!==ct&&!P&&(s.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){P=ct},setClear:function(ct,dt,Lt,et,Bt){Bt===!0&&(ct*=et,dt*=et,Lt*=et),X.set(ct,dt,Lt,et),it.equals(X)===!1&&(s.clearColor(ct,dt,Lt,et),it.copy(X))},reset:function(){P=!1,tt=null,it.set(-1,0,0,0)}}}function i(){let P=!1,X=!1,tt=null,it=null,ct=null;return{setReversed:function(dt){if(X!==dt){const Lt=t.get("EXT_clip_control");dt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),X=dt;const et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(dt){dt?mt(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(dt){tt!==dt&&!P&&(s.depthMask(dt),tt=dt)},setFunc:function(dt){if(X&&(dt=Du[dt]),it!==dt){switch(dt){case za:s.depthFunc(s.NEVER);break;case Ba:s.depthFunc(s.ALWAYS);break;case ka:s.depthFunc(s.LESS);break;case Ts:s.depthFunc(s.LEQUAL);break;case Ha:s.depthFunc(s.EQUAL);break;case Ga:s.depthFunc(s.GEQUAL);break;case Va:s.depthFunc(s.GREATER);break;case Wa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=dt}},setLocked:function(dt){P=dt},setClear:function(dt){ct!==dt&&(ct=dt,X&&(dt=1-dt),s.clearDepth(dt))},reset:function(){P=!1,tt=null,it=null,ct=null,X=!1}}}function n(){let P=!1,X=null,tt=null,it=null,ct=null,dt=null,Lt=null,et=null,Bt=null;return{setTest:function(wt){P||(wt?mt(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(wt){X!==wt&&!P&&(s.stencilMask(wt),X=wt)},setFunc:function(wt,ft,Ht){(tt!==wt||it!==ft||ct!==Ht)&&(s.stencilFunc(wt,ft,Ht),tt=wt,it=ft,ct=Ht)},setOp:function(wt,ft,Ht){(dt!==wt||Lt!==ft||et!==Ht)&&(s.stencilOp(wt,ft,Ht),dt=wt,Lt=ft,et=Ht)},setLocked:function(wt){P=wt},setClear:function(wt){Bt!==wt&&(s.clearStencil(wt),Bt=wt)},reset:function(){P=!1,X=null,tt=null,it=null,ct=null,dt=null,Lt=null,et=null,Bt=null}}}const r=new e,a=new i,o=new n;let l={};const h=new WeakMap;let c={},u={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,T=null,E=null,w=null,M=null,_=null,b=new ut(0,0,0),L=0,R=!1,N=null,F=null,U=null,B=null,V=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=J>=2);let Q=null,_t={};const vt=s.getParameter(s.SCISSOR_BOX),Xt=s.getParameter(s.VIEWPORT),K=new oe().fromArray(vt),pt=new oe().fromArray(Xt);function Mt(P,X,tt,it){const ct=new Uint8Array(4),dt=s.createTexture();s.bindTexture(P,dt),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<tt;Lt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(X+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return dt}const Rt={};Rt[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),Rt[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Rt[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),a.setFunc(Ts),he(!1),_i(Rl),mt(s.CULL_FACE),pe(wn);function mt(P){c[P]!==!0&&(s.enable(P),c[P]=!0)}function Ot(P){c[P]!==!1&&(s.disable(P),c[P]=!1)}function Se(P,X){return P===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===X&&d[s.READ_FRAMEBUFFER]===X?!1:(s.bindFramebuffer(s.FRAMEBUFFER,X),d[s.DRAW_FRAMEBUFFER]=X,d[s.READ_FRAMEBUFFER]=X,!0):d[P]===X?!1:(s.bindFramebuffer(P,X),d[P]=X,!0)}function Ct(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),d[P]||null}function ee(P,X){let tt=p,it=!1;if(P){tt=f.get(X),tt===void 0&&(tt=[],f.set(X,tt));const ct=P.textures;if(tt.length!==ct.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Lt=ct.length;dt<Lt;dt++)tt[dt]=s.COLOR_ATTACHMENT0+dt;tt.length=ct.length,it=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,it=!0);it&&s.drawBuffers(tt)}function ce(P){return v!==P?(s.useProgram(P),v=P,!0):!1}const Yt={[Jn]:s.FUNC_ADD,[eu]:s.FUNC_SUBTRACT,[iu]:s.FUNC_REVERSE_SUBTRACT};Yt[nu]=s.MIN,Yt[su]=s.MAX;const Be={[ru]:s.ZERO,[au]:s.ONE,[ou]:s.SRC_COLOR,[Wc]:s.SRC_ALPHA,[fu]:s.SRC_ALPHA_SATURATE,[uu]:s.DST_COLOR,[cu]:s.DST_ALPHA,[lu]:s.ONE_MINUS_SRC_COLOR,[Xc]:s.ONE_MINUS_SRC_ALPHA,[du]:s.ONE_MINUS_DST_COLOR,[hu]:s.ONE_MINUS_DST_ALPHA,[pu]:s.CONSTANT_COLOR,[mu]:s.ONE_MINUS_CONSTANT_COLOR,[gu]:s.CONSTANT_ALPHA,[_u]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(P,X,tt,it,ct,dt,Lt,et,Bt,wt){if(P===wn){g===!0&&(Ot(s.BLEND),g=!1);return}if(g===!1&&(mt(s.BLEND),g=!0),P!==tu){if(P!==m||wt!==R){if((x!==Jn||w!==Jn)&&(s.blendEquation(s.FUNC_ADD),x=Jn,w=Jn),wt)switch(P){case Tn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Me:s.blendFunc(s.ONE,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Jt("WebGLState: Invalid blending: ",P);break}else switch(P){case Tn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Me:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Cl:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",P);break}T=null,E=null,M=null,_=null,b.set(0,0,0),L=0,m=P,R=wt}return}ct=ct||X,dt=dt||tt,Lt=Lt||it,(X!==x||ct!==w)&&(s.blendEquationSeparate(Yt[X],Yt[ct]),x=X,w=ct),(tt!==T||it!==E||dt!==M||Lt!==_)&&(s.blendFuncSeparate(Be[tt],Be[it],Be[dt],Be[Lt]),T=tt,E=it,M=dt,_=Lt),(et.equals(b)===!1||Bt!==L)&&(s.blendColor(et.r,et.g,et.b,Bt),b.copy(et),L=Bt),m=P,R=!1}function li(P,X){P.side===Re?Ot(s.CULL_FACE):mt(s.CULL_FACE);let tt=P.side===ei;X&&(tt=!tt),he(tt),P.blending===Tn&&P.transparent===!1?pe(wn):pe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const it=P.stencilWrite;o.setTest(it),it&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),si(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function he(P){N!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),N=P)}function _i(P){P!==Jh?(mt(s.CULL_FACE),P!==F&&(P===Rl?s.cullFace(s.BACK):P===Qh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),F=P}function ke(P){P!==U&&(H&&s.lineWidth(P),U=P)}function si(P,X,tt){P?(mt(s.POLYGON_OFFSET_FILL),(B!==X||V!==tt)&&(B=X,V=tt,a.getReversed()&&(X=-X,tt=-tt),s.polygonOffset(X,tt))):Ot(s.POLYGON_OFFSET_FILL)}function ci(P){P?mt(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function hi(P){P===void 0&&(P=s.TEXTURE0+$-1),Q!==P&&(s.activeTexture(P),Q=P)}function I(P,X,tt){tt===void 0&&(Q===null?tt=s.TEXTURE0+$-1:tt=Q);let it=_t[tt];it===void 0&&(it={type:void 0,texture:void 0},_t[tt]=it),(it.type!==P||it.texture!==X)&&(Q!==tt&&(s.activeTexture(tt),Q=tt),s.bindTexture(P,X||Rt[P]),it.type=P,it.texture=X)}function ui(){const P=_t[Q];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ue(){try{s.compressedTexImage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function de(){try{s.compressedTexImage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function rt(){try{s.texSubImage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function Te(){try{s.texSubImage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function Pt(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function A(){try{s.texStorage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function y(){try{s.texStorage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function O(){try{s.texImage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function j(){try{s.texImage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function Z(P){return u[P]!==void 0?u[P]:s.getParameter(P)}function nt(P,X){u[P]!==X&&(s.pixelStorei(P,X),u[P]=X)}function at(P){K.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function q(P){pt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),pt.copy(P))}function Y(P,X){let tt=h.get(X);tt===void 0&&(tt=new WeakMap,h.set(X,tt));let it=tt.get(P);it===void 0&&(it=s.getUniformBlockIndex(X,P.name),s.uniformBlockBinding(X,it,it),tt.set(P,it))}function st(P,X,tt){const ct=h.get(X).get(P);l[ct]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},u={},Q=null,_t={},d={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,T=null,E=null,w=null,M=null,_=null,b=new ut(0,0,0),L=0,R=!1,N=null,F=null,U=null,B=null,V=null,K.set(0,0,s.canvas.width,s.canvas.height),pt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ot,bindFramebuffer:Se,getBoundFramebuffer:Ct,drawBuffers:ee,useProgram:ce,setBlending:pe,setMaterial:li,setFlipSided:he,setCullFace:_i,setLineWidth:ke,setPolygonOffset:si,setScissorTest:ci,activeTexture:hi,bindTexture:I,unbindTexture:ui,compressedTexImage2D:ue,compressedTexImage3D:de,texImage2D:O,texImage3D:j,pixelStorei:nt,getParameter:Z,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:A,texStorage3D:y,texSubImage2D:rt,texSubImage3D:Te,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Nt,scissor:at,viewport:q,reset:xt}}function Mg(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new bt,c=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return g?new OffscreenCanvas(A,y):Or("canvas")}function x(A,y,O){let j=1;const Z=Nt(A);if((Z.width>O||Z.height>O)&&(j=O/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const nt=Math.floor(j*Z.width),at=Math.floor(j*Z.height);d===void 0&&(d=m(nt,at));const q=y?m(nt,at):d;return q.width=nt,q.height=at,q.getContext("2d").drawImage(A,0,0,nt,at),It("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+nt+"x"+at+")."),q}else return"data"in A&&It("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function T(A){return A.type===gi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function E(A){s.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(A,y,O,j,Z,nt=!1){if(A!==null){if(s[A]!==void 0)return s[A];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let at;j&&(at=t.get("EXT_texture_norm16"),at||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=y;if(y===s.RED&&(O===s.FLOAT&&(q=s.R32F),O===s.HALF_FLOAT&&(q=s.R16F),O===s.UNSIGNED_BYTE&&(q=s.R8),O===s.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),O===s.SHORT&&at&&(q=at.R16_SNORM_EXT)),y===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.R8UI),O===s.UNSIGNED_SHORT&&(q=s.R16UI),O===s.UNSIGNED_INT&&(q=s.R32UI),O===s.BYTE&&(q=s.R8I),O===s.SHORT&&(q=s.R16I),O===s.INT&&(q=s.R32I)),y===s.RG&&(O===s.FLOAT&&(q=s.RG32F),O===s.HALF_FLOAT&&(q=s.RG16F),O===s.UNSIGNED_BYTE&&(q=s.RG8),O===s.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),O===s.SHORT&&at&&(q=at.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RG8UI),O===s.UNSIGNED_SHORT&&(q=s.RG16UI),O===s.UNSIGNED_INT&&(q=s.RG32UI),O===s.BYTE&&(q=s.RG8I),O===s.SHORT&&(q=s.RG16I),O===s.INT&&(q=s.RG32I)),y===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGB8UI),O===s.UNSIGNED_SHORT&&(q=s.RGB16UI),O===s.UNSIGNED_INT&&(q=s.RGB32UI),O===s.BYTE&&(q=s.RGB8I),O===s.SHORT&&(q=s.RGB16I),O===s.INT&&(q=s.RGB32I)),y===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),O===s.UNSIGNED_INT&&(q=s.RGBA32UI),O===s.BYTE&&(q=s.RGBA8I),O===s.SHORT&&(q=s.RGBA16I),O===s.INT&&(q=s.RGBA32I)),y===s.RGB&&(O===s.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),O===s.SHORT&&at&&(q=at.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),y===s.RGBA){const Y=nt?Fr:Kt.getTransfer(Z);O===s.FLOAT&&(q=s.RGBA32F),O===s.HALF_FLOAT&&(q=s.RGBA16F),O===s.UNSIGNED_BYTE&&(q=Y===jt?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),O===s.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(A,y){let O;return A?y===null||y===Oi||y===ts?O=s.DEPTH24_STENCIL8:y===gi?O=s.DEPTH32F_STENCIL8:y===As&&(O=s.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Oi||y===ts?O=s.DEPTH_COMPONENT24:y===gi?O=s.DEPTH_COMPONENT32F:y===As&&(O=s.DEPTH_COMPONENT16),O}function b(A,y){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==ve&&A.minFilter!==Ge?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function L(A){const y=new WeakRef(A);i.get(A).__ref=y,p.add(y),v.register(A,y,y)}function R(A){const y=i.get(A).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function N(A){U(A.target)}function F(A){B(A.target)}function U(A){A.removeEventListener("dispose",N),R(A),$(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&u.delete(A)}function B(A){A.removeEventListener("dispose",F),R(A),J(A)}function V(){for(const A of p){const y=A.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):U(y))}p.clear(),u.clear()}function $(A){const y=i.get(A);if(y.__webglInit===void 0)return;const O=A.source,j=f.get(O);if(j){const Z=j[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&H(A),Object.keys(j).length===0&&f.delete(O)}i.remove(A)}function H(A){const y=i.get(A);s.deleteTexture(y.__webglTexture);const O=A.source,j=f.get(O);delete j[y.__cacheKey],a.memory.textures--}function J(A){const y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();const O=A.depthTexture;if(O&&O.renderTarget===A&&U(O),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let nt=0;nt<y.__webglFramebuffer[Z].length;nt++)s.deleteFramebuffer(y.__webglFramebuffer[Z][nt]);else s.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)s.deleteFramebuffer(y.__webglFramebuffer[Z]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const j=A.textures;for(let Z=0,nt=j.length;Z<nt;Z++){const at=i.get(j[Z]);at.__webglTexture&&(s.deleteTexture(at.__webglTexture),a.memory.textures--),i.remove(j[Z])}i.remove(A)}let W=0;function Q(){W=0}function _t(){return W}function vt(A){W=A}function Xt(){const A=W;return A>=n.maxTextures&&It("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function K(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function pt(A,y){const O=i.get(A);if(A.isVideoTexture&&Te(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const j=A.image;if(j===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(O,A,y);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+y)}function Mt(A,y){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){pe(O,A,y);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+y)}function Rt(A,y){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){pe(O,A,y);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+y)}function mt(A,y){const O=i.get(A);if(A.version>0&&O.__version!==A.version){li(O,A,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+y)}const Ot={[jn]:s.REPEAT,[qi]:s.CLAMP_TO_EDGE,[Xa]:s.MIRRORED_REPEAT},Se={[ve]:s.NEAREST,[ea]:s.NEAREST_MIPMAP_NEAREST,[Ll]:s.NEAREST_MIPMAP_LINEAR,[Ge]:s.LINEAR,[Mu]:s.LINEAR_MIPMAP_NEAREST,[ln]:s.LINEAR_MIPMAP_LINEAR},Ct={[Eu]:s.NEVER,[ih]:s.ALWAYS,[wu]:s.LESS,[th]:s.LEQUAL,[Tu]:s.EQUAL,[eh]:s.GEQUAL,[Au]:s.GREATER,[Ru]:s.NOTEQUAL};function ee(A,y){let O=y.magFilter,j=y.minFilter;if(y.type===gi&&y.format!==Zi&&y.format!==Wi&&t.has("OES_texture_float_linear")===!1&&((O!==ve||j!==ve&&j!==ea)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=ve,j=j!==ve&&j!==Ge&&y.mipmaps.length>0?ea:ve),s.texParameteri(A,s.TEXTURE_WRAP_S,Ot[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Ot[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Ot[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Se[O]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Se[j]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ct[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ve||y.minFilter!==Ll&&y.minFilter!==ln||y.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ce(A,y){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",N),L(y));const j=y.source;let Z=f.get(j);Z===void 0&&(Z={},f.set(j,Z));const nt=K(y);if(nt!==A.__cacheKey){Z[nt]===void 0&&(Z[nt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[nt].usedTimes++;const at=Z[A.__cacheKey];at!==void 0&&(Z[A.__cacheKey].usedTimes--,at.usedTimes===0&&H(y)),A.__cacheKey=nt,A.__webglTexture=Z[nt].texture}return O}function Yt(A,y,O){return Math.floor(Math.floor(A/O)/y)}function Be(A,y,O,j){const nt=A.updateRanges;if(nt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,O,j,y.data);else{nt.sort((xt,P)=>xt.start-P.start);let at=0;for(let xt=1;xt<nt.length;xt++){const P=nt[at],X=nt[xt],tt=P.start+P.count,it=Yt(X.start,y.width,4),ct=Yt(P.start,y.width,4);X.start<=tt+1&&it===ct&&Yt(X.start+X.count-1,y.width,4)===it?P.count=Math.max(P.count,X.start+X.count-P.start):(++at,nt[at]=X)}nt.length=at+1;const q=e.getParameter(s.UNPACK_ROW_LENGTH),Y=e.getParameter(s.UNPACK_SKIP_PIXELS),st=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let xt=0,P=nt.length;xt<P;xt++){const X=nt[xt],tt=Math.floor(X.start/4),it=Math.ceil(X.count/4),ct=tt%y.width,dt=Math.floor(tt/y.width),Lt=it,et=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(s.TEXTURE_2D,0,ct,dt,Lt,et,O,j,y.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(s.UNPACK_SKIP_ROWS,st)}}function pe(A,y,O){let j=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=s.TEXTURE_3D);const Z=ce(A,y),nt=y.source;e.bindTexture(j,A.__webglTexture,s.TEXTURE0+O);const at=i.get(nt);if(nt.version!==at.__version||Z===!0){if(e.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const et=Kt.getPrimaries(Kt.workingColorSpace),Bt=y.colorSpace===rn?null:Kt.getPrimaries(y.colorSpace),wt=y.colorSpace===rn||et===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let Y=x(y.image,!1,n.maxTextureSize);Y=Pt(y,Y);const st=r.convert(y.format,y.colorSpace),xt=r.convert(y.type);let P=M(y.internalFormat,st,xt,y.normalized,y.colorSpace,y.isVideoTexture);ee(j,y);let X;const tt=y.mipmaps,it=y.isVideoTexture!==!0,ct=at.__version===void 0||Z===!0,dt=nt.dataReady,Lt=b(y,Y);if(y.isDepthTexture)P=_(y.format===Wi,y.type),ct&&(it?e.texStorage2D(s.TEXTURE_2D,1,P,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,P,Y.width,Y.height,0,st,xt,null));else if(y.isDataTexture)if(tt.length>0){it&&ct&&e.texStorage2D(s.TEXTURE_2D,Lt,P,tt[0].width,tt[0].height);for(let et=0,Bt=tt.length;et<Bt;et++)X=tt[et],it?dt&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(s.TEXTURE_2D,et,P,X.width,X.height,0,st,xt,X.data);y.generateMipmaps=!1}else it?(ct&&e.texStorage2D(s.TEXTURE_2D,Lt,P,Y.width,Y.height),dt&&Be(y,Y,st,xt)):e.texImage2D(s.TEXTURE_2D,0,P,Y.width,Y.height,0,st,xt,Y.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){it&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Lt,P,tt[0].width,tt[0].height,Y.depth);for(let et=0,Bt=tt.length;et<Bt;et++)if(X=tt[et],y.format!==Ni)if(st!==null)if(it){if(dt)if(y.layerUpdates.size>0){const wt=uc(X.width,X.height,y.format,y.type);for(const ft of y.layerUpdates){const Ht=X.data.subarray(ft*wt/X.data.BYTES_PER_ELEMENT,(ft+1)*wt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,ft,X.width,X.height,1,st,Ht)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,et,P,X.width,X.height,Y.depth,0,X.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,xt,X.data):e.texImage3D(s.TEXTURE_2D_ARRAY,et,P,X.width,X.height,Y.depth,0,st,xt,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{it&&ct&&e.texStorage2D(s.TEXTURE_2D,Lt,P,tt[0].width,tt[0].height);for(let et=0,Bt=tt.length;et<Bt;et++)X=tt[et],y.format!==Ni?st!==null?it?dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(s.TEXTURE_2D,et,P,X.width,X.height,0,X.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?dt&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(s.TEXTURE_2D,et,P,X.width,X.height,0,st,xt,X.data)}else if(y.isDataArrayTexture)if(it){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Lt,P,Y.width,Y.height,Y.depth),dt)if(y.layerUpdates.size>0){const et=uc(Y.width,Y.height,y.format,y.type);for(const Bt of y.layerUpdates){const wt=Y.data.subarray(Bt*et/Y.data.BYTES_PER_ELEMENT,(Bt+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Bt,Y.width,Y.height,1,st,xt,wt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,P,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(y.isData3DTexture)it?(ct&&e.texStorage3D(s.TEXTURE_3D,Lt,P,Y.width,Y.height,Y.depth),dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)):e.texImage3D(s.TEXTURE_3D,0,P,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(y.isFramebufferTexture){if(ct)if(it)e.texStorage2D(s.TEXTURE_2D,Lt,P,Y.width,Y.height);else{let et=Y.width,Bt=Y.height;for(let wt=0;wt<Lt;wt++)e.texImage2D(s.TEXTURE_2D,wt,P,et,Bt,0,st,xt,null),et>>=1,Bt>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const et=s.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),u.add(y),et.onpaint=Ht=>{const be=Ht.changedElements;for(const vi of u)be.includes(vi.image)&&(vi.needsUpdate=!0)},et.requestPaint();return}let Bt;try{Bt=et.getElementImageDefaultSize(Y)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;et.requestPaint();return}const wt=Math.ceil(Bt.width),ft=Math.ceil(Bt.height);if(wt===0||ft===0)return;(ct||A.__width!==wt||A.__height!==ft)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,wt,ft,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=wt,A.__height=ft),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Y,{width:wt,height:ft}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&ct){const et=Nt(tt[0]);e.texStorage2D(s.TEXTURE_2D,Lt,P,et.width,et.height)}for(let et=0,Bt=tt.length;et<Bt;et++)X=tt[et],it?dt&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,st,xt,X):e.texImage2D(s.TEXTURE_2D,et,P,st,xt,X);y.generateMipmaps=!1}else if(it){if(ct){const et=Nt(Y);e.texStorage2D(s.TEXTURE_2D,Lt,P,et.width,et.height)}dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st,xt,Y)}else e.texImage2D(s.TEXTURE_2D,0,P,st,xt,Y);T(y)&&y.mipmapsAutoUpdate===!0&&E(j),at.__version=nt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function li(A,y,O){if(y.image.length!==6)return;const j=ce(A,y),Z=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+O);const nt=i.get(Z);if(Z.version!==nt.__version||j===!0){e.activeTexture(s.TEXTURE0+O);const at=Kt.getPrimaries(Kt.workingColorSpace),q=y.colorSpace===rn?null:Kt.getPrimaries(y.colorSpace),Y=y.colorSpace===rn||at===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const st=y.isCompressedTexture||y.image[0].isCompressedTexture,xt=y.image[0]&&y.image[0].isDataTexture,P=[];for(let ft=0;ft<6;ft++)!st&&!xt?P[ft]=x(y.image[ft],!0,n.maxCubemapSize):P[ft]=xt?y.image[ft].image:y.image[ft],P[ft]=Pt(y,P[ft]);const X=P[0],tt=r.convert(y.format,y.colorSpace),it=r.convert(y.type);let ct=M(y.internalFormat,tt,it,y.normalized,y.colorSpace);const dt=y.isVideoTexture!==!0,Lt=nt.__version===void 0||j===!0,et=Z.dataReady;let Bt=b(y,X);ee(s.TEXTURE_CUBE_MAP,y);let wt;if(y.isDepthTexture){if(ct=_(y.format===Wi,y.type),Lt)if(dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let ft=0;ft<6;ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ct,X.width,X.height,0,tt,it,null)}else if(st){dt&&Lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ct,X.width,X.height);for(let ft=0;ft<6;ft++){wt=P[ft].mipmaps;for(let Ht=0;Ht<wt.length;Ht++){const be=wt[Ht];y.format!==Ni?tt!==null?dt?et&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,0,0,be.width,be.height,tt,be.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,ct,be.width,be.height,0,be.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,0,0,be.width,be.height,tt,it,be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,ct,be.width,be.height,0,tt,it,be.data)}}}else{if(wt=y.mipmaps,dt&&Lt){wt.length>0&&Bt++;const ft=Nt(P[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ct,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(xt){dt?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,P[ft].width,P[ft].height,tt,it,P[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ct,P[ft].width,P[ft].height,0,tt,it,P[ft].data);for(let Ht=0;Ht<wt.length;Ht++){const vi=wt[Ht].image[ft].image;dt?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,0,0,vi.width,vi.height,tt,it,vi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,ct,vi.width,vi.height,0,tt,it,vi.data)}}else{dt?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,tt,it,P[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ct,tt,it,P[ft]);for(let Ht=0;Ht<wt.length;Ht++){const be=wt[Ht];dt?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,0,0,tt,it,be.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,ct,tt,it,be.image[ft])}}}T(y)&&y.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),nt.__version=Z.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function he(A,y,O,j,Z,nt){const at=r.convert(O.format,O.colorSpace),q=r.convert(O.type),Y=M(O.internalFormat,at,q,O.normalized,O.colorSpace),st=i.get(y),xt=i.get(O);if(xt.__renderTarget=y,!st.__hasExternalTextures){const P=Math.max(1,y.width>>nt),X=Math.max(1,y.height>>nt);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,nt,Y,P,X,y.depth,0,at,q,null):e.texImage2D(Z,nt,Y,P,X,0,at,q,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),rt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Z,xt.__webglTexture,0,de(y)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Z,xt.__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function _i(A,y,O){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){const j=y.depthTexture,Z=j&&j.isDepthTexture?j.type:null,nt=_(y.stencilBuffer,Z),at=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;rt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(y),nt,y.width,y.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(y),nt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,nt,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,A)}else{const j=y.textures;for(let Z=0;Z<j.length;Z++){const nt=j[Z],at=r.convert(nt.format,nt.colorSpace),q=r.convert(nt.type),Y=M(nt.internalFormat,at,q,nt.normalized,nt.colorSpace);rt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(y),Y,y.width,y.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(y),Y,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Y,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(A,y,O){const j=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=i.get(y.depthTexture);Z.__renderTarget=y;const nt=j?y.depthTexture.image[0]:y.depthTexture.image;(!Z.__webglTexture||nt.width!==y.width||nt.height!==y.height)&&(nt.width=y.width,nt.height=y.height,y.depthTexture.needsUpdate=!0),j?mt(y.depthTexture,0):pt(y.depthTexture,0);const at=Z.__webglTexture,q=de(y),Y=j?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,st=y.depthTexture.format===Wi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Zi)rt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Y,at,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,st,Y,at,0);else if(y.depthTexture.format===Wi)rt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Y,at,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function si(A){const y=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=j}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let j=0;j<6;j++)ke(y.__webglFramebuffer[j],A,j);else A.texture.mipmaps.length>0?ke(y.__webglFramebuffer[0],A,0):ke(y.__webglFramebuffer,A,0);else if(O){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=s.createRenderbuffer(),_i(y.__webglDepthbuffer[j],A,!1);else{const Z=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,nt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),_i(y.__webglDepthbuffer,A,!1);else{const Z=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ci(A,y,O){const j=i.get(A);y!==void 0&&he(j.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&si(A)}function hi(A){const y=A.texture,O=i.get(A),j=i.get(y);A.addEventListener("dispose",F),L(A);const Z=A.textures,nt=A.isWebGLCubeRenderTarget===!0,at=Z.length>1;if(at||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=y.version,a.memory.textures++),nt){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(y.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let Y=0;Y<y.mipmaps.length;Y++)O.__webglFramebuffer[q][Y]=s.createFramebuffer()}else O.__webglFramebuffer[q]=s.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<y.mipmaps.length;q++)O.__webglFramebuffer[q]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(at)for(let q=0,Y=Z.length;q<Y;q++){const st=i.get(Z[q]);st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&rt(A)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<Z.length;q++){const Y=Z[q];O.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[q]);const st=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),P=M(Y.internalFormat,st,xt,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),X=de(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,P,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,O.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),_i(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(nt){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),ee(s.TEXTURE_CUBE_MAP,y);for(let q=0;q<6;q++)if(y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)he(O.__webglFramebuffer[q][Y],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else he(O.__webglFramebuffer[q],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);T(y)?E(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=Z.length;q<Y;q++){const st=Z[q],xt=i.get(st);let P=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(P,xt.__webglTexture),ee(P,st),he(O.__webglFramebuffer,A,st,s.COLOR_ATTACHMENT0+q,P,0),T(st)&&E(P)}e.unbindTexture()}else{let q=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(q,j.__webglTexture),ee(q,y),y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)he(O.__webglFramebuffer[Y],A,y,s.COLOR_ATTACHMENT0,q,Y);else he(O.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,q,0);T(y)?E(q):y.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&si(A)}function I(A){const y=A.textures;for(let O=0,j=y.length;O<j;O++){const Z=y[O];if(T(Z)&&Z.mipmapsAutoUpdate===!0){const nt=w(A),at=i.get(Z).__webglTexture;e.bindTexture(nt,at),E(nt),e.unbindTexture()}}}const ui=[];function ue(A){if(A.samples>0){if(rt(A)===!1){const y=A.textures,O=A.width,j=A.height;let Z=s.COLOR_BUFFER_BIT;const nt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=i.get(A),q=y.length>1;if(q)for(let st=0;st<y.length;st++)e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<y.length;st++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,at.__webglColorRenderbuffer[st]);const xt=i.get(y[st]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xt,0)}s.blitFramebuffer(0,0,O,j,0,0,O,j,Z,s.NEAREST),l===!0&&(ui.length=0,ui.push(s.COLOR_ATTACHMENT0+st),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ui.push(nt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ui))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<y.length;st++){e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,at.__webglColorRenderbuffer[st]);const xt=i.get(y[st]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function de(A){return Math.min(n.maxSamples,A.samples)}function rt(A){const y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Te(A){const y=a.render.frame;c.get(A)!==y&&(c.set(A,y),A.update())}function Pt(A,y){const O=A.colorSpace,j=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Nr&&O!==rn&&(Kt.getTransfer(O)===jt?(j!==Ni||Z!==oi)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",O)),y}function Nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=Xt,this.resetTextureUnits=Q,this.getTextureUnits=_t,this.setTextureUnits=vt,this.setTexture2D=pt,this.setTexture2DArray=Mt,this.setTexture3D=Rt,this.setTextureCube=mt,this.rebindTextures=ci,this.setupRenderTarget=hi,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=si,this.setupFrameBufferTexture=he,this.useMultisampledRTT=rt,this.dispose=V}function yg(s,t){function e(i,n=rn){let r;const a=Kt.getTransfer(n);if(i===oi)return s.UNSIGNED_BYTE;if(i===Vo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Wo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Kc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Zc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yc)return s.BYTE;if(i===$c)return s.SHORT;if(i===As)return s.UNSIGNED_SHORT;if(i===Go)return s.INT;if(i===Oi)return s.UNSIGNED_INT;if(i===gi)return s.FLOAT;if(i===ii)return s.HALF_FLOAT;if(i===Jc)return s.ALPHA;if(i===Qc)return s.RGB;if(i===Ni)return s.RGBA;if(i===Zi)return s.DEPTH_COMPONENT;if(i===Wi)return s.DEPTH_STENCIL;if(i===jc)return s.RED;if(i===Xo)return s.RED_INTEGER;if(i===Cn)return s.RG;if(i===qo)return s.RG_INTEGER;if(i===Yo)return s.RGBA_INTEGER;if(i===Er||i===wr||i===Tr||i===Ar)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qa||i===Ya||i===$a||i===Ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Za||i===Ja||i===Qa||i===ja||i===to||i===Ur||i===eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Za||i===Ja)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ja)return r.COMPRESSED_R11_EAC;if(i===to)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ur)return r.COMPRESSED_RG11_EAC;if(i===eo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===io||i===no||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===io)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===no)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===so)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ro)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ao)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===co)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ho)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===po)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===go)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_o||i===vo||i===xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_o)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mo||i===yo||i===Ir||i===So)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===So)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ts?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bg=`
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

}`;class Eg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new mh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ce({vertexShader:Sg,fragmentShader:bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new ze(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wg extends Pn{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",g=new Eg,m={},x=e.getContextAttributes();let T=null,E=null;const w=[],M=[],_=new bt;let b=null,L=null;const R=new mi;R.viewport=new oe;const N=new mi;N.viewport=new oe;const F=[R,N],U=new Cd;let B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pt=w[K];return pt===void 0&&(pt=new ua,w[K]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(K){let pt=w[K];return pt===void 0&&(pt=new ua,w[K]=pt),pt.getGripSpace()},this.getHand=function(K){let pt=w[K];return pt===void 0&&(pt=new ua,w[K]=pt),pt.getHandSpace()};function $(K){const pt=M.indexOf(K.inputSource);if(pt===-1)return;const Mt=w[pt];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,h||a),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",J);for(let K=0;K<w.length;K++){const pt=M[K];pt!==null&&(M[K]=null,w[K].disconnect(pt))}B=null,V=null,g.reset();for(const K in m)delete m[K];if(t.setRenderTarget(T),f=null,d=null,u=null,n=null,E=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),L!==null){const K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(T=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",H),n.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Rt=null,mt=null;x.depth&&(mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=x.stencil?Wi:Zi,Rt=x.stencil?ts:Oi);const Ot={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ot),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new ni(d.textureWidth,d.textureHeight,{format:Ni,type:oi,depthTexture:new es(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Mt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new ni(f.framebufferWidth,f.framebufferHeight,{format:Ni,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),Xt.setContext(n),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(K){for(let pt=0;pt<K.removed.length;pt++){const Mt=K.removed[pt],Rt=M.indexOf(Mt);Rt>=0&&(M[Rt]=null,w[Rt].disconnect(Mt))}for(let pt=0;pt<K.added.length;pt++){const Mt=K.added[pt];let Rt=M.indexOf(Mt);if(Rt===-1){for(let Ot=0;Ot<w.length;Ot++)if(Ot>=M.length){M.push(Mt),Rt=Ot;break}else if(M[Ot]===null){M[Ot]=Mt,Rt=Ot;break}if(Rt===-1)break}const mt=w[Rt];mt&&mt.connect(Mt)}}function W(K,pt){pt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let pt=K.near,Mt=K.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),U.near=N.near=R.near=pt,U.far=N.far=R.far=Mt,(B!==U.near||V!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,V=U.far),U.layers.mask=K.layers.mask|6,R.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;const Rt=K.parent,mt=U.cameras;W(U,Rt);for(let Ot=0;Ot<mt.length;Ot++)W(mt[Ot],Rt);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,U,Rt)};function Q(K,pt,Mt){Mt===null?K.matrix.copy(pt.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(pt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pt.projectionMatrix),K.projectionMatrixInverse.copy(pt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Cs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(K){return m[K]};let _t=null;function vt(K,pt){if(c=pt.getViewerPose(h||a),p=pt,c!==null){const Mt=c.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let Rt=!1;Mt.length!==U.cameras.length&&(U.cameras.length=0,Rt=!0);for(let Ct=0;Ct<Mt.length;Ct++){const ee=Mt[Ct];let ce=null;if(f!==null)ce=f.getViewport(ee);else{const Be=u.getViewSubImage(d,ee);ce=Be.viewport,Ct===0&&(t.setRenderTargetTextures(E,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(E))}let Yt=F[Ct];Yt===void 0&&(Yt=new mi,Yt.layers.enable(Ct),Yt.viewport=new oe,F[Ct]=Yt),Yt.matrix.fromArray(ee.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(ee.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ce.x,ce.y,ce.width,ce.height),Ct===0&&(U.matrix.copy(Yt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Rt===!0&&U.cameras.push(Yt)}const mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const Ct=u.getDepthInformation(Mt[0]);Ct&&Ct.isValid&&Ct.texture&&g.init(Ct,n.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Ct=0;Ct<Mt.length;Ct++){const ee=Mt[Ct].camera;if(ee){let ce=m[ee];ce||(ce=new mh,m[ee]=ce);const Yt=u.getCameraImage(ee);ce.sourceTexture=Yt}}}}for(let Mt=0;Mt<w.length;Mt++){const Rt=M[Mt],mt=w[Mt];Rt!==null&&mt!==void 0&&mt.update(Rt,pt,h||a)}_t&&_t(K,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),p=null}const Xt=new yh;Xt.setAnimationLoop(vt),this.setAnimationLoop=function(K){_t=K},this.dispose=function(){}}}const Tg=new se,Dh=new Ft;Dh.set(-1,0,0,0,1,0,0,0,1);function Ag(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,gh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,x,T,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),c(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,T):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ei&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ei&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),T=x.envMap,E=x.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Dh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ei&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Rg(s,t,e,i){let n={},r={};function a(x,T){const E=T.program;i.uniformBlockBinding(x,E,n[x.id])}function o(x,T){let E=n[x.id];E===void 0&&(p(x),E=l(x),n[x.id]=E,x.addEventListener("dispose",g));const w=T.program;i.updateUBOMapping(x,w);const M=t.render.frame;r[x.id]!==M&&(h(x),r[x.id]=M)}function l(x){const T=s.createBuffer(),E=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function h(x){const T=n[x.id],E=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let M=0,_=E.length;M<_;M++){const b=E[M];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)c(b[L],M,L,w);else c(b,M,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(x,T,E,w){if(d(x,T,E,w)===!0){const M=x.__offset,_=x.value;if(Array.isArray(_)){let b=0;for(let L=0;L<_.length;L++){const R=_[L],N=v(R,!0);u(R,x.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,x.__data)}}function u(x,T,E){typeof x=="number"||typeof x=="boolean"?T[E]=x:x.isMatrix3?(T[E]=x.elements[0],T[E+1]=x.elements[1],T[E+2]=x.elements[2],T[E+3]=0,T[E+4]=x.elements[3],T[E+5]=x.elements[4],T[E+6]=x.elements[5],T[E+7]=0,T[E+8]=x.elements[6],T[E+9]=x.elements[7],T[E+10]=x.elements[8],T[E+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-E),E):x.toArray(T,E)}function d(x,T,E,w){const M=x.value,_=T+"_"+E;if(Array.isArray(M)){w[_]===void 0&&(w[_]=[]);const b=w[_];let L=!1;for(let R=0;R<M.length;R++)f(M[R],b,R)===!0&&(L=!0);return L}return f(M,w,_)}function f(x,T,E){if(T[E]===void 0)return typeof x=="number"||typeof x=="boolean"?T[E]=x:ArrayBuffer.isView(x)?T[E]=x.slice():T[E]=x.clone(),!0;{const w=T[E];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return T[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){const T=x.uniforms;let E=0;const w=16;for(let _=0,b=T.length;_<b;_++){const L=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,N=L.length;R<N;R++){const F=L[R],U=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(T[_])||Array.isArray(F.value);let V=E;for(let H=0,J=U.length;H<J;H++){const W=U[H],Q=v(W,B),_t=E%w,vt=_t%Q.boundary,Xt=_t+vt;E+=vt,Xt!==0&&w-Xt<Q.storage&&(E+=w-Xt),H===0&&(V=E),E+=Q.storage}const $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((E-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}const M=E%w;return M>0&&(E+=w-M),x.__size=E,x.__cache={},this}function v(x,T){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=16,E.storage=48):x.isMatrix4?(E.boundary=16,E.storage=64):x.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):It("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(x){const T=x.target;T.removeEventListener("dispose",g),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function m(){for(const x in n)s.deleteBuffer(n[x]);n={},r={}}return{bind:a,update:o,dispose:m}}const Cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Li=null;function Pg(){return Li===null&&(Li=new _d(Cg,16,16,Cn,ii),Li.name="DFG_LUT",Li.minFilter=Ge,Li.magFilter=Ge,Li.wrapS=qi,Li.wrapT=qi,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}class Lg{constructor(t={}){const{canvas:e=Pu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=oi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const v=f,g=new Set([Yo,qo,Xo]),m=new Set([oi,Oi,As,ts,Vo,Wo]),x=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,M=null;const _=[],b=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,F=null,U=null,B=null,V=null;this._outputColorSpace=ti;let $=0,H=0,J=null,W=-1,Q=null;const _t=new oe,vt=new oe;let Xt=null;const K=new ut(0);let pt=0,Mt=e.width,Rt=e.height,mt=1,Ot=null,Se=null;const Ct=new oe(0,0,Mt,Rt),ee=new oe(0,0,Mt,Rt);let ce=!1;const Yt=new Ps,Be=new el;let pe=!1,li=!1;const he=new se,_i=new C,ke=new oe,si={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ci=!1;function hi(){return J===null?mt:1}let I=i;function ui(S,D){return e.getContext(S,D)}let ue,de,rt,Te,Pt,Nt,A,y,O,j,Z,nt,at,q,Y,st,xt,P,X,tt,it,ct,dt;try{const S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Io}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),I===null){const D="webgl2";if(I=ui(D,S),I===null)throw ui(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(S){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Jt("WebGLRenderer: "+S.message),S}function Lt(){ue=new Im(I),ue.init(),it=new yg(I,ue),de=new bm(I,ue,t,it),rt=new xg(I,ue),de.reversedDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),U=I.createFramebuffer(),B=I.createFramebuffer(),V=I.createFramebuffer(),Te=new Om(I),Pt=new rg,Nt=new Mg(I,ue,rt,Pt,de,it,Te),A=new Um(R),y=new Id(I),ct=new ym(I,y),O=new Nm(I,y,Te,ct),j=new Bm(I,O,y,ct,Te),P=new zm(I,de,Nt),Y=new Em(Pt),Z=new sg(R,A,ue,de,ct,Y),nt=new Ag(R,Pt),at=new og,q=new fg(ue),xt=new Mm(R,A,rt,j,p,l),st=new vg(R,j,de),dt=new Rg(I,Te,de,rt),X=new Sm(I,ue,Te),tt=new Fm(I,ue,Te),Te.programs=Z.programs,R.capabilities=de,R.extensions=ue,R.properties=Pt,R.renderLists=at,R.shadowMap=st,R.state=rt,R.info=Te}v!==oi&&(L=new Hm(v,e.width,e.height,o,n,r));const et=new wg(R,I);this.xr=et,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=ue.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ue.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(S){S===void 0||S===mt||(mt=S,this.setSize(Mt,Rt,!1))},this.getSize=function(S){return S.set(Mt,Rt)},this.setSize=function(S,D,G=!0){if(et.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=S,Rt=D,e.width=Math.floor(S*mt),e.height=Math.floor(D*mt),G===!0&&(e.style.width=S+"px",e.style.height=D+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Mt*mt,Rt*mt).floor()},this.setDrawingBufferSize=function(S,D,G){Mt=S,Rt=D,mt=G,e.width=Math.floor(S*G),e.height=Math.floor(D*G),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(v===oi){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(_t)},this.getViewport=function(S){return S.copy(Ct)},this.setViewport=function(S,D,G,z){S.isVector4?Ct.set(S.x,S.y,S.z,S.w):Ct.set(S,D,G,z),rt.viewport(_t.copy(Ct).multiplyScalar(hi()).round())},this.getScissor=function(S){return S.copy(ee)},this.setScissor=function(S,D,G,z){S.isVector4?ee.set(S.x,S.y,S.z,S.w):ee.set(S,D,G,z),rt.scissor(vt.copy(ee).multiplyScalar(hi()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(S){rt.setScissorTest(ce=S)},this.setOpaqueSort=function(S){Ot=S},this.setTransparentSort=function(S){Se=S},this.getClearColor=function(S){return S.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,G=!0){let z=0;if(S){let k=!1;if(J!==null){const ot=J.texture.format;k=g.has(ot)}if(k){const ot=J.texture.type,yt=m.has(ot),lt=xt.getClearColor(),gt=xt.getClearAlpha(),At=lt.r,Dt=lt.g,$t=lt.b;yt?(x[0]=At,x[1]=Dt,x[2]=$t,x[3]=gt,I.clearBufferuiv(I.COLOR,0,x)):(T[0]=At,T[1]=Dt,T[2]=$t,T[3]=gt,I.clearBufferiv(I.COLOR,0,T))}else z|=I.COLOR_BUFFER_BIT}D&&(z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&I.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),L!==null&&L.dispose(),xt.dispose(),at.dispose(),q.dispose(),Nt.dispose(),Pt.dispose(),A.dispose(),j.dispose(),O.dispose(),ct.dispose(),dt.dispose(),Z.dispose(),et.dispose(),et.removeEventListener("sessionstart",gl),et.removeEventListener("sessionend",_l),pn.stop()};function Bt(S){S.preventDefault(),zr("WebGLRenderer: Context Lost."),N=!0}function wt(){zr("WebGLRenderer: Context Restored."),N=!1;const S=Te.autoReset,D=st.enabled,G=st.autoUpdate,z=st.needsUpdate,k=st.type;Lt(),Te.autoReset=S,st.enabled=D,st.autoUpdate=G,st.needsUpdate=z,st.type=k}function ft(S){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ht(S){const D=S.target;D.removeEventListener("dispose",Ht),be(D)}function be(S){vi(S),Pt.remove(S)}function vi(S){const D=Pt.get(S).programs;D!==void 0&&(D.forEach(function(G){Z.releaseProgram(G)}),(S.isShaderMaterial||S.isNodeMaterial)&&Z.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,G,z,k,ot){D===null&&(D=si);const yt=k.isMesh&&k.matrixWorld.determinantAffine()<0,lt=Wh(S,D,G,z,k);rt.setMaterial(z,yt);let gt=G.index,At=1;if(z.wireframe===!0){if(gt=O.getWireframeAttribute(G),gt===void 0)return;At=2}const Dt=G.drawRange,$t=G.attributes.position;let Et=Dt.start*At,Wt=(Dt.start+Dt.count)*At;ot!==null&&(Et=Math.max(Et,ot.start*At),Wt=Math.min(Wt,(ot.start+ot.count)*At)),gt!==null?(Et=Math.max(Et,0),Wt=Math.min(Wt,gt.count)):$t!=null&&(Et=Math.max(Et,0),Wt=Math.min(Wt,$t.count));const me=Wt-Et;if(me<0||me===1/0)return;ct.setup(k,z,lt,G,gt);let ae,re=X;if(gt!==null&&(ae=y.get(gt),re=tt,re.setIndex(ae)),k.isMesh)z.wireframe===!0?(rt.setLineWidth(z.wireframeLinewidth*hi()),re.setMode(I.LINES)):re.setMode(I.TRIANGLES);else if(k.isLine){let We=z.linewidth;We===void 0&&(We=1),rt.setLineWidth(We*hi()),k.isLineSegments?re.setMode(I.LINES):k.isLineLoop?re.setMode(I.LINE_LOOP):re.setMode(I.LINE_STRIP)}else k.isPoints?re.setMode(I.POINTS):k.isSprite&&re.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))re.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const We=k._multiDrawStarts,St=k._multiDrawCounts,Je=k._multiDrawCount,Qt=gt?y.get(gt).bytesPerElement:1,mn=Pt.get(z).currentProgram.getUniforms();for(let Xe=0;Xe<Je;Xe++)mn.setValue(I,"_gl_DrawID",Xe),re.render(We[Xe]/Qt,St[Xe])}else if(k.isInstancedMesh)re.renderInstances(Et,me,k.count);else if(G.isInstancedBufferGeometry){const We=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,St=Math.min(G.instanceCount,We);re.renderInstances(Et,me,St)}else re.render(Et,me)};function ml(S,D,G,z){F!==null&&S.isNodeMaterial&&F.setObject(z,S),pe===!0&&Y.setState(S,G,!1),S.transparent===!0&&S.side===Re&&S.forceSinglePass===!1?(S.side=ei,S.needsUpdate=!0,ls(S,D,z),S.side=An,S.needsUpdate=!0,ls(S,D,z),S.side=Re):ls(S,D,z)}this.compile=function(S,D,G=null){G===null&&(G=S),F!==null&&F.renderStart(S,D,G),M=q.get(G),M.init(D),b.push(M),G.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(M.pushLight(k),k.castShadow&&M.pushShadow(k))}),S!==G&&S.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(M.pushLight(k),k.castShadow&&M.pushShadow(k))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),li=this.localClippingEnabled,pe=Y.init(this.clippingPlanes,li),pe===!0&&Y.setGlobalState(this.clippingPlanes,D),F!==null&&st.render(M.state.shadowsArray,G,D);const z=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ot=k.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){const lt=ot[yt];ml(lt,G,D,k),z.add(lt)}else ml(ot,G,D,k),z.add(ot)}),M=b.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(S,D,G=null){const z=this.compile(S,D,G);return new Promise(k=>{function ot(){if(z.forEach(function(yt){const gt=Pt.get(yt).currentProgram;(gt===void 0||gt.isReady())&&z.delete(yt)}),z.size===0){k(S);return}setTimeout(ot,10)}ue.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Qr=null;function Gh(S){Qr&&Qr(S)}function gl(){pn.stop()}function _l(){pn.start()}const pn=new yh;pn.setAnimationLoop(Gh),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(S){Qr=S,et.setAnimationLoop(S),S===null?pn.stop():pn.start()},et.addEventListener("sessionstart",gl),et.addEventListener("sessionend",_l),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(S,D);const G=et.enabled===!0&&et.isPresenting===!0,z=L!==null&&(J===null||G)&&L.begin(R,J);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(D),D=et.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,D,J),M=q.get(S,b.length),M.init(D),M.state.textureUnits=Nt.getTextureUnits(),b.push(M),he.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Be.setFromArrayCamera(D):Yt.setFromProjectionMatrix(he,Ei,D.reversedDepth),li=this.localClippingEnabled,pe=Y.init(this.clippingPlanes,li),w=at.get(S,_.length),w.init(),_.push(w),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){const yt=R.xr.getDepthSensingMesh();yt!==null&&jr(yt,D,-1/0,R.sortObjects)}jr(S,D,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(M.state.lightsArray),R.sortObjects===!0&&w.sort(Ot,Se),ci=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ci&&xt.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),pe===!0&&Y.beginShadows();const k=M.state.shadowsArray;if(st.render(k,S,D),pe===!0&&Y.endShadows(),(z&&L.hasRenderPass())===!1){const yt=w.opaque,lt=w.transmissive;if(M.setupLights(),D.isArrayCamera){const gt=D.cameras;if(lt.length>0)for(let At=0,Dt=gt.length;At<Dt;At++){const $t=gt[At];xl(yt,lt,S,$t)}ci&&xt.render(S);for(let At=0,Dt=gt.length;At<Dt;At++){const $t=gt[At];vl(w,S,$t,$t.viewport)}}else lt.length>0&&xl(yt,lt,S,D),ci&&xt.render(S),vl(w,S,D)}J!==null&&H===0&&(Nt.updateMultisampleRenderTarget(J),Nt.updateRenderTargetMipmap(J)),z&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,D),ct.resetDefaultState(),W=-1,Q=null,b.pop(),b.length>0?(M=b[b.length-1],Nt.setTextureUnits(M.state.textureUnits),pe===!0&&Y.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,F!==null&&F.renderEnd()};function jr(S,D,G,z){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){const yt=D.isArrayCamera?Be:Yt;if(!S.frustumCulled||S.intersectsFrustum(yt)){z&&ke.setFromMatrixPosition(S.matrixWorld).applyMatrix4(he);const lt=j.update(S),gt=S.material;gt.visible&&w.push(S,lt,gt,G,ke.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){const yt=D.isArrayCamera?Be:Yt;if(!S.frustumCulled||S.intersectsFrustum(yt)){const lt=j.update(S),gt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ke.copy(S.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),ke.copy(lt.boundingSphere.center)),ke.applyMatrix4(S.matrixWorld).applyMatrix4(he)),Array.isArray(gt)){const At=lt.groups;for(let Dt=0,$t=At.length;Dt<$t;Dt++){const Et=At[Dt],Wt=gt[Et.materialIndex];Wt&&Wt.visible&&w.push(S,lt,Wt,G,ke.z,Et,D)}}else gt.visible&&w.push(S,lt,gt,G,ke.z,null,D)}}}const ot=S.children;for(let yt=0,lt=ot.length;yt<lt;yt++)jr(ot[yt],D,G,z)}function vl(S,D,G,z){const{opaque:k,transmissive:ot,transparent:yt}=S;M.setupLightsView(G),pe===!0&&Y.setGlobalState(R.clippingPlanes,G),z&&rt.viewport(_t.copy(z)),k.length>0&&zs(k,D,G),ot.length>0&&zs(ot,D,G),yt.length>0&&zs(yt,D,G),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function xl(S,D,G,z){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){const Et=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new ni(1,1,{generateMipmaps:!0,type:Et?ii:oi,minFilter:ln,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}const ot=M.state.transmissionRenderTarget[z.id],yt=z.viewport||_t;ot.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);const lt=R.getRenderTarget(),gt=R.getActiveCubeFace(),At=R.getActiveMipmapLevel();R.setRenderTarget(ot),R.getClearColor(K),pt=R.getClearAlpha(),pt<1&&R.setClearColor(16777215,.5),R.clear(),ci&&xt.render(G);const Dt=R.toneMapping;R.toneMapping=$i;const $t=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),pe===!0&&Y.setGlobalState(R.clippingPlanes,z),zs(S,G,z),Nt.updateMultisampleRenderTarget(ot),Nt.updateRenderTargetMipmap(ot),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Wt=0,me=D.length;Wt<me;Wt++){const ae=D[Wt],{object:re,geometry:We,material:St,group:Je}=ae;if(St.side===Re&&re.layers.test(z.layers)){const Qt=St.side;St.side=ei,St.needsUpdate=!0,Ml(re,G,z,We,St,Je),St.side=Qt,St.needsUpdate=!0,Et=!0}}Et===!0&&(Nt.updateMultisampleRenderTarget(ot),Nt.updateRenderTargetMipmap(ot))}R.setRenderTarget(lt,gt,At),R.setClearColor(K,pt),$t!==void 0&&(z.viewport=$t),R.toneMapping=Dt}function zs(S,D,G){const z=D.isScene===!0?D.overrideMaterial:null;for(let k=0,ot=S.length;k<ot;k++){const yt=S[k],{object:lt,geometry:gt,group:At}=yt;let Dt=yt.material;Dt.allowOverride===!0&&z!==null&&(Dt=z),lt.layers.test(G.layers)&&Ml(lt,D,G,gt,Dt,At)}}function Ml(S,D,G,z,k,ot){F!==null&&k.isNodeMaterial&&F.setObject(S,k),S.onBeforeRender(R,D,G,z,k,ot),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(R,D,G,z,S,ot),k.transparent===!0&&k.side===Re&&k.forceSinglePass===!1?(k.side=ei,k.needsUpdate=!0,R.renderBufferDirect(G,D,z,k,S,ot),k.side=An,k.needsUpdate=!0,R.renderBufferDirect(G,D,z,k,S,ot),k.side=Re):R.renderBufferDirect(G,D,z,k,S,ot),S.onAfterRender(R,D,G,z,k,ot)}function yl(S){let D=0;for(const G of S)G.texture!==null&&D++;return D}function ls(S,D,G){D.isScene!==!0&&(D=si);const z=Pt.get(S),k=M.state.lights,ot=M.state.shadowsArray,yt=k.state.version,lt=Z.getParameters(S,k.state,ot,D,G,M.state.lightProbeGridArray),gt=Z.getProgramCacheKey(lt);let At=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;const Dt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=A.get(S.envMap||z.environment,Dt),z.envMapRotation=z.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,At===void 0&&(S.addEventListener("dispose",Ht),At=new Map,z.programs=At,z.programVariants=new Map);let $t=At.get(gt);if($t!==void 0){if(z.currentProgram===$t&&z.lightsStateVersion===yt)return bl(S,lt),$t}else lt.uniforms=Z.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,G,lt),S.onBeforeCompile(lt,R),$t=Z.acquireProgram(lt,gt),At.set(gt,$t),z.uniforms=lt.uniforms;const Et=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Et.clippingPlanes=Y.uniform),bl(S,lt),z.needsLights=qh(S),z.lightsStateVersion=yt,z.needsLights&&(Et.ambientLightColor.value=k.state.ambient,Et.sunLights.value=k.state.sun,Et.sunLightShadows.value=k.state.sunShadow,Et.directionalLights.value=k.state.directional,Et.directionalLightShadows.value=k.state.directionalShadow,Et.spotLights.value=k.state.spot,Et.spotLightShadows.value=k.state.spotShadow,Et.rectAreaLights.value=k.state.rectArea,Et.ltc_1.value=k.state.rectAreaLTC1,Et.ltc_2.value=k.state.rectAreaLTC2,Et.pointLights.value=k.state.point,Et.pointLightShadows.value=k.state.pointShadow,Et.hemisphereLights.value=k.state.hemi,Et.sunShadowMatrix.value=k.state.sunShadowMatrix,Et.sunShadowCascade.value=k.state.sunShadowCascade,Et.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Et.spotLightMatrix.value=k.state.spotLightMatrix,Et.spotLightMap.value=k.state.spotLightMap,Et.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=yl(M.state.lightProbeGridArray),z.currentProgram=$t,z.uniformsList=null,$t}function Vh(S,D,G,z,k){const ot=Pt.get(S),yt=ot.currentProgram.id+","+z+","+k;let lt=ot.programVariants.get(yt);return lt===void 0?(lt=ls(S,D,G),ot.programVariants.set(yt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=z,ot.toneMapping=k),lt}function Sl(S){if(S.uniformsList===null){const D=S.currentProgram.getUniforms();S.uniformsList=Rr.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function bl(S,D){const G=Pt.get(S);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function Wh(S,D,G,z,k){D.isScene!==!0&&(D=si),Nt.resetTextureUnits();const ot=D.fog,yt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,lt=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Kt.workingColorSpace,gt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,At=A.get(z.envMap||yt,gt),Dt=z.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,$t=!!G.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Et=!!G.morphAttributes.position,Wt=!!G.morphAttributes.normal,me=!!G.morphAttributes.color;let ae=$i;z.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ae=R.toneMapping);const re=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,We=re!==void 0?re.length:0,St=Pt.get(z),Je=M.state.lights;if(pe===!0&&(li===!0||S!==Q)){const le=S===Q&&z.id===W;Y.setState(z,S,le)}let Qt=!1,mn=!1;z.version===St.__version?St.needsLights&&St.lightsStateVersion!==Je.state.version||k.isBatchedMesh&&St.batching===!1||!k.isBatchedMesh&&St.batching===!0||k.isBatchedMesh&&St.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&St.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&St.instancing===!1||!k.isInstancedMesh&&St.instancing===!0||k.isSkinnedMesh&&St.skinning===!1||!k.isSkinnedMesh&&St.skinning===!0||k.isInstancedMesh&&St.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&St.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&St.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&St.instancingMorph===!1&&k.morphTexture!==null||St.envMap!==At||z.fog===!0&&St.fog!==ot||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==Y.numPlanes||St.numIntersection!==Y.numIntersection)||St.vertexAlphas!==Dt||St.vertexTangents!==$t||St.morphTargets!==Et||St.morphNormals!==Wt||St.morphColors!==me||St.morphTargetsCount!==We||St.numLightProbeGrids!==yl(M.state.lightProbeGridArray)?Qt=!0:(St.outputColorSpace!==lt||St.toneMapping!==ae)&&(mn=!0):(Qt=!0,St.__version=z.version);let Xe=St.currentProgram;(Qt===!0||mn===!0)&&(Xe=mn===!0?Vh(z,D,k,lt,ae):ls(z,D,k),F&&z.isNodeMaterial&&F.onUpdateProgram(z,Xe,St));let Bs=!1,Ji=!1,gn=!1;const Zt=Xe.getUniforms(),De=St.uniforms;if(rt.useProgram(Xe.program)&&(Bs=!0,Ji=!0,gn=!0),z.id!==W&&(W=z.id,Ji=!0),Bs||Q!==S){rt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Zt.setValue(I,"projectionMatrix",S.projectionMatrix),Zt.setValue(I,"viewMatrix",S.matrixWorldInverse);const Ae=Zt.map.cameraPosition;Ae!==void 0&&Ae.setValue(I,_i.setFromMatrixPosition(S.matrixWorld)),de.logarithmicDepthBuffer&&Zt.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Zt.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),Q!==S&&(Q=S,Ji=!0,gn=!0)}if(St.needsLights&&(Je.state.sunShadowMap.length>0&&Zt.setValue(I,"sunShadowMap",Je.state.sunShadowMap,Nt),Je.state.directionalShadowMap.length>0&&Zt.setValue(I,"directionalShadowMap",Je.state.directionalShadowMap,Nt),Je.state.spotShadowMap.length>0&&Zt.setValue(I,"spotShadowMap",Je.state.spotShadowMap,Nt),Je.state.pointShadowMap.length>0&&Zt.setValue(I,"pointShadowMap",Je.state.pointShadowMap,Nt)),k.isSkinnedMesh){Zt.setOptional(I,k,"bindMatrix"),Zt.setOptional(I,k,"bindMatrixInverse");const le=k.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),Zt.setValue(I,"boneTexture",le.boneTexture,Nt))}k.isBatchedMesh&&(Zt.setOptional(I,k,"batchingTexture"),Zt.setValue(I,"batchingTexture",k._matricesTexture,Nt),Zt.setOptional(I,k,"batchingIdTexture"),Zt.setValue(I,"batchingIdTexture",k._indirectTexture,Nt),Zt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Zt.setValue(I,"batchingColorTexture",k._colorsTexture,Nt));const xi=G.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&P.update(k,G,Xe),(Ji||St.receiveShadow!==k.receiveShadow)&&(St.receiveShadow=k.receiveShadow,Zt.setValue(I,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(De.envMapIntensity.value=D.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=Pg()),Ji){if(Zt.setValue(I,"toneMappingExposure",R.toneMappingExposure),St.needsLights&&Xh(De,gn),ot&&z.fog===!0&&nt.refreshFogUniforms(De,ot),nt.refreshMaterialUniforms(De,z,mt,Rt,M.state.transmissionRenderTarget[S.id]),St.needsLights&&St.numLightProbeGrids>0){const le=E;let Ae=0;for(const Ri of M.state.lightProbeGridArray)Ri.texture!==null&&(le.textures[Ae]=Ri.texture,le.min[Ae]=Ri.boundingBox.min,le.max[Ae]=Ri.boundingBox.max,le.resolution[Ae]=Ri.resolution,le.intensity[Ae]=Ri.intensity,Ae++);for(const Ri in le)le[Ri].length=Ae;De.probesSH.value=le.textures,De.probesMin.value=le.min,De.probesMax.value=le.max,De.probesResolution.value=le.resolution,De.probesIntensity.value=le.intensity}Rr.upload(I,Sl(St),De,Nt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Rr.upload(I,Sl(St),De,Nt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Zt.setValue(I,"center",k.center),Zt.setValue(I,"modelViewMatrix",k.modelViewMatrix),Zt.setValue(I,"normalMatrix",k.normalMatrix),Zt.setValue(I,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){const le=z.uniformsGroups;for(let Ae=0,Ri=le.length;Ae<Ri;Ae++){const wl=le[Ae];dt.update(wl,Xe),dt.bind(wl,Xe)}}return Xe}function Xh(S,D){S.ambientLightColor.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function qh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(S,D,G){const z=Pt.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Pt.get(S.texture).__webglTexture=D,Pt.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:G,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){const G=Pt.get(S);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,G=0){J=S,$=D,H=G;let z=null,k=!1,ot=!1;if(S){const lt=Pt.get(S);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(I.FRAMEBUFFER,lt.__webglFramebuffer),_t.copy(S.viewport),vt.copy(S.scissor),Xt=S.scissorTest,rt.viewport(_t),rt.scissor(vt),rt.setScissorTest(Xt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Nt.setupRenderTarget(S);else if(lt.__hasExternalTextures)Nt.rebindTextures(S,Pt.get(S.texture).__webglTexture,Pt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Dt=S.depthTexture;if(lt.__boundDepthTexture!==Dt){if(Dt!==null&&Pt.has(Dt)&&(S.width!==Dt.image.width||S.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(S)}}const gt=S.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ot=!0);const At=Pt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(At[D])?z=At[D][G]:z=At[D],k=!0):S.samples>0&&Nt.useMultisampledRTT(S)===!1?z=Pt.get(S).__webglMultisampledFramebuffer:Array.isArray(At)?z=At[G]:z=At,_t.copy(S.viewport),vt.copy(S.scissor),Xt=S.scissorTest}else _t.copy(Ct).multiplyScalar(mt).round(),vt.copy(ee).multiplyScalar(mt).round(),Xt=ce;if(G!==0&&(z=U),rt.bindFramebuffer(I.FRAMEBUFFER,z)&&rt.drawBuffers(S,z),rt.viewport(_t),rt.scissor(vt),rt.setScissorTest(Xt),k){const lt=Pt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,lt.__webglTexture,G)}else if(ot){const lt=D;for(let gt=0;gt<S.textures.length;gt++){const At=Pt.get(S.textures[gt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+gt,At.__webglTexture,G,lt)}}else if(S!==null&&G!==0){const lt=Pt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,lt.__webglTexture,G)}W=-1};function El(S){const D=Pt.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=de.textureFormatReadable(S.format),D.__typeReadable=de.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,G,z,k,ot,yt,lt=0){if(!(S&&S.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&yt!==void 0&&(gt=gt[yt]),Array.isArray(gt)&&(gt=gt[0]),gt){const At=rt.getBoundFramebuffer(I.READ_FRAMEBUFFER);rt.bindFramebuffer(I.READ_FRAMEBUFFER,gt);try{const Dt=S.textures[lt],$t=Dt.format,Et=Dt.type;S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+lt);const Wt=El(Dt);if(Wt.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-z&&G>=0&&G<=S.height-k&&I.readPixels(D,G,z,k,it.convert($t),it.convert(Et),ot)}finally{rt.bindFramebuffer(I.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(S,D,G,z,k,ot,yt,lt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&yt!==void 0&&(gt=gt[yt]),Array.isArray(gt)&&(gt=gt[0]),gt)if(D>=0&&D<=S.width-z&&G>=0&&G<=S.height-k){const At=rt.getBoundFramebuffer(I.READ_FRAMEBUFFER);rt.bindFramebuffer(I.READ_FRAMEBUFFER,gt);const Dt=S.textures[lt],$t=Dt.format,Et=Dt.type;S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+lt);const Wt=El(Dt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const me=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,me),I.bufferData(I.PIXEL_PACK_BUFFER,ot.byteLength,I.STREAM_READ),I.readPixels(D,G,z,k,it.convert($t),it.convert(Et),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(I.READ_FRAMEBUFFER,At);const ae=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Lu(I,ae,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,me),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ot),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(me),I.deleteSync(ae),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,G=0){const z=Math.pow(2,-G),k=Math.floor(S.image.width*z),ot=Math.floor(S.image.height*z),yt=D!==null?D.x:0,lt=D!==null?D.y:0;Nt.setTexture2D(S,0),rt.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,yt,lt,k,ot),rt.unbindTexture()},this.copyTextureToTexture=function(S,D,G=null,z=null,k=0,ot=0){let yt,lt,gt,At,Dt,$t,Et,Wt,me;const ae=S.isCompressedTexture?S.mipmaps[ot]:S.image;if(G!==null)yt=G.max.x-G.min.x,lt=G.max.y-G.min.y,gt=G.isBox3?G.max.z-G.min.z:1,At=G.min.x,Dt=G.min.y,$t=G.isBox3?G.min.z:0;else{const Zt=Math.pow(2,-k);yt=Math.floor(S.width*Zt),lt=Math.floor(S.height*Zt),S.isDataArrayTexture?gt=ae.depth:S.isData3DTexture?gt=Math.floor(ae.depth*Zt):gt=1,At=0,Dt=0,$t=0}z!==null?(Et=z.x,Wt=z.y,me=z.z):(Et=0,Wt=0,me=0);const re=it.convert(D.format),We=it.convert(D.type);let St;D.isData3DTexture?(Nt.setTexture3D(D,0),St=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Nt.setTexture2DArray(D,0),St=I.TEXTURE_2D_ARRAY):(Nt.setTexture2D(D,0),St=I.TEXTURE_2D),rt.activeTexture(I.TEXTURE0),rt.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),rt.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),rt.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);const Je=rt.getParameter(I.UNPACK_ROW_LENGTH),Qt=rt.getParameter(I.UNPACK_IMAGE_HEIGHT),mn=rt.getParameter(I.UNPACK_SKIP_PIXELS),Xe=rt.getParameter(I.UNPACK_SKIP_ROWS),Bs=rt.getParameter(I.UNPACK_SKIP_IMAGES);rt.pixelStorei(I.UNPACK_ROW_LENGTH,ae.width),rt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ae.height),rt.pixelStorei(I.UNPACK_SKIP_PIXELS,At),rt.pixelStorei(I.UNPACK_SKIP_ROWS,Dt),rt.pixelStorei(I.UNPACK_SKIP_IMAGES,$t);const Ji=S.isDataArrayTexture||S.isData3DTexture,gn=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){const Zt=Pt.get(S),De=Pt.get(D),xi=Pt.get(Zt.__renderTarget),le=Pt.get(De.__renderTarget);rt.bindFramebuffer(I.READ_FRAMEBUFFER,xi.__webglFramebuffer),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Ae=0;Ae<gt;Ae++)Ji&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(S).__webglTexture,k,$t+Ae),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(D).__webglTexture,ot,me+Ae)),I.blitFramebuffer(At,Dt,At+yt,Dt+lt,Et,Wt,Et+yt,Wt+lt,I.DEPTH_BUFFER_BIT,I.NEAREST);rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||Pt.has(S)){const Zt=Pt.get(S),De=Pt.get(D);rt.bindFramebuffer(I.READ_FRAMEBUFFER,B),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,V);for(let xi=0;xi<gt;xi++)Ji?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Zt.__webglTexture,k,$t+xi):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Zt.__webglTexture,k),gn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.__webglTexture,ot,me+xi):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,De.__webglTexture,ot),k!==0?I.blitFramebuffer(At,Dt,At+yt,Dt+lt,Et,Wt,Et+yt,Wt+lt,I.COLOR_BUFFER_BIT,I.NEAREST):gn?I.copyTexSubImage3D(St,ot,Et,Wt,me+xi,At,Dt,yt,lt):I.copyTexSubImage2D(St,ot,Et,Wt,At,Dt,yt,lt);rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else gn?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(St,ot,Et,Wt,me,yt,lt,gt,re,We,ae.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(St,ot,Et,Wt,me,ae.width,ae.height,gt,re,ae.data):I.texSubImage3D(St,ot,Et,Wt,me,yt,lt,gt,re,We,ae):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ot,Et,Wt,yt,lt,re,We,ae.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ot,Et,Wt,ae.width,ae.height,re,ae.data):I.texSubImage2D(I.TEXTURE_2D,ot,Et,Wt,yt,lt,re,We,ae);rt.pixelStorei(I.UNPACK_ROW_LENGTH,Je),rt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qt),rt.pixelStorei(I.UNPACK_SKIP_PIXELS,mn),rt.pixelStorei(I.UNPACK_SKIP_ROWS,Xe),rt.pixelStorei(I.UNPACK_SKIP_IMAGES,Bs),ot===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&I.generateMipmap(St),rt.unbindTexture()},this.initRenderTarget=function(S){Pt.get(S).__webglFramebuffer===void 0&&Nt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Nt.setTextureCube(S,0):S.isData3DTexture?Nt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Nt.setTexture2DArray(S,0):Nt.setTexture2D(S,0),rt.unbindTexture()},this.resetState=function(){$=0,H=0,J=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}function Dg(s){if(!s)return{maxHp:120,atk:20,def:6,speed:240,crit:.1,swordCount:1,realmScale:1};const t=Yh(s.majorRealm,s.subRealm,s.boneRootIdx),e=Dr[s.equippedWeapon]||Dr.pham_kiem,i=s.skills.liet_duong_cong||0,n=s.skills.ngu_thuy_dan_cong||0,r=s.skills.long_tuong_doan_the||0,a=s.skills.luu_van||0,o=s.skills.doan_than_quyet||0,l=1+s.majorRealm*.45+s.subRealm*.08,h=Math.round(e.atkBonus*l),c=1+i*.1+r*.25,u=1+i*.12+n*.28,d=1+r*.3,f=a*18,p=Math.min(.75,.08+e.critBonus+o*.08),v=Math.min(9,t.swordCount+(n>0?Math.min(4,n):0));return{maxHp:Math.round(t.maxHp*c),atk:Math.round((t.atk+h)*u),def:Math.round(t.def*d),speed:Math.min(470,t.speed+40+f),crit:p,swordCount:v,realmScale:1+s.majorRealm*.075}}function Ug(s){return 100+s.majorRealm*85+s.subRealm*12+(s.skills.doan_than_quyet||0)*35}const Cr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class os{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ig=new rl(-1,1,1,-1,0,1);class Ng extends ye{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const Fg=new Ng;class ll{constructor(t){this._mesh=new Ut(Fg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ig)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Og extends os{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ce?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=un.clone(t.uniforms),this.material=new Ce({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ll(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Uc extends os{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class zg extends os{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Bg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new bt);this._width=i.width,this._height=i.height,e=new ni(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ii}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Og(Cr),this.copyPass.material.blending=wn,this.timer=new Pd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Uc!==void 0&&(a instanceof Uc?i=!0:a instanceof zg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class kg extends os{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ut}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const Hg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ss extends os{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ni(r,a,{type:ii,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const u=new ni(r,a,{type:ii,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new ni(r,a,{type:ii,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=Hg;this.highPassUniforms=un.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new bt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=un.clone(Cr.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:Cr.vertexShader,fragmentShader:Cr.fragmentShader,premultipliedAlpha:!0,blending:Me,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ut,this._oldClearAlpha=1,this._basic=new we,this._fsQuad=new ll(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ss.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ss.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const n=[],r=[];for(let a=1;a<t;a+=2){const o=e[a],l=a+1<t?e[a+1]:0,h=o+l;n.push((a*o+(a+1)*l)/h),r.push(h)}return new Ce({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ce({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}ss.BlurDirectionX=new bt(1,0);ss.BlurDirectionY=new bt(0,1);const _r={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Gg extends os{constructor(){super(),this.isOutputPass=!0,this.uniforms=un.clone(_r.uniforms),this.material=new _h({name:_r.name,uniforms:this.uniforms,vertexShader:_r.vertexShader,fragmentShader:_r.fragmentShader}),this._fsQuad=new ll(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Oo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ko?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Bo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const fe=40,He=Object.freeze({width:55,zMin:-4.2,zMax:4.2,gravity:28.75,heroStart:{x:6.5,z:1}}),ws=Object.freeze([{x:10.5,w:5.75,top:3.52},{x:19.5,w:6.25,top:5.78},{x:29.5,w:6.5,top:3.65},{x:39,w:6.25,top:6.15},{x:48,w:6,top:3.65}]),Ne=Object.freeze({min:-4.2,max:-1.6,center:-2.9}),vr=Object.freeze({low:{id:"low",label:"Thấp",pixelRatio:1,bloom:!1,shadows:!1,shadowSize:512,msaa:0,maxLights:0,particleScale:.45,mist:!1},medium:{id:"medium",label:"Vừa",pixelRatio:1.5,bloom:!0,shadows:!0,shadowSize:1024,msaa:0,maxLights:3,particleScale:.75,mist:!0},high:{id:"high",label:"Cao",pixelRatio:2,bloom:!0,shadows:!0,shadowSize:2048,msaa:4,maxLights:6,particleScale:1,mist:!0}}),_s=["low","medium","high"],zt=Object.freeze({cell:256,pad:8,scale:2.5,cols:7,rows:3,frames:21,srcFrame:96,planeSize:2.56,feetFromBottom:.28}),Pa=Object.freeze({idle:{start:0,end:3,fps:5,loop:!0},run:{start:4,end:7,fps:11,loop:!0},jump:{start:8,end:9,fps:5,loop:!1},atk1:{start:10,end:11,fps:14,loop:!1},atk2:{start:12,end:13,fps:14,loop:!1},atk3:{start:14,end:15,fps:14,loop:!1},cast:{start:16,end:17,fps:12,loop:!1},atk:{start:10,end:15,fps:16,loop:!1},charge:{start:18,end:19,fps:9,loop:!0},hurt:{start:20,end:20,fps:8,loop:!1}});function ne(s,t,e,i){return s+(t-s)*(1-Math.exp(-e*i))}function ie(s,t,e){return s<t?t:s>e?e:s}function Tt(s,t){return s+Math.random()*(t-s)}function pi(s){const t=1-s;return 1-t*t*t}function Ic(s){return s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2}function Vt(s,t,e){const i=parseInt(s.slice(1),16),n=parseInt(t.slice(1),16),r=Math.round((i>>16&255)*(1-e)+(n>>16&255)*e),a=Math.round((i>>8&255)*(1-e)+(n>>8&255)*e),o=Math.round((i&255)*(1-e)+(n&255)*e);return`#${(1<<24|r<<16|a<<8|o).toString(16).slice(1)}`}function Is(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Nc="acno3d_quality";class Vg{constructor(t){var i;this.container=t,this.renderer=new Lg({antialias:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=ti,this.renderer.toneMapping=Xr,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ss,this.renderer.domElement.className="g3d-canvas",t.appendChild(this.renderer.domElement),this.scene=new od,this.camera=new mi(38,1,.1,900),this.width=1,this.height=1,this.pointScale=600,this.bloomStrength=.85,this.listeners=new Set,this.userChoseQuality=!!this.readSaved(),this.quality=vr[this.readSaved()||this.detectQuality()],this.renderer.shadowMap.enabled=this.quality.shadows,this.setupComposer();const e=()=>this.resize();typeof ResizeObserver<"u"&&new ResizeObserver(e).observe(t),window.addEventListener("resize",e),(i=window.visualViewport)==null||i.addEventListener("resize",e),this.resize()}readSaved(){try{const t=localStorage.getItem(Nc);return vr[t]?t:null}catch{return null}}detectQuality(){var e;return((e=window.matchMedia)==null?void 0:e.call(window,"(pointer: coarse)").matches)?"medium":"high"}onResize(t){this.listeners.add(t)}setQuality(t,{remember:e=!0}={}){if(vr[t]){if(this.quality=vr[t],e){this.userChoseQuality=!0;try{localStorage.setItem(Nc,t)}catch{}}this.renderer.shadowMap.enabled=this.quality.shadows,this.setupComposer(),this.resize()}}setupComposer(){var e;if(this.composer&&(this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),(e=this.bloom)==null||e.dispose()),this.composer=null,this.bloom=null,!this.quality.bloom)return;const t=new ni(2,2,{type:ii,samples:this.quality.msaa});this.composer=new Bg(this.renderer,t),this.composer.addPass(new kg(this.scene,this.camera)),this.bloom=new ss(new bt(256,256),this.bloomStrength,.4,.92),this.composer.addPass(this.bloom),this.composer.addPass(new Gg)}setAtmosphere({exposure:t=1,bloom:e=.85}){this.renderer.toneMappingExposure=t,this.bloomStrength=e*.65,this.bloom&&(this.bloom.strength=this.bloomStrength)}resize(){const t=Math.max(1,this.container.clientWidth||window.innerWidth),e=Math.max(1,this.container.clientHeight||window.innerHeight),i=Math.min(window.devicePixelRatio||1,this.quality.pixelRatio);this.width=t,this.height=e,this.pixelRatio=i,this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.composer&&(this.composer.setPixelRatio(i),this.composer.setSize(t,e)),this.pointScale=e*i/(2*Math.tan(rh.degToRad(this.camera.fov)/2)),this.listeners.forEach(n=>n(this))}render(){this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}}const Wg={hero:"./assets/xianxia/characters/hero/hero-sheet.svg",enemy:"./assets/xianxia/characters/enemies/ac-no-sheet.svg"},Ui="#ffffff",Fe="#000000";function Xg(s){const t=s.robe||"#164e83",e=s.trim||"#38bdf8",i=s.hair||"#07152d",n=s.eye||"#0891b2",r=s.sword||"#7dd3fc",a=s.auraColor||e,o={"#102a56":Vt(t,Fe,.35),"#164e83":t,"#0b1835":Vt(t,Fe,.6),"#67e8f9":Vt(e,Ui,.35),"#38bdf8":e,"#2563eb":Vt(e,Fe,.35),"#b6f4ff":Vt(e,Ui,.65),"#082c5a":Vt(t,Fe,.45),"#0b1d40":Vt(t,Fe,.55),"#071a37":Vt(t,Fe,.72),"#102449":Vt(t,Fe,.5),"#0c1c3b":Vt(t,Fe,.6),"#07152d":i,"#0a2345":Vt(i,Ui,.12),"#0891b2":n,"#7dd3fc":Vt(r,Ui,.2),"#a5f3fc":Vt(r,Ui,.45),"#22d3ee":a};return s.skin&&(o["#fff7ed"]=Vt(s.skin,Ui,.45),o["#f3c7aa"]=s.skin,o["#c77e72"]=Vt(s.skin,Fe,.35)),o}function qg(s){const t=s.robe||"#7f1d3f",e=s.trim||"#fb7185",i=s.hair||"#170b23",n={"#32152e":Vt(t,Fe,.5),"#7f1d3f":t,"#180d25":Vt(t,Fe,.75),"#fecdd3":Vt(e,Ui,.55),"#fb7185":e,"#be123c":Vt(e,Fe,.35),"#e11d48":Vt(e,Fe,.15),"#fff1f2":Vt(e,Ui,.85),"#170d26":Vt(t,Fe,.78),"#251333":Vt(t,Fe,.62),"#1d102e":Vt(t,Fe,.7),"#3f102b":Vt(t,Fe,.5),"#170b23":i,"#2e102e":Vt(i,Ui,.15)};return s.skin&&(n["#fef2f2"]=Vt(s.skin,Ui,.5),n["#d9a2a7"]=s.skin,n["#8f4f68"]=Vt(s.skin,Fe,.4)),n}function Yg(s,t){return s.replace(/#[0-9a-fA-F]{6}\b/g,e=>t[e.toLowerCase()]??e)}function $g(s){const t=zt.srcFrame*zt.frames;return s.replace(/<ellipse cx="48" cy="88"[^>]*\/>/g,"").replace(`width="${t}" height="${zt.srcFrame}"`,`width="${t*zt.scale}" height="${zt.srcFrame*zt.scale}"`)}function Uh(){const s=document.createElement("canvas");return s.width=zt.cols*zt.cell,s.height=zt.rows*zt.cell,s}async function Kg(s){const t=new Blob([s],{type:"image/svg+xml"}),e=URL.createObjectURL(t);try{const i=new Image;i.decoding="async",i.src=e,await i.decode();const n=Uh(),r=n.getContext("2d"),a=zt.srcFrame*zt.scale;for(let o=0;o<zt.frames;o++){const l=o%zt.cols,h=Math.floor(o/zt.cols);r.drawImage(i,o*a,0,a,a,l*zt.cell+zt.pad,h*zt.cell+zt.pad,a,a)}return n}finally{URL.revokeObjectURL(e)}}function Zg(s){const t=Uh(),e=t.getContext("2d");for(let i=0;i<zt.frames;i++){const n=i%zt.cols,r=Math.floor(i/zt.cols);e.save(),e.translate(n*zt.cell+zt.pad,r*zt.cell+zt.pad),e.scale(zt.scale,zt.scale),$h(e,i,{...s,noShadow:!0}),e.restore()}return t}function Fc(s,t){const e=new fh(s);return e.colorSpace=ti,e.generateMipmaps=!0,e.minFilter=ln,e.magFilter=Ge,e.anisotropy=Math.min(8,t||4),e.needsUpdate=!0,e}function Jg(s,t){const e=s%zt.cols,i=Math.floor(s/zt.cols),n=zt.cols*zt.cell,r=zt.rows*zt.cell;return t.set(e*zt.cell/n,1-(i+1)*zt.cell/r,zt.cell/n,zt.cell/r),t}class Qg{constructor(t){this.maxAniso=t.capabilities.getMaxAnisotropy(),this.templates={},this.handles=new Map}async preloadTemplates(){await Promise.all(Object.entries(Wg).map(async([t,e])=>{try{const i=await fetch(new URL(e,document.baseURI));if(!i.ok)throw new Error(`HTTP ${i.status}`);this.templates[t]=$g(await i.text())}catch(i){console.warn(`[3D] Không tải được SVG ${t}, dùng hình procedural.`,i),this.templates[t]=null}}))}request(t,e,i){if(this.handles.has(t))return this.handles.get(t);const n={key:t,texture:Fc(Zg(i),this.maxAniso),ready:null,listeners:new Set,swap(a){const o=this.texture;this.texture=a,this.listeners.forEach(l=>l(a)),o.dispose()}};this.handles.set(t,n);const r=this.templates[e];return n.ready=r?Kg(Yg(r,e==="hero"?Xg(i):qg(i))).then(a=>n.swap(Fc(a,this.maxAniso))).catch(a=>console.warn(`[3D] Raster SVG ${t} lỗi, giữ fallback.`,a)):Promise.resolve(),n}async ensure(t,e=2500){const i=t.map(({key:r,kind:a,cfg:o})=>this.request(r,a,o)),n=Promise.all(i.map(r=>r.ready));return await Promise.race([n,new Promise(r=>setTimeout(r,e))]),i}}const La=new Map;function wi(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Ti(s,{srgb:t=!0,repeat:e=!1,mipmaps:i=!0}={}){const n=new fh(s);return t&&(n.colorSpace=ti),e&&(n.wrapS=jn,n.wrapT=jn),n.generateMipmaps=i,n.minFilter=i?ln:Ge,n.magFilter=Ge,n.anisotropy=4,n.needsUpdate=!0,n}function Ai(s,t){return La.has(s)||La.set(s,t()),La.get(s)}function Ii(){return Ai("radial",()=>{const s=wi(128,128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.75)"),e.addColorStop(.6,"rgba(255,255,255,0.18)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ti(s)})}function jg(){return Ai("spark",()=>{const s=wi(64,64),t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,0.85)"),e.addColorStop(.45,"rgba(255,255,255,0.22)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),t.globalCompositeOperation="lighter",t.fillStyle="rgba(255,255,255,0.75)",t.beginPath(),t.moveTo(32,2),t.lineTo(35,29),t.lineTo(62,32),t.lineTo(35,35),t.lineTo(32,62),t.lineTo(29,35),t.lineTo(2,32),t.lineTo(29,29),t.closePath(),t.fill(),Ti(s)})}function t_(){return Ai("smoke",()=>{const s=wi(128,128),t=s.getContext("2d"),e=Is(77);for(let i=0;i<14;i++){const n=40+e()*48,r=40+e()*48,a=18+e()*26,o=t.createRadialGradient(n,r,0,n,r,a);o.addColorStop(0,"rgba(255,255,255,0.32)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,128,128)}return Ti(s)})}function Ns(){return Ai("noise",()=>{const t=wi(256,256),e=t.getContext("2d"),i=e.createImageData(256,256),n=o=>{const l=Is(o),h=[4,8,16,32].map((u,d)=>{const f=new Float32Array(u*u);for(let p=0;p<f.length;p++)f[p]=l();return{cells:u,grid:f,amp:.5/(1<<d)}}),c=new Float32Array(256*256);for(let u=0;u<256;u++)for(let d=0;d<256;d++){let f=0;for(const p of h){const v=d/256*p.cells,g=u/256*p.cells,m=Math.floor(v),x=Math.floor(g);let T=v-m,E=g-x;T=T*T*(3-2*T),E=E*E*(3-2*E);const w=m%p.cells,M=x%p.cells,_=(m+1)%p.cells,b=(x+1)%p.cells,L=p.grid[M*p.cells+w],R=p.grid[M*p.cells+_],N=p.grid[b*p.cells+w],F=p.grid[b*p.cells+_];f+=(L+(R-L)*T+(N-L)*E+(L-R-N+F)*T*E)*p.amp}c[u*256+d]=f/.9375}return c},r=n(11),a=n(97);for(let o=0;o<256*256;o++)i.data[o*4]=Math.round(r[o]*255),i.data[o*4+1]=Math.round(a[o]*255),i.data[o*4+2]=255,i.data[o*4+3]=255;return e.putImageData(i,0,0),Ti(t,{srgb:!1,repeat:!0})})}function Ih(){return Ai("sigil",()=>{const t=wi(512,512),e=t.getContext("2d");e.translate(512/2,512/2),e.strokeStyle="rgba(255,255,255,0.95)",e.fillStyle="rgba(255,255,255,0.95)",e.shadowColor="rgba(255,255,255,0.9)",e.shadowBlur=10;const i=(a,o,l=1)=>{e.globalAlpha=l,e.lineWidth=o,e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke(),e.globalAlpha=1};i(246,5),i(232,2,.8),i(176,3),i(118,2,.75),i(56,4);const n=["乾","兌","離","震","巽","坎","艮","坤","道","劍","殺","靈","氣","天","雷","法"];e.font='bold 30px "KaiTi", "STKaiti", "SimSun", serif',e.textAlign="center",e.textBaseline="middle",n.forEach((a,o)=>{const l=o/n.length*Math.PI*2;e.save(),e.rotate(l),e.translate(0,-204),e.fillText(a,0,0),e.restore()}),[[1,1,1],[0,1,1],[1,0,1],[0,0,1],[1,1,0],[0,1,0],[1,0,0],[0,0,0]].forEach((a,o)=>{e.save(),e.rotate(o/8*Math.PI*2),a.forEach((l,h)=>{const c=-160+h*15;l?e.fillRect(-26,c,52,8):(e.fillRect(-26,c,21,8),e.fillRect(5,c,21,8))}),e.restore()}),e.lineWidth=2.5;for(let a=0;a<2;a++){e.beginPath();for(let o=0;o<=4;o++){const l=o/4*Math.PI*2+a*(Math.PI/4),h=Math.cos(l)*118,c=Math.sin(l)*118;o===0?e.moveTo(h,c):e.lineTo(h,c)}e.stroke()}for(let a=0;a<24;a++)e.save(),e.rotate(a/24*Math.PI*2),e.fillRect(-1.5,-240,3,a%3===0?22:10),e.restore();return e.lineWidth=3,e.beginPath(),e.arc(0,-28,28,-Math.PI/2,Math.PI/2),e.arc(0,28,28,-Math.PI/2,Math.PI/2,!0),e.stroke(),e.beginPath(),e.arc(0,-28,6,0,Math.PI*2),e.arc(0,28,6,0,Math.PI*2),e.fill(),Ti(t)})}function Oc(){return Ai("claw",()=>{const s=wi(256,256),t=s.getContext("2d");t.lineCap="round";for(let e=0;e<5;e++){const i=(e-2)*30;t.shadowColor="rgba(255,255,255,1)",t.shadowBlur=16,t.strokeStyle="rgba(255,255,255,0.55)",t.lineWidth=e===2?20:14,t.beginPath(),t.moveTo(28,64+i),t.quadraticCurveTo(128,30+i,230,150+i),t.stroke(),t.shadowBlur=0,t.strokeStyle="rgba(255,255,255,1)",t.lineWidth=e===2?6:4,t.stroke()}return Ti(s)})}function e_(){return Ai("rays",()=>{const t=wi(512,512),e=t.getContext("2d");e.translate(512/2,512/2);const i=Is(5);e.globalCompositeOperation="lighter";for(let r=0;r<28;r++){const a=r/28*Math.PI*2+i()*.08,o=160+i()*90,l=.035+i()*.05,h=e.createRadialGradient(0,0,20,0,0,o);h.addColorStop(0,"rgba(255,255,255,0.55)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.beginPath(),e.moveTo(0,0),e.arc(0,0,o,a-l,a+l),e.closePath(),e.fill()}const n=e.createRadialGradient(0,0,0,0,0,90);return n.addColorStop(0,"rgba(255,255,255,0.7)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(-512/2,-512/2,512,512),Ti(t)})}function i_(){return Ai("flagstone",()=>{const t=wi(512,512),e=t.getContext("2d"),i=Is(31);e.fillStyle="#5a5a5a",e.fillRect(0,0,512,512);const n=6,r=512/n;for(let a=0;a<n;a++){let o=a%2===0?0:-r*.6;for(;o<512;){const l=r*(.9+i()*.9),h=150+Math.floor(i()*60);e.fillStyle=`rgb(${h},${h},${h-4})`;const c=a*r;e.fillRect(o+3,c+3,l-6,r-6);for(let u=0;u<18;u++){const d=o+3+i()*(l-6),f=c+3+i()*(r-6),p=h+Math.floor((i()-.5)*40);e.fillStyle=`rgba(${p},${p},${p},0.5)`,e.fillRect(d,f,2+i()*6,1+i()*3)}i()<.35&&(e.fillStyle="rgba(70,110,80,0.35)",e.fillRect(o+3,c+r-10,l*i(),6)),o+=l}}return e.drawImage(t,508,0,4,512,0,0,4,512),Ti(t,{repeat:!0})})}function Nh(){return Ai("roofTile",()=>{const t=wi(256,256),e=t.getContext("2d");e.fillStyle="#6a6a6a",e.fillRect(0,0,256,256);const i=16,n=256/i;for(let r=0;r<i;r++){const a=r*n,o=e.createLinearGradient(a,0,a+n,0);o.addColorStop(0,"#3c3c3c"),o.addColorStop(.5,"#b4b4b4"),o.addColorStop(1,"#3c3c3c"),e.fillStyle=o,e.fillRect(a+1,0,n-2,256)}for(let r=0;r<8;r++)e.fillStyle="rgba(0,0,0,0.35)",e.fillRect(0,r*(256/8),256,3);return Ti(t,{repeat:!0})})}function n_(){return Ai("lattice",()=>{const t=wi(128,128),e=t.getContext("2d"),i=e.createRadialGradient(64,64,10,64,64,80);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(1,"rgba(255,255,255,0.55)"),e.fillStyle=i,e.fillRect(6,6,116,116),e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,1)";for(let n=1;n<5;n++)e.fillRect(6+n*23,6,4,116),e.fillRect(6,6+n*23,116,4);return Ti(t)})}function s_(){return Ai("runeStrip",()=>{const s=wi(64,512),t=s.getContext("2d");return t.font='bold 40px "KaiTi", "STKaiti", "SimSun", serif',t.textAlign="center",t.textBaseline="middle",t.fillStyle="rgba(255,255,255,1)",t.shadowColor="rgba(255,255,255,1)",t.shadowBlur=12,["封","魔","鎮","妖","殺","訣","天","道"].forEach((i,n)=>t.fillText(i,32,36+n*62)),Ti(s)})}const Fs=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`,Fh=`
  #include <common>
  #include <fog_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,r_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function Oh(s){const t=s.lastIndexOf("}");return`${s.slice(0,t)}${Fs}
}${s.slice(t+1)}`}function Os(s,t,{blending:e=Me,side:i=Re,depthTest:n=!0}={}){return new Ce({uniforms:s,vertexShader:r_,fragmentShader:Oh(t),transparent:!0,depthWrite:!1,depthTest:n,blending:e,side:i})}function cl({additive:s=!1}={}){const t=un.merge([ht.fog,{map:{value:null},noiseMap:{value:null},uvRect:{value:new oe(0,0,1,1)},flip:{value:0},flashColor:{value:new ut(1,1,1)},flashAmount:{value:0},tint:{value:new ut(1,1,1)},opacity:{value:1},emissive:{value:0},dissolve:{value:0},dissolveColor:{value:new ut(1,.35,.55)}}]);t.noiseMap.value=Ns();const e=`
    #include <common>
    #include <fog_pars_fragment>
    uniform sampler2D map;
    uniform sampler2D noiseMap;
    uniform vec4 uvRect;
    uniform float flip;
    uniform vec3 flashColor;
    uniform float flashAmount;
    uniform vec3 tint;
    uniform float opacity;
    uniform float emissive;
    uniform float dissolve;
    uniform vec3 dissolveColor;
    varying vec2 vUv;
    void main() {
      vec2 uv = vUv;
      if (flip > 0.5) uv.x = 1.0 - uv.x;
      vec4 c = texture2D(map, uvRect.xy + uv * uvRect.zw);
      vec3 col = c.rgb * tint * (1.0 + emissive);
      float a = c.a;
      if (dissolve > 0.0) {
        float n = texture2D(noiseMap, vUv * 1.6).r;
        float edge = n - dissolve;
        if (edge < 0.0) discard;
        col = mix(col, dissolveColor * 4.0, smoothstep(0.09, 0.0, edge));
      }
      ${s?`
        gl_FragColor = vec4(col, a * opacity);
      `:`
        if (a < 0.45) discard;
        col = mix(col, flashColor, flashAmount);
        gl_FragColor = vec4(col, opacity);
      `}
      ${Fs}
      #include <fog_fragment>
    }
  `;return new Ce({uniforms:t,vertexShader:Fh,fragmentShader:e,fog:!0,transparent:s,depthWrite:!s,blending:s?Me:Tn,side:Re})}function zc(){return Os({progress:{value:0},tail:{value:.55},symmetric:{value:0},color:{value:new ut(.2,.75,1)},core:{value:new ut(1,1,1)},opacity:{value:1},intensity:{value:2.2}},`
    uniform float progress;
    uniform float tail;
    uniform float symmetric;
    uniform vec3 color;
    uniform vec3 core;
    uniform float opacity;
    uniform float intensity;
    varying vec2 vUv;
    void main() {
      float d = progress - vUv.x;
      float trail;
      if (symmetric > 0.5) {
        trail = pow(sin(vUv.x * 3.14159265), 0.7);
      } else {
        if (d < 0.0) discard;
        trail = 1.0 - smoothstep(0.0, tail, d);
      }
      float across = smoothstep(0.0, 0.45, vUv.y) * (1.0 - smoothstep(0.8, 1.0, vUv.y));
      float edge = smoothstep(0.35, 0.92, vUv.y);
      vec3 col = mix(color, core, edge * trail);
      float a = trail * across * opacity;
      gl_FragColor = vec4(col * intensity * (0.6 + trail), a);
    }
  `)}function Vr(){return Os({time:{value:0},speed:{value:.9},color:{value:new ut(.2,.7,1)},core:{value:new ut(1,1,1)},intensity:{value:1},noiseMap:{value:Ns()}},`
    uniform float time;
    uniform float speed;
    uniform vec3 color;
    uniform vec3 core;
    uniform float intensity;
    uniform sampler2D noiseMap;
    varying vec2 vUv;
    void main() {
      float n1 = texture2D(noiseMap, vec2(vUv.x * 1.2, vUv.y * 0.8 - time * speed)).r;
      float n2 = texture2D(noiseMap, vec2(vUv.x * 2.4 + 0.37, vUv.y * 1.6 - time * speed * 1.7)).g;
      float n = n1 * 0.62 + n2 * 0.38;
      float x = abs(vUv.x - 0.5) * 2.0;
      float h = vUv.y;
      float width = mix(0.92, 0.08, pow(h, 0.85));
      float shape = 1.0 - smoothstep(width * 0.45, width, x + (n - 0.5) * 0.42);
      float vertical = smoothstep(0.0, 0.16, h) * (1.0 - smoothstep(0.45 + n * 0.4, 1.0, h));
      float f = shape * vertical;
      float flame = smoothstep(0.12, 0.7, f * (0.55 + n * 0.95));
      float coreMask = smoothstep(0.5, 1.0, f * (0.45 + n * 1.05));
      vec3 col = mix(color, core, coreMask);
      float a = flame * intensity;
      gl_FragColor = vec4(col * (1.0 + coreMask * 0.7), a);
    }
  `)}function Da(){return Os({radius:{value:.1},width:{value:.08},fill:{value:.12},color:{value:new ut(.3,.8,1)},opacity:{value:1},intensity:{value:2}},`
    uniform float radius;
    uniform float width;
    uniform float fill;
    uniform vec3 color;
    uniform float opacity;
    uniform float intensity;
    varying vec2 vUv;
    void main() {
      vec2 p = vUv * 2.0 - 1.0;
      float r = length(p);
      if (r > 1.0) discard;
      float ring = 1.0 - smoothstep(0.0, width, abs(r - radius));
      float inner = (1.0 - smoothstep(0.0, radius + 0.001, r)) * fill;
      float a = clamp(ring + inner, 0.0, 1.0) * opacity;
      gl_FragColor = vec4(color * intensity, a);
    }
  `)}function a_(){return Os({time:{value:0},color:{value:new ut(.3,.85,1)},opacity:{value:1},intensity:{value:2.4},noiseMap:{value:Ns()}},`
    uniform float time;
    uniform vec3 color;
    uniform float opacity;
    uniform float intensity;
    uniform sampler2D noiseMap;
    varying vec2 vUv;
    void main() {
      float n = texture2D(noiseMap, vec2(vUv.x * 3.0, vUv.y * 0.7 - time * 1.4)).r;
      float top = 1.0 - smoothstep(0.45, 1.0, vUv.y);
      float bottom = smoothstep(0.0, 0.04, vUv.y);
      float a = opacity * top * bottom * (0.3 + 0.7 * n);
      vec3 col = mix(color, vec3(1.0), 0.15 * n + 0.08 * (1.0 - vUv.y));
      gl_FragColor = vec4(col * intensity, a);
    }
  `)}function o_(){return Os({time:{value:0},color:{value:new ut(.2,.9,.6)},color2:{value:new ut(.6,1,1)},opacity:{value:1},swirl:{value:1.6},spin:{value:.25},noiseMap:{value:Ns()}},`
    uniform float time;
    uniform vec3 color;
    uniform vec3 color2;
    uniform float opacity;
    uniform float swirl;
    uniform float spin;
    uniform sampler2D noiseMap;
    varying vec2 vUv;
    void main() {
      vec2 p = vUv * 2.0 - 1.0;
      float r = length(p);
      if (r > 1.0) discard;
      float ang = atan(p.y, p.x) / 6.2831853;
      float n = texture2D(noiseMap, vec2(ang + r * swirl - time * spin, r * 0.7 - time * 0.12)).r;
      float n2 = texture2D(noiseMap, vec2(ang * 2.0 - r * swirl * 0.6 + time * spin * 0.7, r)).g;
      float rim = smoothstep(1.0, 0.84, r) * smoothstep(0.55, 0.92, r);
      float body = smoothstep(1.0, 0.2, r);
      float core = smoothstep(0.42, 0.0, r);
      vec3 col = mix(color, color2, n) * (1.0 + core * 0.5);
      float a = clamp(rim * 0.9 + body * (0.2 + n * 0.45) * (0.6 + n2 * 0.6) + core * 0.3, 0.0, 1.0) * opacity;
      gl_FragColor = vec4(col * 0.95, a);
    }
  `)}function l_(){const s=un.merge([ht.fog,{time:{value:0},color:{value:new ut(.6,.7,.9)},opacity:{value:.3},scale:{value:new bt(2,1)},speed:{value:.01},noiseMap:{value:null}}]);return s.noiseMap.value=Ns(),new Ce({uniforms:s,vertexShader:Fh,fragmentShader:`
      #include <common>
      #include <fog_pars_fragment>
      uniform float time;
      uniform vec3 color;
      uniform float opacity;
      uniform vec2 scale;
      uniform float speed;
      uniform sampler2D noiseMap;
      varying vec2 vUv;
      void main() {
        float n = texture2D(noiseMap, vUv * scale + vec2(time * speed, 0.0)).r;
        float n2 = texture2D(noiseMap, vUv * scale * 1.9 - vec2(time * speed * 0.6, time * 0.004)).g;
        float m = smoothstep(0.38, 0.9, n * 0.7 + n2 * 0.5);
        float edge = smoothstep(0.0, 0.3, vUv.y) * (1.0 - smoothstep(0.5, 1.0, vUv.y))
          * smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
        gl_FragColor = vec4(color, m * edge * opacity);
        ${Fs}
        #include <fog_fragment>
      }
    `,fog:!0,transparent:!0,depthWrite:!1,side:Re})}function c_(s){const t=un.merge([ht.fog,{time:{value:0},color:{value:new ut(s)},trim:{value:new ut("#fde68a")}}]);return new Ce({uniforms:t,vertexShader:`
      #include <common>
      #include <fog_pars_vertex>
      uniform float time;
      varying vec2 vUv;
      varying float vShade;
      void main() {
        vUv = uv;
        vec3 p = position;
        float w = sin(p.y * 2.2 + time * 3.0 + p.x * 0.8) * 0.12 * (1.0 - uv.y * 0.2) * uv.x;
        p.z += w;
        vShade = 0.75 + w * 2.0;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <fog_pars_fragment>
      uniform vec3 color;
      uniform vec3 trim;
      varying vec2 vUv;
      varying float vShade;
      void main() {
        float border = step(vUv.x, 0.08) + step(0.92, vUv.x) + step(vUv.y, 0.06) + step(0.94, vUv.y);
        vec3 col = mix(color, trim, clamp(border, 0.0, 1.0)) * vShade;
        gl_FragColor = vec4(col, 1.0);
        ${Fs}
        #include <fog_fragment>
      }
    `,fog:!0,side:Re})}function h_(){return new Ce({uniforms:{top:{value:new ut("#040816")},mid:{value:new ut("#14224a")},bottom:{value:new ut("#0b1226")},moonDir:{value:new C(.3,.35,-1).normalize()},moonColor:{value:new ut("#fff1c1")},moonSize:{value:.045},starAmount:{value:1},time:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }
    `,fragmentShader:`
      uniform vec3 top;
      uniform vec3 mid;
      uniform vec3 bottom;
      uniform vec3 moonDir;
      uniform vec3 moonColor;
      uniform float moonSize;
      uniform float starAmount;
      uniform float time;
      varying vec3 vDir;
      float hash13(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.zyx + 31.32);
        return fract((p.x + p.y) * p.z);
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = h > 0.0 ? mix(mid, top, smoothstep(0.0, 0.65, h)) : mix(mid, bottom, smoothstep(0.0, -0.25, h));
        col += mid * 0.35 * (1.0 - smoothstep(0.0, 0.22, abs(h)));
        vec3 sp = d * 320.0;
        vec3 cell = floor(sp);
        float rnd = hash13(cell);
        float dist = length(fract(sp) - 0.5);
        float tw = 0.6 + 0.4 * sin(time * (1.5 + rnd * 3.0) + rnd * 40.0);
        float star = step(0.9965, rnd) * (1.0 - smoothstep(0.08, 0.32, dist)) * tw * smoothstep(0.02, 0.3, h) * starAmount;
        col += vec3(0.85, 0.92, 1.0) * star * 1.6;
        float md = dot(d, normalize(moonDir));
        float disc = smoothstep(cos(moonSize), cos(moonSize * 0.86), md);
        float halo = pow(max(md, 0.0), 90.0) * 0.6 + pow(max(md, 0.0), 10.0) * 0.12;
        col += moonColor * (disc * 2.2 + halo);
        gl_FragColor = vec4(col, 1.0);
        ${Fs}
      }
    `,side:ei,depthWrite:!1,depthTest:!0})}function zh(s,{additive:t=!0}={}){return new Ce({uniforms:{map:{value:s},scale:{value:600},boost:{value:t?1.3:1}},vertexShader:`
      attribute float size;
      attribute vec4 pcolor;
      uniform float scale;
      varying vec4 vColor;
      void main() {
        vColor = pcolor;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * scale / max(0.1, -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:Oh(`
      uniform sampler2D map;
      uniform float boost;
      varying vec4 vColor;
      void main() {
        vec4 t = texture2D(map, gl_PointCoord);
        float a = t.a * vColor.a;
        if (a < 0.003) discard;
        gl_FragColor = vec4(vColor.rgb * t.rgb * boost, a);
      }
    `),transparent:!0,depthWrite:!1,blending:t?Me:Tn})}let xr=null,Ao=null,Bh=null;function hl(){return xr||(xr=new ze(zt.planeSize,zt.planeSize),xr.translate(0,zt.planeSize/2-zt.feetFromBottom,0),Ao=new ze(1,1),Ao.rotateX(-Math.PI/2),Bh=new we({map:Ii(),color:0,transparent:!0,opacity:.55,depthWrite:!1})),xr}class Ua{constructor(t,e,{scale:i=1,shadow:n=!0,additive:r=!1}={}){this.scene=t,this.scale=i,this.group=new Ve,this.pivot=new Ve,this.material=cl({additive:r}),this.mesh=new Ut(hl(),this.material),this.mesh.scale.setScalar(i),this.mesh.renderOrder=r?5:0,this.pivot.add(this.mesh),this.group.add(this.pivot),t.add(this.group),this.shadow=null,n&&(this.shadowMaterial=Bh.clone(),this.shadow=new Ut(Ao,this.shadowMaterial),this.shadow.renderOrder=1,t.add(this.shadow)),this.uvRect=this.material.uniforms.uvRect.value,this.anim="idle",this.animTime=0,this.frame=0,this.playing=!0,this.flip=!1,this.flash=0,this.flashColor=this.material.uniforms.flashColor.value,this.squash=1,this.squashVel=0,this.lean=0,this.visible=!0,this.handle=null,this._onSwap=a=>{this.material.uniforms.map.value=a},this.setHandle(e),this.setFrame(0)}setHandle(t){this.handle!==t&&(this.handle&&this.handle.listeners.delete(this._onSwap),this.handle=t,t&&(t.listeners.add(this._onSwap),this.material.uniforms.map.value=t.texture))}setFrame(t){this.frame=t,Jg(t,this.uvRect)}play(t,e=!0){Pa[t]&&(e&&this.anim===t&&this.playing||(this.anim=t,this.animTime=0,this.playing=!0,this.setFrame(Pa[t].start)))}get currentAnim(){return this.anim}hit(t=16777215,e=1){this.flashColor.set(t),this.flash=e}land(t=1){this.squash=1-.2*ie(t,0,1.4)}stretch(){this.squash=1.14}setOpacity(t){this.material.uniforms.opacity.value=t,this.material.transparent=t<.999||this.material.blending===Me,this.material.depthWrite=!this.material.transparent}setTint(t){this.material.uniforms.tint.value.set(t)}setVisible(t){this.visible=t,this.group.visible=t,this.shadow&&(this.shadow.visible=t)}update(t,e,i,{supportY:n=0,velX:r=0,speedRef:a=8}={}){const o=Pa[this.anim];if(this.playing&&o){this.animTime+=t;const u=o.end-o.start+1;let d=Math.floor(this.animTime*o.fps);d>=u&&(o.loop?d%=u:(d=u-1,this.playing=!1));const f=o.start+d;f!==this.frame&&this.setFrame(f)}this.group.position.copy(i),this.group.rotation.y=Math.atan2(e.position.x-i.x,e.position.z-i.z),this.material.uniforms.flip.value=this.flip?1:0;const l=140,h=14;this.squashVel+=(-(this.squash-1)*l-this.squashVel*h)*t,this.squash+=this.squashVel*t;const c=ie(this.squash,.7,1.3);if(this.pivot.scale.set(1+(1-c)*.6,c,1),this.lean=ne(this.lean,-ie(r/a,-1,1)*.07,10,t),this.pivot.rotation.z=this.lean,this.flash>0&&(this.flash=Math.max(0,this.flash-t*9)),this.material.uniforms.flashAmount.value=this.flash,this.shadow){const u=Math.max(0,i.y-n),d=this.scale*1.25*(1-ie(u/7,0,.55));this.shadow.position.set(i.x,n+.03,i.z),this.shadow.scale.set(d,1,d*.62),this.shadowMaterial.opacity=.55*(1-ie(u/8,0,.7))*this.material.uniforms.opacity.value}}dispose(){this.handle&&this.handle.listeners.delete(this._onSwap),this.scene.remove(this.group),this.material.dispose(),this.shadow&&(this.scene.remove(this.shadow),this.shadowMaterial.dispose())}}const Mr=new ut;class Ia{constructor(t,e,{capacity:i=3e3,additive:n=!0,renderOrder:r=10}={}){this.capacity=i,this.count=0,this.pos=new Float32Array(i*3),this.vel=new Float32Array(i*3),this.col=new Float32Array(i*4),this.rgba=new Float32Array(i*4),this.sizes=new Float32Array(i),this.size0=new Float32Array(i),this.size1=new Float32Array(i),this.life=new Float32Array(i),this.maxLife=new Float32Array(i),this.drag=new Float32Array(i),this.gravity=new Float32Array(i),this.swirl=new Float32Array(i);const a=new ye;this.posAttr=new Ke(this.pos,3).setUsage(na),this.colAttr=new Ke(this.rgba,4).setUsage(na),this.sizeAttr=new Ke(this.sizes,1).setUsage(na),a.setAttribute("position",this.posAttr),a.setAttribute("pcolor",this.colAttr),a.setAttribute("size",this.sizeAttr),a.setDrawRange(0,0),this.material=zh(e,{additive:n}),this.points=new uh(a,this.material),this.points.frustumCulled=!1,this.points.renderOrder=r,t.add(this.points),this.emitScale=1}setViewportScale(t,e){this.material.uniforms.scale.value=t/(2*Math.tan(rh.degToRad(e)/2))}emit(t,e,i,n,r,a,o,{alpha:l=1,size:h=.3,sizeEnd:c=0,life:u=.6,drag:d=1.5,gravity:f=0,swirl:p=0}={}){if(this.count>=this.capacity)return;const v=this.count++,g=v*3,m=v*4;this.pos[g]=t,this.pos[g+1]=e,this.pos[g+2]=i,this.vel[g]=n,this.vel[g+1]=r,this.vel[g+2]=a,Mr.set(o),this.col[m]=Mr.r,this.col[m+1]=Mr.g,this.col[m+2]=Mr.b,this.col[m+3]=l,this.size0[v]=h,this.size1[v]=c,this.life[v]=u,this.maxLife[v]=u,this.drag[v]=d,this.gravity[v]=f,this.swirl[v]=p}copyFrom(t,e){const i=t*3,n=e*3,r=t*4,a=e*4;this.pos[i]=this.pos[n],this.pos[i+1]=this.pos[n+1],this.pos[i+2]=this.pos[n+2],this.vel[i]=this.vel[n],this.vel[i+1]=this.vel[n+1],this.vel[i+2]=this.vel[n+2],this.col[r]=this.col[a],this.col[r+1]=this.col[a+1],this.col[r+2]=this.col[a+2],this.col[r+3]=this.col[a+3],this.size0[t]=this.size0[e],this.size1[t]=this.size1[e],this.life[t]=this.life[e],this.maxLife[t]=this.maxLife[e],this.drag[t]=this.drag[e],this.gravity[t]=this.gravity[e],this.swirl[t]=this.swirl[e]}update(t){let e=0;for(;e<this.count;){if(this.life[e]-=t,this.life[e]<=0){this.count--,e!==this.count&&this.copyFrom(e,this.count);continue}const n=e*3,r=Math.exp(-this.drag[e]*t);let a=this.vel[n]*r,o=this.vel[n+1]*r-this.gravity[e]*t,l=this.vel[n+2]*r;if(this.swirl[e]!==0){const d=this.swirl[e]*t,f=a*Math.cos(d)-l*Math.sin(d);l=a*Math.sin(d)+l*Math.cos(d),a=f}this.vel[n]=a,this.vel[n+1]=o,this.vel[n+2]=l,this.pos[n]+=a*t,this.pos[n+1]+=o*t,this.pos[n+2]+=l*t;const h=1-this.life[e]/this.maxLife[e],c=Math.min(1,h*8)*(1-h*h),u=e*4;this.rgba[u]=this.col[u],this.rgba[u+1]=this.col[u+1],this.rgba[u+2]=this.col[u+2],this.rgba[u+3]=this.col[u+3]*c,this.sizes[e]=this.size0[e]+(this.size1[e]-this.size0[e])*h,e++}this.points.geometry.setDrawRange(0,this.count),this.posAttr.needsUpdate=!0,this.colAttr.needsUpdate=!0,this.sizeAttr.needsUpdate=!0}clear(){this.count=0,this.points.geometry.setDrawRange(0,0)}}const Na=new C(0,1,0),Ro=new C,Co=new C,Pr=new C;new se;const u_=new Ln,d_=new ut,Fa=new Map;function Bc(s,t,e,i=40){const n=`${s.toFixed(2)}|${t.toFixed(2)}|${e.toFixed(2)}`;if(Fa.has(n))return Fa.get(n);const r=[],a=[],o=[];for(let h=0;h<=i;h++){const c=h/i,u=t+(e-t)*c,d=Math.cos(u),f=Math.sin(u);if(r.push(d*s,f*s,0,d,f,0),a.push(c,0,c,1),h<i){const p=h*2;o.push(p,p+1,p+2,p+1,p+3,p+2)}}const l=new ye;return l.setAttribute("position",new te(r,3)),l.setAttribute("uv",new te(a,2)),l.setIndex(o),Fa.set(n,l),l}function xe(s,t){return new ut(s).multiplyScalar(t)}function kc(s,t,e=0){const i=Ro.set(s.x,0,s.z).normalize();i.lengthSq()<1e-6&&i.set(1,0,0);const n=Co.copy(t).projectOnPlane(i).normalize();e!==0&&n.applyQuaternion(u_.setFromAxisAngle(i,e));const r=Pr.crossVectors(i,n).normalize();return new se().makeBasis(i.clone(),n.clone(),r.clone())}class f_{constructor(t){this.engine=t,this.scene=t.scene,this.effects=[],this.scale=1,this.time=0,this.sparks=new Ia(this.scene,jg(),{capacity:3200,additive:!0,renderOrder:12}),this.glows=new Ia(this.scene,Ii(),{capacity:900,additive:!0,renderOrder:11}),this.smoke=new Ia(this.scene,t_(),{capacity:700,additive:!1,renderOrder:9}),this.groundGeo=new ze(2,2),this.groundGeo.rotateX(-Math.PI/2),this.planeGeo=new ze(1,1),this.cylGeo=new hn(1,1,1,36,1,!0),this.cylGeo.translate(0,.5,0),this.bladeGeo=new $r(1,0),this.bladeGeo.scale(.09,.05,.62),this.hiltGeo=new fn(.24,.05,.06),this.orbGeo=new nl(.16,1),this.clawFlipped=Oc().clone(),this.clawFlipped.wrapS=jn,this.clawFlipped.repeat.set(-1,1),this.clawFlipped.offset.set(1,0),this.clawFlipped.needsUpdate=!0}setQualityScale(t){this.scale=t}setViewport(t,e){this.sparks.setViewportScale(t,e),this.glows.setViewportScale(t,e),this.smoke.setViewportScale(t,e)}add(t){return this.effects.push(t),t}update(t){this.time+=t;for(let e=this.effects.length-1;e>=0;e--){const i=this.effects[e];i.update(t)||(i.dispose(),this.effects.splice(e,1))}this.sparks.update(t),this.glows.update(t),this.smoke.update(t)}clear(){this.effects.forEach(t=>t.dispose()),this.effects=[],this.sparks.clear(),this.glows.clear(),this.smoke.clear()}count(t){return Math.max(1,Math.round(t*this.scale))}burst(t,{count:e=16,color:i="#ffffff",colors:n=null,speed:r=5,up:a=0,life:o=.5,lifeJitter:l=.35,size:h=.25,sizeEnd:c=0,drag:u=2.2,gravity:d=0,swirl:f=0,radius:p=0,system:v="sparks",alpha:g=1,dir:m=null,cone:x=.6,flat:T=!1}={}){const E=this[v],w=this.count(e);for(let M=0;M<w;M++){let _,b,L;if(m)_=m.x+Tt(-x,x),b=(m.y||0)+Tt(-x,x)*.7,L=(m.z||0)+Tt(-x,x);else{const $=Math.random()*Math.PI*2,H=Math.acos(Tt(-1,1));_=Math.sin(H)*Math.cos($),b=T?Tt(-.15,.25):Math.cos(H),L=Math.sin(H)*Math.sin($)}const R=Math.hypot(_,b,L)||1,N=r*Tt(.35,1),F=n?n[M%n.length]:i,U=p?Tt(-p,p):0,B=p?Tt(-p,p)*.6:0,V=p?Tt(-p,p):0;E.emit(t.x+U,t.y+B,t.z+V,_/R*N,b/R*N+a,L/R*N,F,{alpha:g,size:h*Tt(.7,1.3),sizeEnd:c,life:o*Tt(1-l,1+l),drag:u,gravity:d,swirl:f})}}converge(t,{count:e=6,radius:i=2.6,color:n="#ffffff",life:r=.45,size:a=.18,height:o=1.1}={}){const l=this.count(e);for(let h=0;h<l;h++){const c=Math.random()*Math.PI*2,u=i*Tt(.7,1.1),d=t.x+Math.cos(c)*u,f=t.z+Math.sin(c)*u*.8,p=t.y+Tt(0,o*1.6),v=t.x,g=t.y+o,m=t.z;this.sparks.emit(d,p,f,(v-d)/r,(g-p)/r,(m-f)/r,n,{size:a,sizeEnd:a*.3,life:r,drag:0})}}dust(t,{count:e=8,color:i="#8b8f9c",speed:n=2.2,size:r=.9,life:a=.7,alpha:o=.45}={}){this.burst(t,{count:e,color:i,speed:n,up:.6,life:a,size:r,sizeEnd:r*2.2,drag:3.5,system:"smoke",alpha:o,flat:!0})}slash({origin:t,dir:e,mode:i="sweep",radius:n=2.2,inner:r=.62,color:a="#38bdf8",core:o="#ffffff",duration:l=.18,intensity:h=1.6,tail:c=.65,side:u=1,tilt:d=.18,sparks:f=!0}){let p,v,g;i==="sweep"?(g=Pr.set(-e.z,0,e.x).multiplyScalar(u).clone(),p=-1.25,v=1.3):i==="rise"?(g=Na,p=-.9,v=1.45):i==="slam"?(g=Na,p=2,v=-.55):(g=Pr.set(-e.z,0,e.x).clone(),p=0,v=Math.PI*2);const m=kc(e,g,i==="sweep"?d:0),x=zc();x.uniforms.color.value=xe(a,1),x.uniforms.core.value=xe(o,1),x.uniforms.intensity.value=h,x.uniforms.tail.value=c;const T=new Ut(Bc(r,p,v),x);T.quaternion.setFromRotationMatrix(m),T.position.copy(t),T.scale.setScalar(n),T.renderOrder=15,this.scene.add(T);let E=0;const w=new C;return this.add({update:M=>{E+=M;const _=ie(E/l,0,1),b=pi(_);if(x.uniforms.progress.value=b*(1+c),x.uniforms.opacity.value=_>.65?1-(_-.65)/.35:1,f&&_<.85){const L=p+(v-p)*Math.min(1,b);w.set(Math.cos(L)*n,Math.sin(L)*n,0).applyMatrix4(m).add(t),this.sparks.emit(w.x,w.y,w.z,Tt(-2,2),Tt(-.5,2.5),Tt(-2,2),o,{size:.22,sizeEnd:0,life:.28,drag:3})}return E<l},dispose:()=>{this.scene.remove(T),x.dispose()}})}createCrescent({dir:t,color:e="#fde047",core:i="#ffffff",radius:n=1.2,intensity:r=1.5}){const a=zc();a.uniforms.symmetric.value=1,a.uniforms.progress.value=1,a.uniforms.color.value=xe(e,1),a.uniforms.core.value=xe(i,1),a.uniforms.intensity.value=r;const o=new Ut(Bc(.55,-1.05,1.05),a);return o.quaternion.setFromRotationMatrix(kc(t,Na)),o.scale.setScalar(n),o.renderOrder=15,this.scene.add(o),{mesh:o,material:a,dispose:()=>{this.scene.remove(o),a.dispose()}}}createBlade({color:t="#38bdf8",length:e=1,glow:i=!0,glowSize:n=null}){const r=new Ve,a=new we({color:xe(t,2),fog:!1}),o=new Ut(this.bladeGeo,a);o.scale.setScalar(e),r.add(o);const l=new we({color:xe("#fbbf24",1.6),fog:!1}),h=new Ut(this.hiltGeo,l);h.position.z=-.6*e,h.scale.setScalar(e),r.add(h);let c=null;if(i){c=new En(new an({map:Ii(),color:xe(t,1),blending:Me,depthWrite:!1,fog:!1,transparent:!0,opacity:.6}));const u=n??Math.min(1.6,1.5*e);c.scale.set(u,u,1),r.add(c)}return this.scene.add(r),{group:r,setColor:u=>{a.color.copy(xe(u,2)),c&&c.material.color.copy(xe(u,1))},dispose:()=>{this.scene.remove(r),a.dispose(),l.dispose(),c&&c.material.dispose()}}}createOrb({color:t="#22d3ee",size:e=1}){const i=new Ve,n=new we({color:xe(t,2.2),fog:!1}),r=new Ut(this.orbGeo,n);r.scale.setScalar(e),i.add(r);const a=new En(new an({map:Ii(),color:xe(t,1.3),blending:Me,depthWrite:!1,fog:!1,transparent:!0}));return a.scale.set(1.3*e,1.3*e,1),i.add(a),this.scene.add(i),{group:i,dispose:()=>{this.scene.remove(i),n.dispose(),a.material.dispose()}}}ring({pos:t,from:e=.2,to:i=3,color:n="#38bdf8",duration:r=.4,width:a=.28,intensity:o=1.6,fill:l=.1,y:h=null}){const c=Da();c.uniforms.color.value=xe(n,1),c.uniforms.intensity.value=o,c.uniforms.fill.value=l;const u=new Ut(this.groundGeo,c);u.position.set(t.x,(h??t.y)+.06,t.z),u.scale.set(i,1,i),u.renderOrder=6,this.scene.add(u);let d=0;return this.add({update:f=>{d+=f;const p=ie(d/r,0,1),v=pi(p);return c.uniforms.radius.value=(e+(i-e)*v)/i,c.uniforms.width.value=a*(1-p*.5)/i,c.uniforms.opacity.value=1-p*p,d<r},dispose:()=>{this.scene.remove(u),c.dispose()}})}telegraph({pos:t,radius:e=1.6,duration:i=.5,color:n="#ef4444",follow:r=null}){const a=Da();a.uniforms.color.value=xe(n,1),a.uniforms.radius.value=.94,a.uniforms.width.value=.06,a.uniforms.fill.value=0;const o=Da();o.uniforms.color.value=xe(n,1),o.uniforms.width.value=.05,o.uniforms.fill.value=.35,o.uniforms.intensity.value=1.4;const l=new Ut(this.groundGeo,a),h=new Ut(this.groundGeo,o);[l,h].forEach(u=>{u.scale.set(e,1,e),u.renderOrder=6,this.scene.add(u)});let c=0;return this.add({update:u=>{c+=u;const d=r?r():t;l.position.set(d.x,d.y+.07,d.z),h.position.set(d.x,d.y+.08,d.z);const f=ie(c/i,0,1);o.uniforms.radius.value=.94*f;const p=.65+Math.sin(c*30)*.35;return a.uniforms.opacity.value=p,o.uniforms.opacity.value=.9,c<i},dispose:()=>{this.scene.remove(l),this.scene.remove(h),a.dispose(),o.dispose()}})}pillar({pos:t,radius:e=.8,height:i=14,color:n="#38bdf8",duration:r=.9,intensity:a=1.8,grow:o=.12}){const l=a_();l.uniforms.color.value=xe(n,1),l.uniforms.intensity.value=a;const h=new Ut(this.cylGeo,l);h.position.copy(t),h.renderOrder=14,this.scene.add(h);let c=0;return this.add({update:u=>{c+=u;const d=ie(c/r,0,1),f=ie(c/o,0,1),p=e*(.25+.75*pi(f))*(1-d*.65);return h.scale.set(p,i*pi(f),p),l.uniforms.time.value=c,l.uniforms.opacity.value=1-d*d,c<r},dispose:()=>{this.scene.remove(h),l.dispose()}})}glow({pos:t,size:e=2,color:i="#ffffff",duration:n=.25,intensity:r=1,grow:a=1.4,follow:o=null}){const l=new an({map:Ii(),color:xe(i,r),blending:Me,depthWrite:!1,fog:!1,transparent:!0}),h=new En(l);h.position.copy(t),h.renderOrder=16,this.scene.add(h);let c=0;return this.add({update:u=>{c+=u;const d=ie(c/n,0,1);o&&h.position.copy(o());const f=e*(1+(a-1)*pi(d));return h.scale.set(f,f,1),l.opacity=.7*(1-d),c<n},dispose:()=>{this.scene.remove(h),l.dispose()}})}createSigilMesh({color:t="#38bdf8",intensity:e=1.6,vertical:i=!1}){const n=new we({map:Ih(),color:xe(t,e),blending:Me,transparent:!0,depthWrite:!1,fog:!1,side:Re}),r=new Ut(i?this.planeGeo:this.groundGeo,n);return i||r.scale.setScalar(.5),r.renderOrder=7,{mesh:r,mat:n}}sigil({pos:t,radius:e=3,color:i="#38bdf8",duration:n=1,spin:r=1.2,intensity:a=1.6,fadeIn:o=.15,grow:l=.25,vertical:h=!1,follow:c=null,tiltX:u=0}){const{mesh:d,mat:f}=this.createSigilMesh({color:i,intensity:a,vertical:h}),p=new Ve;p.add(d),p.position.copy(t),u&&(p.rotation.x=u),this.scene.add(p);let v=0;return this.add({update:g=>{v+=g;const m=ie(v/n,0,1);c&&p.position.copy(c());const x=pi(ie(v/l,0,1)),T=e*(.4+.6*x);h?(d.scale.set(T*2,T*2,1),d.rotation.z+=r*g):(d.scale.set(T,1,T),d.rotation.y+=r*g);const E=ie(v/o,0,1);return f.opacity=E*(m>.7?1-(m-.7)/.3:1),v<n},dispose:()=>{this.scene.remove(p),f.dispose()}})}claw({pos:t,side:e=1,color:i="#fb7185",scale:n=1,duration:r=.3}){const a=new an({map:e>0?Oc():this.clawFlipped,color:xe(i,2.2),blending:Me,depthWrite:!1,fog:!1,transparent:!0}),o=new En(a);o.position.copy(t),o.renderOrder=16,this.scene.add(o);let l=0;const h=t.clone();return this.add({update:c=>{l+=c;const u=ie(l/r,0,1),d=2.6*n*(1+.3*pi(u));return o.scale.set(d,d,1),o.position.set(h.x+e*.8*pi(u),h.y,h.z),a.opacity=u<.15?u/.15:1-(u-.15)/.85,l<r},dispose:()=>{this.scene.remove(o),a.dispose()}})}beamCone({origin:t,dir:e,length:i=12,radius:n=3.2,color:r="#22d3ee",duration:a=.45}){const o=new is(n,i,28,1,!0);o.translate(0,-i/2,0);const l=new we({color:xe(r,1.6),transparent:!0,opacity:.3,blending:Me,depthWrite:!1,side:Re,fog:!1}),h=new Ut(o,l);h.position.copy(t),h.quaternion.setFromUnitVectors(new C(0,-1,0),new C(e.x,0,e.z).normalize()),h.renderOrder=15,this.scene.add(h);let c=0;return this.add({update:u=>{c+=u;const d=ie(c/a,0,1),f=.3+.7*pi(Math.min(1,d*2.5));return h.scale.set(f,1,f),l.opacity=.32*(1-d),c<a},dispose:()=>{this.scene.remove(h),o.dispose(),l.dispose()}})}lightning({from:t,to:e,color:i="#67e8f9",duration:n=.16,width:r=.09,jag:a=.45,segments:o=10}){const l=[];for(let g=0;g<=o;g++){const m=g/o,x=new C().lerpVectors(t,e,m);g>0&&g<o&&(x.x+=Tt(-a,a),x.y+=Tt(-a,a)*.6,x.z+=Tt(-a,a)*.5),l.push(x)}const h=this.engine.camera.position,c=new Float32Array((o+1)*2*3),u=[];for(let g=0;g<=o;g++){const m=l[g],x=l[Math.min(o,g+1)],T=l[Math.max(0,g-1)],E=Ro.subVectors(x,T).normalize(),w=Co.subVectors(h,m).normalize(),M=Pr.crossVectors(E,w).normalize().multiplyScalar(r*(g===0||g===o?.4:1));if(c.set([m.x+M.x,m.y+M.y,m.z+M.z,m.x-M.x,m.y-M.y,m.z-M.z],g*6),g<o){const _=g*2;u.push(_,_+1,_+2,_+1,_+3,_+2)}}const d=new ye;d.setAttribute("position",new Ke(c,3)),d.setIndex(u);const f=new we({color:xe(i,3),transparent:!0,blending:Me,depthWrite:!1,side:Re,fog:!1}),p=new Ut(d,f);p.renderOrder=17,this.scene.add(p);let v=0;return this.add({update:g=>(v+=g,f.opacity=Math.random()<.25?.25:1-v/n,v<n),dispose:()=>{this.scene.remove(p),d.dispose(),f.dispose()}})}ghost({actor:t,color:e="#38bdf8",duration:i=.3,alpha:n=.55,emissive:r=1.2,scale:a=1}){const o=cl({additive:!0});o.uniforms.map.value=t.material.uniforms.map.value,o.uniforms.uvRect.value.copy(t.uvRect),o.uniforms.flip.value=t.flip?1:0,o.uniforms.tint.value.set(e),o.uniforms.emissive.value=r;const l=new Ut(hl(),o);l.position.copy(t.group.position),l.rotation.y=t.group.rotation.y,l.scale.setScalar(t.scale*a),l.renderOrder=4,this.scene.add(l);let h=0;return this.add({update:c=>(h+=c,o.uniforms.opacity.value=n*(1-h/i),h<i),dispose:()=>{this.scene.remove(l),o.dispose()}})}homing({from:t,getTarget:e,color:i="#22d3ee",count:n=4,duration:r=.65,size:a=.55,onArrive:o=null}){const l=[];for(let f=0;f<n;f++){const p=new an({map:Ii(),color:xe(i,2),blending:Me,depthWrite:!1,fog:!1,transparent:!0}),v=new En(p);v.scale.set(a,a,1),v.renderOrder=18,this.scene.add(v),l.push({s:v,mat:p,delay:f*.05,ctrl:new C(t.x+Tt(-2,2),t.y+Tt(1.5,3.5),t.z+Tt(-1.5,1.5)),done:!1})}const h=t.clone();let c=0,u=0;const d=new C;return this.add({update:f=>{c+=f;const p=e();return l.forEach(v=>{if(v.done)return;const g=ie((c-v.delay)/r,0,1),m=g*g*(3-2*g),x=1-m;d.set(x*x*h.x+2*x*m*v.ctrl.x+m*m*p.x,x*x*h.y+2*x*m*v.ctrl.y+m*m*p.y,x*x*h.z+2*x*m*v.ctrl.z+m*m*p.z),v.s.position.copy(d),this.sparks.emit(d.x,d.y,d.z,0,.3,0,i,{size:a*.5,sizeEnd:0,life:.22,drag:0}),g>=1&&(v.done=!0,v.s.visible=!1,u++,o&&o(u===n))}),u<n},dispose:()=>{l.forEach(f=>{this.scene.remove(f.s),f.mat.dispose()})}})}impact({pos:t,color:e="#38bdf8",radius:i=2.4,sparks:n=26,dust:r=8,pillar:a=!1,height:o=6}){this.ring({pos:t,from:.2,to:i,color:e,duration:.42,width:.35}),this.ring({pos:t,from:.1,to:i*.6,color:"#ffffff",duration:.28,width:.2,intensity:1.6}),this.glow({pos:Ro.set(t.x,t.y+.6,t.z).clone(),size:i*.8,color:e,duration:.22}),this.burst(Co.set(t.x,t.y+.3,t.z).clone(),{count:n,color:e,colors:[e,"#ffffff"],speed:9,up:3,life:.5,gravity:9,size:.22,flat:!0}),r&&this.dust(t,{count:r}),a&&this.pillar({pos:t,radius:i*.28,height:o,color:e,duration:.4,grow:.06,intensity:1.1})}colorOf(t){return d_.set(t)}}const Po=new ze(1,1);Po.translate(0,.5,0);function nn(s,t){return new ut(s).multiplyScalar(t)}class p_{constructor(t,e,i){this.engine=t,this.vfx=e,this.hero=i,this.scene=t.scene,this.realm=-1,this.color="#94a3b8",this.swordColor="#38bdf8",this.time=0,this.kick=0,this.charge=0,this.moteAcc=0,this.boltAcc=0,this.groundMat=new we({map:Ii(),transparent:!0,depthWrite:!1,blending:Me,fog:!1}),this.ground=new Ut(e.groundGeo,this.groundMat),this.ground.renderOrder=6,this.scene.add(this.ground);const n=e.createSigilMesh({color:"#38bdf8",intensity:1.2});this.sigil=n.mesh,this.sigilMat=n.mat,this.scene.add(this.sigil),this.flameBackMat=Vr(),this.flameBack=new Ut(Po,this.flameBackMat),this.flameBack.renderOrder=3,this.scene.add(this.flameBack),this.flameCoreMat=Vr(),this.flameCore=new Ut(Po,this.flameCoreMat),this.flameCore.renderOrder=8,this.scene.add(this.flameCore);const r=e.createSigilMesh({color:"#38bdf8",intensity:1.1,vertical:!0});this.halo=r.mesh,this.haloMat=r.mat,this.haloHolder=new Ve,this.haloHolder.add(this.halo),this.scene.add(this.haloHolder),this.kimDan=new En(new an({map:Ii(),blending:Me,depthWrite:!1,fog:!1,transparent:!0})),this.kimDan.scale.set(.55,.55,1),this.kimDan.renderOrder=18,this.scene.add(this.kimDan),this.avatarMat=cl({additive:!0}),this.avatar=new Ut(hl(),this.avatarMat),this.avatar.renderOrder=2,this.scene.add(this.avatar),this.rays=new En(new an({map:e_(),blending:Me,depthWrite:!1,fog:!1,transparent:!0})),this.rays.renderOrder=1,this.scene.add(this.rays),this.swords=[],this.swordCount=0,this.light=new Mh(3718648,0,7.5,2),this.scene.add(this.light),this.lightEnabled=!0,this.setRealm(0,1)}setLightEnabled(t){this.lightEnabled=t,this.light.visible=t}setSwordColor(t){this.swordColor=t,this.swords.forEach(e=>e.setColor(t))}setRealm(t,e){const i=Math.max(0,Math.min(8,t));this.realm=i,this.color=i===0?"#94a3b8":Vc[i].color;const n=this.color;this.groundMat.color.copy(nn(n,i===0?.35:1.2)),this.sigilMat.color.copy(nn(n,1.25)),this.haloMat.color.copy(nn(n,1.15)),this.flameBackMat.uniforms.color.value.copy(nn(n,1));const r=new ut(n).lerp(new ut(i>=8?"#fff7c2":"#ffffff"),.45);this.flameBackMat.uniforms.core.value.copy(r),this.flameCoreMat.uniforms.color.value.copy(nn(n,.8)),this.flameCoreMat.uniforms.core.value.copy(r),this.kimDan.material.color.copy(nn(i>=8?"#fff3b0":"#fde047",2.2)),this.avatarMat.uniforms.tint.value.copy(nn(n,1)),this.avatarMat.uniforms.emissive.value=.6,this.rays.material.color.copy(nn("#fde68a",1.1)),this.light.color.set(n),this.setSwordCount(e)}setSwordCount(t){const e=Math.max(0,Math.min(9,t||0));for(;this.swords.length<e;)this.swords.push(this.vfx.createBlade({color:this.swordColor,length:.62,glow:!1}));this.swords.forEach((i,n)=>{i.group.visible=n<e}),this.swordCount=e}pulse(t=.6){this.kick=Math.min(1.5,this.kick+t)}update(t,{pos:e,supportY:i,facing:n,charging:r,stealth:a,cameraYaw:o,visible:l}){this.time+=t;const h=this.time,c=this.realm;this.kick=Math.max(0,this.kick-t*3),this.charge=ne(this.charge,r?1:0,6,t);const u=this.charge,d=(a?.22:1)*(l?1:0),f=Math.sin(o),p=Math.cos(o),v=(c===0?.9:1.1+c*.12)*(1+u*.5+Math.sin(h*4)*.04);this.ground.position.set(e.x,i+.04,e.z),this.ground.scale.set(v,1,v*.8),this.groundMat.opacity=(c===0?.25+u*.5:Math.min(.95,.45+c*.06)+u*.3)*d;const g=c>=3||u>.05;if(this.sigil.visible=g,g){const w=(c>=3?1.25+(c-3)*.12:1)*(1+u*.45);this.sigil.position.set(e.x,i+.05,e.z),this.sigil.scale.set(w,1,w*.85),this.sigil.rotation.y+=t*(.5+u*2.8),this.sigilMat.opacity=(c>=3?.55+u*.4:u*.7)*d}const m=c>=1||u>.05;if(this.flameBack.visible=m,m){const M=(c>=1?.85+c*.09:.75)*(1+u*.4+this.kick*.15);this.flameBack.position.set(e.x-f*.18,e.y-.1,e.z-p*.18),this.flameBack.rotation.y=o,this.flameBack.scale.set(2.5*M,3.3*M*(1+Math.sin(h*7)*.03),1),this.flameBackMat.uniforms.time.value=h,this.flameBackMat.uniforms.speed.value=.8+u*1.4+c*.05,this.flameBackMat.uniforms.intensity.value=((c>=1?.3+c*.05:.18)+u*.4+this.kick*.25)*d}const x=c>=2||u>.3;if(this.flameCore.visible=x,x){const w=(.75+c*.05)*(1+u*.3);this.flameCore.position.set(e.x+f*.14,e.y-.05,e.z+p*.14),this.flameCore.rotation.y=o,this.flameCore.scale.set(1.5*w,2.4*w,1),this.flameCoreMat.uniforms.time.value=h*1.3+7,this.flameCoreMat.uniforms.speed.value=1.2+u,this.flameCoreMat.uniforms.intensity.value=(.05+c*.01+u*.1)*d}if(this.haloHolder.visible=c>=3,c>=3){this.haloHolder.position.set(e.x-f*.3,e.y+1.85,e.z-p*.3),this.haloHolder.rotation.y=o;const w=(.85+(c-3)*.1)*(1+Math.sin(h*2.4)*.04+u*.2);this.halo.scale.set(w*1.6,w*1.6,1),this.halo.rotation.z+=t*(.7+u*2),this.haloMat.opacity=(.55+this.kick*.3)*d}if(this.kimDan.visible=c>=4&&d>0,c>=4){const w=h*3.2,M=e.x+Math.cos(w)*1.05,_=e.y+1.15+Math.sin(w*2)*.25,b=e.z+Math.sin(w)*.8;this.kimDan.position.set(M,_,b),this.kimDan.material.opacity=d,Math.random()<.6&&this.vfx.sparks.emit(M,_,b,0,.2,0,c>=8?"#fff3b0":"#fde047",{size:.22,sizeEnd:0,life:.3,drag:0})}if(this.avatar.visible=c>=5&&d>0,c>=5){const w=this.hero;this.avatarMat.uniforms.map.value=w.material.uniforms.map.value,this.avatarMat.uniforms.uvRect.value.copy(w.uvRect),this.avatarMat.uniforms.flip.value=w.flip?1:0;const M=(c>=6?1.95:1.7)*(1+u*.12);this.avatar.scale.setScalar(M),this.avatar.position.set(e.x-n*.3-f*.6,e.y-.35,e.z-p*.6),this.avatar.rotation.y=o,this.avatarMat.uniforms.opacity.value=Math.min(.34,.18+(c-5)*.05+u*.1)*d*(.85+Math.sin(h*2)*.15)}if(this.rays.visible=c>=8&&d>0,c>=8){this.rays.position.set(e.x-f*.8,e.y+1.3,e.z-p*.8);const w=5.2*(1+Math.sin(h*1.5)*.05+u*.2);this.rays.scale.set(w,w,1),this.rays.material.rotation+=t*.25,this.rays.material.opacity=.55*d}const T=this.swordCount;for(let w=0;w<T;w++){const M=this.swords[w];M.group.visible=d>0;const _=h*(1.4+u*2.2)+w/T*Math.PI*2,b=1.1+(T>5?.25:0)+u*.35,L=e.x+Math.cos(_)*b,R=e.y+1.25+Math.sin(_*2+w)*.14,N=e.z+Math.sin(_)*b*.78;M.group.position.set(L,R,N),M.group.lookAt(e.x+Math.cos(_+.4)*b,R,e.z+Math.sin(_+.4)*b*.78)}const E=(c===0?0:3+c*2.4)*(a?.2:1)+u*26;for(this.moteAcc+=E*t;this.moteAcc>=1;){this.moteAcc-=1;const w=Math.random()*Math.PI*2,M=Tt(.2,.9);this.vfx.sparks.emit(e.x+Math.cos(w)*M,e.y+Tt(0,.6),e.z+Math.sin(w)*M*.7,Tt(-.2,.2),Tt(1.4,3.2)*(1+u),Tt(-.2,.2),Math.random()<.3?"#ffffff":this.color,{size:Tt(.12,.24),sizeEnd:0,life:Tt(.6,1),drag:.8})}if(u>.3&&Math.random()<u*.5&&this.vfx.converge(e,{count:2,radius:2.8,color:this.color,life:.42,height:1.1}),c>=7&&d>0&&(this.boltAcc+=t*(2.2+u*6),this.boltAcc>=1)){this.boltAcc=0;const w=Math.random()*Math.PI*2,M=new C(e.x+Math.cos(w)*.5,e.y+Tt(.6,2),e.z+Math.sin(w)*.4),_=new C(e.x+Math.cos(w)*Tt(1,1.8),e.y+Tt(0,2.4),e.z+Math.sin(w)*1.2);this.vfx.lightning({from:M,to:_,color:c>=8?"#fde047":"#67e8f9",duration:.12,width:.05,jag:.25,segments:6})}this.lightEnabled&&(this.light.position.set(e.x,e.y+1.2,e.z+.4),this.light.intensity=((c===0?0:2+c*1)+u*7+this.kick*4)*(a?.2:1))}dispose(){[this.ground,this.sigil,this.flameBack,this.flameCore,this.haloHolder,this.kimDan,this.avatar,this.rays,this.light].forEach(t=>this.scene.remove(t)),this.swords.forEach(t=>t.dispose()),[this.groundMat,this.sigilMat,this.flameBackMat,this.flameCoreMat,this.haloMat,this.kimDan.material,this.avatarMat,this.rays.material].forEach(t=>t.dispose())}}function m_(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=o;let h=0;for(let c=0;c<s.length;++c){const u=s[c];let d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(e){let c=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+c);c+=s[d].attributes.position.count}l.setIndex(u)}for(const c in r){const u=Hc(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(const c in a){const u=a[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[c].length;++v)f.push(a[c][v][d]);const p=Hc(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function Hc(s){let t,e,i,n=-1,r=0;for(let h=0;h<s.length;++h){const c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=c.isInterleavedBufferAttribute?gi:c.gpuType;if(n===-1&&(n=u),n!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}const a=new t(r),o=new Ke(a,e,i);let l=0;for(let h=0;h<s.length;++h){const c=s[h];if(c.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<e;p++){const v=c.getComponent(d,p);o.setComponent(d+u,p,v)}}else a.set(c.array,l);l+=c.count*e}return n!==void 0&&(o.gpuType=n),o}const g_=new Float64Array(1);new Int32Array(g_.buffer);const kt=He.width,Lo={act_1:{kind:"manor",sky:["#050a1f","#1a2b5c","#0b1530"],moon:"#fff1c1",moonDir:[.32,.36,-1],moonSize:.05,stars:1,fog:"#121d3a",fogDensity:.016,exposure:1.05,bloom:.85,hemi:["#8aa2ff","#2a1c24",1.1],key:["#c8d6ff",1.9],ground:"#6d7486",lane:"#8d93a3",wall:"#2c3854",stone:"#4c5468",wood:"#7a2630",roof:"#2a3a58",trim:"#d4a24c",window:"#ffc56b",lantern:"#ff5a3c",pine:"#1d4a3e",leaf:"#2f6b4a",blossom:"#e27aa3",mountain:["#16234d","#111d42","#0e1838"],mist:"#8fa6d8",accent:"#38bdf8",particles:{type:"fireflies",colors:["#bdf3ff","#ffe29a"]}},act_2:{kind:"fortress",sky:["#120a24","#7a3a2a","#24140e"],moon:"#ffb070",moonDir:[-.5,.12,-1],moonSize:.07,stars:.35,fog:"#3a2218",fogDensity:.018,exposure:1,bloom:.8,hemi:["#ffb68a","#2a1a12",1],key:["#ffc89a",2.1],ground:"#7a6a58",lane:"#8c7c68",wall:"#5a4c40",stone:"#6a5a4c",wood:"#5a3418",roof:"#3a2a22",trim:"#f59e0b",window:"#ffb35a",lantern:"#ff7a2a",pine:"#2a3a26",leaf:"#3a4a2a",banner:"#b91c1c",mountain:["#4a2a1a","#3a2014","#2a1810"],mist:"#c08a6a",accent:"#f59e0b",particles:{type:"embers",colors:["#ffb347","#ff7a2a"]}},act_3:{kind:"forest",sky:["#020910","#0c2a3a","#06141e"],moon:"#d8f6ff",moonDir:[.1,.45,-1],moonSize:.04,stars:.8,fog:"#0b2230",fogDensity:.028,exposure:1.1,bloom:.9,hemi:["#7fd8ff","#0f1a16",1],key:["#b8ecff",1.6],ground:"#4f5f58",lane:"#606e66",wall:"#26343a",stone:"#3e4a4a",wood:"#4a2e22",roof:"#1e3440",trim:"#22d3ee",window:"#9ff0ff",lantern:"#5ee7ff",pine:"#123a30",leaf:"#1d4a3a",mountain:["#0e2a36","#0a222c","#071a22"],mist:"#7ab8c8",accent:"#22d3ee",particles:{type:"fireflies",colors:["#7ff3ff","#c4fff0"]}},act_4:{kind:"altar",sky:["#0e0208","#4a0c1e","#1a0610"],moon:"#ff4a62",moonDir:[-.2,.4,-1],moonSize:.09,stars:.4,fog:"#2a0a14",fogDensity:.022,exposure:1,bloom:.95,hemi:["#ff7a8a","#1a0a0e",1],key:["#ff9aa8",1.7],ground:"#5c3c42",lane:"#6c484a",wall:"#3a1e24",stone:"#4a2e34",wood:"#3a1418",roof:"#3a0d18",trim:"#fb7185",window:"#ff6a7a",lantern:"#ff3a4a",pine:"#2a1a1e",leaf:"#3a1a22",mountain:["#36101c","#2a0a16","#1e0610"],mist:"#a04a5a",accent:"#fb7185",particles:{type:"embers",colors:["#ff4a5a","#ff9a6a"]}},act_5:{kind:"realm",sky:["#0a0520","#3a1d6e","#120a2a"],moon:"#e6d0ff",moonDir:[.4,.5,-1],moonSize:.12,stars:1,fog:"#1c1238",fogDensity:.014,exposure:1.1,bloom:1,hemi:["#c4a8ff","#1a1230",1.15],key:["#e0d0ff",1.8],ground:"#6a6488",lane:"#7e78a2",wall:"#3a3260",stone:"#5a5282",wood:"#4a3a7a",roof:"#2e2458",trim:"#a78bfa",window:"#d8c4ff",lantern:"#c084fc",pine:"#2a2a5a",leaf:"#4a3a8a",crystal:"#a78bfa",mountain:["#22164e","#1a1040","#140c30"],mist:"#a08ad8",accent:"#a78bfa",particles:{type:"motes",colors:["#d8c4ff","#a78bfa"]}},act_6:{kind:"fortress",sky:["#100604","#6a2410","#1e0c06"],moon:"#ff8a3c",moonDir:[.5,.15,-1],moonSize:.08,stars:.2,fog:"#2e140a",fogDensity:.02,exposure:1,bloom:.9,hemi:["#ff9a6a","#1e0e08",1],key:["#ffb07a",2],ground:"#6e5a4a",lane:"#806a56",wall:"#4e3e34",stone:"#5e4c40",wood:"#4a2a14",roof:"#3a2218",trim:"#fb923c",window:"#ff9a4a",lantern:"#ff6a1a",pine:"#2a2a1e",leaf:"#3a3a22",banner:"#f59e0b",mountain:["#40200e","#2e160a","#200e06"],mist:"#b0704a",accent:"#fb923c",particles:{type:"embers",colors:["#ffb347","#ff5a1a"]}},act_7:{kind:"realm",sky:["#0c2238","#4a7090","#1c2e40"],moon:"#fff4b0",moonDir:[.2,.6,-1],moonSize:.08,stars:.3,fog:"#2a4058",fogDensity:.012,exposure:1.15,bloom:1,hemi:["#fff2c0","#2a3040",1.3],key:["#fff0c8",2.3],ground:"#8c8c7e",lane:"#a29e8a",wall:"#5a6070",stone:"#7a7c80",wood:"#8a6a2a",roof:"#3a4a5a",trim:"#fde047",window:"#fff0a0",lantern:"#fde047",pine:"#2a4a40",leaf:"#3a6a50",crystal:"#fde047",mountain:["#2c4258","#24384f","#1e3048"],mist:"#d8e0f0",accent:"#fde047",particles:{type:"motes",colors:["#fff3b0","#fde047"]}},endless:{kind:"void",sky:["#01030a","#0a1636","#030614"],moon:"#9ad8ff",moonDir:[-.3,.5,-1],moonSize:.06,stars:1.2,fog:"#060c1e",fogDensity:.018,exposure:1.05,bloom:1,hemi:["#7ab8ff","#0a0e1a",1],key:["#a8d0ff",1.7],ground:"#3c4460",lane:"#4c5672",wall:"#1e2638",stone:"#2e364a",wood:"#2a3450",roof:"#1e2a44",trim:"#22d3ee",window:"#7ff3ff",lantern:"#22d3ee",pine:"#1a2a3a",leaf:"#1e3a4a",crystal:"#22d3ee",mountain:["#0e1a38","#0a1430","#060e24"],mist:"#4a6aa8",accent:"#22d3ee",particles:{type:"motes",colors:["#7ff3ff","#a5b4fc"]}}};function kh(s){return Lo[s==null?void 0:s.id]||Lo.act_1}function bn(s,t){return new ut(s).multiplyScalar(t)}function Hh(s,t,e,i,n,r=18){const a=s/2+i,o=t/2+i,l=Math.max(0,a-o),h=[],c=[],u=[];for(let f=0;f<=r;f++)for(let p=0;p<=r;p++){const v=p/r*2-1,g=f/r*2-1,m=v*a,x=g*o,T=Math.abs(x)/o,E=Math.max(0,Math.abs(m)-l)/o,w=Math.min(1,Math.max(E,T));let M=e*Math.pow(1-w,1.7);const _=Math.min(1,E)*Math.min(1,T);M+=n*Math.pow(_,3)+n*.22*Math.pow(w,6),h.push(m,M,x),c.push(m*.55,x*.55)}for(let f=0;f<r;f++)for(let p=0;p<r;p++){const v=f*(r+1)+p,g=v+1,m=v+r+1,x=m+1;u.push(v,m,g,g,m,x)}const d=new ye;return d.setAttribute("position",new te(h,3)),d.setAttribute("uv",new te(c,2)),d.setIndex(u),d.computeVertexNormals(),d}function __(s,t,e,i,n,r){const a=[],o=[],l=[],h=i()*10,c=new ut(n),u=new ut(r);for(let f=0;f<=e;f++){const p=f/e,v=-s/2+p*s,g=Math.sin(p*9+h)*.35+Math.sin(p*23+h*2)*.18+Math.sin(p*51+h)*.07,m=Math.pow(Math.abs(Math.sin(p*6.3+h*.7)),1.6),x=t*(.35+.4*m+.25*(g+.6));if(a.push(v,x,0,v,-6,0),o.push(c.r,c.g,c.b,u.r,u.g,u.b),f<e){const T=f*2;l.push(T,T+1,T+2,T+1,T+3,T+2)}}const d=new ye;return d.setAttribute("position",new te(a,3)),d.setAttribute("color",new te(o,3)),d.setIndex(l),d}class v_{constructor(){this.buckets=new Map,this.dummy=new Ze}add(t,e,i,n,r,{sx:a=1,sy:o=1,sz:l=1,rx:h=0,ry:c=0,rz:u=0,shadow:d=!0}={}){this.dummy.position.set(i,n,r),this.dummy.rotation.set(h,c,u),this.dummy.scale.set(a,o,l),this.dummy.updateMatrix();let f=t.index?t.toNonIndexed():t.clone();f.applyMatrix4(this.dummy.matrix),Object.keys(f.attributes).forEach(v=>{v!=="position"&&v!=="normal"&&v!=="uv"&&f.deleteAttribute(v)}),f.attributes.normal||f.computeVertexNormals(),f.attributes.uv||f.setAttribute("uv",new te(new Float32Array(f.attributes.position.count*2),2));const p=`${e.uuid}|${d?1:0}`;this.buckets.has(p)||this.buckets.set(p,{material:e,shadow:d,geos:[]}),this.buckets.get(p).geos.push(f)}build(t,e){const i=[];return this.buckets.forEach(({material:n,shadow:r,geos:a})=>{const o=m_(a,!1);if(a.forEach(h=>h.dispose()),!o)return;const l=new Ut(o,n);l.castShadow=e&&r,l.receiveShadow=e,t.add(l),i.push(l)}),this.buckets.clear(),i}}class x_{constructor(t){this.engine=t,this.scene=t.scene,this.root=null,this.platforms=[],this.animated=[],this.flames=[],this.glowPoints=[],this.disposables=[],this.style=Lo.act_1,this.time=0,this.emitAcc=0,this.skyMat=h_(),this.sky=new Ut(new Ls(400,32,18),this.skyMat),this.sky.renderOrder=-1e3,this.sky.frustumCulled=!1,this.scene.add(this.sky),this.hemi=new wd(16777215,2236962,1),this.scene.add(this.hemi),this.key=new Rd(16777215,2),this.key.shadow.camera.left=-18,this.key.shadow.camera.right=18,this.key.shadow.camera.top=14,this.key.shadow.camera.bottom=-10,this.key.shadow.camera.near=1,this.key.shadow.camera.far=60,this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.03,this.scene.add(this.key),this.scene.add(this.key.target),this.geo={box:new fn(1,1,1),cyl:new hn(1,1,1,12),cylLow:new hn(1,1,1,8),cone:new is(1,1,9),cone4:new is(1,1,4),sphere:new Ls(1,12,9),dodeca:new il(1,0),octa:new $r(1,0),plane:new ze(1,1),torus:new Kr(1,.05,8,48)},this.flameGeo=new ze(1,1),this.flameGeo.translate(0,.5,0)}lambert(t,e,i={}){const n=`L|${t}|${e}|${i.emissive?`#${i.emissive.getHexString()}`:""}`;if(!this.mats.has(n)){const r=new Fi({color:e,...i});this.mats.set(n,r),this.disposables.push(r)}return this.mats.get(n)}glowMat(t,e,i=2.2,n={}){const r=`G|${t}|${e}|${i}`;if(this.mats||(this.mats=new Map),!this.mats.has(r)){const a=new we({color:bn(e,i),...n});this.mats.set(r,a),this.disposables.push(a)}return this.mats.get(r)}build(t,e){this.dispose(),this.style=kh(t);const i=this.style;return this.quality=e,this.root=new Ve,this.scene.add(this.root),this.mats=new Map,this.batch=new v_,this.rnd=Is(t.number*7919+13),this.animated=[],this.flames=[],this.glowPoints=[],this.lightSpots=[],this.applyAtmosphere(i),this.buildGround(i),this.buildMountains(i),e.mist&&this.buildMist(i),i.kind==="manor"?this.buildManor(i):i.kind==="fortress"?this.buildFortress(i):i.kind==="forest"?this.buildForest(i):i.kind==="altar"?this.buildAltar(i):i.kind==="realm"?this.buildRealm(i):this.buildVoid(i),this.buildLedges(i),this.buildForeground(i),this.batch.build(this.root,e.shadows),this.buildGlowPoints(),this.buildLights(i,e),this.platforms=ws.map(n=>({minX:n.x-n.w/2,maxX:n.x+n.w/2,minZ:Ne.min,maxZ:Ne.max,top:n.top})),{platforms:this.platforms,style:i}}applyAtmosphere(t){const e=this.skyMat.uniforms;e.top.value.set(t.sky[0]),e.mid.value.set(t.sky[1]),e.bottom.value.set(t.sky[2]),e.moonColor.value.set(t.moon),e.moonDir.value.set(...t.moonDir).normalize(),e.moonSize.value=t.moonSize,e.starAmount.value=t.stars,this.scene.fog=new jo(t.fog,t.fogDensity),this.scene.background=new ut(t.fog),this.hemi.color.set(t.hemi[0]),this.hemi.groundColor.set(t.hemi[1]),this.hemi.intensity=t.hemi[2],this.key.color.set(t.key[0]),this.key.intensity=t.key[1],this.engine.setAtmosphere({exposure:t.exposure,bloom:t.bloom})}buildGround(t){const e=i_(),i=e.clone();i.repeat.set(55,27),i.needsUpdate=!0,this.disposables.push(i);const n=new Fi({color:t.ground,map:i});this.disposables.push(n);const r=new ze(220,110);r.rotateX(-Math.PI/2),this.disposables.push(r);const a=new Ut(r,n);a.position.set(kt/2,0,-20),a.receiveShadow=this.quality.shadows,this.root.add(a);const o=e.clone();o.repeat.set((kt+40)/3.2,9.6/3.2),o.needsUpdate=!0,this.disposables.push(o);const l=new Fi({color:t.lane,map:o,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});this.disposables.push(l);const h=new ze(kt+40,9.6);h.rotateX(-Math.PI/2),this.disposables.push(h);const c=new Ut(h,l);c.position.set(kt/2,.005,0),c.receiveShadow=this.quality.shadows,this.root.add(c);const u=this.lambert("curb",t.stone);if(this.batch.add(this.geo.box,u,kt/2,.12,He.zMax+.75,{sx:kt+40,sy:.24,sz:.5}),t.kind==="realm"||t.kind==="void"){const d=new we({map:Ih(),color:bn(t.accent,.55),transparent:!0,depthWrite:!1,blending:Me,fog:!0});this.disposables.push(d);const f=new Ut(new ze(1,1).rotateX(-Math.PI/2),d);this.disposables.push(f.geometry),f.scale.set(11,1,9),f.position.set(kt/2,.02,0),f.renderOrder=2,this.root.add(f),this.animated.push(p=>{f.rotation.y+=p*.05})}}buildMountains(t){const e=[{z:-70,h:20,color:t.mountain[0]},{z:-110,h:32,color:t.mountain[1]},{z:-165,h:48,color:t.mountain[2]}];t.kind==="void"&&(e.length=1),e.forEach((i,n)=>{const r=__(420,i.h,140,this.rnd,Vt(i.color,"#ffffff",.08),Vt(i.color,"#000000",.35)),a=new we({vertexColors:!0,fog:!0});this.disposables.push(r,a);const o=new Ut(r,a);o.position.set(kt/2+(n-1)*20,0,i.z),this.root.add(o)})}buildMist(t){const e=[{z:-7.5,y:1.2,w:140,h:5,opacity:.22,speed:.012},{z:-24,y:3,w:220,h:12,opacity:.3,speed:.008},{z:-55,y:6,w:320,h:24,opacity:.4,speed:.005}];t.kind==="forest"&&e.forEach(i=>{i.opacity*=1.5}),e.forEach(i=>{const n=l_();n.uniforms.color.value.set(t.mist),n.uniforms.opacity.value=i.opacity,n.uniforms.speed.value=i.speed,n.uniforms.scale.value.set(i.w/40,i.h/12);const r=new ze(i.w,i.h);this.disposables.push(n,r);const a=new Ut(r,n);a.position.set(kt/2,i.y,i.z),a.renderOrder=3,this.root.add(a),this.animated.push((o,l)=>{n.uniforms.time.value=l})})}addRoof(t,e,i,n,r,a,o,{overhang:l=.45,upturn:h=.35,ry:c=0,trim:u=null}={}){const d=Hh(n,r,a,l,h),f=Nh(),p=this.mats.get(`roof|${o}`)||(()=>{const m=new Fi({color:o,map:f,side:Re});return this.mats.set(`roof|${o}`,m),this.disposables.push(m),m})();this.batch.add(d,p,t,e,i,{ry:c}),d.dispose();const v=Math.max(.4,n-r+.6),g=this.lambert("ridge",Vt(o,"#000000",.35));if(this.batch.add(this.geo.box,g,t,e+a+.06,i,{sx:v,sy:.2,sz:.22,ry:c}),u){const m=this.lambert("orn",u);[-1,1].forEach(x=>{const T=Math.cos(c)*x*v/2,E=-Math.sin(c)*x*v/2;this.batch.add(this.geo.cone,m,t+T,e+a+.32,i+E,{sx:.12,sy:.45,sz:.12,rz:-x*.5})})}}addLantern(t,e,i,n,r=1){const a=this.glowMat("lanternBody",n,2.4),o=this.lambert("lanternCap","#2a1a14");this.batch.add(this.geo.cylLow,o,t,e+.42*r,i,{sx:.012,sy:.5*r,sz:.012,shadow:!1}),this.batch.add(this.geo.sphere,a,t,e,i,{sx:.22*r,sy:.28*r,sz:.22*r,shadow:!1}),this.batch.add(this.geo.cylLow,o,t,e+.27*r,i,{sx:.13*r,sy:.06*r,sz:.13*r,shadow:!1}),this.batch.add(this.geo.cylLow,o,t,e-.27*r,i,{sx:.11*r,sy:.06*r,sz:.11*r,shadow:!1}),this.glowPoints.push({x:t,y:e,z:i,color:n,size:1.8*r}),this.lightSpots.push({x:t,y:e,z:i,color:n})}addStoneLantern(t,e,i){const n=this.lambert("stone",i.stone),r=this.lambert("lamp",i.stone,{emissive:new ut(i.window),emissiveIntensity:.75});this.batch.add(this.geo.box,n,t,.12,e,{sx:.6,sy:.24,sz:.6}),this.batch.add(this.geo.box,n,t,.55,e,{sx:.2,sy:.65,sz:.2}),this.batch.add(this.geo.box,r,t,1.05,e,{sx:.42,sy:.34,sz:.42}),this.batch.add(this.geo.cone4,n,t,1.42,e,{sx:.48,sy:.4,sz:.48,ry:Math.PI/4}),this.glowPoints.push({x:t,y:1.05,z:e,color:i.window,size:.9})}addHall(t,e,i,n,r=1){const a=5.2*i,o=3.4*i,l=2.5*i,h=this.lambert("stone",n.stone),c=this.lambert("wall",n.wall),u=this.lambert("wood",n.wood);this.batch.add(this.geo.box,h,t,.22,e,{sx:a+.9,sy:.44,sz:o+.9}),this.batch.add(this.geo.box,c,t,.44+l/2,e,{sx:a,sy:l,sz:o});const d=4;for(let v=0;v<d;v++){const g=t-a/2+v/(d-1)*a;this.batch.add(this.geo.cyl,u,g,.44+l/2,e+o/2+.12,{sx:.14*i,sy:l,sz:.14*i})}const f=this.windowMat(n);[-.3,.3].forEach(v=>{this.batch.add(this.geo.plane,f,t+v*a,.44+l*.55,e+o/2+.02,{sx:.95*i,sy:1.05*i,shadow:!1})}),this.batch.add(this.geo.plane,this.lambert("door","#120a08"),t,.44+l*.38,e+o/2+.015,{sx:.9*i,sy:l*.72,shadow:!1}),this.batch.add(this.geo.box,u,t,.44+l,e,{sx:a+.3,sy:.18,sz:o+.3});const p=.44+l+.08;if(this.addRoof(t,p,e,a,o,1.45*i,n.roof,{overhang:.6*i,upturn:.42*i,trim:n.trim}),r>1){const v=a*.62,g=o*.62,m=l*.55,x=p+.75*i;this.batch.add(this.geo.box,c,t,x+m/2,e,{sx:v,sy:m,sz:g}),this.batch.add(this.geo.plane,f,t,x+m*.5,e+g/2+.02,{sx:.9*i,sy:.7*i,shadow:!1}),this.addRoof(t,x+m+.05,e,v,g,1.1*i,n.roof,{overhang:.5*i,upturn:.36*i,trim:n.trim})}[-1,1].forEach(v=>this.addLantern(t+v*(a/2+.25),.44+l-.35,e+o/2+.75,n.lantern,i))}addPagoda(t,e,i,n,r=5){const a=this.lambert("stone",n.stone),o=this.lambert("wall",n.wall),l=this.windowMat(n);let h=0;this.batch.add(this.geo.box,a,t,.4*i,e,{sx:5*i,sy:.8*i,sz:5*i}),h=.8*i;for(let c=0;c<r;c++){const u=1-c*.13,d=3.6*i*u,f=1.9*i*u;this.batch.add(this.geo.box,o,t,h+f/2,e,{sx:d,sy:f,sz:d}),this.batch.add(this.geo.plane,l,t,h+f*.5,e+d/2+.02,{sx:d*.3,sy:f*.45,shadow:!1}),h+=f,this.addRoof(t,h,e,d,d,.9*i*u,n.roof,{overhang:.75*i*u,upturn:.45*i*u}),h+=.55*i*u}this.batch.add(this.geo.cone,this.glowMat("spire",n.trim,1.6),t,h+.9*i,e,{sx:.18*i,sy:2*i,sz:.18*i})}windowMat(t){const e=`win|${t.window}`;if(!this.mats.has(e)){const i=new we({map:n_(),color:bn(t.window,2),transparent:!0,alphaTest:.2,side:Re});this.mats.set(e,i),this.disposables.push(i)}return this.mats.get(e)}addPine(t,e,i,n){const r=this.lambert("trunk","#3a2418"),a=this.lambert("pineA",n.pine),o=this.lambert("pineB",Vt(n.pine,"#ffffff",.08));this.batch.add(this.geo.cylLow,r,t,1.1*i,e,{sx:.16*i,sy:2.2*i,sz:.16*i}),[[1.6,1.5,2.1],[2.6,1.15,1.8],[3.5,.8,1.5]].forEach(([l,h,c],u)=>{this.batch.add(this.geo.cone,u%2?o:a,t,l*i,e,{sx:h*i,sy:c*i,sz:h*i,ry:this.rnd()*3})})}addBamboo(t,e,i){const n=this.lambert("bamboo",Vt(i.leaf,"#9ab87a",.4)),r=this.lambert("bambooLeaf",i.leaf),a=4+Math.floor(this.rnd()*3);for(let o=0;o<a;o++){const l=t+(this.rnd()-.5)*1.2,h=e+(this.rnd()-.5)*.8,c=4+this.rnd()*2.5,u=(this.rnd()-.5)*.14;this.batch.add(this.geo.cylLow,n,l,c/2,h,{sx:.055,sy:c,sz:.055,rz:u});for(let d=0;d<3;d++)this.batch.add(this.geo.dodeca,r,l-u*c*.5+(this.rnd()-.5)*.6,c*(.75+d*.1),h+(this.rnd()-.5)*.4,{sx:.45,sy:.18,sz:.3,ry:this.rnd()*3,shadow:!1})}}addBlossomTree(t,e,i){const n=this.lambert("bark","#3a2220"),r=this.lambert("blossom",Vt(i.blossom||"#e27aa3","#3a1a2a",.25),{emissive:new ut(i.blossom||"#e27aa3"),emissiveIntensity:.08});this.batch.add(this.geo.cylLow,n,t,1,e,{sx:.18,sy:2,sz:.18,rz:.08}),this.batch.add(this.geo.cylLow,n,t+.45,2.2,e,{sx:.1,sy:1.3,sz:.1,rz:-.6}),this.batch.add(this.geo.cylLow,n,t-.4,2.3,e,{sx:.09,sy:1.1,sz:.09,rz:.7});for(let a=0;a<9;a++){const o=a/9*Math.PI*2,l=.55+this.rnd()*.5;this.batch.add(this.geo.dodeca,r,t+Math.cos(o)*l,2.6+this.rnd()*.9,e+Math.sin(o)*l*.55,{sx:.45+this.rnd()*.15,sy:.32,sz:.4,ry:this.rnd()*3})}this.petalSpots=this.petalSpots||[],this.petalSpots.push({x:t,z:e})}addRock(t,e,i,n){this.batch.add(this.geo.dodeca,this.lambert("rock",Vt(n.stone,"#000000",.15)),t,.3*i,e,{sx:i,sy:.65*i,sz:.85*i,ry:this.rnd()*6,rx:this.rnd()*.4})}addCrystal(t,e,i,n){const r=n.crystal||n.accent,a=this.lambert("crystal",r,{emissive:new ut(r),emissiveIntensity:.9});for(let o=0;o<4;o++){const l=o/4*Math.PI*2+this.rnd();this.batch.add(this.geo.octa,a,t+Math.cos(l)*.35*i,.7*i,e+Math.sin(l)*.25*i,{sx:.28*i,sy:(1+this.rnd())*i,sz:.28*i,rz:Math.cos(l)*.35,rx:Math.sin(l)*.3})}this.glowPoints.push({x:t,y:1*i,z:e,color:r,size:2.2*i})}runeMat(t){const e=`rune|${t.accent}`;if(!this.mats.has(e)){const i=new we({map:s_(),color:bn(t.accent,2.2),transparent:!0,depthWrite:!1,blending:Me});this.mats.set(e,i),this.disposables.push(i)}return this.mats.get(e)}addRunePillar(t,e,i,n){const r=this.lambert("stone",n.stone);this.batch.add(this.geo.box,r,t,i/2,e,{sx:.75,sy:i,sz:.75}),this.batch.add(this.geo.box,r,t,i+.15,e,{sx:1,sy:.3,sz:1}),this.batch.add(this.geo.plane,this.runeMat(n),t,i*.5,e+.385,{sx:.42,sy:i*.82,shadow:!1}),this.glowPoints.push({x:t,y:i+.6,z:e,color:n.accent,size:1.6})}addBrazier(t,e,i,n,r,a=1){const o=this.lambert("iron","#2a2422");this.batch.add(this.geo.cylLow,o,t,e+.45*a,i,{sx:.08*a,sy:.9*a,sz:.08*a}),this.batch.add(this.geo.cyl,o,t,e+.95*a,i,{sx:.42*a,sy:.22*a,sz:.42*a});const l=Vr();l.uniforms.color.value.copy(bn(n,1)),l.uniforms.core.value.copy(bn("#fff2c4",1)),l.uniforms.intensity.value=1.1,l.uniforms.speed.value=1.4,this.disposables.push(l);const h=new Ut(this.flameGeo,l);h.position.set(t,e+.98*a,i),h.scale.set(1*a,1.5*a,1),h.renderOrder=8,this.root.add(h),this.flames.push({mesh:h,mat:l,x:t,y:e+1.4*a,z:i,color:n,phase:this.rnd()*10}),this.glowPoints.push({x:t,y:e+1.35*a,z:i,color:n,size:2.6*a}),this.lightSpots.push({x:t,y:e+1.4*a,z:i,color:n})}addBanner(t,e,i,n){const r=`banner|${n}`;if(!this.mats.has(r)){const l=c_(n);this.mats.set(r,l),this.disposables.push(l),this.animated.push((h,c)=>{l.uniforms.time.value=c})}const a=this.lambert("pole","#3a2a1a");this.batch.add(this.geo.cylLow,a,t,e+1.6,i,{sx:.05,sy:3.2,sz:.05});const o=new ze(1.1,2.4,6,10);o.translate(.55,0,0),this.batch.add(o,this.mats.get(r),t+.05,e+1.85,i,{shadow:!1}),o.dispose()}addFloatingIsland(t,e,i,n,r){const a=new Ve,o=this.lambert("islandRock",Vt(r.stone,"#000000",.25)),l=this.lambert("islandTop",r.lane),h=new Ut(this.geo.cone,o);h.scale.set(3.2*n,4.2*n,3.2*n),h.rotation.x=Math.PI,h.position.y=-2.1*n;const c=new Ut(this.geo.cyl,l);c.scale.set(3.3*n,.5*n,3.3*n),a.add(h,c);const u=this.glowMat("islandRing",r.accent,1.8),d=new Ut(this.geo.torus,u);d.scale.set(3.6*n,3.6*n,3.6*n),d.rotation.x=Math.PI/2,d.position.y=-.3*n,a.add(d);const f=this.lambert("crystal",r.crystal||r.accent,{emissive:new ut(r.crystal||r.accent),emissiveIntensity:.9}),p=new Ut(this.geo.octa,f);p.scale.set(.5*n,1.6*n,.5*n),p.position.y=1.4*n,a.add(p),a.position.set(t,e,i),this.root.add(a);const v=this.rnd()*6;this.animated.push((g,m)=>{a.position.y=e+Math.sin(m*.5+v)*.6,a.rotation.y+=g*.03,p.rotation.y+=g*.6})}buildManor(t){const e=this.lambert("wall",t.wall),i=this.lambert("stone",t.stone),n=this.lambert("wood",t.wood);for(let r=-18;r<kt+18;r+=6)this.batch.add(this.geo.box,e,r+3,1.4,-5.6,{sx:6,sy:2.8,sz:.6}),this.batch.add(this.geo.box,i,r+3,.2,-5.6,{sx:6.05,sy:.4,sz:.75}),this.batch.add(this.geo.box,n,r,1.5,-5.25,{sx:.4,sy:3,sz:.4}),this.addRoof(r+3,2.85,-5.6,6.1,.9,.42,t.roof,{overhang:.3,upturn:.12}),this.addLantern(r+3,2.25,-5.05,t.lantern,.8);for(let r=-14,a=0;r<kt+16;r+=9.5+this.rnd()*2,a++)this.addHall(r,-11-this.rnd()*3,.95+this.rnd()*.3,t,a%3===1?2:1),this.rnd()<.8&&this.addPine(r+4.6,-8-this.rnd()*1.5,.9+this.rnd()*.4,t);this.addPagoda(kt*.3,-32,1.6,t,5),this.addPagoda(kt*.8,-40,1.9,t,6);for(let r=-10;r<kt+10;r+=6+this.rnd()*4)this.addBamboo(r,-19-this.rnd()*4,t);[15,34.3].forEach(r=>this.addBlossomTree(r,-4.75,t)),[24.4,43.5].forEach(r=>this.addStoneLantern(r,-4.6,t))}buildFortress(t){const e=this.lambert("wall",t.wall),i=this.lambert("stone",t.stone);for(let n=-18;n<kt+18;n+=6){this.batch.add(this.geo.box,e,n+3,2.3,-6.2,{sx:6,sy:4.6,sz:1.6}),this.batch.add(this.geo.box,i,n+3,.25,-5.5,{sx:6.05,sy:.5,sz:.4});for(let r=0;r<4;r++)this.batch.add(this.geo.box,i,n+.75+r*1.5,4.9,-5.55,{sx:.75,sy:.7,sz:.35})}for(let n=-6;n<kt+10;n+=14)this.batch.add(this.geo.box,e,n,3.8,-7.2,{sx:3.4,sy:7.6,sz:3.4}),this.addRoof(n,7.6,-7.2,3.6,3.6,1.6,t.roof,{overhang:.6,upturn:.35,trim:t.trim}),this.batch.add(this.geo.plane,this.windowMat(t),n,5.8,-5.48,{sx:.7,sy:.9,shadow:!1});for(let n=2;n<kt;n+=7)this.addBanner(n,4.6,-5.45,t.banner||t.accent);for(let n=4.5;n<kt;n+=11)this.addBrazier(n,0,-4.75,t.lantern,t);for(let n=-14,r=0;n<kt+16;n+=12+this.rnd()*3,r++)this.addHall(n,-16-this.rnd()*4,1.1,t,r%2?2:1);for(let n=0;n<18;n++)this.addPine(-20+this.rnd()*(kt+40),-24-this.rnd()*10,1.2+this.rnd()*.6,t)}buildForest(t){for(let e=0;e<70;e++){const i=-20+this.rnd()*(kt+40),n=-6.2-this.rnd()*26;this.addPine(i,n,1+this.rnd()*1.1,t)}for(let e=-10,i=0;e<kt+10;e+=16+this.rnd()*6,i++)this.addHall(e,-9.5-this.rnd()*2,.85,t,1);for(let e=0;e<16;e++)this.addRock(-10+this.rnd()*(kt+20),-5-this.rnd()*5,.5+this.rnd()*.9,t);[15,24.4,34.3,43.5].forEach(e=>this.addStoneLantern(e,-4.6,t))}buildAltar(t){const e=this.lambert("wall",t.wall);for(let n=-18;n<kt+18;n+=6){if(this.rnd()<.25)continue;const r=1.8+this.rnd()*1.6;this.batch.add(this.geo.box,e,n+3,r/2,-6,{sx:5.2,sy:r,sz:.8,rz:(this.rnd()-.5)*.06})}for(let n=1;n<kt;n+=8)this.addRunePillar(n,-5,4.2+this.rnd()*1.6,t);for(let n=5;n<kt;n+=13)this.addBrazier(n,0,-4.7,t.lantern,t);for(let n=-12,r=0;n<kt+16;n+=11+this.rnd()*3,r++)this.addHall(n,-13-this.rnd()*4,1.05,t,r%2?2:1);this.addPagoda(kt*.55,-36,2,t,7);const i=new we({map:Ii(),color:bn("#b0102a",1.6),transparent:!0,depthWrite:!1,blending:Me});this.disposables.push(i);for(let n=0;n<7;n++){const r=new Ut(this.geo.plane,i);r.rotation.x=-Math.PI/2;const a=1.5+this.rnd()*2;r.scale.set(a,a*.7,1),r.position.set(this.rnd()*kt,.02,-3.5+this.rnd()*7.5),r.renderOrder=2,this.root.add(r)}}buildRealm(t){for(let e=2;e<kt;e+=9)this.addCrystal(e+this.rnd()*3,-5.2-this.rnd()*1.5,1.2+this.rnd()*.6,t);for(let e=0;e<kt;e+=12)this.addRunePillar(e+4,-6.5,5.5,t);for(let e=0;e<6;e++)this.addFloatingIsland(-10+this.rnd()*(kt+20),7+this.rnd()*9,-22-this.rnd()*34,.9+this.rnd()*.8,t);for(let e=-12;e<kt+16;e+=15)this.addHall(e,-14-this.rnd()*5,1,t,2);this.addPagoda(kt*.45,-45,2.2,t,7)}buildVoid(t){for(let e=0;e<kt;e+=7)this.addRunePillar(e+2,-5.6-this.rnd()*2,3.5+this.rnd()*3,t);for(let e=0;e<9;e++)this.addFloatingIsland(-12+this.rnd()*(kt+24),4+this.rnd()*12,-16-this.rnd()*40,.6+this.rnd()*.9,t);for(let e=0;e<10;e++)this.addCrystal(-5+this.rnd()*(kt+10),-8-this.rnd()*8,1+this.rnd(),t)}buildLedges(t){const e=Ne.max-Ne.min,i=(Ne.max+Ne.min)/2,n=t.kind==="forest"?Vt(t.stone,"#000000",.1):t.kind==="realm"||t.kind==="void"?t.stone:t.wall,r=this.lambert("ledgeBody",n),a=this.lambert("ledgeDeck",t.kind==="manor"||t.kind==="fortress"?Vt(t.wood,"#c8a070",.35):t.lane),o=this.lambert("wood",t.wood),l=this.glowMat("ledgeEdge",t.accent,1.5);ws.forEach(h=>{const c=h.top-.28;if(this.batch.add(this.geo.box,r,h.x,c/2,i,{sx:h.w-.2,sy:c,sz:e-.15}),this.batch.add(this.geo.box,a,h.x,h.top-.14,i,{sx:h.w+.3,sy:.28,sz:e+.3}),this.batch.add(this.geo.box,l,h.x,h.top-.02,Ne.max+.16,{sx:h.w+.3,sy:.04,sz:.04,shadow:!1}),[-1,1].forEach(u=>{[Ne.min,Ne.max].forEach(d=>{this.batch.add(this.geo.box,o,h.x+u*(h.w/2),c/2,d,{sx:.3,sy:c,sz:.3})})}),t.kind==="manor"||t.kind==="fortress"||t.kind==="forest"){const u=this.windowMat(t),d=h.top>5?2:1;for(let f=0;f<d;f++)[-.25,.25].forEach(p=>{this.batch.add(this.geo.plane,u,h.x+p*h.w,1.2+f*2.2,Ne.max+.01,{sx:.9,sy:1,shadow:!1})});this.batch.add(this.geo.box,o,h.x,h.top+.45,Ne.min+.05,{sx:h.w+.3,sy:.08,sz:.08}),[-1,1].forEach(f=>{this.batch.add(this.geo.box,o,h.x+f*(h.w/2+.1),h.top+.45,i,{sx:.08,sy:.08,sz:e}),this.batch.add(this.geo.box,o,h.x+f*(h.w/2+.1),h.top+.25,Ne.min+.05,{sx:.08,sy:.5,sz:.08})}),this.addLantern(h.x-h.w/2+.2,h.top-.6,Ne.max+.35,t.lantern,.75),this.addLantern(h.x+h.w/2-.2,h.top-.6,Ne.max+.35,t.lantern,.75)}else this.batch.add(this.geo.plane,this.runeMat(t),h.x,c*.5,Ne.max+.01,{sx:.5,sy:c*.8,shadow:!1}),t.kind!=="altar"&&this.addCrystal(h.x+h.w/2-.6,Ne.min+.6,.55,t)})}buildForeground(t){const e=this.lambert("bush",Vt(t.leaf,"#000000",.25));for(let i=-6;i<kt+8;i+=5+this.rnd()*6){const n=6.2+this.rnd()*2.2;this.rnd()<.55?this.batch.add(this.geo.dodeca,e,i,.35,n,{sx:.9+this.rnd()*.6,sy:.45+this.rnd()*.3,sz:.7,ry:this.rnd()*6}):this.addRock(i,n,.5+this.rnd()*.5,t)}if(t.kind==="manor")for(let i=5;i<kt;i+=16)this.addStoneLantern(i,5.3,t)}buildGlowPoints(){const t=this.glowPoints.filter(h=>h.x>-60);if(t.length===0)return;const e=new Float32Array(t.length*3),i=new Float32Array(t.length*4),n=new Float32Array(t.length),r=new ut;t.forEach((h,c)=>{e.set([h.x,h.y,h.z],c*3),r.set(h.color),i.set([r.r,r.g,r.b,.4],c*4),n[c]=h.size});const a=new ye;a.setAttribute("position",new Ke(e,3)),a.setAttribute("pcolor",new Ke(i,4)),a.setAttribute("size",new Ke(n,1));const o=zh(Ii(),{additive:!0});o.uniforms.scale.value=this.engine.pointScale,this.glowMaterial=o,this.disposables.push(a,o);const l=new uh(a,o);l.renderOrder=5,l.frustumCulled=!1,this.root.add(l),this.animated.push((h,c)=>{o.uniforms.boost.value=1.2+Math.sin(c*3.1)*.1+Math.sin(c*7.3)*.05,o.uniforms.scale.value=this.engine.pointScale})}buildLights(t,e){const i=Math.max(0,e.maxLights-1);this.key.castShadow=e.shadows,e.shadows&&(this.key.shadow.mapSize.set(e.shadowSize,e.shadowSize),this.key.shadow.map&&(this.key.shadow.map.dispose(),this.key.shadow.map=null));const n=this.lightSpots.filter(r=>r.z>-7.5&&r.x>-2&&r.x<kt+2);for(let r=0;r<i&&n.length>0;r++){const a=kt*(r+.5)/i;let o=null,l=1/0;if(n.forEach(u=>{const d=Math.abs(u.x-a);d<l&&(l=d,o=u)}),!o)break;n.splice(n.indexOf(o),1);const h=new Mh(o.color,10,11,2);h.position.set(o.x,o.y,o.z+.4),this.root.add(h);const c=this.rnd()*10;this.animated.push((u,d)=>{h.intensity=10+Math.sin(d*6+c)*1.2+Math.sin(d*13+c)*.6})}}update(t,e,i,n){this.time+=t;const r=this.time;this.sky.position.copy(i.position),this.skyMat.uniforms.time.value=r,this.key.position.set(e.x-9,e.y+16,e.z+11),this.key.target.position.set(e.x,e.y,e.z),this.animated.forEach(a=>a(t,r)),this.flames.forEach(a=>{a.mesh.rotation.y=Math.atan2(i.position.x-a.x,i.position.z-a.z),a.mat.uniforms.time.value=r+a.phase,n&&Math.random()<.18*n.scale&&n.sparks.emit(a.x+(Math.random()-.5)*.3,a.y,a.z,(Math.random()-.5)*.6,1.5+Math.random()*1.5,(Math.random()-.5)*.4,a.color,{size:.14,sizeEnd:0,life:.9,drag:.6})}),n&&this.emitAmbient(t,e,n)}emitAmbient(t,e,i){const n=this.style.particles,r=(n.type==="embers"?26:n.type==="motes"?18:10)*i.scale;for(this.emitAcc+=r*t;this.emitAcc>=1;){this.emitAcc-=1;const a=n.colors[Math.floor(Math.random()*n.colors.length)],o=e.x+(Math.random()-.5)*30,l=-7+Math.random()*13;n.type==="embers"?i.sparks.emit(o,Math.random()*1.5,l,(Math.random()-.3)*.8,.8+Math.random()*1.6,(Math.random()-.5)*.4,a,{size:.1+Math.random()*.08,sizeEnd:0,life:3+Math.random()*2,drag:.15,swirl:(Math.random()-.5)*.8}):n.type==="motes"?i.sparks.emit(o,.3+Math.random()*5,l,(Math.random()-.5)*.3,.2+Math.random()*.5,(Math.random()-.5)*.3,a,{size:.12+Math.random()*.14,sizeEnd:.02,life:4+Math.random()*3,drag:.1}):i.sparks.emit(o,.4+Math.random()*3.5,l,(Math.random()-.5)*.5,(Math.random()-.5)*.3,(Math.random()-.5)*.5,a,{size:.13+Math.random()*.08,sizeEnd:.05,life:3+Math.random()*3,drag:.05,swirl:(Math.random()-.5)*1.2})}if(this.petalSpots&&Math.random()<.6*t*10*i.scale){const a=this.petalSpots[Math.floor(Math.random()*this.petalSpots.length)];i.smoke.emit(a.x+(Math.random()-.5)*2,3+Math.random(),a.z+Math.random(),.4+Math.random()*.5,-.4,Math.random()*.6,this.style.blossom,{alpha:.9,size:.12,sizeEnd:.1,life:4,drag:.2,swirl:1.2})}}dispose(){this.root&&(this.scene.remove(this.root),this.root.traverse(t=>{t.isMesh&&t.geometry&&!Object.values(this.geo).includes(t.geometry)&&t.geometry!==this.flameGeo&&t.geometry.dispose()})),this.disposables.forEach(t=>t.dispose&&t.dispose()),this.disposables=[],this.root=null,this.petalSpots=null,this.animated=[],this.flames=[]}}class M_{constructor(t){this.camera=t,this.target=new C,this.pos=new C,this.look=new C,this.trauma=0,this.time=0,this.zoom=1,this.lookAhead=0,this.cine=null,this.snapNext=!0,this.baseFov=t.fov}addTrauma(t){this.trauma=ie(this.trauma+t,0,1)}shake(t){this.addTrauma(ie(t*55,.05,.75))}offsetFor(t){const e=ie(13.2*Math.pow(1.6/Math.max(.4,t),.6),11.5,24);return{dist:e,height:e*.43}}snap(){this.snapNext=!0}playIntro(t=1.5){this.cine={type:"intro",t:0,duration:t}}playDive(t,e=.7){this.cine={type:"dive",t:0,duration:e,point:t.clone(),from:this.camera.position.clone()}}focus(t,e=1.4,i=.75){this.cine={type:"focus",t:0,duration:e,point:t.clone(),zoom:i}}update(t,e,i,{aspect:n=1.6,crowd:r=0,boss:a=!1,dramatic:o=0}={}){this.time+=t;const{dist:l,height:h}=this.offsetFor(n);this.lookAhead=ne(this.lookAhead,i*1.5,2.5,t);const c=e.x+this.lookAhead,u=e.y*.6+1.35,d=e.z*.7,f=1+ie(r*.025,0,.18)+(a?.08:0)-o*.18;this.zoom=ne(this.zoom,f,2,t),this.snapNext?this.target.set(c,u,d):(this.target.x=ne(this.target.x,c,6,t),this.target.y=ne(this.target.y,u,4,t),this.target.z=ne(this.target.z,d,4.5,t));const p=new C(this.target.x,this.target.y+h*this.zoom,this.target.z+l*this.zoom);let v=this.target.clone();if(this.cine){const M=this.cine;M.t+=t;const _=ie(M.t/M.duration,0,1);if(M.type==="intro"){const b=Ic(_);p.y+=(1-b)*11,p.z+=(1-b)*9,p.x-=(1-b)*4}else if(M.type==="dive"){const b=Ic(_);p.lerpVectors(M.from,new C(M.point.x,M.point.y+.4,M.point.z+1.6),b),v=new C().lerpVectors(this.target,M.point,b)}else if(M.type==="focus"){const b=_<.25?pi(_/.25):_>.75?1-pi((_-.75)/.25):1,L=new C(M.point.x,M.point.y+1.2,M.point.z),R=new C(L.x,L.y+h*M.zoom*.8,L.z+l*M.zoom);p.lerp(R,b),v.lerp(L,b)}_>=1&&(this.cine=null)}if(this.snapNext)this.pos.copy(p),this.look.copy(v),this.snapNext=!1;else{const M=this.cine&&this.cine.type==="dive"?20:5.5;this.pos.x=ne(this.pos.x,p.x,M,t),this.pos.y=ne(this.pos.y,p.y,M*.8,t),this.pos.z=ne(this.pos.z,p.z,M*.8,t),this.look.x=ne(this.look.x,v.x,M*1.2,t),this.look.y=ne(this.look.y,v.y,M,t),this.look.z=ne(this.look.z,v.z,M,t)}const g=this.trauma*this.trauma,m=this.time*32,x=(Math.sin(m*1.1)+Math.sin(m*2.3+1.7)*.5)*.35*g,T=(Math.sin(m*1.3+3.1)+Math.sin(m*2.9)*.5)*.3*g,E=Math.sin(m*.9+.5)*.035*g;this.trauma=Math.max(0,this.trauma-t*1.8),this.camera.position.set(this.pos.x+x,this.pos.y+T,this.pos.z),this.camera.up.set(Math.sin(E),Math.cos(E),0),this.camera.lookAt(this.look.x+x*.3,this.look.y+T*.3,this.look.z);const w=this.baseFov*(1-o*.06);this.camera.fov=ne(this.camera.fov,w,4,t),this.camera.updateProjectionMatrix()}}const sn=new C;function ge(s,t,e,i){const n=document.createElement(s);return t&&(n.className=t),i!==void 0&&(n.textContent=i),e&&e.appendChild(n),n}class y_{constructor(t,e){this.engine=e,this.root=ge("div","g3d-overlay"),t.insertBefore(this.root,t.querySelector("#touch-controls")),this.barsLayer=ge("div","g3d-layer",this.root),this.textLayer=ge("div","g3d-layer",this.root),this.prompt=ge("div","g3d-prompt hidden",this.root),this.vignette=ge("div","g3d-vignette",this.root),this.flashEl=ge("div","g3d-flash",this.root),this.title=ge("div","g3d-title",this.root),this.boss=ge("div","g3d-boss",this.root),this.curtain=ge("div","g3d-curtain",this.root),this.curtain.style.opacity="1",this.covered=!0,this.texts=[],this.toolbar=ge("div","g3d-toolbar",t)}addToolbarButton(t,e,i){const n=ge("button","g3d-tool-btn",this.toolbar,t);return n.title=e,n.addEventListener("click",r=>{r.stopPropagation(),i(n)}),n}project(t,e){return sn.copy(t).project(this.engine.camera),e.visible=sn.z<1&&sn.x>-1.3&&sn.x<1.3&&sn.y>-1.3&&sn.y<1.3,e.x=(sn.x+1)/2*this.engine.width,e.y=(1-sn.y)/2*this.engine.height,e}addText(t,e,i="#ffffff",n=13,{crit:r=!1,life:a=.9,rise:o=42}={}){this.texts.length>60&&this.texts.shift().el.remove();const l=ge("div",`g3d-text${r?" crit":""}`,this.textLayer,e);l.style.color=i,l.style.fontSize=`${n}px`,this.texts.push({el:l,pos:t.clone(),t:0,life:a,rise:o,crit:r,jitter:(Math.random()-.5)*14})}createBar({width:t=40,color:e="#ef4444",boss:i=!1}){const n=ge("div",`g3d-bar${i?" boss":""}`,this.barsLayer);n.style.width=`${t}px`;const r=ge("div","g3d-bar-lag",n),a=ge("div","g3d-bar-fill",n);a.style.background=e;let o=1,l=1;return{setRatio(h){o=Math.max(0,Math.min(1,h)),a.style.transform=`scaleX(${o})`},tick(h){l+=(o-l)*Math.min(1,h*4),r.style.transform=`scaleX(${l})`},place(h,c,u){n.style.display=u?"block":"none",u&&(n.style.transform=`translate3d(${h-t/2}px, ${c}px, 0)`)},dispose(){n.remove()}}}createLabel(t,e=""){const i=ge("div",`g3d-label ${e}`,this.barsLayer,t);return{el:i,setText(n){i.textContent=n},setClass(n){i.className=`g3d-label ${n}`},place(n,r,a){i.style.display=a?"block":"none",a&&(i.style.transform=`translate3d(${n}px, ${r}px, 0) translate(-50%, -100%)`)},dispose(){i.remove()}}}setPrompt(t,e){if(!t||!e||!e.visible){this.prompt.classList.add("hidden");return}this.prompt.textContent!==t&&(this.prompt.textContent=t),this.prompt.classList.remove("hidden"),this.prompt.style.transform=`translate3d(${e.x}px, ${e.y}px, 0) translate(-50%, -100%)`}showTitle(t,e,i){this.title.innerHTML="",ge("div","g3d-title-kicker",this.title,t),ge("div","g3d-title-main",this.title,e),i&&ge("div","g3d-title-sub",this.title,i),this.title.classList.remove("show"),this.title.offsetWidth,this.title.classList.add("show")}showBossBanner(t){this.boss.innerHTML="",ge("div","g3d-boss-kicker",this.boss,"⚔ CƯỜNG ĐỊCH XUẤT HIỆN ⚔"),ge("div","g3d-boss-name",this.boss,t),this.boss.classList.remove("show"),this.boss.offsetWidth,this.boss.classList.add("show")}flash(t="#ffffff",e=.3,i=180){const n=this.flashEl;n.style.transition="none",n.style.background=t,n.style.opacity=String(e),n.offsetWidth,n.style.transition=`opacity ${i}ms ease-out`,n.style.opacity="0"}setVignette(t){this.vignette.style.opacity=String(Math.max(0,Math.min(1,t)))}cover(t=400,e="#02040c"){return this.curtain.style.background=`radial-gradient(circle at 50% 55%, ${e} 0%, #02040c 75%)`,this.curtain.style.transition=`opacity ${t}ms ease-in`,this.curtain.style.opacity="1",this.covered=!0,new Promise(i=>setTimeout(i,t))}reveal(t=700){return this.curtain.style.transition=`opacity ${t}ms ease-out`,this.curtain.style.opacity="0",this.covered=!1,new Promise(e=>setTimeout(e,t))}update(t){const e={x:0,y:0,visible:!1};for(let i=this.texts.length-1;i>=0;i--){const n=this.texts[i];n.t+=t;const r=n.t/n.life;if(r>=1){n.el.remove(),this.texts.splice(i,1);continue}this.project(n.pos,e);const a=(1-Math.pow(1-r,3))*n.rise,o=n.crit?r<.15?1.6-r*4:1:r<.12?1.25-r*2:1;n.el.style.opacity=e.visible?String(1-r*r):"0",n.el.style.transform=`translate3d(${e.x+n.jitter*r}px, ${e.y-a}px, 0) translate(-50%, -50%) scale(${o})`}}clearTransient(){this.texts.forEach(t=>t.el.remove()),this.texts=[],this.prompt.classList.add("hidden")}}class S_{constructor(t,e){this.onChange=e,this.base=document.createElement("div"),this.base.className="g3d-joy",this.knob=ge("div","g3d-joy-knob",this.base),t.insertBefore(this.base,t.firstChild),this.pointerId=null;const i=46,n=a=>{const o=this.base.getBoundingClientRect();let l=a.clientX-(o.left+o.width/2),h=a.clientY-(o.top+o.height/2);const c=Math.hypot(l,h);c>i&&(l=l/c*i,h=h/c*i),this.knob.style.transform=`translate(${l}px, ${h}px)`;let u=l/i,d=h/i;Math.hypot(u,d)<.15&&(u=0,d=0),this.onChange(u,d)},r=a=>{this.pointerId===a.pointerId&&(this.pointerId=null,this.base.classList.remove("active"),this.knob.style.transform="translate(0px, 0px)",this.onChange(0,0))};this.base.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.pointerId=a.pointerId;try{this.base.setPointerCapture(a.pointerId)}catch{}this.base.classList.add("active"),n(a)},{passive:!1}),this.base.addEventListener("pointermove",a=>{this.pointerId===a.pointerId&&n(a)}),this.base.addEventListener("pointerup",r),this.base.addEventListener("pointercancel",r),this.base.addEventListener("lostpointercapture",r)}reset(){this.pointerId=null,this.base.classList.remove("active"),this.knob.style.transform="translate(0px, 0px)",this.onChange(0,0)}}const _e={box:new fn(1,1,1),cyl:new hn(1,1,1,14),plane:new ze(1,1),torus:new Kr(1,.045,10,64),sphere:new Ls(1,14,10),cone:new is(1,1,8),lid:new hn(1,1,1,14,1,!1,0,Math.PI)},b_=Hh(4.4,1,.55,.35,.3,14);function Lr(s,t){return new ut(s).multiplyScalar(t)}function Oe(s,t,e,i,n,r=1,a=1,o=1){const l=new Ut(s,t);return l.position.set(e,i,n),l.scale.set(r,a,o),l.castShadow=!0,l}function E_(s,t,{x:e,z:i,color:n,unlocked:r,style:a,withLight:o}){const l=new Ve;l.position.set(e,0,i);const h=[],c=(M,_={})=>{const b=new Fi({color:M,..._});return h.push(b),b},u=c(a.stone),d=c(a.wood),f=c(a.roof,{map:Nh(),side:Re}),p=new we({color:Lr(a.trim,1.6)});h.push(p),l.add(Oe(_e.box,u,0,.12,0,4.6,.24,1.6)),[-1.65,1.65].forEach(M=>{l.add(Oe(_e.box,u,M,.35,0,.75,.5,.75)),l.add(Oe(_e.cyl,d,M,2.3,0,.24,4,.24)),l.add(Oe(_e.box,p,M,3.2,0,.5,.08,.5))}),l.add(Oe(_e.box,d,0,4.15,0,4.4,.32,.45)),l.add(Oe(_e.box,d,0,3.5,0,3.6,.2,.35)),l.add(Oe(_e.box,p,0,3.82,.2,1.2,.42,.04));const v=new Ut(b_,f);v.position.set(0,4.3,0),v.castShadow=!0,l.add(v);const g=o_();h.push(g);const m=new Ut(_e.plane,g);m.position.set(0,1.85,.05),m.scale.set(2.6,3.3,1),m.renderOrder=9,l.add(m);const x=new we({color:Lr(n,2),transparent:!0,opacity:.9});h.push(x);const T=new Ut(_e.torus,x);T.position.set(0,1.85,.06),T.scale.set(1.32,1.68,1.32),l.add(T),s.add(l);const E={unlocked:r,color:n,time:Math.random()*10,acc:0},w=()=>{const M=new ut(E.color);g.uniforms.color.value.copy(M),g.uniforms.color2.value.copy(M.clone().lerp(new ut("#ffffff"),.55)),g.uniforms.opacity.value=E.unlocked?1:.35,g.uniforms.spin.value=E.unlocked?.35:.08,x.color.copy(Lr(E.color,E.unlocked?1.6:.8))};return w(),{group:l,center:new C(e,1.85,i),setUnlocked(M,_){E.unlocked=M,_&&(E.color=_),w(),M&&(t.burst(this.center,{count:40,colors:[E.color,"#ffffff"],speed:6,life:.8,size:.3}),t.ring({pos:new C(e,0,i),from:.3,to:4,color:E.color,duration:.6}))},update(M){E.time+=M,g.uniforms.time.value=E.time;const _=1+Math.sin(E.time*(E.unlocked?4:1.5))*.03;for(T.scale.set(1.32*_,1.68*_,1.32),T.rotation.z+=M*(E.unlocked?.6:.1),E.acc+=M*(E.unlocked?22:5)*t.scale;E.acc>=1;){E.acc-=1;const b=Math.random()*Math.PI*2,L=Tt(1.1,1.5),R=e+Math.cos(b)*L,N=1.85+Math.sin(b)*L*1.25;t.sparks.emit(R,N,i+.1,(e-R)*1.6,(1.85-N)*1.6,.3,Math.random()<.3?"#ffffff":E.color,{size:.16,sizeEnd:0,life:.6,drag:.5,swirl:2.5})}},dispose(){s.remove(l),h.forEach(M=>M.dispose())}}}function w_(s,t,{revealed:e}){const i=new Ve,n=new Fi({color:"#6b3a1c",transparent:!0}),r=new Fi({color:"#d9a03a",emissive:new ut("#7a4a10"),emissiveIntensity:.6,transparent:!0}),a=new we({color:Lr("#fde047",2.4),transparent:!0}),o=[n,r,a];i.add(Oe(_e.box,n,0,.27,0,.95,.54,.62)),[-.32,.32].forEach(f=>i.add(Oe(_e.box,r,f,.27,0,.08,.56,.64)));const l=new Ve;l.position.set(0,.54,-.31);const h=new Ut(_e.lid,n);h.rotation.z=Math.PI/2,h.scale.set(.31,.95,.31),h.position.set(0,0,.31),h.castShadow=!0,l.add(h);const c=new Ut(_e.lid,r);c.rotation.z=Math.PI/2,c.scale.set(.325,.1,.325),c.position.set(0,0,.31),l.add(c),i.add(l),i.add(Oe(_e.box,a,0,.46,.32,.14,.16,.04)),s.add(i);const u={revealed:e,opening:!1,t:0,shimmer:0},d=f=>o.forEach(p=>{p.opacity=f,p.depthWrite=f>.95});return d(.3),{group:i,get revealed(){return u.revealed},setRevealed(f){u.revealed=f,d(f?1:.3)},open(){u.opening=!0,u.t=0},get opening(){return u.opening},update(f){if(u.opening){u.t+=f;const p=ie(u.t/.5,0,1);return l.rotation.x=-1.9*pi(p),u.t>.45&&d(Math.max(0,1-(u.t-.45)/.35)),u.t<.85}for(u.shimmer+=f*(u.revealed?8:1.5);u.shimmer>=1;){u.shimmer-=1;const p=i.position;t.sparks.emit(p.x+Tt(-.5,.5),p.y+Tt(.2,.8),p.z+Tt(-.3,.3),0,.8,0,"#fde047",{size:.14,sizeEnd:0,life:.7,drag:.5,alpha:u.revealed?1:.4})}return!0},dispose(){s.remove(i),o.forEach(f=>f.dispose())}}}function T_(s){const t=new Ve,e=new Ve,i=new Fi({color:"#f5efe0"}),n=new Fi({color:"#f59e0b"}),r=new Fi({color:"#dc2626"}),a=new we({color:"#111111"}),o=[i,n,r,a];e.add(Oe(_e.sphere,i,0,.32,0,.3,.24,.22)),e.add(Oe(_e.sphere,i,.24,.52,0,.14,.14,.13)),e.add(Oe(_e.cone,i,-.3,.42,0,.1,.22,.1)),e.children[2].rotation.z=.9;const l=Oe(_e.cone,n,.4,.5,0,.05,.12,.05);l.rotation.z=-Math.PI/2,e.add(l),e.add(Oe(_e.box,r,.24,.66,0,.12,.06,.04)),e.add(Oe(_e.sphere,a,.32,.55,.09,.022,.022,.022)),e.add(Oe(_e.sphere,a,.32,.55,-.09,.022,.022,.022));const h=[-.06,.06].map(u=>{const d=Oe(_e.cyl,n,0,.1,u,.018,.2,.018);return e.add(d),d});t.add(e),s.add(t);let c=Math.random()*10;return{group:t,update(u,d,f){c+=u;const p=Math.hypot(d,f);p>.05&&(t.rotation.y=Math.atan2(-f,d)),e.position.y=Math.abs(Math.sin(c*9))*.05*Math.min(1,p),e.rotation.z=Math.sin(c*4)*.08,h[0].rotation.z=Math.sin(c*14)*.5*Math.min(1,p),h[1].rotation.z=-Math.sin(c*14)*.5*Math.min(1,p)},dispose(){s.remove(t),o.forEach(u=>u.dispose())}}}const Do=.35;function vs(s,t,e,{radius:i=.4,gravity:n=!0}={}){return{pos:new C(s,t,e),vel:new C,radius:i,gravity:n,onGround:!1,wasOnGround:!1,supportY:0,landSpeed:0,blockedX:!1}}function yr(s,t,e,i){return t>s.minX-i&&t<s.maxX+i&&e>s.minZ-i&&e<s.maxZ+i}function Uo(s,t,e,i,n=.3){let r=0;const a=n*.5;for(let o=0;o<i.length;o++){const l=i[o];e>=l.top-Do&&s>=l.minX-a&&s<=l.maxX+a&&t>=l.minZ-a&&t<=l.maxZ+a&&l.top>r&&(r=l.top)}return r}function Kn(s,t,e,i=He.gravity){s.wasOnGround=s.onGround,s.landSpeed=0,s.blockedX=!1,s.gravity&&(s.vel.y-=i*t);const n=s.pos.y;let r=s.pos.x+s.vel.x*t;for(let u=0;u<e.length;u++){const d=e[u];n>=d.top-Do||yr(d,r,s.pos.z,s.radius)&&!yr(d,s.pos.x,s.pos.z,s.radius)&&(r=s.vel.x>0?d.minX-s.radius-.001:d.maxX+s.radius+.001,s.vel.x=0,s.blockedX=!0)}const a=.6,o=He.width-.6;(r<=a||r>=o)&&(s.blockedX=!0),s.pos.x=ie(r,a,o);let l=s.pos.z+s.vel.z*t;for(let u=0;u<e.length;u++){const d=e[u];n>=d.top-Do||yr(d,s.pos.x,l,s.radius)&&!yr(d,s.pos.x,s.pos.z,s.radius)&&(l=s.vel.z>0?d.minZ-s.radius-.001:d.maxZ+s.radius+.001,s.vel.z=0)}s.pos.z=ie(l,He.zMin,He.zMax);const h=Uo(s.pos.x,s.pos.z,s.pos.y,e,s.radius);s.supportY=h;let c=s.pos.y+s.vel.y*t;c<=h&&s.vel.y<=0?(s.wasOnGround||(s.landSpeed=-s.vel.y),c=h,s.vel.y=0,s.onGround=!0):s.onGround=!1,s.pos.y=c}const Gc=He.width,Oa=-.5,A_=["ma_van","son_tac_elite","than_lien","yeu_thu","boss_act5"],R_=["#67e8f9","#67e8f9","#7dd3fc","#fde047","#c4b5fd","#fde047"],C_=new ze(1,1).translate(0,.5,0),fi=new C,xs=new C,Ie={x:0,y:0,visible:!1};function P_(s){const t=s==null?void 0:s.tagName;return t==="INPUT"||t==="TEXTAREA"||(s==null?void 0:s.isContentEditable)}function Zn(s,t){return Math.hypot(s.x-t.x,s.z-t.z)}class D_{constructor(t,e,i){this.bridge=i,this.engine=new Vg(t),this.overlay=new y_(e,this.engine),this.vfx=new f_(this.engine),this.world=new x_(this.engine),this.cameraRig=new M_(this.engine.camera),this.sheets=new Qg(this.engine.renderer),this.playerState=null,this.currentAct=_n[0],this.waveIndex=0,this.endlessWave=0,this.isPaused=!1,this.stageActive=!1,this.hp=120,this.maxHp=120,this.mp=100,this.maxMp=100,this.facing=1,this.aim=new C(1,0,0),this.jumpsLeft=1,this.attackAnimUntil=0,this.nextMeleeAt=0,this.meleeBufferedUntil=0,this.comboStep=0,this.comboResetAt=0,this.isCharging=!1,this.stealthActive=!1,this.stealthEndTime=0,this.invulnUntil=0,this.dashUntil=0,this.dashVel=new C,this.ghostAcc=0,this.chargePulse=0,this.cooldowns={dash:0,kiBlast:0,skill1:0,skill2:0,skill3:0,eye:0,treasure:0,stealth:0},this.heroTexKey="hero_realm_0",this.nearbyNpc=null,this.portals=[],this.nearbyPortal=null,this.isSafeZone=!1,this.touchInput={left:!1,right:!1,charge:!1,meleeHold:!1,kiHold:!1},this.touchMove={x:0,z:0},this.keys=new Set,this.now=0,this.slowMoUntil=0,this.slowMoScale=1,this.hitStopUntil=0,this.timers=[],this.enemies=[],this.dying=[],this.npcs=[],this.chickens=[],this.projectiles=[],this.enemyProjectiles=[],this.pickups=[],this.chests=[],this.openingChests=[],this.platforms=[],this.transitioning=!0,this.actToken=0,this.worldBuilt=!1,this.lastHudAt=-1e3,this.fps={acc:0,frames:0,adapted:!1},this.portalWalk=null,this.heroBody=vs(He.heroStart.x,0,He.heroStart.z,{radius:.38});const n=this.heroBody;this.player={get x(){return n.pos.x},get y(){return n.pos.y},get z(){return n.pos.z}},this.loop=this.loop.bind(this)}async init(){var e,i;await this.sheets.preloadTemplates(),this.hero=new Ua(this.engine.scene,this.requestHeroHandle(0),{scale:1}),this.aura=new p_(this.engine,this.vfx,this.hero),this.engine.onResize(n=>this.vfx.setViewport(n.height*n.pixelRatio,n.camera.fov)),this.vfx.setViewport(this.engine.height*this.engine.pixelRatio,this.engine.camera.fov),this.setupToolbar(),this.applyQuality(),this.bindInput(),this.patchHelpText(),document.body.classList.add("g3d-mode");const t=document.querySelector("#touch-controls .tc-left");t&&(this.joystick=new S_(t,(n,r)=>{this.touchMove.x=n,this.touchMove.z=r})),this.lastFrame=performance.now(),requestAnimationFrame(this.loop),(i=(e=this.bridge)==null?void 0:e.onSceneReady)==null||i.call(e,this)}requestHeroHandle(t){const e=Al(t);return this.sheets.request(`hero_realm_${t}`,"hero",{...e,auraColor:e.auraColor||"#38bdf8"})}requestEnemyHandle(t){const e=ks[t]||ks.ac_no;return this.sheets.request(`enemy_${t}`,"enemy",e)}requestNpcHandle(t){return this.sheets.request(`npc_${t}`,"hero",ta[t])}sheetRequestsForAct(t){const e=new Set;t.isEndless&&A_.forEach(n=>e.add(n)),(t.waves||[]).forEach(n=>n.enemies.forEach(r=>e.add(r.type||"ac_no")));const i=[...e].map(n=>({key:`enemy_${n}`,kind:"enemy",cfg:ks[n]||ks.ac_no}));return this.npcPlacements(t).forEach(n=>i.push({key:`npc_${n.id}`,kind:"hero",cfg:ta[n.id]})),i}setupToolbar(){this.qualityBtn=this.overlay.addToolbarButton("","Đổi chất lượng đồ họa (phím G)",()=>this.cycleQuality()),this.overlay.addToolbarButton("2D","Chuyển về bản 2D cũ",()=>{const t=new URL(window.location.href);t.searchParams.set("mode","2d"),window.location.href=t.toString()})}applyQuality(){var e;const t=this.engine.quality;this.vfx.setQualityScale(t.particleScale),(e=this.aura)==null||e.setLightEnabled(t.maxLights>0),this.world.key.castShadow=t.shadows,this.qualityBtn&&(this.qualityBtn.textContent=`⚙ Đồ họa: ${t.label}`)}cycleQuality(){const t=_s.indexOf(this.engine.quality.id);this.engine.setQuality(_s[(t+1)%_s.length]),this.applyQuality(),this.floatAboveHero(`Đồ họa: ${this.engine.quality.label} (đầy đủ từ hồi kế tiếp)`,"#bae6fd",13)}trackFps(t){const e=this.fps;if(e.acc+=t,e.frames+=1,e.acc<3)return;const i=e.frames/e.acc;if(e.acc=0,e.frames=0,!(e.adapted||this.engine.userChoseQuality||this.transitioning||this.isPaused)&&i<38&&this.engine.quality.id!=="low"){e.adapted=!0;const n=_s.indexOf(this.engine.quality.id);this.engine.setQuality(_s[n-1],{remember:!1}),this.applyQuality(),this.floatAboveHero("Tự hạ đồ họa để mượt hơn (phím G để đổi)","#bae6fd",13)}}patchHelpText(){const t=document.querySelector("#help-modal .help-list");if(!t)return;const e=t.querySelectorAll("li");e[0]&&(e[0].innerHTML="<b>A / D, W / S hoặc phím mũi tên</b>: Di chuyển 8 hướng trong không gian 3D (trái/phải, vào sâu/ra gần)."),e[1]&&(e[1].innerHTML="<b>Space</b>: Nhảy lên mái lầu & bệ đá (học «Lưu Vân» để mở khóa Nhảy Kép)."),e[2]&&(e[2].innerHTML="<b>J / Z / Chuột Trái</b>: Chém Combo 3 đòn, tự khóa kẻ địch gần nhất; click chuột để chém về hướng con trỏ.");const i=document.createElement("li");i.innerHTML="<b>G</b>: Đổi chất lượng đồ họa (Thấp / Vừa / Cao). Nút <b>2D</b> góc trái để chơi bản 2D cũ.",t.appendChild(i)}bindInput(){window.addEventListener("keydown",a=>{if(P_(a.target))return;const o=a.code;(o==="Space"||o.startsWith("Arrow"))&&a.preventDefault();const l=!this.keys.has(o);if(this.keys.add(o),!(a.repeat||!l))switch(o){case"Space":this.tryJump();break;case"KeyJ":case"KeyZ":this.tryMeleeAttack();break;case"KeyK":case"KeyX":this.tryKiBlast();break;case"KeyL":case"ShiftLeft":case"ShiftRight":this.tryDash();break;case"Digit1":case"Numpad1":this.trySkill1();break;case"Digit2":case"Numpad2":this.trySkill2();break;case"Digit3":case"Numpad3":this.trySkill3();break;case"KeyQ":this.tryEyeOfInsight();break;case"KeyE":this.tryTreasureSeek();break;case"KeyR":this.tryStealth();break;case"KeyF":this.tryTalkNpc();break;case"KeyG":this.cycleQuality();break}}),window.addEventListener("keyup",a=>this.keys.delete(a.code)),window.addEventListener("blur",()=>this.keys.clear());const t=this.engine.renderer.domElement,e=new Dd,i=new Vi(new C(0,1,0),0),n=new bt,r=new C;t.addEventListener("pointerdown",a=>{if(this.isPaused||a.pointerType!=="mouse"||a.button!==0)return;const o=t.getBoundingClientRect();if(n.set((a.clientX-o.left)/o.width*2-1,-((a.clientY-o.top)/o.height)*2+1),e.setFromCamera(n,this.engine.camera),i.constant=-(this.heroBody.pos.y+1),e.ray.intersectPlane(i,r)){const l=r.x-this.heroBody.pos.x,h=r.z-this.heroBody.pos.z;Math.hypot(l,h)>.2&&(this.aim.set(l,0,h).normalize(),Math.abs(this.aim.x)>.1&&(this.facing=this.aim.x>0?1:-1),this.hero.flip=this.facing<0,this.mouseAimUntil=this.now+250)}this.tryMeleeAttack()})}readMoveInput(){const t=this.keys;let e=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),i=(t.has("KeyS")||t.has("ArrowDown")?1:0)-(t.has("KeyW")||t.has("ArrowUp")?1:0);e+=(this.touchInput.right?1:0)-(this.touchInput.left?1:0)+this.touchMove.x,i+=this.touchMove.z;const n=Math.hypot(e,i);return n>1&&(e/=n,i/=n),{x:e,z:i,len:Math.min(1,n)}}setTouchInput(t,e){this.touchInput[t]=!!e}resetTouchInputs(){var t;this.touchInput.left=!1,this.touchInput.right=!1,this.touchInput.charge=!1,this.touchInput.meleeHold=!1,this.touchInput.kiHold=!1,this.meleeBufferedUntil=0,(t=this.joystick)==null||t.reset()}setPaused(t){this.isPaused=t,t&&this.resetTouchInputs()}getEffectiveStats(){return Dg(this.playerState)}healPercent(t){const e=Math.round(this.maxHp*t);this.hp=Math.min(this.maxHp,this.hp+e),this.floatAboveHero(`+${e} Sinh Lực`,"#34d399",15);const i=this.heroBody.pos.clone();this.vfx.ring({pos:i,from:.2,to:2.2,color:"#34d399",duration:.5}),this.vfx.burst(i.clone().setY(i.y+.4),{count:26,colors:["#34d399","#bbf7d0"],speed:1.5,up:3.2,life:.9,size:.22,drag:1.2,radius:.5}),this.emitHud()}spawnFloatingText(t,e,i,n="#ffffff",r="13px"){this.floatAboveHero(i,n,parseInt(r,10)||13)}floatAboveHero(t,e,i=13){const n=this.heroBody.pos;this.overlay.addText(fi.set(n.x,n.y+2.7,n.z),t,e,i,{life:1.2})}floatAt(t,e,i,n=13,r={}){this.overlay.addText(t,e,i,n,r)}syncPlayerState(t,e=!1){const i=this.playerState?this.playerState.majorRealm:-1,n=this.playerState?this.playerState.subRealm:-1;this.playerState=t;const r=this.getEffectiveStats(),a=this.maxHp||r.maxHp,o=this.maxMp||100;this.maxHp=r.maxHp,this.maxMp=Ug(t),e?(this.hp=this.maxHp,this.mp=this.maxMp):(this.hp=Math.min(this.maxHp,Math.max(1,Math.round(this.hp/a*this.maxHp))),this.mp=Math.min(this.maxMp,Math.max(10,Math.round(this.mp/o*this.maxMp)))),i!==t.majorRealm&&this.hero&&(this.heroTexKey=`hero_realm_${t.majorRealm}`,this.hero.setHandle(this.requestHeroHandle(t.majorRealm))),this.aura&&(this.aura.setSwordColor((Dr[t.equippedWeapon]||Dr.pham_kiem).color),this.aura.setRealm(t.majorRealm,r.swordCount)),i!==-1&&(t.majorRealm>i||t.majorRealm===i&&t.subRealm>n)&&this.playBreakthroughVfx(t.majorRealm,t.majorRealm>i),this.emitHud()}energyColor(){var e;const t=((e=this.playerState)==null?void 0:e.majorRealm)||0;return t===0?"#38bdf8":Vc[t].color}playBreakthroughVfx(t,e){var l;const n=Al(t).auraColor||"#38bdf8",r=this.heroBody.pos.clone(),a=r.clone().setY(r.y+1.1);this.vfx.pillar({pos:r,radius:e?1.35:.9,height:24,color:e?"#fde047":n,duration:e?1.4:.85,intensity:1.5}),this.vfx.sigil({pos:r.clone().setY(r.y+.05),radius:e?5.2:3.2,color:e?"#fde047":n,duration:1.3,spin:2.2}),e?(this.vfx.sigil({pos:r.clone().setY(r.y+7),radius:4.2,color:n,duration:1.5,spin:-1.6,intensity:1.4}),this.slowMo(.4,700),this.cameraRig.focus(r,1.3,.72),this.overlay.flash("#fde68a",.28,420)):this.overlay.flash(n,.12,260);const o=e?3:1;for(let h=0;h<o;h++)this.vfx.add(this.delayFx(h*.12,()=>this.vfx.ring({pos:r,from:.4,to:(e?9:5)+h*2.5,color:h%2?"#ffffff":n,duration:.6,width:.5})));this.vfx.burst(a,{count:e?90:40,colors:[n,"#ffffff","#fde047"],speed:e?12:7,up:2,life:.9,size:.3,drag:1.8}),this.cameraRig.addTrauma(e?.65:.3),(l=this.aura)==null||l.pulse(1.5)}delayFx(t,e){let i=0;return{update:n=>(i+=n,i>=t?(e(),!1):!0),dispose:()=>{}}}later(t,e){this.timers.push({at:this.now+t,fn:e})}processTimers(){if(this.timers.length===0)return;const t=[];this.timers=this.timers.filter(e=>e.at<=this.now?(t.push(e),!1):!0),t.forEach(e=>e.fn())}slowMo(t,e){this.slowMoScale=t,this.slowMoUntil=performance.now()+e}hitStop(t){this.hitStopUntil=Math.max(this.hitStopUntil,performance.now()+t)}startAct(t,e={}){var r,a;this.currentAct=t,this.waveIndex=0,this.endlessWave=0,this.isPaused=!1,this.attackAnimUntil=0,this.nextMeleeAt=0,this.meleeBufferedUntil=0,this.resetTouchInputs();const i=!!((a=(r=this.playerState)==null?void 0:r.clearedActs)!=null&&a.includes(t.id));this.isSafeZone=!!(i&&!e.forceCombat&&!t.isEndless),this.stageActive=!1,this.transitioning=!0,this.actPending=!0;const n=++this.actToken;this.runActTransition(t,n)}async runActTransition(t,e){var i,n;try{const r=kh(t);if(this.overlay.covered||await this.overlay.cover(this.worldBuilt?380:0,r.accent),e!==this.actToken||(await this.sheets.ensure(this.sheetRequestsForAct(t),2500),e!==this.actToken))return;this.clearStageObjects();const{platforms:a}=this.world.build(t,this.engine.quality);this.platforms=a,this.worldBuilt=!0,this.applyQuality();const o=this.heroBody;o.pos.set(He.heroStart.x,0,He.heroStart.z),o.vel.set(0,0,0),o.gravity=!0,this.aim.set(1,0,0),this.facing=1,this.hero.flip=!1,this.hero.setOpacity(1),this.hero.setVisible(!0),this.stealthActive=!1,this.portalWalk=null,this.playerState&&this.syncPlayerState(this.playerState,!0),this.stageActive=!this.isSafeZone,this.spawnStageNpcs(t),t.id==="act_1"&&this.spawnChickens(3),this.spawnTreasureChests(t.isEndless?4:3),this.spawnStagePortals(t),this.cameraRig.snap(),this.cameraRig.playIntro(1.6),this.transitioning=!1,this.actPending=!1,this.isSafeZone?((n=(i=this.bridge)==null?void 0:i.onWaveUpdate)==null||n.call(i,"✓ Khu An Toàn (Đã Thông Quan) — Vào Cửa Phải đi tiếp hoặc bấm Tái Chiến","An Toàn","✓"),this.floatAboveHero("Khu An Toàn • Không có địch tập kích","#34d399",13)):this.spawnCurrentWave(),this.emitHud(),this.overlay.reveal(850),this.overlay.showTitle(t.isEndless?"VÔ TẬN BÍ CẢNH":`HỒI ${t.number}`,t.title,t.location)}catch(r){console.error("[3D] Lỗi dựng Hồi",r),this.transitioning=!1,this.actPending=!1,this.overlay.reveal(300)}}clearStageObjects(){this.enemies.forEach(t=>this.disposeEnemy(t)),this.dying.forEach(t=>t.actor.dispose()),this.npcs.forEach(t=>{t.actor.dispose(),t.label.dispose()}),this.portals.forEach(t=>{t.visual.dispose(),t.label.dispose()}),this.chickens.forEach(t=>t.prop.dispose()),this.projectiles.forEach(t=>t.obj.dispose()),this.enemyProjectiles.forEach(t=>t.obj.dispose()),this.pickups.forEach(t=>t.obj.dispose()),this.chests.forEach(t=>t.prop.dispose()),this.openingChests.forEach(t=>t.prop.dispose()),this.enemies=[],this.dying=[],this.npcs=[],this.portals=[],this.chickens=[],this.projectiles=[],this.enemyProjectiles=[],this.pickups=[],this.chests=[],this.openingChests=[],this.timers=[],this.nearbyPortal=null,this.nearbyNpc=null,this.vfx.clear(),this.overlay.clearTransient()}spawnStagePortals(t){const e=_n.findIndex(h=>h.id===t.id),i=t.isEndless?_n[0]:_n[e+1]||_n[0],n=t.id==="act_1"?_n.find(h=>h.id==="endless"):_n[0],r=t.id==="act_1"?"◀ Vô Tận Bí Cảnh":`◀ Về Thẩm Phủ
(Khu An Toàn)`;this.createPortalGate(85/fe,n.id,r,!0,"#38bdf8");const a=this.isSafeZone||t.isEndless,o=t.isEndless?"Về Thẩm Phủ":`Hồi ${i.number}`,l=a?`▶ Sang ${o}
(${i.title.split(":")[0]})`:`🔒 Khóa Phong Ấn
(Diệt hết địch để mở)`;this.createPortalGate(Gc-85/fe,i.id,l,a,a?"#34d399":"#f43f5e",!0,o)}createPortalGate(t,e,i,n,r,a=!1,o=""){const l=E_(this.engine.scene,this.vfx,{x:t,z:Oa,color:r,unlocked:n,style:this.world.style,withLight:!1}),h=this.overlay.createLabel(i,n?"portal":"portal locked");this.portals.push({x:t,z:Oa,targetActId:e,unlocked:n,isRightExit:a,color:r,shortLabel:o||(e==="act_1"?"Thẩm Phủ":"Vô Tận"),visual:l,label:h,labelPos:new C(t,5.2,Oa)})}unlockRightPortal(){const t=this.portals.find(e=>e.isRightExit);t&&(t.unlocked=!0,t.color="#34d399",t.visual.setUnlocked(!0,"#34d399"),t.label.setText(`▶ Cửa Đã Mở!
Sang ${t.shortLabel}`),t.label.setClass("portal"),this.emitHud())}npcPlacements(t){return t.id==="act_1"?[{id:"tham_lam_thi",x:4.1,z:2.4},{id:"tieu_diep",ledge:0},{id:"thoi_moc_son",x:15,z:-.9},{id:"xuan_nha_dong_nhi",ledge:1}]:t.id==="act_2"?[{id:"chung_nguyen_tinh",x:4.6,z:2.2},{id:"ngu_tuyet_oanh",ledge:1}]:t.id==="act_4"?[{id:"phong_uyen_nhi",x:4.6,z:2.2}]:t.id==="act_6"?[{id:"tham_huy",x:4.8,z:2.2}]:[{id:"xuan_nha_dong_nhi",x:4.6,z:2.2}]}spawnStageNpcs(t){this.npcPlacements(t).forEach(e=>{const i=ta[e.id];if(!i)return;const n=new Ua(this.engine.scene,this.requestNpcHandle(e.id),{scale:.95}),r=e.ledge!==void 0?new C(ws[e.ledge].x,ws[e.ledge].top,Ne.center):new C(e.x,0,e.z);n.play("idle");const a=this.overlay.createLabel(i.name);this.npcs.push({actor:n,npcId:e.id,npcMeta:i,pos:r,label:a})})}spawnChickens(t){for(let e=0;e<t;e++){const i=vs(Tt(9,30),0,Tt(-1,3.4),{radius:.25}),n=Math.random()*Math.PI*2,r={x:Math.cos(n),z:Math.sin(n)};this.chickens.push({prop:T_(this.engine.scene),body:i,dir:r,turnAt:this.now+Tt(1500,3500),hp:10})}}spawnTreasureChests(t){var n,r;const e=[0,1,3,4],i=(((r=(n=this.playerState)==null?void 0:n.skills)==null?void 0:r.tam_bao_than_thong)||0)>0;for(let a=0;a<Math.min(t,e.length);a++){const o=ws[e[a]],l=w_(this.engine.scene,this.vfx,{revealed:!1});i&&l.group.traverse(c=>{c.material&&(c.material.opacity=.45)});const h=vs(o.x+Tt(-1.2,1.2),o.top+.8,Ne.center+Tt(-.4,.4),{radius:.4});this.chests.push({prop:l,body:h})}}spawnCurrentWave(){var n,r,a,o,l,h,c,u;if(!this.stageActive)return;if(this.currentAct.isEndless){this.endlessWave+=1;const d=this.getEffectiveStats(),f=1+(this.endlessWave-1)*.25,p=Tl(this.playerState.majorRealm,this.playerState.subRealm),v=Math.max(15,Math.round(p.major.kpReward*.9*f)),g=Math.min(10,4+Math.floor(this.endlessWave*.8)),m=["ma_van","son_tac_elite","than_lien","yeu_thu"];for(let x=0;x<g;x++)this.spawnEnemy({type:m[x%m.length],name:`Hư Vô Đạo Tặc Tầng ${this.endlessWave}`,hp:Math.round(d.atk*5*f),atk:Math.round(d.maxHp*.12*f),speed:135+Math.min(90,this.endlessWave*5),kp:v});if(this.endlessWave%3===0){const x=this.spawnEnemy({type:"boss_act5",name:`Khí Vận Chi Tử Tầng ${this.endlessWave}`,hp:Math.round(d.atk*16*f),atk:Math.round(d.maxHp*.2*f),speed:170,kp:v*5,isBoss:!0});this.bossIntro(x)}(r=(n=this.bridge)==null?void 0:n.onWaveUpdate)==null||r.call(n,`Vô Tận Bí Cảnh — Đợt ${this.endlessWave}`,this.endlessWave,"∞");return}const t=this.currentAct.waves;if(this.waveIndex>=t.length){this.stageActive=!1,this.unlockRightPortal(),Ue.playBreakthrough(),this.celebrateClear(),(o=(a=this.bridge)==null?void 0:a.onWaveUpdate)==null||o.call(a,"✓ Đã Dọn Sạch! Đi qua Cửa Phải ▶ để sang hồi tiếp theo",t.length,t.length),(h=(l=this.bridge)==null?void 0:l.onActCleared)==null||h.call(l,this.currentAct);return}const e=t[this.waveIndex];let i=null;e.enemies.forEach(d=>{for(let f=0;f<d.count;f++){const p=this.spawnEnemy(d);d.isBoss&&!i&&(i=p)}}),(u=(c=this.bridge)==null?void 0:c.onWaveUpdate)==null||u.call(c,e.label,this.waveIndex+1,t.length),this.floatAboveHero(e.label,"#fde047",14),i&&this.bossIntro(i)}celebrateClear(){const t=this.heroBody.pos.clone();this.vfx.ring({pos:t,from:.3,to:10,color:"#fde047",duration:.9,width:.6}),this.vfx.burst(t.clone().setY(t.y+1.2),{count:70,colors:["#fde047","#ffffff","#34d399"],speed:9,up:4,life:1.1,gravity:6,size:.3}),this.overlay.flash("#fde68a",.2,400)}bossIntro(t){t&&(this.overlay.showBossBanner(t.cfg.name),this.cameraRig.focus(t.body.pos,1.7,.8),this.slowMo(.35,1400))}spawnEnemy(t){const e=this.heroBody.pos,i=Tt(360,720)/fe;let n=Math.random()<.5?1:-1;const r=260/fe,a=Gc-120/fe;Math.abs(ie(e.x+i*n,r,a)-e.x)<6&&(n=-n);const o=ie(e.x+i*n,r,a),l=Tt(-1,3.6),h=t.type||"ac_no",c=t.isBoss?1.35:t.isMiniBoss?1.15:1,u=new Ua(this.engine.scene,this.requestEnemyHandle(h),{scale:c});u.play("idle");const d=vs(o,Uo(o,l,50,this.platforms),l,{radius:.38*c}),f={actor:u,body:d,cfg:t,texKey:h,maxHp:t.hp,hp:t.hp,atk:t.atk,moveSpeed:t.speed||120,kpReward:t.kp||10,isBoss:!!t.isBoss,isMiniBoss:!!t.isMiniBoss,weakenedUntil:0,stunnedUntil:0,knockbackUntil:0,nextJumpAt:this.now+Tt(1800,4200),nextRangedAt:this.now+Tt(1600,3e3),active:!0,rising:.55,casting:!1,scale:c,displayPos:new C},p=f.isBoss?72:f.isMiniBoss?54:40;if(f.bar=this.overlay.createBar({width:p,color:f.isBoss?"#f59e0b":"#ef4444",boss:f.isBoss}),(f.isBoss||f.isMiniBoss)&&(f.nameLabel=this.overlay.createLabel(t.name,f.isBoss?"boss":"elite")),f.isBoss||f.isMiniBoss){const g=this.vfx.createSigilMesh({color:f.isBoss?"#ef4444":"#fb7185",intensity:f.isBoss?1.2:.8});f.sigil=g,this.engine.scene.add(g.mesh)}if(f.isBoss){const g=Vr();g.uniforms.color.value.set("#dc2626"),g.uniforms.core.value.set("#fecaca"),g.uniforms.intensity.value=.6,f.flame=new Ut(C_,g),f.flame.renderOrder=3,this.engine.scene.add(f.flame)}const v=d.pos.clone();return this.vfx.sigil({pos:v.clone().setY(v.y+.05),radius:1.6*c,color:f.isBoss?"#f59e0b":"#e11d48",duration:.9,spin:3}),this.vfx.dust(v,{count:6,color:"#3b1f33",size:1,alpha:.55}),f.isBoss&&this.vfx.pillar({pos:v,radius:1.2,height:16,color:"#dc2626",duration:.9}),this.enemies.push(f),f}disposeEnemy(t){var e,i,n;t.actor.dispose(),(e=t.bar)==null||e.dispose(),(i=t.nameLabel)==null||i.dispose(),(n=t.scanTag)==null||n.dispose(),t.sigil&&(this.engine.scene.remove(t.sigil.mesh),t.sigil.mat.dispose()),t.flame&&(this.engine.scene.remove(t.flame),t.flame.material.dispose())}loop(t){requestAnimationFrame(this.loop);const e=Math.min(.05,Math.max(0,(t-this.lastFrame)/1e3));this.lastFrame=t,this.trackFps(e);const i=t<this.slowMoUntil?this.slowMoScale:1,n=t<this.hitStopUntil,a=!this.isPaused&&!this.transitioning&&this.playerState&&this.hero&&!n?e*i:0;a>0&&(this.now+=a*1e3,this.processTimers(),this.updateGameplay(a)),this.hero&&this.updateVisuals(a,e,t),this.engine.render()}updateGameplay(t){const e=t*1e3,i=this.now,n=this.getEffectiveStats(),r=this.heroBody,a=r.onGround;a&&(this.jumpsLeft=(this.playerState.skills.luu_van||0)>0?2:1);const o=i<this.attackAnimUntil,l=i<this.dashUntil,h=this.readMoveInput(),c=n.speed/fe;if(this.isCharging=(this.keys.has("KeyC")||this.touchInput.charge)&&a&&!o&&!l,this.isCharging)r.vel.x=ne(r.vel.x,0,18,t),r.vel.z=ne(r.vel.z,0,18,t),this.hero.currentAnim!=="charge"&&this.hero.play("charge",!0),this.mp=Math.min(this.maxMp,this.mp+e*.08),this.hp=Math.min(this.maxHp,this.hp+Math.max(.3*(e/16.7),this.maxHp*25e-5*e)),this.chargePulse+=t,this.chargePulse>=.5&&(this.chargePulse=0,this.vfx.ring({pos:r.pos,from:.3,to:2.6,color:this.energyColor(),duration:.45,width:.3,intensity:1.6}),this.cameraRig.addTrauma(.06));else{if(this.chargePulse=.4,this.mp=Math.min(this.maxMp,this.mp+e*.015),!l){const d=a?16:6;r.vel.x=ne(r.vel.x,h.x*c,d,t),r.vel.z=ne(r.vel.z,h.z*c*.85,d,t)}if(Math.abs(h.x)>.2&&(this.facing=h.x>0?1:-1),h.len>.25&&!(this.mouseAimUntil>i)&&this.aim.set(h.x,0,h.z).normalize(),this.hero.flip=this.facing<0,!o&&!l){const d=Math.hypot(r.vel.x,r.vel.z);a?d>.6?this.hero.play("run",!0):this.hero.play("idle",!0):this.hero.play("jump",!0)}}l?(r.vel.x=this.dashVel.x,r.vel.z=this.dashVel.z,r.vel.y=Math.max(r.vel.y,0),this.ghostAcc+=t,this.ghostAcc>=.026&&(this.ghostAcc=0,this.vfx.ghost({actor:this.hero,color:this.dashColor||"#38bdf8",duration:.3,alpha:.55}),this.vfx.burst(fi.set(r.pos.x,r.pos.y+1,r.pos.z),{count:3,color:"#e0f2fe",speed:2,life:.3,size:.16,dir:xs.set(-this.dashVel.x,0,-this.dashVel.z).normalize(),cone:.3}))):this.wasDashing&&(r.gravity=!0,r.vel.x*=.35,r.vel.z*=.35),this.wasDashing=l,Kn(r,t,this.platforms),r.landSpeed>7&&(this.hero.land(ie(r.landSpeed/16,.3,1.3)),this.vfx.dust(r.pos,{count:Math.round(4+r.landSpeed/3),size:.8}),r.landSpeed>15&&(this.cameraRig.addTrauma(.12),this.vfx.ring({pos:r.pos,from:.2,to:1.8,color:"#e2e8f0",duration:.3,width:.2,intensity:1})));const u=Math.hypot(r.vel.x,r.vel.z);r.onGround&&u>3.5&&Math.random()<t*7&&this.vfx.dust(r.pos,{count:1,size:.45,alpha:.28,speed:.8,life:.5}),this.keys.has("KeyJ")||this.keys.has("KeyZ")||this.touchInput.meleeHold||i<this.meleeBufferedUntil?i>=this.nextMeleeAt&&(this.meleeBufferedUntil=0,this.tryMeleeAttack()):(this.keys.has("KeyK")||this.keys.has("KeyX")||this.touchInput.kiHold)&&i>=this.cooldowns.kiBlast&&this.tryKiBlast(),this.stealthActive&&i>this.stealthEndTime&&(this.stealthActive=!1,this.hero.setOpacity(1)),this.nearbyPortal=null,this.portals.forEach(d=>{Math.hypot(r.pos.x-d.x,r.pos.z-d.z)<2.4&&r.pos.y<1.5&&(this.nearbyPortal=d)}),this.nearbyNpc=null,this.npcs.forEach(d=>{Math.hypot(r.pos.x-d.pos.x,(r.pos.y-d.pos.y)*.8,r.pos.z-d.pos.z)<2.4&&(this.nearbyNpc=d)}),this.updateChickens(t),this.updateEnemies(t,i),this.updateProjectiles(t),this.updateEnemyProjectiles(t),this.updatePickups(t),this.updateChests(t),i-this.lastHudAt>=120&&(this.lastHudAt=i,this.emitHud())}updateChickens(t){this.chickens.forEach(e=>{if(this.now>e.turnAt||e.body.blockedX||Math.abs(e.body.pos.z-He.zMin)<.05||Math.abs(e.body.pos.z-He.zMax)<.05){const i=Math.random()*Math.PI*2;e.dir={x:Math.cos(i),z:Math.sin(i)},e.turnAt=this.now+Tt(1500,3500)}e.body.vel.x=e.dir.x*1.25,e.body.vel.z=e.dir.z*1.25,Kn(e.body,t,this.platforms)})}updateEnemies(t,e){const i=this.heroBody.pos;for(let n=0;n<this.enemies.length;n++){const r=this.enemies[n],a=r.body;if(r.rising>0){r.rising-=t,Kn(a,t,this.platforms);continue}if(r.knockbackUntil>e)r.actor.play("hurt",!0),a.onGround&&(a.vel.x=ne(a.vel.x,0,6,t),a.vel.z=ne(a.vel.z,0,6,t));else if(r.stunnedUntil>e)a.vel.x=ne(a.vel.x,0,12,t),a.vel.z=ne(a.vel.z,0,12,t),r.actor.play("hurt",!0);else{const o=i.x-a.pos.x,l=i.z-a.pos.z,h=Math.hypot(o,l)||1e-4,c=(this.stealthActive?r.moveSpeed*.35:r.moveSpeed)/fe;let u=0,d=0;for(let f=0;f<this.enemies.length;f++){if(f===n)continue;const p=this.enemies[f].body.pos,v=a.pos.x-p.x,g=a.pos.z-p.z,m=Math.hypot(v,g);m>.001&&m<1.1&&(u+=v/m*(1.1-m),d+=g/m*(1.1-m))}h>.95&&!r.casting?(a.vel.x=ne(a.vel.x,o/h*c+u*2.5,8,t),a.vel.z=ne(a.vel.z,l/h*c*.9+d*2.5,8,t),r.actor.flip=o<0,r.actor.play("run",!0)):(a.vel.x=ne(a.vel.x,u*2.5,10,t),a.vel.z=ne(a.vel.z,d*2.5,10,t),r.actor.flip=o<0,r.casting||r.actor.play("idle",!0)),i.y-a.pos.y>1.75&&a.onGround&&e>r.nextJumpAt&&h<7&&(a.vel.y=590/fe,r.nextJumpAt=e+Tt(1800,3200)),(r.isBoss||r.isMiniBoss)&&!this.stealthActive&&!r.casting&&e>r.nextRangedAt&&Math.abs(o)<620/fe&&(r.nextRangedAt=e+(r.isBoss?2200:3200),r.casting=!0,r.actor.play("cast",!1),this.vfx.telegraph({pos:a.pos,radius:1.4*r.scale,duration:.45,follow:()=>a.pos}),this.vfx.glow({pos:fi.set(a.pos.x,a.pos.y+1.4*r.scale,a.pos.z).clone(),size:1.6,color:"#f43f5e",duration:.45,grow:1.6,follow:()=>xs.set(a.pos.x,a.pos.y+1.4*r.scale,a.pos.z)}),this.later(450,()=>{r.casting=!1,r.active&&this.fireEnemyOrb(r)}))}Kn(a,t,this.platforms),e>=this.invulnUntil&&Math.hypot(i.x-a.pos.x,i.z-a.pos.z)<.85&&Math.abs(i.y-a.pos.y)<1.3&&this.takeDamage(r.atk)}}fireEnemyOrb(t){const e=t.body,i=this.heroBody.pos,n=new C(i.x-e.pos.x,0,i.z-e.pos.z);n.lengthSq()<1e-4&&n.set(t.actor.flip?-1:1,0,0),n.normalize();const r=this.vfx.createOrb({color:"#f43f5e",size:t.isBoss?1.4:1}),a=new C(e.pos.x+n.x*.6,e.pos.y+1.2*t.scale,e.pos.z+n.z*.6);r.group.position.copy(a),this.enemyProjectiles.push({obj:r,pos:a,vel:n.multiplyScalar(340/fe),atk:t.atk,life:2}),this.vfx.glow({pos:a.clone(),size:1.8,color:"#fb7185",duration:.2})}updateProjectiles(t){for(let e=this.projectiles.length-1;e>=0;e--){const i=this.projectiles[e];i.life-=t,i.pos.addScaledVector(i.vel,t);let n=!1;if(i.kind==="heaven")i.obj.group.position.copy(i.pos),i.pos.y<=i.groundY+.3&&(this.heavenImpact(i),n=!0);else{i.obj.group.position.copy(i.pos),i.kind==="blade"?(i.obj.group.lookAt(fi.copy(i.pos).add(i.vel)),Math.random()<.8&&this.vfx.sparks.emit(i.pos.x,i.pos.y,i.pos.z,0,0,0,i.color,{size:.2,sizeEnd:0,life:.22,drag:0})):i.kind==="crescent"&&(i.obj.material.uniforms.opacity.value=Math.min(1,i.life/.15),i.trail&&Math.random()<.5&&this.vfx.sparks.emit(i.pos.x,i.pos.y+Tt(-.5,.5),i.pos.z,0,0,0,i.color,{size:.22,sizeEnd:0,life:.3,drag:0}));for(let r=0;r<this.enemies.length&&!n;r++){const a=this.enemies[r];if(!a.active||a.rising>0||i.hitSet.has(a))continue;const o=a.body.pos;Zn(o,i.pos)<i.radius+.45*a.scale&&Math.abs(o.y+1*a.scale-i.pos.y)<1.5*a.scale&&(i.hitSet.add(a),this.vfx.burst(i.pos,{count:8,color:i.color,speed:5,life:.3,size:.2}),this.applyHeroDamage(a,i.damage,!1),i.pierce-=1,i.pierce<=0&&(n=!0))}for(let r=0;r<this.chickens.length&&!n;r++){const a=this.chickens[r];Zn(a.body.pos,i.pos)<.6&&i.pos.y<1.4&&(this.onHitChicken(a),n=!0)}}i.life<=0&&(n=!0),n&&(i.obj.dispose(),this.projectiles.splice(e,1))}}heavenImpact(t){const e=new C(t.pos.x,t.groundY,t.pos.z);if(this.vfx.impact({pos:e,color:t.visualOnly?"#a5f3fc":"#22d3ee",radius:t.visualOnly?1.2:2.6,sparks:t.visualOnly?8:26,dust:t.visualOnly?2:8,pillar:!t.visualOnly,height:7}),t.visualOnly)return;this.cameraRig.addTrauma(.22);let i=!1;this.enemies.slice().forEach(n=>{!n.active||n.rising>0||t.hitSet.has(n)||Zn(n.body.pos,e)<=2.3+.3*n.scale&&Math.abs(n.body.pos.y-e.y)<3&&(t.hitSet.add(n),i=!0,this.applyHeroDamage(n,t.damage,!1))}),i&&this.hitStop(30)}updateEnemyProjectiles(t){const e=this.heroBody.pos;for(let i=this.enemyProjectiles.length-1;i>=0;i--){const n=this.enemyProjectiles[i];n.life-=t,n.pos.addScaledVector(n.vel,t),n.obj.group.position.copy(n.pos),Math.random()<.7&&this.vfx.sparks.emit(n.pos.x,n.pos.y,n.pos.z,Tt(-.3,.3),Tt(-.3,.3),Tt(-.3,.3),"#fb7185",{size:.26,sizeEnd:0,life:.3,drag:0});let r=n.life<=0;!r&&Zn(n.pos,e)<.75&&Math.abs(n.pos.y-(e.y+1))<1.3&&(r=!0,this.vfx.burst(n.pos,{count:14,colors:["#f43f5e","#ffe4e6"],speed:5,life:.35,size:.24}),this.now>=this.invulnUntil&&this.takeDamage(n.atk||15)),r&&(n.obj.dispose(),this.enemyProjectiles.splice(i,1))}}updatePickups(t){const e=this.heroBody.pos;for(let i=this.pickups.length-1;i>=0;i--){const n=this.pickups[i],r=fi.set(e.x,e.y+1,e.z),a=n.body.pos.distanceTo(r);a<4.5&&n.age>.25?(n.body.gravity=!1,n.body.vel.copy(xs.subVectors(r,n.body.pos).normalize().multiplyScalar(380/fe)),n.body.pos.addScaledVector(n.body.vel,t)):(n.body.gravity=!0,Kn(n.body,t,this.platforms),n.body.landSpeed>2&&(n.body.vel.y=n.body.landSpeed*.45),n.body.onGround&&(n.body.vel.x=ne(n.body.vel.x,0,4,t),n.body.vel.z=ne(n.body.vel.z,0,4,t))),n.age+=t,a<.9&&(this.onCollectPickup(n),n.obj.dispose(),this.pickups.splice(i,1))}}updateChests(t){const e=this.heroBody.pos;for(let i=this.chests.length-1;i>=0;i--){const n=this.chests[i];Kn(n.body,t,this.platforms),Zn(n.body.pos,e)<1.1&&Math.abs(n.body.pos.y-e.y)<1.3&&(this.chests.splice(i,1),this.onOpenChest(n))}}canAct(){return!this.isPaused&&this.playerState&&!this.transitioning&&this.hero}nearestEnemy(t){let e=null,i=t;const n=this.heroBody.pos;return this.enemies.forEach(r=>{if(!r.active||r.rising>0)return;const a=Math.hypot(r.body.pos.x-n.x,(r.body.pos.y-n.y)*.5,r.body.pos.z-n.z);a<i&&(i=a,e=r)}),e}autoAim(t){if(this.readMoveInput().len>.25||this.mouseAimUntil>this.now)return;const i=this.nearestEnemy(t);if(!i)return;const n=this.heroBody.pos;this.aim.set(i.body.pos.x-n.x,0,i.body.pos.z-n.z),this.aim.lengthSq()<1e-4&&this.aim.set(this.facing,0,0),this.aim.normalize(),Math.abs(this.aim.x)>.1&&(this.facing=this.aim.x>0?1:-1),this.hero.flip=this.facing<0}tryJump(){if(!this.canAct()||this.jumpsLeft<=0)return;const t=this.heroBody,e=!t.onGround;this.jumpsLeft-=1,t.vel.y=610/fe,this.hero.stretch(),Ue.playSwordSlash(),e?(this.vfx.ring({pos:t.pos,from:.2,to:1.7,color:this.energyColor(),duration:.35,width:.25,y:t.pos.y}),this.vfx.burst(t.pos,{count:12,color:"#e0f2fe",speed:3,life:.35,size:.18,flat:!0})):this.vfx.dust(t.pos,{count:4,size:.6})}tryMeleeAttack(){if(!this.canAct())return;const t=this.now;if(t<this.nextMeleeAt){this.meleeBufferedUntil=t+150;return}this.autoAim(155/fe),t>this.comboResetAt&&(this.comboStep=0);const e=this.comboStep;this.comboStep=(this.comboStep+1)%3,this.comboResetAt=t+850,this.nextMeleeAt=t+(e===2?230:165),this.attackAnimUntil=t+220,this.hero.play(e===0?"atk1":e===1?"atk2":"atk3",!1),Ue.playSwordSlash();const i=this.heroBody,n=this.aim;i.vel.x+=n.x*(e===2?6:3.5),i.vel.z+=n.z*(e===2?6:3.5);const r=this.getEffectiveStats(),a=Math.min(1.5,r.realmScale),o=this.playerState.majorRealm,l=this.energyColor(),h=new C(i.pos.x,i.pos.y+(e===0?1.05:.95),i.pos.z),c=[l,"#a5f3fc","#fde047"];if(e===0)this.vfx.slash({origin:h,dir:n,mode:"sweep",radius:2*a,color:c[0],duration:.16,side:this.facing,tilt:.22});else if(e===1)this.vfx.slash({origin:h.clone().addScaledVector(n,.2),dir:n,mode:"rise",radius:2.1*a,color:c[1],duration:.17});else{this.vfx.slash({origin:h,dir:n,mode:"slam",radius:2.4*a,color:c[2],duration:.2,intensity:2.8});const f=new C(i.pos.x+n.x*1.8*a,i.pos.y,i.pos.z+n.z*1.8*a);this.vfx.add(this.delayFx(.1,()=>{this.vfx.ring({pos:f,from:.2,to:2.2*a,color:c[2],duration:.32,width:.3}),this.vfx.dust(f,{count:5,size:.7})}))}if(o>=3&&this.vfx.add(this.delayFx(.04,()=>this.vfx.slash({origin:h,dir:n,mode:e===0?"sweep":e===1?"rise":"slam",radius:2.5*a,inner:.75,color:l,duration:.2,intensity:1.4,side:-this.facing,tilt:-.3,sparks:!1}))),o>=5&&e===2){const f=this.vfx.createCrescent({dir:n,color:l,radius:1.3,intensity:2}),p=h.clone().addScaledVector(n,.8);f.mesh.position.copy(p);let v=0;this.vfx.add({update:g=>(v+=g,p.addScaledVector(n,g*16),f.mesh.position.copy(p),f.material.uniforms.opacity.value=1-v/.35,v<.35),dispose:()=>f.dispose()})}this.aura.pulse(.4);const u=(e===2?145:128)/fe*a;let d=!1;this.enemies.slice().forEach(f=>{if(!f.active||f.rising>0)return;const p=f.body.pos.x-i.pos.x,v=f.body.pos.z-i.pos.z,g=Math.hypot(p,v),m=p*n.x+v*n.z,x=Math.abs(p*n.z-v*n.x),T=Math.abs(f.body.pos.y-i.pos.y);if(g<=u+.3*f.scale&&(m>=-.85||g<.9)&&x<=1.7&&T<=96/fe){const E=e===2?1.65:e===1?1.25:1.05;d=!0,this.applyHeroDamage(f,Math.round(r.atk*E),!0),f.active&&(f.knockbackUntil=t+(e===2?260:180),f.body.vel.x=n.x*((e===2?230:145)/fe),f.body.vel.z=n.z*((e===2?230:145)/fe),f.body.vel.y=(e===2?170:90)/fe)}}),d&&this.hitStop(e===2?70:40),this.chickens.slice().forEach(f=>{const p=f.body.pos.x-i.pos.x,v=f.body.pos.z-i.pos.z;Math.hypot(p,v)<=u&&p*n.x+v*n.z>=-.85&&this.onHitChicken(f)})}tryKiBlast(){if(!this.canAct())return;const t=this.now;if(t<this.cooldowns.kiBlast)return;if(this.mp<10){this.floatAboveHero("Hết Linh Lực! Giữ [C] Tụ Khí","#38bdf8"),this.cooldowns.kiBlast=t+450;return}this.cooldowns.kiBlast=t+320,this.mp-=10,this.attackAnimUntil=t+200,this.hero.play("cast",!1),Ue.playSwordSlash(),this.autoAim(12);const e=this.getEffectiveStats(),i=e.swordCount>=6?2:1,n=this.heroBody,r=this.aim.clone(),a=new C(-r.z,0,r.x),o=this.aura.swordColor;for(let h=0;h<i;h++){const c=i===2?h===0?.35:-.1:.12,u=i===2?h===0?-.25:.25:0,d=this.vfx.createBlade({color:o,length:1.05}),f=new C(n.pos.x,n.pos.y+1+c,n.pos.z).addScaledVector(r,.8).addScaledVector(a,u);d.group.position.copy(f),this.projectiles.push({kind:"blade",obj:d,pos:f,vel:r.clone().multiplyScalar(740/fe),color:o,damage:Math.round(e.atk*(i===2?.85:1.2)),pierce:e.swordCount>=5?2:1,hitSet:new Set,life:1.2,radius:.55})}const l=new C(n.pos.x,n.pos.y+1.05,n.pos.z).addScaledVector(r,.7);this.vfx.glow({pos:l,size:1.4,color:o,duration:.14}),this.vfx.burst(l,{count:6,color:o,speed:6,life:.22,size:.16,dir:r,cone:.4}),this.aura.pulse(.25),this.emitHud()}tryDash(){if(!this.canAct())return;const t=this.playerState.skills.luu_van||0;if(t<=0){this.floatAboveHero("Chưa học «Lưu Vân»!","#94a3b8");return}const e=this.now;if(e<this.cooldowns.dash)return;this.cooldowns.dash=e+Math.max(750,1900-t*220),this.invulnUntil=e+450,this.attackAnimUntil=e+180;const i=this.readMoveInput(),n=i.len>.25?new C(i.x,0,i.z).normalize():this.aim.clone();this.dashVel.copy(n).multiplyScalar(4.6/.16),this.dashUntil=e+160,this.dashColor=t>=5?"#fde047":t>=3?"#a78bfa":"#38bdf8",this.heroBody.gravity=!1,this.heroBody.vel.y=Math.max(0,this.heroBody.vel.y),this.ghostAcc=1,this.hero.play("run",!1),this.vfx.dust(this.heroBody.pos,{count:6,size:.7}),this.vfx.ring({pos:this.heroBody.pos,from:.2,to:1.6,color:this.dashColor,duration:.3,width:.2,y:this.heroBody.pos.y}),Ue.playSwordSlash()}trySkill1(){if(!this.canAct())return;const t=this.playerState.skills.than_mach_13_kiem||0;if(t<=0){this.floatAboveHero("Chưa học «Thần Mạch 13 Kiếm»!","#94a3b8");return}const e=this.now;if(e<this.cooldowns.skill1)return;if(this.mp<20){this.floatAboveHero("Thiếu Linh Lực (20)!","#38bdf8");return}this.cooldowns.skill1=e+3800,this.mp-=20,this.attackAnimUntil=e+320,this.invulnUntil=Math.max(this.invulnUntil,e+280),Ue.playSkillBurst();const i=this.getEffectiveStats(),n=Kh[t].mult*1.45;this.hero.play("cast",!1),this.autoAim(14);const r=this.heroBody,a=this.aim.clone();for(let u=0;u<2;u++)this.vfx.ghost({actor:this.hero,color:"#fde047",duration:.24+u*.08,alpha:.6});r.vel.x+=a.x*20,r.vel.z+=a.z*20;const o=R_[t],l=Math.atan2(a.z,a.x),h=Math.min(1.4,i.realmScale);for(let u=-6;u<=6;u++){const d=l+u*.085,f=new C(Math.cos(d),0,Math.sin(d)),p=this.vfx.createCrescent({dir:f,color:o,radius:(.75+Math.abs(u)*.03)*h*1.3,intensity:1.1+t*.12}),v=new C(r.pos.x,r.pos.y+1,r.pos.z).addScaledVector(f,.7);p.mesh.position.copy(v),this.projectiles.push({kind:"crescent",obj:{...p,group:p.mesh},pos:v,vel:f.multiplyScalar(820/fe),color:o,trail:t>=3,damage:Math.round(i.atk*n*.72),pierce:4,hitSet:new Set,life:.75,radius:.85})}const c=new C(r.pos.x,r.pos.y+1,r.pos.z).addScaledVector(a,.8);this.vfx.glow({pos:c,size:3,color:o,duration:.25}),this.vfx.ring({pos:r.pos,from:.3,to:3,color:o,duration:.35}),t>=3&&this.vfx.sigil({pos:c.clone(),radius:1.6,color:o,duration:.5,spin:4,vertical:!0}),t>=5&&this.overlay.flash("#fde68a",.16,260),this.floatAboveHero("Thần Mạch Thập Tam Kiếm!","#fde047",15),this.cameraRig.shake(.005),this.aura.pulse(.8),this.emitHud()}trySkill2(){if(!this.canAct())return;const t=this.playerState.skills.huyet_thi_trao||0;if(t<=0){this.floatAboveHero("Chưa học «Huyết Thi Trảo»!","#94a3b8");return}const e=this.now;if(e<this.cooldowns.skill2)return;if(this.mp<25){this.floatAboveHero("Thiếu Linh Lực (25)!","#38bdf8");return}this.cooldowns.skill2=e+5200,this.mp-=25,this.attackAnimUntil=e+290,this.hero.play("atk3",!1),Ue.playSkillBurst();const i=this.getEffectiveStats(),n=(240+t*25)/fe,r=this.heroBody,a=r.pos.clone(),o=Math.min(1.4,i.realmScale);[1,-1].forEach(c=>{this.vfx.claw({pos:new C(r.pos.x+c*1.7,r.pos.y+1,r.pos.z+.2),side:c,color:"#fb7185",scale:1.15*o,duration:.3})});const l=1+Math.floor(t/2);for(let c=0;c<l;c++)this.vfx.add(this.delayFx(c*.09,()=>this.vfx.ring({pos:a,from:.4,to:n*(1-c*.12),color:c%2?"#ffe4e6":"#f43f5e",duration:.42,width:.5})));this.vfx.burst(a.clone().setY(a.y+.8),{count:34,colors:["#be123c","#fb7185","#ffe4e6"],speed:8,up:1.5,life:.5,size:.26,flat:!0,gravity:4}),t>=5&&this.vfx.sigil({pos:a.clone().setY(a.y+.05),radius:n*.7,color:"#e11d48",duration:1.1,spin:-2.5}),this.overlay.flash("#7f1d1d",.14,240),this.cameraRig.shake(.006);let h=0;this.enemies.slice().forEach(c=>{if(!(!c.active||c.rising>0)&&Math.hypot(c.body.pos.x-r.pos.x,(c.body.pos.y-r.pos.y)*.5,c.body.pos.z-r.pos.z)<=n){const u=new C(c.body.pos.x,c.body.pos.y+1.1*c.scale,c.body.pos.z),d=Math.round(i.atk*(1.95+t*.45));c.stunnedUntil=e+1400,c.knockbackUntil=e+220,this.applyHeroDamage(c,d,!1,!0),h+=Math.round(d*.16),this.vfx.homing({from:u,getTarget:()=>xs.set(r.pos.x,r.pos.y+1,r.pos.z),color:"#f43f5e",count:2,duration:.45,size:.5})}}),h>0&&(this.hp=Math.min(this.maxHp,this.hp+Math.min(h,Math.round(this.maxHp*.35)))),this.floatAboveHero("Huyết Thi Trảo • Đoạt Huyết!","#fb7185",15),this.aura.pulse(.8),this.emitHud()}trySkill3(){if(!this.canAct())return;const t=this.playerState.skills.cuu_kiem_tram_thien||0;if(t<=0){this.floatAboveHero("Chưa mở «Cửu Kiếm Trảm Thiên Trận»!","#94a3b8");return}const e=this.now;if(e<this.cooldowns.skill3)return;if(this.mp<40){this.floatAboveHero("Thiếu Linh Lực (40)!","#38bdf8");return}this.cooldowns.skill3=e+8500,this.mp-=40,this.attackAnimUntil=e+380,this.hero.play("cast",!1),Ue.playBreakthrough();const i=this.getEffectiveStats(),n=Math.round(i.atk*(2.65+t*.7));this.floatAboveHero("CỬU KIẾM TRẢM THIÊN TRẬN!","#22d3ee",16),this.cameraRig.shake(.01),this.overlay.flash("#a5f3fc",.12,300);const a=this.heroBody.pos.clone();this.vfx.sigil({pos:new C(a.x,a.y+8.5,a.z),radius:6.5+t*.4,color:"#fde047",duration:1.7,spin:1.4,intensity:1.5}),this.vfx.sigil({pos:a.clone().setY(a.y+.05),radius:5.5,color:"#22d3ee",duration:1.5,spin:-.9,intensity:1.2});const o=4.2+t*.25,l=[new C(a.x,0,a.z)];for(let c=0;c<8;c++){const u=c/8*Math.PI*2;l.push(new C(a.x+Math.cos(u)*o,0,ie(a.z+Math.sin(u)*o*.75,He.zMin,He.zMax)))}const h=3*Math.min(1.35,i.realmScale);if(l.forEach((c,u)=>{this.later(u*60,()=>this.spawnHeavenSword(c,n,h,!1))}),t>=4)for(let c=0;c<14;c++){const u=new C(a.x+Tt(-8,8),0,Tt(He.zMin,He.zMax));this.later(200+c*45,()=>this.spawnHeavenSword(u,0,1.2,!0))}this.aura.pulse(1.2),this.emitHud()}spawnHeavenSword(t,e,i,n){const r=Uo(t.x,t.z,50,this.platforms),a=this.vfx.createBlade({color:n?"#a5f3fc":"#67e8f9",length:i,glowSize:n?.8:1.8});a.group.quaternion.setFromUnitVectors(new C(0,0,1),new C(0,-1,0));const o=new C(t.x,r+12,t.z);a.group.position.copy(o),n||this.vfx.telegraph({pos:new C(t.x,r,t.z),radius:2.3,duration:.5,color:"#22d3ee"}),this.projectiles.push({kind:"heaven",obj:a,pos:o,vel:new C(0,-950/fe,0),damage:e,groundY:r,hitSet:new Set,life:2,visualOnly:n,color:"#22d3ee"})}tryEyeOfInsight(){var r,a;if(!this.canAct())return;if((this.playerState.skills.nhin_ro_chi_nhan||0)<=0){this.floatAboveHero("Chưa mở «Nhìn Rõ Chi Nhãn»!","#94a3b8");return}const e=this.now;if(e<this.cooldowns.eye)return;this.cooldowns.eye=e+7e3,Ue.playScanEye();const i=this.heroBody;this.vfx.beamCone({origin:new C(i.pos.x,i.pos.y+1.6,i.pos.z),dir:this.aim,length:12,radius:3.4,color:"#22d3ee",duration:.45});const n=[];this.enemies.forEach(o=>{var l;o.active&&(o.weakenedUntil=e+8e3,this.vfx.ring({pos:o.body.pos,from:.3,to:1.3*o.scale,color:"#22d3ee",duration:.55,width:.15}),this.vfx.sigil({pos:new C(o.body.pos.x,o.body.pos.y+1.1*o.scale,o.body.pos.z),radius:.9*o.scale,color:"#22d3ee",duration:.7,spin:4,vertical:!0,intensity:1.2}),(l=o.scanTag)==null||l.dispose(),o.scanTag=this.overlay.createLabel(`[Soi Thấu] ${o.cfg.name}
HP: ${o.hp}/${o.maxHp} • Yếu Điểm +25%`,"scan"),o.scanUntil=e+3200,o.cfg.profileId&&Zh[o.cfg.profileId]&&n.push(o.cfg.profileId))}),n.length>0&&((a=(r=this.bridge)==null?void 0:r.onScanProfiles)==null||a.call(r,n)),this.floatAboveHero("Nhìn Rõ Chi Nhãn: Lộ Yếu Điểm!","#22d3ee",14)}tryTreasureSeek(){if(!this.canAct())return;if((this.playerState.skills.tam_bao_than_thong||0)<=0){this.floatAboveHero("Chưa mở «Tầm Bảo Thần Thông»!","#94a3b8");return}const e=this.now;if(e<this.cooldowns.treasure)return;this.cooldowns.treasure=e+11e3,Ue.playTreasurePing();const i=this.heroBody;this.vfx.ring({pos:i.pos,from:.3,to:17,color:"#fde047",duration:.85,width:.6,fill:.04});let n=0;this.chests.forEach(r=>{r.prop.setRevealed(!0),n++,this.vfx.pillar({pos:r.body.pos.clone(),radius:.6,height:9,color:"#fde047",duration:1.2})}),n===0&&this.spawnTreasureChests(2),this.floatAboveHero("Tầm Bảo Thần Thông: Hiện Bảo Rương!","#fde047",14)}tryStealth(){if(!this.canAct())return;const t=this.playerState.skills.an_khi_quyet||0;if(t<=0){this.floatAboveHero("Chưa học «Ẩn Khí Quyết»!","#94a3b8");return}const e=this.now;if(e<this.cooldowns.stealth)return;this.cooldowns.stealth=e+9500,this.stealthActive=!0,this.stealthEndTime=e+4500+t*700,this.hero.setOpacity(.38);const i=this.heroBody.pos;this.vfx.burst(fi.set(i.x,i.y+1,i.z),{count:18,color:"#1e293b",speed:3,life:.7,size:1.2,sizeEnd:2.6,alpha:.7,system:"smoke",flat:!0,drag:3}),Ue.playStealth(),this.floatAboveHero("Ẩn Khí Quyết: Lão Lục (2.5x Crit)!","#94a3b8",14)}tryTalkNpc(){var t,e;if(!(this.isPaused||this.transitioning)){if(this.nearbyPortal){this.tryUsePortal();return}this.nearbyNpc&&(Ue.playSystemPing(),(e=(t=this.bridge)==null?void 0:t.onNpcTalk)==null||e.call(t,this.nearbyNpc.npcId,this.nearbyNpc.npcMeta.line))}}tryUsePortal(){if(this.isPaused||this.transitioning||!this.nearbyPortal)return;const t=this.nearbyPortal;if(!t.unlocked){this.floatAboveHero("Hãy hạ gục toàn bộ địch trước khi qua cửa!","#fb7185",14);return}Ue.playTreasurePing(),this.transitioning=!0;const e=t.visual.center.clone();this.portalWalk={from:this.heroBody.pos.clone(),to:new C(t.x,0,t.z+.2),t:0},this.cameraRig.playDive(e,.75),this.vfx.burst(e,{count:50,colors:[t.color,"#ffffff"],speed:7,life:.7,size:.3}),this.overlay.flash(t.color,.2,300);const i=this.actToken;this.overlay.cover(700,t.color).then(()=>{var n,r;i===this.actToken&&((r=(n=this.bridge)==null?void 0:n.onUsePortal)==null||r.call(n,t.targetActId),setTimeout(()=>{i===this.actToken&&!this.actPending&&(this.transitioning=!1,this.portalWalk=null,this.hero.setVisible(!0),this.overlay.reveal(400))},700))})}applyHeroDamage(t,e,i,n=!1){var c;if(!t.active)return;const r=this.getEffectiveStats();let a=e,o=n||Math.random()<r.crit;const l=new C(t.body.pos.x,t.body.pos.y+2.2*t.scale,t.body.pos.z);this.stealthActive?(this.stealthActive=!1,this.hero.setOpacity(1),a=Math.round(a*2.5),o=!0,this.floatAt(l.clone().setY(l.y+.6),"LÃO LỤC ÁM SÁT!","#fde047",16,{crit:!0}),this.overlay.flash("#fde68a",.12,200)):o&&!n&&(a=Math.round(a*1.75)),t.weakenedUntil>this.now&&(a=Math.round(a*1.25)),t.hp-=a,Ue.playHit(),t.actor.hit(16777215,1);const h=new C(t.body.pos.x,t.body.pos.y+1.1*t.scale,t.body.pos.z);this.vfx.burst(h,{count:o?14:7,colors:o?["#fde047","#ffffff"]:["#ffffff",this.energyColor()],speed:o?8:5,life:.3,size:o?.3:.22}),this.vfx.glow({pos:h,size:o?1.6:1,color:o?"#fde047":"#ffffff",duration:.12}),t.active&&((c=t.cfg)==null?void 0:c.profileId)==="ly_that"&&!t.thuongLaoAwakened&&t.hp>0&&t.hp<=t.maxHp*.5&&(t.thuongLaoAwakened=!0,t.atk=Math.round(t.atk*1.35),t.moveSpeed=Math.round(t.moveSpeed*1.2),this.vfx.ring({pos:t.body.pos,from:.5,to:3.4,color:"#34d399",duration:.5}),this.vfx.pillar({pos:t.body.pos.clone(),radius:1.1,height:10,color:"#34d399",duration:.9}),this.floatAt(l.clone().setY(l.y+.9),"THƯƠNG LÃO TÀN HỒN HỘ THÂN!","#34d399",15)),this.floatAt(l,o?`${a}!`:`${a}`,o?"#fde047":"#ffffff",o?19:14,{crit:o,life:.85}),i&&this.cameraRig.shake(o?.004:.0025),t.hp<=0&&this.killEnemy(t)}onHitChicken(t){var n,r;const e=this.chickens.indexOf(t);if(e<0)return;this.chickens.splice(e,1);const i=t.body.pos.clone();t.prop.dispose(),Ue.playSystemPing(),this.vfx.burst(i.setY(i.y+.4),{count:14,color:"#f5efe0",speed:3,up:2,life:.8,size:.25,gravity:3,system:"smoke",alpha:.9}),this.floatAt(i.clone().setY(i.y+1.2),"ĐỐT! +0.1 Điểm Giết Chóc (Gia súc)","#fbbf24",13),(r=(n=this.bridge)==null?void 0:n.onCollectKp)==null||r.call(n,.1)}killEnemy(t){var l,h,c,u,d;const e=this.enemies.indexOf(t);if(e<0)return;this.enemies.splice(e,1),t.active=!1;const i=t.body.pos.clone(),n=t.kpReward||10,r=t.isBoss,a=t.cfg;(l=t.bar)==null||l.dispose(),(h=t.nameLabel)==null||h.dispose(),(c=t.scanTag)==null||c.dispose(),t.sigil&&(this.engine.scene.remove(t.sigil.mesh),t.sigil.mat.dispose()),t.flame&&(this.engine.scene.remove(t.flame),t.flame.material.dispose()),t.actor.play("hurt",!1),this.dying.push({actor:t.actor,pos:i,t:0,scale:t.scale}),Ue.playKill();const o=i.clone().setY(i.y+1.1*t.scale);this.vfx.burst(o,{count:r?60:22,colors:["#e11d48","#fda4af","#ffffff"],speed:r?10:6,up:2,life:.6,size:.26,gravity:6}),this.vfx.ring({pos:i,from:.3,to:r?6:2.4,color:"#fb7185",duration:.45}),this.vfx.homing({from:o,getTarget:()=>xs.set(this.heroBody.pos.x,this.heroBody.pos.y+1.1,this.heroBody.pos.z),color:"#22d3ee",count:r?8:3,duration:.7,size:.5,onArrive:f=>{f&&this.aura.pulse(.5)}}),this.spawnPickup("kp",n,i),(r||Math.random()<.3)&&this.spawnPickup("hp",Math.round(this.maxHp*.2),i),r&&(this.slowMo(.25,900),this.hitStop(90),this.cameraRig.addTrauma(.7),this.cameraRig.focus(i,1.1,.75),this.vfx.pillar({pos:i,radius:2,height:22,color:"#fde047",duration:1.2}),this.overlay.flash("#ffffff",.25,380)),(d=(u=this.bridge)==null?void 0:u.onKillEnemy)==null||d.call(u,a,n),this.enemies.length===0&&this.stageActive&&this.later(900,()=>{this.stageActive&&(this.currentAct.isEndless||(this.waveIndex+=1),this.spawnCurrentWave())})}spawnPickup(t,e,i){const n=this.vfx.createOrb({color:t==="kp"?"#22d3ee":"#ef4444",size:1}),r=vs(i.x+Tt(-.3,.3),i.y+1,i.z+Tt(-.3,.3),{radius:.2});r.vel.set(Tt(-1,1),180/fe+(t==="hp"?.5:0),Tt(-1,1)),n.group.position.copy(r.pos),this.pickups.push({kind:t,amount:e,obj:n,body:r,age:0})}onCollectPickup(t){var i,n;const e=this.heroBody.pos;t.kind==="kp"?(Ue.playSystemPing(),this.floatAboveHero(`+${t.amount} Điểm Giết Chóc`,"#22d3ee",13),(n=(i=this.bridge)==null?void 0:i.onCollectKp)==null||n.call(i,t.amount)):(this.hp=Math.min(this.maxHp,this.hp+t.amount),this.floatAboveHero(`+${t.amount} HP`,"#34d399",13)),this.vfx.burst(fi.set(e.x,e.y+1,e.z),{count:8,color:t.kind==="kp"?"#22d3ee":"#34d399",speed:2.5,up:1.5,life:.4,size:.2}),this.emitHud()}onOpenChest(t){var a,o;const e=t.prop.revealed;t.prop.open(),this.openingChests.push(t),Ue.playTreasurePing();const i=t.body.pos.clone();this.vfx.burst(i.clone().setY(i.y+.6),{count:30,colors:["#fde047","#ffffff","#fbbf24"],speed:5,up:3,life:.8,gravity:6,size:.24}),this.vfx.pillar({pos:i,radius:.7,height:6,color:"#fde047",duration:.7});const n=Tl(this.playerState.majorRealm,this.playerState.subRealm),r=Math.round(n.major.kpReward*(e?3.5:2));this.floatAboveHero(`Mở Bảo Rương! +${r} Điểm`,"#fbbf24",14),(o=(a=this.bridge)==null?void 0:a.onTreasureFound)==null||o.call(a,r,e)}takeDamage(t){var r,a;const e=this.getEffectiveStats(),i=Math.max(2,Math.round(t-e.def*.45));this.hp=Math.max(0,this.hp-i),this.invulnUntil=this.now+600,this.hero.hit(16007006,1),this.floatAboveHero(`-${i}`,"#f87171",15),this.cameraRig.shake(.004),this.overlay.flash("#7f1d1d",.16,220);const n=this.heroBody.pos;this.vfx.burst(fi.set(n.x,n.y+1.1,n.z),{count:8,colors:["#f43f5e","#ffffff"],speed:4,life:.3,size:.22}),this.emitHud(),this.hp<=0&&this.stageActive&&(this.stageActive=!1,this.hero.play("hurt",!1),this.setPaused(!0),(a=(r=this.bridge)==null?void 0:r.onPlayerDefeated)==null||a.call(r))}emitHud(){var e,i;if(!((e=this.bridge)!=null&&e.onHudUpdate))return;const t=this.now;this.bridge.onHudUpdate({hp:Math.round(this.hp),maxHp:this.maxHp,mp:Math.round(this.mp),maxMp:this.maxMp,hasNearbyNpc:!!this.nearbyNpc,hasUnlockedPortal:!!(this.nearbyPortal&&this.nearbyPortal.unlocked),nearbyPortalLabel:((i=this.nearbyPortal)==null?void 0:i.shortLabel)||"",isSafeZone:this.isSafeZone,cooldowns:{dash:Math.max(0,this.cooldowns.dash-t),kiBlast:Math.max(0,this.cooldowns.kiBlast-t),skill1:Math.max(0,this.cooldowns.skill1-t),skill2:Math.max(0,this.cooldowns.skill2-t),skill3:Math.max(0,this.cooldowns.skill3-t),eye:Math.max(0,this.cooldowns.eye-t),treasure:Math.max(0,this.cooldowns.treasure-t),stealth:Math.max(0,this.cooldowns.stealth-t)}})}updateVisuals(t,e){const i=this.engine.camera,n=this.heroBody;if(this.portalWalk){const c=this.portalWalk;c.t=Math.min(1,c.t+e/.6),n.pos.lerpVectors(c.from,c.to,c.t*c.t),this.hero.play("run",!0),this.hero.setOpacity(1-c.t*.8)}let r=0,a=!1;this.enemies.forEach(c=>{Zn(c.body.pos,n.pos)<10&&r++,c.isBoss&&(a=!0)});const o=performance.now()<this.slowMoUntil?1:0;this.cameraRig.update(e,n.pos,this.facing,{aspect:this.engine.width/this.engine.height,crowd:r,boss:a,dramatic:o});const l=this.portalWalk?e:t;this.hero.update(l,i,n.pos,{supportY:n.supportY,velX:n.vel.x,speedRef:8}),this.aura.update(t,{pos:n.pos,supportY:n.supportY,facing:this.facing,charging:this.isCharging&&!this.isPaused,stealth:this.stealthActive,cameraYaw:this.hero.group.rotation.y,visible:this.hero.visible&&!this.portalWalk}),this.npcs.forEach(c=>{c.actor.flip=n.pos.x<c.pos.x,c.actor.update(t,i,c.pos,{supportY:c.pos.y}),this.overlay.project(fi.set(c.pos.x,c.pos.y+2.55,c.pos.z),Ie),c.label.place(Ie.x,Ie.y,Ie.visible)}),this.enemies.forEach(c=>{var p;const u=c.body.pos;c.displayPos.copy(u),c.rising>0&&(c.displayPos.y-=c.rising/.55*2.4*c.scale),c.actor.update(t,i,c.displayPos,{supportY:c.body.supportY,velX:c.body.vel.x,speedRef:5});const d=u.y+2.3*c.scale;this.overlay.project(fi.set(u.x,d,u.z),Ie);const f=Ie.visible&&c.rising<=0;if(c.bar.setRatio(c.hp/c.maxHp),c.bar.tick(e),c.bar.place(Ie.x,Ie.y,f),(p=c.nameLabel)==null||p.place(Ie.x,Ie.y-4,f),c.scanTag&&(this.now>c.scanUntil?(c.scanTag.dispose(),c.scanTag=null):c.scanTag.place(Ie.x,Ie.y-(c.nameLabel?22:8),f)),c.sigil&&(c.sigil.mesh.position.set(u.x,c.body.supportY+.05,u.z),c.sigil.mesh.scale.set(.9*c.scale,1,.75*c.scale),c.sigil.mesh.rotation.y+=t*1.2,c.sigil.mat.opacity=c.casting?.95:.55),c.flame){const v=c.actor.group.rotation.y;c.flame.position.set(u.x-Math.sin(v)*.2,u.y-.1,u.z-Math.cos(v)*.2),c.flame.rotation.y=v,c.flame.scale.set(2.6*c.scale,3.4*c.scale,1),c.flame.material.uniforms.time.value+=t,c.flame.material.uniforms.intensity.value=c.casting?.95:.55}});for(let c=this.dying.length-1;c>=0;c--){const u=this.dying[c];u.t+=t;const d=u.t/.6;u.actor.material.uniforms.dissolve.value=Math.min(1,d*1.05),u.actor.update(t,i,u.pos,{supportY:u.pos.y}),t>0&&Math.random()<.6&&this.vfx.sparks.emit(u.pos.x+Tt(-.4,.4),u.pos.y+Tt(.2,2)*u.scale,u.pos.z,0,1.5,0,"#fb7185",{size:.2,sizeEnd:0,life:.5,drag:.5}),d>=1&&(u.actor.dispose(),this.dying.splice(c,1))}this.chickens.forEach(c=>{c.prop.group.position.copy(c.body.pos),c.prop.update(t,c.body.vel.x,c.body.vel.z)}),this.pickups.forEach(c=>{c.obj.group.position.copy(c.body.pos),c.obj.group.position.y+=.25+Math.sin(performance.now()*.006+c.amount)*.08}),this.chests.forEach(c=>{c.prop.group.position.copy(c.body.pos),t>0&&c.prop.update(t)});for(let c=this.openingChests.length-1;c>=0;c--){const u=this.openingChests[c];u.prop.update(t||e)||(u.prop.dispose(),this.openingChests.splice(c,1))}if(this.portals.forEach(c=>{c.visual.update(e),this.overlay.project(c.labelPos,Ie),c.label.place(Ie.x,Ie.y,Ie.visible)}),this.nearbyPortal&&!this.transitioning){const c=this.nearbyPortal,u=c.unlocked?`[F] Vào Cửa → ${c.shortLabel}`:"🔒 Diệt hết địch để mở cửa!";this.overlay.setPrompt(u,this.overlay.project(fi.set(c.x,6.4,c.z),Ie))}else if(this.nearbyNpc&&!this.transitioning){const c=this.nearbyNpc;this.overlay.setPrompt("[F] Nói chuyện",this.overlay.project(fi.set(c.pos.x,c.pos.y+3,c.pos.z),Ie))}else this.overlay.setPrompt(null);this.vfx.update(t),this.world.update(e,n.pos,i,t>0?this.vfx:null),this.overlay.update(t>0?t:e*.5);const h=this.hp/Math.max(1,this.maxHp);this.overlay.setVignette(h<.3?(.3-h)/.3*(.75+Math.sin(performance.now()*.006)*.25):0)}}export{D_ as GameScene3D};
