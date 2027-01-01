(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var rr=1e3,mc=1001,fl=1002,pl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,A=33777,j=33778,re=33779,ie=35840,M=35841,N=35842,ae=35843,P=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,st=2301,ct=2302,lt=2303,F=2400,ut=2401,dt=2402,ft=3200,pt=`srgb`,I=`srgb-linear`,mt=`linear`,L=`srgb`,R=7680,ht=35044,gt=2e3;function _t(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var vt={};function yt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function bt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function xt(...e){let t=e.join(` `);t in vt||(vt[t]=!0,z(...e))}var St={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ct=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tt=1234567,Et=Math.PI/180,en=180/Math.PI;function tn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wt[e&255]+wt[e>>8&255]+wt[e>>16&255]+wt[e>>24&255]+`-`+wt[t&255]+wt[t>>8&255]+`-`+wt[t>>16&15|64]+wt[t>>24&255]+`-`+wt[n&63|128]+wt[n>>8&255]+`-`+wt[n>>16&255]+wt[n>>24&255]+wt[r&255]+wt[r>>8&255]+wt[r>>16&255]+wt[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function nn(e,t){return(e%t+t)%t}function rn(e,t,n){return(1-n)*e+n*t}function an(e){return 2**Math.floor(Math.log2(e))}function on(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function sn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=on(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function cn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=on(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ln={DEG2RAD:Et,RAD2DEG:en,generateUUID:tn,clamp:V,euclideanModulo:nn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:rn,damp:function(e,t,n,r){return rn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(nn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Tt=e);let t=Tt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Et},radToDeg:function(e){return e*en},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:an,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:cn,denormalize:sn},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dn.copy(this).projectOnVector(e),this.sub(dn)}reflect(e){return this.sub(dn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dn=new U,fn=new un,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return xt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pn.makeScale(e,t)),this}rotate(e){return xt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pn.makeRotation(-e)),this}translate(e,t){return xt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pn=new W,mn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),G=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:L,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function gn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _n(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vn,yn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vn===void 0&&(vn=_t(`canvas`)),vn.width=e.width,vn.height=e.height;let t=vn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=_t(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gn(t[e]/255)*255):t[e]=gn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bn=0,xn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Sn(r[t].image)):e.push(Sn(r[t]))}else e=Sn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Sn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Cn=0,wn=new U,Tn=class e extends Ct{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=mc,i=mc,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=tn(),this.name=``,this.source=new xn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wn).x}get height(){return this.source.getSize(wn).y}get depth(){return this.source.getSize(wn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x-=Math.floor(e.x);break;case mc:e.x=e.x<0?0:1;break;case fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y-=Math.floor(e.y);break;case mc:e.y=e.y<0?0:1;break;case fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null,Tn.DEFAULT_MAPPING=300,Tn.DEFAULT_ANISOTROPY=1;var En=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},er=class extends Ct{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new En(0,0,e,t),this.scissorTest=!1,this.viewport=new En(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Tn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},tr=class extends er{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pl,this.minFilter=pl,this.wrapR=mc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pl,this.minFilter=pl,this.wrapR=mc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ir=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),i=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sr,e,cr)}lookAt(e,t,n){let r=this.elements;return dr.subVectors(e,t),dr.lengthSq()===0&&(dr.z=1),dr.normalize(),lr.crossVectors(n,dr),lr.lengthSq()===0&&(Math.abs(n.z)===1?dr.x+=1e-4:dr.z+=1e-4,dr.normalize(),lr.crossVectors(n,dr)),lr.normalize(),ur.crossVectors(dr,lr),r[0]=lr.x,r[4]=ur.x,r[8]=dr.x,r[1]=lr.y,r[5]=ur.y,r[9]=dr.y,r[2]=lr.z,r[6]=ur.z,r[10]=dr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(r[0],r[1],r[2]).length(),o=ar.set(r[4],r[5],r[6]).length(),s=ar.set(r[8],r[9],r[10]).length();i<0&&(a=-a),or.copy(this);let c=1/a,l=1/o,u=1/s;return or.elements[0]*=c,or.elements[1]*=c,or.elements[2]*=c,or.elements[4]*=l,or.elements[5]*=l,or.elements[6]*=l,or.elements[8]*=u,or.elements[9]*=u,or.elements[10]*=u,t.setFromRotationMatrix(or),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=gt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=gt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new U,or=new ir,sr=new U(0,0,0),cr=new U(1,1,1),lr=new U,ur=new U,dr=new U,fr=new ir,pr=new un,mr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pr.setFromEuler(this),this.setFromQuaternion(pr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER=`XYZ`;var hr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gr=0,_r=new U,vr=new un,yr=new ir,br=new U,xr=new U,Sr=new U,Cr=new un,wr=new U(1,0,0),Tr=new U(0,1,0),Er=new U(0,0,1),ei={type:`added`},ti={type:`removed`},ni={type:`childadded`,child:null},ri={type:`childremoved`,child:null},ii=!0,ai=!0,oi=class e extends Ct{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=tn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new mr,r=new un,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ir},normalMatrix:{value:new W}}),this.matrix=new ir,this.matrixWorld=new ir,this.matrixAutoUpdate=ii,this.matrixWorldAutoUpdate=ai,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(wr,e)}rotateY(e){return this.rotateOnAxis(Tr,e)}rotateZ(e){return this.rotateOnAxis(Er,e)}translateOnAxis(e,t){return _r.copy(e).applyQuaternion(this.quaternion),this.position.add(_r.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wr,e)}translateY(e){return this.translateOnAxis(Tr,e)}translateZ(e){return this.translateOnAxis(Er,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(xr,br,this.up):yr.lookAt(br,xr,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(yr),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Sr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Cr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai=e}};oi.DEFAULT_UP=new U(0,1,0);var si=class extends oi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ci={type:`move`},li=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ui={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},di={h:0,s:0,l:0},fi={h:0,s:0,l:0};function pi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=nn(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pi(i,r,e+1/3),this.g=pi(i,r,e),this.b=pi(i,r,e-1/3)}return G.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=ui[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}copyLinearToSRGB(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return G.workingToColorSpace(mi.copy(this),e),Math.round(V(mi.r*255,0,255))*65536+Math.round(V(mi.g*255,0,255))*256+Math.round(V(mi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.workingToColorSpace(mi.copy(this),t);let n=mi.r,r=mi.g,i=mi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=pt){G.workingToColorSpace(mi.copy(this),e);let t=mi.r,n=mi.g,r=mi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(fi),di.s===0&&(di.h=fi.h),fi.s===0&&(fi.h=di.h);let n=rn(di.h,fi.h,t),r=rn(di.s,fi.s,t),i=rn(di.l,fi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new K;K.NAMES=ui;var hi=class extends oi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new U,_i=new U,vi=new U,yi=new U,bi=new U,xi=new U,Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new En,ea=new En,ta=new En,na=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gi.subVectors(e,t),r.cross(gi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){gi.subVectors(r,t),_i.subVectors(n,t),vi.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(_i),s=gi.dot(vi),c=_i.dot(_i),l=_i.dot(vi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yi)!==null&&yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,yi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,yi.x),s.addScaledVector(a,yi.y),s.addScaledVector(o,yi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ei.setScalar(0),ea.setScalar(0),ta.setScalar(0),Ei.fromBufferAttribute(e,t),ea.fromBufferAttribute(e,n),ta.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ei,i.x),a.addScaledVector(ea,i.y),a.addScaledVector(ta,i.z),a}static isFrontFacing(e,t,n,r){return gi.subVectors(n,t),_i.subVectors(e,t),gi.cross(_i).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),gi.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;bi.subVectors(r,n),xi.subVectors(i,n),Ci.subVectors(e,n);let s=bi.dot(Ci),c=xi.dot(Ci);if(s<=0&&c<=0)return t.copy(n);wi.subVectors(e,r);let l=bi.dot(wi),u=xi.dot(wi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(bi,a);Ti.subVectors(e,i);let f=bi.dot(Ti),p=xi.dot(Ti);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Si.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Si,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(bi,a).addScaledVector(xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ra=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(aa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(aa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=aa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,aa):aa.fromBufferAttribute(r,t),aa.applyMatrix4(e.matrixWorld),this.expandByPoint(aa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,aa),aa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pa),ma.subVectors(this.max,pa),sa.subVectors(e.a,pa),ca.subVectors(e.b,pa),la.subVectors(e.c,pa),!va(_a,sa,ca,la,ma)))return!1;ua.subVectors(ca,sa),da.subVectors(la,ca),fa.subVectors(sa,la);let t=[0,-ua.z,ua.y,0,-da.z,da.y,0,-fa.z,fa.y,ua.z,0,-ua.x,da.z,0,-da.x,fa.z,0,-fa.x,-ua.y,ua.x,0,-da.y,da.x,0,-fa.y,fa.x,0];return va(t,sa,ca,la,ma)?(ha.crossVectors(ua,da),t=[ha.x,ha.y,ha.z],va(t,sa,ca,la,ma)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,aa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(aa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ia)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ia=[new U,new U,new U,new U,new U,new U,new U,new U],aa=new U,oa=new ra,sa=new U,ca=new U,la=new U,ua=new U,da=new U,fa=new U,pa=new U,ma=new U,ha=new U,ga=new U,_a=[1,0,0,0,1,0,0,0,1];function va(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ga.fromArray(e,a);let o=i.x*Math.abs(ga.x)+i.y*Math.abs(ga.y)+i.z*Math.abs(ga.z),s=t.dot(ga),c=n.dot(ga),l=r.dot(ga);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ya=new U,ba=new H,xa=0,Sa=class extends Ct{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ht,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:on(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix4(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyNormalMatrix(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.transformDirection(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?sn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.array):Math.round(e*t)}},Ca=class extends Sa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wa=class extends Sa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ta=class extends Sa{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ea=new ra,eo=new U,to=new U,no=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ea.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(eo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(to)),this.expandByPoint(eo.copy(e.center).sub(to)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ro=0,io=new ir,ao=new oi,oo=new U,so=new ra,co=new ra,lo=new U,uo=new U,fo=new U,po=class e extends Ct{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ro++}),this.uuid=tn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?wa:Ca)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return io.makeRotationFromQuaternion(e),this.applyMatrix4(io),this}rotateX(e){return io.makeRotationX(e),this.applyMatrix4(io),this}rotateY(e){return io.makeRotationY(e),this.applyMatrix4(io),this}rotateZ(e){return io.makeRotationZ(e),this.applyMatrix4(io),this}translate(e,t,n){return io.makeTranslation(e,t,n),this.applyMatrix4(io),this}scale(e,t,n){return io.makeScale(e,t,n),this.applyMatrix4(io),this}lookAt(e){return ao.lookAt(e),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ta(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ra);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];so.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,so.min),fo.addVectors(this.boundingBox.max,so.max),this.boundingBox.expandByPoint(uo),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(so.min),this.boundingBox.expandByPoint(so.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(so.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(so.min,co.min),fo.addVectors(so.max,co.max),so.expandByPoint(uo),so.expandByPoint(fo)):(so.expandByPoint(co.min),so.expandByPoint(co.max))}so.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lo.fromBufferAttribute(a,t),o&&(oo.fromBufferAttribute(e,t),lo.add(oo)),r=Math.max(r,n.distanceToSquared(lo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Sa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lo.fromBufferAttribute(e,t),lo.normalize(),e.setXYZ(t,lo.x,lo.y,lo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Sa(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mo=new U,ho=new U,go=new W,_o=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mo.subVectors(n,t).cross(ho.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||go.getNormalMatrix(e),r=this.coplanarPoint(mo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vo=0,yo=class extends Ct{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=tn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=R,this.stencilZFail=R,this.stencilZPass=R,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _o().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bo=new U,xo=new U,So=new U,Co=new U,wo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bo.copy(this.origin).addScaledVector(this.direction,t),bo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xo.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(xo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(So),o=Co.dot(this.direction),s=-Co.dot(So),c=Co.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xo).addScaledVector(So,d),f}intersectSphere(e,t){if(e.radius<0)return null;bo.subVectors(e.center,this.origin);let n=bo.dot(this.direction),r=bo.dot(bo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,M=T-j*D,N=E-re*D,ae=O-j*k,P=ee-re*k,oe=te-j*A,se=ne-re*A,ce=oe*P-se*ae,le=M*se-N*oe,ue=ae*N-P*M;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=ie*(ce*D+le*k+ue*A);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},To=class extends yo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eo=new ir,es=new wo,ts=new no,ns=new U,rs=new U,is=new U,as=new U,os=new U,ss=new U,cs=new U,ls=new H,us=new H,ds=new H,fs=new En,ps=new En,ms=new U,hs=new U,gs=class extends oi{constructor(e=new po,t=new To){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ps.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fs.fromBufferAttribute(a[e],t),o?ps.addScaledVector(fs,r):ps.addScaledVector(fs.sub(n),r))}n.add(ps)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere),ts.applyMatrix4(i),es.copy(e.ray).recast(e.near),ts.containsPoint(es.origin)===!1&&(es.intersectSphere(ts,ns)===null||es.origin.distanceToSquared(ns)>(e.far-e.near)**2)||(Eo.copy(i).invert(),es.copy(e.ray).applyMatrix4(Eo),(n.boundingBox===null||es.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_s(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_s(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_s(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_s(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _s(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rs),e.getVertexAttribute(`position`,c,is),e.getVertexAttribute(`position`,l,as);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hs.copy(s),hs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hs);return c<n.near||c>n.far?null:{distance:c,point:hs.clone(),object:e}}(e,t,n,r,rs,is,as,ms);if(u){let t=new U;na.getBarycoord(ms,rs,is,as,t),i&&(e.getVertexAttribute(`uv`,s,ls),e.getVertexAttribute(`uv`,c,us),e.getVertexAttribute(`uv`,l,ds),u.uv=new H().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ls),e.getVertexAttribute(`uv1`,c,us),e.getVertexAttribute(`uv1`,l,ds),u.uv1=new H().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z)),o&&(e.getVertexAttribute(`normal`,s,os),e.getVertexAttribute(`normal`,c,ss),e.getVertexAttribute(`normal`,l,cs),u.normal=new U().addScaledVector(os,t.x).addScaledVector(ss,t.y).addScaledVector(cs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};na.getNormal(rs,is,as,n.normal),u.face=n,u.barycoord=t}return u}var vs=class extends Tn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=pl,l=pl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ys=class extends Sa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new ir,xs=new ir,Ss=[],Cs=new ra,ws=new ir,Ts=new gs,Es=new no,ec=class extends gs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ws)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ra),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Cs.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Cs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new no),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Es.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),e.ray.intersectsSphere(Es)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bs),xs.multiplyMatrices(n,bs),Ts.matrixWorld=xs,Ts.raycast(e,Ss);for(let e=0,n=Ss.length;e<n;e++){let n=Ss[e];n.instanceId=i,n.object=this,t.push(n)}Ss.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tc=new no,nc=new H(.5,.5),rc=new U,ic=class{constructor(e=new _o,t=new _o,n=new _o,r=new _o,i=new _o,a=new _o){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tc)}intersectsSprite(e){return tc.center.set(0,0,0),tc.radius=.7071067811865476+nc.distanceTo(e.center),tc.applyMatrix4(e.matrixWorld),this.intersectsSphere(tc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rc.x=r.normal.x>0?e.max.x:e.min.x,rc.y=r.normal.y>0?e.max.y:e.min.y,rc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ac=new ir,oc=class e{constructor(){this.coordinateSystem=gt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ac.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ic),n[e].setFromProjectionMatrix(ac,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ic),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},sc=class extends Tn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cc=class extends Tn{constructor(e,t,n=m,r,i,a,o=pl,s=pl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lc=class extends cc{constructor(e,t=m,n=301,r,i,a=pl,o=pl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},uc=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dc=class e extends po{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ta(c,3)),this.setAttribute(`normal`,new Ta(l,3)),this.setAttribute(`uv`,new Ta(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fc=class e extends po{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ta(p,3)),this.setAttribute(`normal`,new Ta(m,3)),this.setAttribute(`uv`,new Ta(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function pc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hc(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function t(e){let t={};for(let n=0;n<e.length;n++){let r=pc(e[n]);for(let e in r)t[e]=r[e]}return t}function hc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G.workingColorSpace}var _c={clone:pc,merge:t},vc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bc=class extends yo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vc,this.fragmentShader=yc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new En().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ir().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xc=class extends bc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sc=class extends yo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cc=class extends yo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wc=class extends yo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends yo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ec(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function el(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var tl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},nl=class extends tl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:F,endingEnd:F}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case dt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case dt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},rl=class extends tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},il=class extends tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends tl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=cl(n,t,g,y,r);i[p]=ol(x,o,_,b,m)}return i}};function ol(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function sl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function cl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ol(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=sl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ll=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ec(t,this.TimeBufferType),this.values=Ec(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ec(e.times,Array),values:Ec(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),el(e.settings)&&(n.settings={inTangents:Ec(e.settings.inTangents,Array),outTangents:Ec(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case ct:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return ct;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;el(this.settings)&&(ul(this.settings.inTangents,e),ul(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;el(this.settings)&&(dl(this.settings.inTangents,e),dl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ct,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,el(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ul(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function dl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ll.prototype.ValueTypeName=``,ll.prototype.TimeBufferType=Float32Array,ll.prototype.ValueBufferType=Float32Array,ll.prototype.DefaultInterpolation=st;var n=class extends ll{constructor(e,t,n){super(e,t,n)}};n.prototype.ValueTypeName=`bool`,n.prototype.ValueBufferType=Array,n.prototype.DefaultInterpolation=ot,n.prototype.InterpolantFactoryMethodLinear=void 0,n.prototype.InterpolantFactoryMethodSmooth=void 0;var r=class extends ll{constructor(e,t,n,r){super(e,t,n,r)}};r.prototype.ValueTypeName=`color`;var ml=class extends ll{constructor(e,t,n,r){super(e,t,n,r)}};ml.prototype.ValueTypeName=`number`;var hl=class extends tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)un.slerpFlat(i,0,a,c-o,a,c,s);return i}},gl=class extends ll{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};gl.prototype.ValueTypeName=`quaternion`,gl.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends ll{constructor(e,t,n){super(e,t,n)}};_l.prototype.ValueTypeName=`string`,_l.prototype.ValueBufferType=Array,_l.prototype.DefaultInterpolation=ot,_l.prototype.InterpolantFactoryMethodLinear=void 0,_l.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends ll{constructor(e,t,n,r){super(e,t,n,r)}};vl.prototype.ValueTypeName=`vector`;var yl=class extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bl=new ir,xl=new U,Sl=new U,Cl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new ir,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ic,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new En(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xl.setFromMatrixPosition(e.matrixWorld),t.position.copy(xl),Sl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bl,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wl=new U,Tl=new un,El=new U,eu=class extends oi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ir,this.projectionMatrix=new ir,this.projectionMatrixInverse=new ir,this.coordinateSystem=gt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Tl,El),El.x===1&&El.y===1&&El.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,El.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wl,Tl,El),El.x===1&&El.y===1&&El.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,El.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},tu=new U,nu=new H,ru=new H,iu=class extends eu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=en*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Et*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return en*2*Math.atan(Math.tan(Et*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tu.x,tu.y).multiplyScalar(-e/tu.z),tu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tu.x,tu.y).multiplyScalar(-e/tu.z)}getViewSize(e,t){return this.getViewBounds(e,nu,ru),t.subVectors(ru,nu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Et*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},au=class extends Cl{constructor(){super(new iu(90,1,.5,500)),this.isPointLightShadow=!0}},ou=class extends yl{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},su=class extends eu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cu=class extends Cl{constructor(){super(new su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lu=class extends yl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},uu=class extends yl{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},du=-90,fu=1,pu=class extends oi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new iu(du,fu,e,t);r.layers=this.layers,this.add(r);let i=new iu(du,fu,e,t);i.layers=this.layers,this.add(i);let a=new iu(du,fu,e,t);a.layers=this.layers,this.add(a);let o=new iu(du,fu,e,t);o.layers=this.layers,this.add(o);let s=new iu(du,fu,e,t);s.layers=this.layers,this.add(s);let c=new iu(du,fu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mu=class extends iu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hu=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=gu.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function gu(){this._document.hidden===!1&&this.reset()}var _u=RegExp(`[\\[\\]\\.:\\/]`,`g`),vu=`[^\\[\\]\\.:\\/]`,yu=`((?:WC+[\\/:])*)`.replace(`WC`,vu),bu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vu),xu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vu),Su=RegExp(`^`+yu+`([^\\[\\]:\\/]+)?`+bu+xu+`$`),Cu=[`material`,`materials`,`bones`,`map`],wu=[`__proto__`,`constructor`,`prototype`],Tu=class{constructor(e,t,n){let r=n||Eu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Eu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_u,``)}static parseTrackName(e){let t=Su.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(wu.includes(r)||wu.includes(n.objectIndex)||wu.includes(i)||wu.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Eu.Composite=Tu,Eu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Eu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Eu.prototype.GetterByBindingType=[Eu.prototype._getValue_direct,Eu.prototype._getValue_array,Eu.prototype._getValue_arrayElement,Eu.prototype._getValue_toArray],Eu.prototype.SetterByBindingTypeAndVersioning=[[Eu.prototype._setValue_direct,Eu.prototype._setValue_direct_setNeedsUpdate,Eu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Eu.prototype._setValue_array,Eu.prototype._setValue_array_setNeedsUpdate,Eu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Eu.prototype._setValue_arrayElement,Eu.prototype._setValue_arrayElement_setNeedsUpdate,Eu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Eu.prototype._setValue_fromArray,Eu.prototype._setValue_fromArray_setNeedsUpdate,Eu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ed=new ir,td=class{constructor(e,t,n=0,r=1/0){this.ray=new wo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(e,t=!0,n=[]){return rd(e,this,n,t),n.sort(nd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)rd(e[r],this,n,t);return n.sort(nd),n}};function nd(e,t){return e.distance-t.distance}function rd(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)rd(r[e],t,n,!0)}}function id(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case M:case ae:return Math.max(e,16)*Math.max(t,8)/4;case ie:case N:return Math.max(e,8)*Math.max(t,8)/2;case P:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ad(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function od(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},sd=class extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new sc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dc(5,5,5),i=new bc({name:`CubemapFromEquirect`,uniforms:pc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new pu(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},cd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pu(1,10,null),this._boxMesh=new gs(new dc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ld(e,t,n){return new sd(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:I,depthBuffer:n})}function ud(e,t,n){return new bc({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function dd(e){return ud(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function fd(e){return ud(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pd=256,md=256,hd=512,gd=class{constructor(e){this._cubeMapGenerator=new cd(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(an(6/i),16),pd),s=Math.min(2*a,md),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ld(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ud(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(an(n),md),hd);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ld(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},_d={basic:{uniforms:t([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:t([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:t([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:t([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:t([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:t([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:t([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:t([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:t([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:t([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:t([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:t([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:t([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};_d.physical={uniforms:t([_d.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var vd={r:0,b:0,g:0},yd=new ir,bd=new W;bd.set(-1,0,0,0,1,0,0,0,1);function xd(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new gd(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(vd,gc(e)),n.buffers.color.setClear(vd.r,vd.g,vd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gs(new dc(1,1,1),new bc({name:`BackgroundCubeMaterial`,uniforms:pc(_d.backgroundCube.uniforms),vertexShader:_d.backgroundCube.vertexShader,fragmentShader:_d.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bd),l.material.toneMapped=G.getTransfer(i.colorSpace)!==L,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gs(new fc(2,2),new bc({name:`BackgroundMaterial`,uniforms:pc(_d.background.uniforms),vertexShader:_d.background.vertexShader,fragmentShader:_d.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=G.getTransfer(i.colorSpace)!==L,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Sd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Cd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wd(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Td(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _o,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ed=256,ef=3,tf=20,nf=256,rf=16,af=3,of=new U,sf=new K,cf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cd(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=of}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sf));let h=new pu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ed,an(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ed:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ld(e,!1,!1),n=Math.log2(e)-ef;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ld(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ud(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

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
	`),this._integrationMaterial=ud(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rf}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/rf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-af)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(nf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ud(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tf}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function lf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new cf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new cf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new sd(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function uf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&xt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function df(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?wa:Ca)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ff(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function pf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function mf(e,t,n){let r=new WeakMap,i=new En;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new nr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _f(e,t,n,r,i,a){let o=new tr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new po;u.setAttribute(`position`,new Ta([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ta([0,2,0,0,2,0],2));let d=new xc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gs(u,d),p=new su(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new tr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new tr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},G.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gf[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var vf=new Tn,yf=new cc(1,1),bf=new lc(1),xf=new nr,Sf=new e,Cf=new sc,wf=[],Tf=[],Ef=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function np(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wf[i];if(a===void 0&&(a=new Float32Array(i),wf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ip(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ap(e,t){let n=Tf[t];n===void 0&&(n=new Int32Array(t),Tf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function op(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rp(n,t))return;e.uniform2fv(this.addr,t),ip(n,t)}}function cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rp(n,t))return;e.uniform3fv(this.addr,t),ip(n,t)}}function lp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rp(n,t))return;e.uniform4fv(this.addr,t),ip(n,t)}}function up(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ip(n,t)}else{if(rp(n,r))return;tp.set(r),e.uniformMatrix2fv(this.addr,!1,tp),ip(n,r)}}function dp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ip(n,t)}else{if(rp(n,r))return;ep.set(r),e.uniformMatrix3fv(this.addr,!1,ep),ip(n,r)}}function fp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ip(n,t)}else{if(rp(n,r))return;Ef.set(r),e.uniformMatrix4fv(this.addr,!1,Ef),ip(n,r)}}function pp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rp(n,t))return;e.uniform2iv(this.addr,t),ip(n,t)}}function hp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rp(n,t))return;e.uniform3iv(this.addr,t),ip(n,t)}}function gp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rp(n,t))return;e.uniform4iv(this.addr,t),ip(n,t)}}function _p(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rp(n,t))return;e.uniform2uiv(this.addr,t),ip(n,t)}}function yp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rp(n,t))return;e.uniform3uiv(this.addr,t),ip(n,t)}}function bp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rp(n,t))return;e.uniform4uiv(this.addr,t),ip(n,t)}}function xp(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Sp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?xp(yf):vf,n.setTexture2D(t||a,i)}function Cp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Sf,i)}function wp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?xp(bf):Cf,n.setTextureCube(t||a,i)}function Tp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xf,i)}function Ep(e,t){e.uniform1fv(this.addr,t)}function em(e,t){let n=np(t,this.size,2);e.uniform2fv(this.addr,n)}function tm(e,t){let n=np(t,this.size,3);e.uniform3fv(this.addr,n)}function nm(e,t){let n=np(t,this.size,4);e.uniform4fv(this.addr,n)}function rm(e,t){let n=np(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function im(e,t){let n=np(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function am(e,t){let n=np(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function om(e,t){e.uniform1iv(this.addr,t)}function sm(e,t){e.uniform2iv(this.addr,t)}function cm(e,t){e.uniform3iv(this.addr,t)}function lm(e,t){e.uniform4iv(this.addr,t)}function um(e,t){e.uniform1uiv(this.addr,t)}function dm(e,t){e.uniform2uiv(this.addr,t)}function fm(e,t){e.uniform3uiv(this.addr,t)}function pm(e,t){e.uniform4uiv(this.addr,t)}function mm(e,t,n){let r=this.cache,i=t.length,a=ap(n,i),o;rp(r,a)||(e.uniform1iv(this.addr,a),ip(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?xp(yf):vf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hm(e,t,n){let r=this.cache,i=t.length,a=ap(n,i);rp(r,a)||(e.uniform1iv(this.addr,a),ip(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Sf,a[e])}function gm(e,t,n){let r=this.cache,i=t.length,a=ap(n,i),o;rp(r,a)||(e.uniform1iv(this.addr,a),ip(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?xp(bf):Cf;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _m(e,t,n){let r=this.cache,i=t.length,a=ap(n,i);rp(r,a)||(e.uniform1iv(this.addr,a),ip(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xf,a[e])}var vm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return op;case 35664:return sp;case 35665:return cp;case 35666:return lp;case 35674:return up;case 35675:return dp;case 35676:return fp;case 5124:case 35670:return pp;case 35667:case 35671:return mp;case 35668:case 35672:return hp;case 35669:case 35673:return gp;case 5125:return _p;case 36294:return vp;case 36295:return yp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Sp;case 35679:case 36299:case 36307:return Cp;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Tp}}(t.type)}},ym=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Ep;case 35664:return em;case 35665:return tm;case 35666:return nm;case 35674:return rm;case 35675:return im;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return sm;case 35668:case 35672:return cm;case 35669:case 35673:return lm;case 5125:return um;case 36294:return dm;case 36295:return fm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return _m}}(t.type)}},bm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},xm=/(\w+)(\])?(\[|\.)?/g;function Sm(e,t){e.seq.push(t),e.map[t.id]=t}function Cm(e,t,n){let r=e.name,i=r.length;for(xm.lastIndex=0;;){let a=xm.exec(r),o=xm.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Sm(n,l===void 0?new vm(s,e,t):new ym(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new bm(s),Sm(n,e)),n=e}}}var wm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Cm(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Tm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Em=37297,eh=0,th=new W;function nh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var rh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ih=new U;function ah(e){return e!==``}function oh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ch=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(e){return e.replace(ch,uh)}function uh(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return lh(n)}var dh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(e){return e.replace(dh,ph)}function ph(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function mh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var hh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},gh={302:`ENVMAP_MODE_REFRACTION`},_h={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vh(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return hh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:gh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_h[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ah).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ah).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ah).join(`
`)).length>0&&(g+=`
`)):(h=[mh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ah).join(`
`),g=[mh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=rh[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){G._getMatrix(th,G.workingColorSpace,e);let t=`mat3( ${th.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case L:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(G.getLuminanceCoefficients(ih),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ih.x.toFixed(4)}, ${ih.y.toFixed(4)}, ${ih.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ah).join(`
`)),o=lh(o),o=oh(o,n),o=sh(o,n),s=lh(s),s=oh(s,n),s=sh(s,n),o=fh(o),s=fh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Tm(i,i.VERTEX_SHADER,v),x=Tm(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=nh(i,b,`vertex`),n=nh(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new wm(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Em)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=eh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var yh=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xh(e),t.set(e,n)),n}},xh=class{constructor(e){this.id=yh++,this.code=e,this.usedTimes=0}};function Sh(e,t,n,r,i,a){let o=new hr,s=new bh,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=_d[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,M=!!x,N=M&&x.isPMREMTexture===!0,ae=!!i.aoMap,P=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,F=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:G.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:M,envMapMode:M&&x.mapping,envMapPMREM:N,envMapMaxLod:N?ft.length-1:null,envMapSize:N?ft[0].width:null,aoMap:ae,lightMap:P,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:F,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:P&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&G.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&G.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_d[t];n=_c.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new vh(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Ch(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function wh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Th(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Eh(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||wh),r.length>1&&r.sort(t||Th),i.length>1&&i.sort(t||Th)}}}function eg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Eh,e.set(t,[i])):n>=r.length?(i=new Eh,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function tg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var ng=0;function rg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ig(e){let t=new tg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new ir,o=new ir;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(rg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ng++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ag(e){let t=new ig(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function og(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ag(e),t.set(n,[a])):r>=i.length?(a=new ag(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cg=`uniform sampler2D shadow_pass;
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
}`,lg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ug=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],dg=new ir,fg=new U,pg=new U;function mg(e,t,n){let r=new ic,i=new H,a=new H,s=new En,c=new wc,l=new Tc,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new bc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:sg,fragmentShader:cg}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new po;v.setAttribute(`position`,new Sa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new gs(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){z(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new tr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new cc(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=pl,f.map.depthTexture.magFilter=pl}else u.isPointLight?(f.map=new sd(i.x),f.map.depthTexture=new lc(i.x,m)):(f.map=new tr(i.x,i.y),f.map.depthTexture=new cc(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=pl,f.map.depthTexture.magFilter=pl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fg.setFromMatrixPosition(u.matrixWorld),e.position.copy(fg),pg.copy(e.position),pg.add(lg[t]),e.up.copy(ug[t]),e.lookAt(pg),e.updateMatrixWorld(),n.makeTranslation(-fg.x,-fg.y,-fg.z),dg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(dg,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new tr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hg(e,t){let n=new function(){let t=!1,n=new En,r=null,i=new En(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=St[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),M=new En().fromArray(re),N=new En().fromArray(ie);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){M.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),M.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,M.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function gg(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new H,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):_t(`canvas`)}function C(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mt:G.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function A(e){re(e.target)}function j(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,A),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ie(t){t.removeEventListener(`dispose`,j),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let N=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ue(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=G.getPrimaries(G.workingColorSpace),r=i.colorSpace===``?null:G.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=be(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(le(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[rr]:e.REPEAT,[mc]:e.CLAMP_TO_EDGE,[fl]:e.MIRRORED_REPEAT},se={[pl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&xt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=pl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:pl),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ue(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=G.getPrimaries(G.workingColorSpace),r=i.colorSpace===``?null:G.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=be(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);le(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=id(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=id(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=xe(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=xe(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function pe(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ve(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ye(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):ae(i.depthTexture,0);let l=s.__webglTexture,u=ve(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ye(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(l.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=N;return e>=l.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,j),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ye(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),me(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),le(l,o),pe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}y.clear(),g.clear()}}function _g(e,t){return{convert:function(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`,bg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bc({vertexShader:vg,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gs(new fc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xg=class extends Ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new bg,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new H,ee=null,k=null,te=new iu;te.viewport=new En;let ne=new iu;ne.viewport=new En;let A=[te,ne],j=new mu,re=null,ie=null;function M(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new tr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new cc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;P(j,i);for(let e=0;e<a.length;e++)P(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=en*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new ad;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new iu,o.layers.enable(n),o.viewport=new En,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new uc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},Sg=new ir,Cg=new W;Cg.set(-1,0,0,0,1,0,0,0,1);function wg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cg),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Tg(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Eg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e_=null,t_=class{constructor(e={}){let{canvas:t=function(){let e=_t(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,re=[],ie=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,P=null,oe=null,se=null,ce=null;this._outputColorSpace=pt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new En,he=new En,ge=null,_e=new K(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new En(0,0,ye,be),Te=new En(0,0,ye,be),Ee=!1,et=new ic,tt=new oc,nt=!1,rt=!1,it=new ir,at=new U,ot=new En,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let F=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,I,mt,L,R,ht,vt,bt,xt,St,Ct,wt,Tt,Et,en,tn,V,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,H,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),F===null){let t=`webgl2`;if((F=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,H,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),B(`WebGLRenderer: `+e.message),e}function cn(){dt=new uf(F),dt.init(),an=new _g(F,dt),ft=new wd(F,dt,e,an),I=new hg(F,dt),ft.reversedDepthBuffer&&b&&I.buffers.depth.setReversed(!0),oe=F.createFramebuffer(),se=F.createFramebuffer(),ce=F.createFramebuffer(),mt=new pf(F),L=new Ch,R=new gg(F,dt,I,L,ft,an,mt),ht=new lf(N),vt=new od(F),on=new Sd(F,vt),bt=new df(F,vt,mt,on),xt=new hf(F,bt,vt,on,mt),V=new mf(F,ft,R),Et=new Td(L),St=new Sh(N,ht,dt,ft,on,Et),Ct=new wg(N,L),wt=new eg,Tt=new og(dt),tn=new xd(N,ht,I,xt,S,u),en=new mg(N,xt,ft),sn=new Tg(F,mt,ft,I),nn=new Cd(F,dt,mt),rn=new ff(F,dt,mt),mt.programs=St.programs,N.capabilities=ft,N.extensions=dt,N.properties=L,N.renderLists=wt,N.shadowMap=en,N.state=I,N.info=mt}C!==1009&&(M=new _f(C,t.width,t.height,s,r,i));let ln=new xg(N,F);function H(e){e.preventDefault(),yt(`WebGLRenderer: Context Lost.`),ae=!0}function un(){yt(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;cn(),mt.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function dn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){St.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&St.releaseShaderCache(e)})(e),L.remove(e)}(t)}function W(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),nt===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=ln,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){ln.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),I.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){I.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=w.has(t)}if(e){let e=de.texture.type,t=T.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferuiv(F.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,F.clearBufferiv(F.COLOR,0,D))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,H,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),M!==null&&M.dispose(),tn.dispose(),wt.dispose(),Tt.dispose(),R.dispose(),L.dispose(),ht.dispose(),xt.dispose(),bt.dispose(),on.dispose(),sn.dispose(),St.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,mn),ln.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=st),R.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=de===null?N.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:G.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ht.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(_=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=L.get(r),x=j.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;Et.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Et.numPlanes||b.numIntersection!==Et.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Sn(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):Cn(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(I.useProgram(w.program)&&(D=E=T=!0),r.id!==fe&&(fe=r.id,E=!0),T||pe!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,x.state.sunShadowMap,R),x.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,x.state.directionalShadowMap,R),x.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,x.state.spotShadowMap,R),x.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,x.state.pointShadowMap,R)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,R),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,R),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&V.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(e_===null&&(e_=new vs(Eg,16,16,ee,g),e_.name=`DFG_LUT`,e_.minFilter=o,e_.magFilter=o,e_.wrapS=mc,e_.wrapT=mc,e_.generateMipmaps=!1,e_.needsUpdate=!0),e_)),E){if(O.setValue(F,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&Ct.refreshFogUniforms(k,a),Ct.refreshMaterialUniforms(k,r,xe,be,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}wm.upload(F,wn(b),k,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(wm.upload(F,wn(b),k,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,w),sn.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=bt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;on.setup(i,r,c,n,l);let _,v=nn;if(l!==null&&(_=vt.get(l),(v=rn).setIndex(_)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(F.LINES)):v.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*lt()),i.isLineSegments?v.setMode(F.LINES):i.isLineLoop?v.setMode(F.LINE_LOOP):v.setMode(F.LINE_STRIP)}else i.isPoints?v.setMode(F.POINTS):i.isSprite&&v.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),j=Tt.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),P!==null&&P.updateLights(j.state.lightsArray),rt=this.localClippingEnabled,(nt=Et.init(this.clippingPlanes,rt))===!0&&Et.setGlobalState(this.clippingPlanes,t),P!==null&&en.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];W(o,n,t,e),r.add(o)}else W(i,n,t,e),r.add(i)}}),j=ie.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new ad;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=xt.update(e),a=e.material;a.visible&&A.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,ot.z,s,t)}}else a.visible&&A.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),nt===!0&&Et.setGlobalState(N.clippingPlanes,n),r&&I.viewport(me.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new tr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:G.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(_e),(ve=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ct&&tn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),nt===!0&&Et.setGlobalState(N.clippingPlanes,r),bn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),N.toneMapping=f}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=st);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=St.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=St.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=St.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=St.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=wm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,ln.setAnimationLoop(e),e===null?gn.stop():gn.start()},ln.addEventListener(`sessionstart`,mn),ln.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;P!==null&&P.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=M!==null&&(de===null||n)&&M.begin(N,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,de),j=Tt.get(e,ie.length),j.init(t),j.state.textureUnits=R.getTextureUnits(),ie.push(j),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,gt,t.reversedDepth),rt=this.localClippingEnabled,nt=Et.init(this.clippingPlanes,rt),A=wt.get(e,re.length),A.init(),re.push(A),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,N.sortObjects)}_n(e,t,0,N.sortObjects),A.finish(),P!==null&&P.updateLights(j.state.lightsArray),N.sortObjects===!0&&A.sort(Se,Ce),(ct=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&tn.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&Et.beginShadows();let i=j.state.shadowsArray;if(en.render(i,e,t),nt===!0&&Et.endShadows(),(r&&M.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);ct&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(A,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),ct&&tn.render(e),vn(A,e,t)}de!==null&&ue===0&&(R.updateMultisampleRenderTarget(de),R.updateRenderTargetMipmap(de)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),on.resetDefaultState(),fe=-1,pe=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],R.setTextureUnits(j.state.textureUnits),nt===!0&&Et.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,re.pop(),A=re.length>0?re[re.length-1]:null,P!==null&&P.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,I.viewport(me),I.scissor(he),I.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(me),I.scissor(he),I.setScissorTest(ge),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,se),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,I.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return gt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}},n_={id:`ablage`,voxel:1,farben:{a:`holz-hell`,b:`holz-dunkel`},schichten:[`.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.`.split(`,`),`.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaabbbbbbbbbbbbbbaaaaaaaaa,aaaaaaaabbbbbbbbbbbbbbbbaaaaaaaa,aaaaaaaabbbbbbbbbbbbbbbbaaaaaaaa,aaaaaaaabbbbbbbbbbbbbbbbaaaaaaaa,aaaaaaaabbbbbbbbbbbbbbbbaaaaaaaa,aaaaaaaabbbbbbbbbbbbbbbbaaaaaaaa,aaaaaaaabbbbbbbbbbbbbbbbaaaaaaaa,aaaaaaaabbbbbbbbbbbbbbbbaaaaaaaa,aaaaaaaabbbbbbbbbbbbbbbbaaaaaaaa,aaaaaaaaabbbbbbbbbbbbbbaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaabbbbbbbbbbbbbbbbbbbbbbbbbbaaa,aabbbbbbbbbbbbbbbbbbbbbbbbbbbbaa,aabbbbbbbbbbbbbbbbbbbbbbbbbbbbaa,aabbbbbbbbbbbbbbbbbbbbbbbbbbbbaa,aabbbbbbbbbbbbbbbbbbbbbbbbbbbbaa,aabbbbbbbbbbbbbbbbbbbbbbbbbbbbaa,aabbbbbbbbbbbbbbbbbbbbbbbbbbbbaa,aabbbbbbbbbbbbbbbbbbbbbbbbbbbbaa,aabbbbbbbbbbbbbbbbbbbbbbbbbbbbaa,aabbbbbbbbbbbbbbbbbbbbbbbbbbbbaa,aabbbbbbbbbbbbbbbbbbbbbbbbbbbbaa,aabbbbbbbbbbbbbbbbbbbbbbbbbbbbaa,aabbbbbbbbbbbbbbbbbbbbbbbbbbbbaa,aaabbbbbbbbbbbbbbbbbbbbbbbbbbaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.`.split(`,`),`.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaa..............aaaaaaaaa,aaaaaaaa................aaaaaaaa,aaaaaaaa................aaaaaaaa,aaaaaaaa................aaaaaaaa,aaaaaaaa................aaaaaaaa,aaaaaaaa................aaaaaaaa,aaaaaaaa................aaaaaaaa,aaaaaaaa................aaaaaaaa,aaaaaaaa................aaaaaaaa,aaaaaaaaa..............aaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaa..........................aaa,aa............................aa,aa............................aa,aa............................aa,aa............................aa,aa............................aa,aa............................aa,aa............................aa,aa............................aa,aa............................aa,aa............................aa,aa............................aa,aa............................aa,aaa..........................aaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.`.split(`,`)]},r_={id:`arbeitstheke`,voxel:4,farben:{a:`holz-nacht`,b:`holz-dunkel`,c:`lack`},schichten:[`................................,................................,................................,.aabaabaabaabaabaabaabaabaabaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aabaabaabaabaabaabaabaabaabaab.,................................,................................`.split(`,`),`................................,................................,................................,.aabaabaabaabaabaabaabaabaabaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aabaabaabaabaabaabaabaabaabaab.,................................,................................`.split(`,`),`................................,................................,................................,.aabaabaabaabaabaabaabaabaabaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aabaabaabaabaabaabaabaabaabaab.,................................,................................`.split(`,`),`................................,................................,................................,.aabaabaabaabaabaabaabaabaabaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aabaabaabaabaabaabaabaabaabaab.,................................,................................`.split(`,`),`................................,................................,................................,.aabaabaabaabaabaabaabaabaabaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aabaabaabaabaabaabaabaabaabaab.,................................,................................`.split(`,`),`................................,................................,................................,.aabaabaabaabaabaabaabaabaabaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aabaabaabaabaabaabaabaabaabaab.,................................,................................`.split(`,`),`................................,................................,................................,.aabaabaabaabaabaabaabaabaabaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aabaabaabaabaabaabaabaabaabaab.,................................,................................`.split(`,`),`................................,................................,................................,.aabaabaabaabaabaabaabaabaabaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaab.,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.baaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,.aabaabaabaabaabaabaabaabaabaab.,................................,................................`.split(`,`),`................................,................................,................................,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,.bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.,................................,................................`.split(`,`),`cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc.cccccccccccccccccccccccccccccccc`.split(`.`),`bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................`.split(`,`)]},i_={id:`beispiel-laterne`,voxel:2,farben:{d:`holz-dunkel`,g:`laterne`},schichten:[[`.........`,`....d....`,`..ddddd..`,`..ddddd..`,`.ddddddd.`,`..ddddd..`,`..ddddd..`,`....d....`,`.........`],[`.........`,`...ggg...`,`..ggggg..`,`.ggggggg.`,`.ggggggg.`,`.ggggggg.`,`..ggggg..`,`...ggg...`,`.........`],[`...ggg...`,`.ggggggg.`,`.ggggggg.`,`ggggggggg`,`ggggggggg`,`ggggggggg`,`.ggggggg.`,`.ggggggg.`,`...ggg...`],[`..ggggg..`,`.ggggggg.`,`ggggggggg`,`ggggggggg`,`ggggggggg`,`ggggggggg`,`ggggggggg`,`.ggggggg.`,`..ggggg..`],[`..ggggg..`,`.ggggggg.`,`ggggggggg`,`ggggggggg`,`ggggggggg`,`ggggggggg`,`ggggggggg`,`.ggggggg.`,`..ggggg..`],[`..ggggg..`,`.ggggggg.`,`ggggggggg`,`ggggggggg`,`ggggggggg`,`ggggggggg`,`ggggggggg`,`.ggggggg.`,`..ggggg..`],[`...ggg...`,`.ggggggg.`,`.ggggggg.`,`ggggggggg`,`ggggggggg`,`ggggggggg`,`.ggggggg.`,`.ggggggg.`,`...ggg...`],[`.........`,`...ggg...`,`..ggggg..`,`.ggggggg.`,`.ggggggg.`,`.ggggggg.`,`..ggggg..`,`...ggg...`,`.........`],[`.........`,`....d....`,`..ddddd..`,`..ddddd..`,`.ddddddd.`,`..ddddd..`,`..ddddd..`,`....d....`,`.........`]]},a_={id:`beispiel-nigiri`,voxel:2,farben:{r:`reis`,l:`lachs`,h:`lachs-hell`},schichten:[[`.................`,`....rrrrrrrrr....`,`..rrrrrrrrrrrrr..`,`.rrrrrrrrrrrrrrr.`,`.rrrrrrrrrrrrrrr.`,`.rrrrrrrrrrrrrrr.`,`..rrrrrrrrrrrrr..`,`....rrrrrrrrr....`,`.................`],[`......rrrrr......`,`...rrrrrrrrrrr...`,`.rrrrrrrrrrrrrrr.`,`.rrrrrrrrrrrrrrr.`,`rrrrrrrrrrrrrrrrr`,`.rrrrrrrrrrrrrrr.`,`.rrrrrrrrrrrrrrr.`,`...rrrrrrrrrrr...`,`......rrrrr......`],[`.................`,`....rrrrrrrrr....`,`..rrrrrrrrrrrrr..`,`.rrrrrrrrrrrrrrr.`,`.rrrrrrrrrrrrrrr.`,`.rrrrrrrrrrrrrrr.`,`..rrrrrrrrrrrrr..`,`....rrrrrrrrr....`,`.................`],[`...lhlllhlllhl...`,`.llhlllhlllhlllh.`,`llhlllhlllhlllhll`,`lhlllhlllhlllhlll`,`hlllhlllhlllhlllh`,`lllhlllhlllhlllhl`,`llhlllhlllhlllhll`,`.hlllhlllhlllhll.`,`...lhlllhlllhl...`],[`........h........`,`...hlllhlllhll...`,`.lhlllhlllhlllhl.`,`lhlllhlllhlllhlll`,`hlllhlllhlllhlllh`,`lllhlllhlllhlllhl`,`.lhlllhlllhlllhl.`,`...llhlllhlllh...`,`........h........`]]},o_={id:`beispiel-teller`,voxel:2,farben:{p:`porzellan`},schichten:[[`.......................`,`.......................`,`.......................`,`...........p...........`,`........ppppppp........`,`......ppppppppppp......`,`.....ppppppppppppp.....`,`.....ppppppppppppp.....`,`....ppppppppppppppp....`,`....ppppppppppppppp....`,`....ppppppppppppppp....`,`...ppppppppppppppppp...`,`....ppppppppppppppp....`,`....ppppppppppppppp....`,`....ppppppppppppppp....`,`.....ppppppppppppp.....`,`.....ppppppppppppp.....`,`......ppppppppppp......`,`........ppppppp........`,`...........p...........`,`.......................`,`.......................`,`.......................`],[`.........ppppp.........`,`......ppppppppppp......`,`.....ppppppppppppp.....`,`...ppppppppppppppppp...`,`...ppppppppppppppppp...`,`..ppppppppppppppppppp..`,`.ppppppppppppppppppppp.`,`.ppppppppppppppppppppp.`,`.ppppppppppppppppppppp.`,`ppppppppppppppppppppppp`,`ppppppppppppppppppppppp`,`ppppppppppppppppppppppp`,`ppppppppppppppppppppppp`,`ppppppppppppppppppppppp`,`.ppppppppppppppppppppp.`,`.ppppppppppppppppppppp.`,`.ppppppppppppppppppppp.`,`..ppppppppppppppppppp..`,`...ppppppppppppppppp...`,`...ppppppppppppppppp...`,`.....ppppppppppppp.....`,`......ppppppppppp......`,`.........ppppp.........`],[`.........ppppp.........`,`......ppppp.ppppp......`,`.....pp.........pp.....`,`...pp.............pp...`,`...p...............p...`,`..p.................p..`,`.pp.................pp.`,`.p...................p.`,`.p...................p.`,`pp...................pp`,`pp...................pp`,`p.....................p`,`pp...................pp`,`pp...................pp`,`.p...................p.`,`.p...................p.`,`.pp.................pp.`,`..p.................p..`,`...p...............p...`,`...pp.............pp...`,`.....pp.........pp.....`,`......ppppp.ppppp......`,`.........ppppp.........`]]},s_={id:`beispiel-theke`,voxel:4,farben:{d:`holz-dunkel`,h:`holz-hell`},schichten:[`dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd`.split(`.`),`dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd.dddddddddddddddddddddddddddddddddddddddd`.split(`.`)]},c_={id:`boden`,voxel:8,farben:{a:`holz-nacht`},schichten:[[`aaaaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaaaa`]]},l_={id:`gast-frosch`,voxel:2,farben:{a:`gast-gruen`,b:`reis`,c:`stoff-indigo`,d:`wange`,e:`nacht`},schichten:[[`................`,`.....aaaaaa.....`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaabbbbbbbbaaa.`,`..aabbbbbbbbaa..`,`.....bbbbbb.....`,`................`],[`................`,`.....aaaaaa.....`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaabbbbbbbbaaa.`,`..aabbbbbbbbaa..`,`.....bbbbbb.....`,`................`],[`................`,`.....aaaaaa.....`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaabbbbbbbbaaa.`,`..aabbbbbbbbaa..`,`.....bbbbbb.....`,`................`],[`................`,`.....aaaaaa.....`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaabbbbbbbbaaa.`,`..aabbbbbbbbaa..`,`.....bbbbbb.....`,`................`],[`................`,`.....aaaaaa.....`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaabbbbbbbbaaa.`,`..aabbbbbbbbaa..`,`.....bbbbbb.....`,`................`],[`................`,`......aaaa......`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaabbbbbbbbaaa.`,`..aabbbbbbbbaa..`,`......bbbb......`,`................`],[`................`,`................`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaabbbbbbbbaaa.`,`..aabbbbbbbbaa..`,`................`,`................`],[`................`,`................`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaabbbbbbbbaaa.`,`..aabbbbbbbbaa..`,`................`,`................`],[`................`,`................`,`...aaaaaaaaaa...`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`..aabbbbbbbbaa..`,`...abbbbbbbba...`,`................`,`................`],[`................`,`................`,`....cccccccc....`,`..cccccccccccc..`,`..cccccccccccc..`,`..cccccccccccc..`,`..cccccccccccc..`,`..cccccccccccc..`,`..cccccccccccc..`,`....cccccccc....`,`................`,`................`],[`................`,`................`,`.....cccccc.....`,`...cccaaaaccc...`,`..ccaaaaaaaacc..`,`..ccaaaaaaaacc..`,`..ccaaaaaaaacc..`,`..ccaaaaaaaacc..`,`...cccaaaaccc...`,`.....cccccc.....`,`................`,`................`],[`................`,`......aaaa......`,`...aaaaaaaaaa...`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`...aaaaaaaaaa...`,`......aaaa......`,`................`],[`................`,`...aaaaaaaaaa...`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`..aaaaaaaaaaaa..`,`...aaaaaaaaaa...`,`................`],[`................`,`...aaaaaaaaaa...`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`...aaaaaaaaaa...`,`................`],[`................`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`..dddaaaaaaddd..`,`................`],[`................`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`..aaaaaaaaaaaa..`,`................`],[`................`,`...aaaaaaaaaa...`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`..aaaaaaaaaaaa..`,`...aaaaaaaaaa...`,`................`],[`................`,`....aaaaaaaa....`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`..aaaaaaaaaaaa..`,`....aaaaaaaa....`,`................`],[`................`,`................`,`....aaaaaaaa....`,`...aaaaaaaaaa...`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`....aaaaaaaa....`,`................`,`................`],[`................`,`................`,`................`,`................`,`................`,`..aaaa....aaaa..`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`..aaaa....aaaa..`,`...aa......aa...`,`................`],[`................`,`................`,`................`,`................`,`...aa......aa...`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`..abeb....beba..`,`................`],[`................`,`................`,`................`,`................`,`...aa......aa...`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`..abeb....beba..`,`................`],[`................`,`................`,`................`,`................`,`...aa......aa...`,`..aaaa....aaaa..`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`.aaaaaa..aaaaaa.`,`..abbb....bbba..`,`................`],[`................`,`................`,`................`,`................`,`................`,`..aaaa....aaaa..`,`..aaaa....aaaa..`,`..aaaa....aaaa..`,`..aaaa....aaaa..`,`..aaaa....aaaa..`,`................`,`................`]]},u_={id:`gast-katze`,voxel:2,farben:{a:`fell`,b:`reis`,c:`lack-rot`,d:`wange`,e:`nacht`,f:`fell-dunkel`},schichten:[[`................`,`.....aaaaaa.....`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaabbbbbbaaaa.`,`..aaabbbbbbaaa..`,`.....bbbbbb.....`,`................`],[`................`,`.....aaaaaa.....`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaabbbbbbaaaa.`,`..aaabbbbbbaaa..`,`.....bbbbbb.....`,`................`],[`................`,`.....aaaaaa.....`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaabbbbbbaaaa.`,`..aaabbbbbbaaa..`,`.....bbbbbb.....`,`................`],[`................`,`.....aaaaaa.....`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaabbbbbbaaaa.`,`..aaabbbbbbaaa..`,`.....bbbbbb.....`,`................`],[`................`,`.....aaaaaa.....`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaabbbbbbaaaa.`,`..aaabbbbbbaaa..`,`.....bbbbbb.....`,`................`],[`................`,`......aaaa......`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaabbbbbbaaaa.`,`..aaabbbbbbaaa..`,`......bbbb......`,`................`],[`................`,`................`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaabbbbbbaaaa.`,`..aaabbbbbbaaa..`,`................`,`................`],[`................`,`................`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaabbbbbbaaaa.`,`..aaabbbbbbaaa..`,`................`,`................`],[`................`,`................`,`...aaaaaaaaaa...`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`..aaabbbbbbaaa..`,`...aabbbbbbaa...`,`................`,`................`],[`................`,`................`,`....cccccccc....`,`..cccccccccccc..`,`..cccccccccccc..`,`..cccccccccccc..`,`..cccccccccccc..`,`..cccccccccccc..`,`..cccccccccccc..`,`....cccccccc....`,`................`,`................`],[`................`,`................`,`.....cccccc.....`,`...cccccccccc...`,`..cccccccccccc..`,`..cccccccccccc..`,`..cccccccccccc..`,`..cccccccccccc..`,`...cccccccccc...`,`.....cccccc.....`,`................`,`................`],[`................`,`................`,`................`,`....aaaaaaaa....`,`...aaaaaaaaaa...`,`...aaaaaaaaaa...`,`...aaaaaaaaaa...`,`...aaaaaaaaaa...`,`....abbbbbba....`,`................`,`................`,`................`],[`................`,`................`,`....aaaaaaaa....`,`...aaaaaaaaaa...`,`...aaaaaaaaaa...`,`...aaaaaaaaaa...`,`...aaaaaaaaaa...`,`...aaaaaaaaaa...`,`...aaaaaaaaaa...`,`....aaaaaaaa....`,`................`,`................`],[`................`,`....aaaaaaaa....`,`...aaaaaaaaaa...`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`...aaaaaaaaaa...`,`....abbbbbba....`,`................`],[`................`,`...aaaaaaaaaa...`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`..aaaaaaaaaaaa..`,`..aaaaaaaaaaaa..`,`...aabbddbbaa...`,`................`],[`................`,`...aaaaaaaaaa...`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`..aaaaaaaaaaaa..`,`...aaaaaaaaaa...`,`................`],[`................`,`...aaaaaaaaaa...`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`..aaaaaaaaaaaa..`,`...aaeaaaaeaa...`,`................`],[`................`,`...aaaaaaaaaa...`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`..aaaaaaaaaaaa..`,`...aaeaaaaeaa...`,`................`],[`................`,`...aaaaaaaaaa...`,`..aaaaaaaaaaaa..`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaa.`,`..aaaaaaaaaaaa..`,`...aaaaaaaaaa...`,`................`],[`................`,`...ffffaaaaaa...`,`..fffffaaaaaaa..`,`..fffffaaaaaaa..`,`.ffffffaaaaaaaa.`,`.ffffffaaaaaaaa.`,`.ffffffaaaaaaaa.`,`.ffffffaaaaaaaa.`,`..fffffaaaaaaa..`,`..fffffaaaaaaa..`,`...ffffaaaaaa...`,`................`],[`................`,`....fffaaaaa....`,`...ffffaaaaaa...`,`..fffffaaaaaaa..`,`..fffffaaaaaaa..`,`..fffffaaaaaaa..`,`..fffffaaaaaaa..`,`..fffffaaaaaaa..`,`..fffffaaaaaaa..`,`...ffffaaaaaa...`,`....fffaaaaa....`,`................`],[`................`,`................`,`....fffaaaaa....`,`...ffffaaaaaa...`,`...ffffaaaaaa...`,`.aaaaaaaaaaaaaa.`,`.aaddaaaaaaddaa.`,`...ffffaaaaaa...`,`...ffffaaaaaa...`,`....fffaaaaa....`,`................`,`................`],[`................`,`................`,`................`,`................`,`......faaa......`,`..aaaafaaaaaaa..`,`..aaaafaaaaaaa..`,`......faaa......`,`................`,`................`,`................`,`................`],[`................`,`................`,`................`,`................`,`................`,`...aa......aa...`,`...aa......aa...`,`................`,`................`,`................`,`................`,`................`]]},d_={id:`gurken-maki`,voxel:1,farben:{a:`nori`,b:`reis-schatten`,c:`reis`,d:`nori-glanz`,e:`gurke`,f:`gurke-schale`},schichten:[`....aaaaa..........aaaaa....,..aaabccaaa......adaccbada..,.daccbccbbaa....aacccccccaa.,.dcccccbbcca....accbcccccca.,aaccbeeeccbaa..aabcccfffcbaa,acccfeeeebcca..acbbceeeeecca,acccfeeeeccca..acccceeeeecba,acccfeeeeccca..dcccbeeeeebca,aaccbeeeccbaa..aacccceeeccda,.accccccbcca....abcccccbcca.,.aaccccbccaa....aacccccccaa.,..aaacbcdaa......aaabcbaaa..,....adaaa..........aaaad....,............................,............................,....aaaaa..........daaaa....,..addcccaad......aaacccaaa..,.aaccccbcbaa....aabccbcccaa.,.accceeecbca....abcbcbcbcba.,aacbeeeeebbaa..aacceeeccccaa,accceeeeeccca..acceeeefcccca,abbceeeeecbba..dcceeeefcccca,dbcccfffcbbca..dcceeeefcbcca,adccbcccbccda..aabceeecccbaa,.accccbbccca....acccbbccbca.,.aacccccccaa....aacccccccaa.,..adacbcaaa......aaacccaaa..,....aaaaa..........aaaaa....`.split(`,`),`....daaaa..........daaaa....,..daacccaaa......aadcccaaa..,.aacccbcccaa....aacccbcbcaa.,.acbbcccccba....accbccbcbca.,aabcceeecccaa..adccbcfffbcaa,abcbfeeeeccba..acccceeeeebcd,dbccfeeeebcba..acccbeeeeecca,acccfeeeeccca..acccceeeeecca,aaccceeebccaa..aabcbceeeccaa,.acccbccccca....dccccccccca.,.aaccccccbaa....aacccccccaa.,..addcccada......ddacccaad..,....aaada..........adaad....,............................,............................,....adaaa..........aaaad....,..aaacccaaa......aaacccaaa..,.dacccccccaa....aabbcccccaa.,.accceeecbba....acbcbcccbca.,adbceeeeeccaa..aacceeeccccaa,abcbeeeeeccca..acceeeefcbcca,accceeeeebcca..acceeeefbcbca,accccfffccbca..acbeeeefcbcba,aacccccbccbaa..aabceeebcccad,.dbccbbcbcca....accccccccca.,.aacccccccaa....aaccccccbaa.,..aaacccdda......aadcccaaa..,....aaaaa..........aaaaa....`.split(`,`),`....aaaaa..........aaada....,..adacccaaa......aaacccaad..,.adccccbccaa....adbbcccccaa.,.abcbbccccca....accccbcccba.,aabcceeecccaa..aaccccfffccda,acccfeeeeccca..acccceeeeebcd,acccfeeeeccca..accbceeeeecba,acccfeeeeccba..acccceeeeeccd,aaccbeeecbbaa..aacccceeeccaa,.accbcbbccba....dccccccccca.,.adcbcccccaa....aacccbccbaa.,..adacccaaa......aaacbcaaa..,....aaada..........aaaad....,............................,............................,....aaadd..........aadaa....,..aaacbcaaa......aaabccaad..,.adcccbccbaa....dacccbcccaa.,.accbeeecccd....acbbbccccba.,dacceeeeeccaa..adcceeeccccaa,abcceeeeebbba..acceeeefbccca,abbceeeeebbca..abbeeeefcbbcd,abcccfffcccca..acceeeefcccca,aacccccccccaa..aabceeebccbaa,.abcbbcbccca....accccbcccca.,.aacccbbccaa....aacccbcbcaa.,..aaacccaaa......addcccaaa..,....aaaaa..........aaada....`.split(`,`),`....aaaaa..........aaaaa....,..aaacccaaa......aaacccaaa..,.dacccbcccaa....aacccccbbaa.,.acccccccbca....abbcccccbca.,aaccceeebccad..adbcccfffccaa,acccfeeeebccd..acccceeeeeccd,acccfeeeebcca..dcccceeeeecba,dcbbfeeeebcca..abccbeeeeebca,ddccceeecccad..dabccbeeebcaa,.dcbbcccccca....accccbcccca.,.aabccbbccad....aaccccccbaa.,..aaaccbaaa......aadbcbada..,....aaaaa..........aaaad....,............................,............................,....aaaaa..........aaaaa....,..aadbccaaa......aaacccaaa..,.aacbccbbbaa....aaccccbccad.,.accceeecccd....accccbcbcca.,aacceeeeeccad..aacbeeeccccaa,accceeeeebbca..dcceeeefbccca,accceeeeecbcd..dbceeeefbcbca,accccfffcccca..dcbeeeefbbcca,aacccbbccccaa..adcceeeccbcaa,.acbccbccbca....acccccccbba.,.daccbccbbaa....aabcbccccaa.,..aaabccaad......daaccbaaa..,....adada..........adaaa....`.split(`,`),`....aaaaa..........adaaa....,..aaacccaaa......addcccaaa..,.adcccbcbbaa....aacccccccaa.,.dccbbbccccd....acbccccccca.,dabcceeebccda..aabbccfffbcaa,acccfeeeeccca..abcbceeeeecba,acccfeeeecbca..acccceeeeebba,acbcfeeeebcca..abcbceeeeecca,aaccceeecccaa..aabcbbeeeccdd,.acccbccbcba....accccbcccca.,.aabccccbcaa....aaccccccbaa.,..aaacccaaa......daacccaaa..,....aaaaa..........aaaaa....,............................,............................,....aaaaa..........aaaaa....,..daacbcaaa......daacccaaa..,.aacbcbcccaa....aaccbcbbcaa.,.acbceeeccca....acccccccbca.,aacbeeeeecbaa..dacceeebcccad,accceeeeebcca..acceeeefbbbca,accceeeeecbcd..acbeeeefbccba,abcbbfffbcbba..dcceeeefbcccd,aacccccccccaa..aacbeeeccccaa,.abcccccccba....dccbcccccca.,.aabcbccbcda....aacbcbbbcaa.,..aaaccbaaa......aaabccaaa..,....aaaaa..........aadaa....`.split(`,`),`....aaaaa..........aaaaa....,..aaacccaaa......aaacbcaaa..,.aacbbccccaa....aacbcccbcaa.,.dccccbcccca....acbbcbcccca.,dabcceeecccaa..aaccccfffccaa,acbcfeeeebccd..abccceeeeeccd,acccfeeeeccca..acbcbeeeeecca,abbcfeeeecbca..acccbeeeeecca,aaccceeebcbaa..aacccceeeccaa,.accccccbcca....accccccccba.,.aacccbcccad....aacccccccaa.,..aaacccaaa......adacbcaaa..,....aaada..........aaada....,............................,............................,....dadaa..........aaaaa....,..aaacccaaa......aaacccaaa..,.adccccbccaa....aaccbcbcbaa.,.accbeeeccca....acbccbccbba.,aacceeeeecbaa..aacbeeeccbcaa,acbceeeeebcca..acceeeefcbcca,acbceeeeeccca..acbeeeefbccca,accbbfffcccca..acceeeefcccba,aacccccbcbbaa..dacbeeecbccda,.acccbcccbca....accccbcccca.,.aacccccbcda....aacccbcbcaa.,..aaacccaaa......aaaccbaaa..,....aaaaa..........aadaa....`.split(`,`),`....aaaaa..........aaaad....,..aaacccaaa......addcccaaa..,.aacccbcccaa....aacbbccccad.,.accccccccba....dbcccbcccca.,aaccceeecccaa..aabbbbfffcbda,abbcfeeeeccba..acbcceeeeecca,acccfeeeeccca..abbcceeeeecca,acccfeeeeccba..abcbbeeeeecca,aaccceeecccaa..aacccceeeccaa,.accccbccbca....accccccbbca.,.adbcccbccad....aabbcccbcaa.,..aaabccaaa......adacccaaa..,....daaaa..........aaaaa....,............................,............................,....aaada..........daaaa....,..daacbcada......aaaccbdaa..,.aaccbccbcda....aacbcbbccaa.,.accceeebcba....accccccbbba.,adbceeeeeccaa..dacceeebcccaa,dbcbeeeeecccd..acceeeefccccd,abcceeeeebcca..acbeeeefbccca,acccbfffcccca..abceeeefbcbca,aaccccccccbaa..aacbeeeccccaa,.accbcccccca....acccccccccd.,.aaccbccbcaa....aabbcbcccaa.,..aaaccbaaa......aaacbcaaa..,....daada..........aaaaa....`.split(`,`),`....daada..........aaaaa....,..aadcccaaa......adacccaaa..,.dacbbccccaa....aacccccccaa.,.acbbccbccca....acbcccbbcca.,aabcceeecbbda..aaccbcfffbcaa,abccfeeeeccca..accbceeeeecca,acccfeeeeccba..acccbeeeeecca,acccfeeeeccba..accbceeeeecca,aaccceeebccaa..aabccceeecbaa,.abbccccbbca....acccbcccbca.,.aaccbbccbaa....aacbbccccaa.,..adaccbaaa......aadcccaaa..,....dadaa..........aaaaa....,............................,............................,....aaaaa..........aaaaa....,..aadbccaaa......aadcccaad..,.dacbcbcccaa....aaccccbbbaa.,.accceeebbca....abbbcbcccca.,aacceeeeecbaa..adbbeeebbccaa,accceeeeebcbd..acbeeeefcbccd,accceeeeebcca..acceeeefccbca,accccfffcccba..abbeeeefbcbba,adcccccbcbcaa..adcceeebbbcda,.acccbccccca....dccbcbccbba.,.aaccccbbcaa....aaccccbccaa.,..aaacbcaad......aaaccbaaa..,....aaaad..........aaaaa....`.split(`,`),`....aaaaa..........aaada....,..aaacccdaa......aaacccaaa..,.aabccccbcaa....ddcbcccbcaa.,.accbcccbcca....acbcbcbccca.,aaccbeeecccaa..aaccccfffcbaa,acbcfeeeecbca..acccceeeeecca,acccfeeeeccca..accbceeeeecca,dccbfeeeecbca..acccceeeeecca,aabcbeeecccaa..aacccceeecbaa,.dcccccbccca....accccccccca.,.aaccccbccad....aaccbccbcaa.,..aaaccbaaa......aaacbcaaa..,....aaaaa..........aaaad....,............................,............................,....aaaaa..........aaada....,..daacccada......aadcbbaaa..,.dacbcccccad....aacbcccccaa.,.abcceeeccba....abccccbbcba.,aacceeeeeccaa..ddcbeeeccccaa,accbeeeeeccba..acceeeefcccca,accceeeeeccca..abbeeeefbccca,abcccfffcccca..acceeeefcccba,aaccbccccccaa..aacceeecbccaa,.acccccbccca....dcbccbbbccd.,.adcbbccccaa....aaccccccbaa.,..aadcccdaa......aaacccaaa..,....ddada..........daaaa....`.split(`,`),`............................,............................,............................,............................,.....eee.............fff....,....feeee...........eeeee...,....feeee...........eeeee...,....feeee...........eeeee...,.....eee.............eee....,............................,............................,............................,............................,............................,............................,............................,............................,............................,.....eee....................,....eeeee..........eee......,....eeeee.........eeeef.....,....eeeee.........eeeef.....,.....fff..........eeeef.....,...................eee......,............................,............................,............................,............................`.split(`,`)]},f_={id:`hilfe-hand`,voxel:1,farben:{h:`porzellan-rand`,r:`nacht`},schichten:[[`....rrr...........`,`...rhhhr..........`,`...rhhhr..........`,`...rhhhr..........`,`...rhhhr..........`,`...rhhhr..........`,`...rhhhr..........`,`...rhhhrrr........`,`...rhhhrhhrrr.....`,`...rhhhrhhrhhrr...`,`...rhhhrhhrhhrhr..`,`rrrrhhhhhhhhhrhhr.`,`rhhrhhhhhhhhhhhhr.`,`rhhhhhhhhhhhhhhhr.`,`.rhhhhhhhhhhhhhhr.`,`..rhhhhhhhhhhhhhr.`,`..rhhhhhhhhhhhhr..`,`...rhhhhhhhhhhhr..`,`....rhhhhhhhhhr...`,`....rhhhhhhhhhr...`,`....rhhhhhhhhhr...`,`....rrrrrrrrrrr...`]]},p_={id:`hocker`,voxel:2,farben:{a:`holz-hell`,b:`holz-dunkel`,c:`lack-rot`},schichten:[[`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`],[`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`],[`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`],[`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`],[`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`],[`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`],[`..................`,`..................`,`..................`,`...aabbbbbbbbaa...`,`...aabbbbbbbbaa...`,`...bb........bb...`,`...bb........bb...`,`...bb........bb...`,`...bb........bb...`,`...bb........bb...`,`...bb........bb...`,`...bb........bb...`,`...bb........bb...`,`...aabbbbbbbbaa...`,`...aabbbbbbbbaa...`,`..................`,`..................`,`..................`],[`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`],[`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`],[`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`],[`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`],[`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`..................`,`...aa........aa...`,`...aa........aa...`,`..................`,`..................`,`..................`],[`......aaaaaa......`,`....aaaaaaaaaa....`,`...aaaaaaaaaaaa...`,`..aaaaaaaaaaaaaa..`,`.aaaaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaaaa.`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`.aaaaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaaaa.`,`..aaaaaaaaaaaaaa..`,`...aaaaaaaaaaaa...`,`....aaaaaaaaaa....`,`......aaaaaa......`],[`......aaaaaa......`,`....aaaaaaaaaa....`,`...aaaaaaaaaaaa...`,`..aaaaaaaaaaaaaa..`,`.aaaaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaaaa.`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`.aaaaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaaaa.`,`..aaaaaaaaaaaaaa..`,`...aaaaaaaaaaaa...`,`....aaaaaaaaaa....`,`......aaaaaa......`],[`..................`,`......cccccc......`,`....cccccccccc....`,`...cccccccccccc...`,`..cccccccccccccc..`,`..cccccccccccccc..`,`.cccccccccccccccc.`,`.cccccccccccccccc.`,`.cccccccccccccccc.`,`.cccccccccccccccc.`,`.cccccccccccccccc.`,`.cccccccccccccccc.`,`..cccccccccccccc..`,`..cccccccccccccc..`,`...cccccccccccc...`,`....cccccccccc....`,`......cccccc......`,`..................`],[`..................`,`..................`,`......cccccc......`,`....cccccccccc....`,`...cccccccccccc...`,`...cccccccccccc...`,`..cccccccccccccc..`,`..cccccccccccccc..`,`..cccccccccccccc..`,`..cccccccccccccc..`,`..cccccccccccccc..`,`..cccccccccccccc..`,`...cccccccccccc...`,`...cccccccccccc...`,`....cccccccccc....`,`......cccccc......`,`..................`,`..................`]]},m_={id:`lachs-nigiri`,voxel:1,farben:{a:`reis`,b:`reis-schatten`,c:`lachs`,d:`lachs-fett`,e:`lachs-hell`},schichten:[[`....................................`,`....................................`,`..............a.abba.a.b............`,`........abbaababbbaaababaaaa........`,`.......abaaababaabaaabbabaaaaa......`,`.....aaabaaaaaaaaabbabaaaaaaaba.....`,`.....abaaaaaaaabaaaaaaaaaaaaaaa.....`,`.....aaaaaabaaaabbbaaabaaabaaab.....`,`.....aaaaaababaaaaabaaaaaabaabaa....`,`....aaababaaaaaaaaaaaaaaabaaaba.....`,`....aaaaaabaaaaaabbaaaaaaaaabaaa....`,`.....aabaabaaabaaaaabaabbabaaaa.....`,`.....baaaaaaaaaaaaaabaaaabbaaa......`,`.......aabaaabbaaaaaababbaabaa......`,`........aaaaaaaaaabaaabbaaaa........`,`..............aaa...a.a.............`,`....................................`,`....................................`],[`....................................`,`....................................`,`.........ababbaaabbaaaaaaaaa........`,`......abaaaababaaaaaaaaaaaaaaa......`,`.....abaabaaaabaabbaaaaaababbba.....`,`....aabaaaaaaaaaaabaaaaaaabbaaaa....`,`...baaabaaaabaaaabaaaaaaabbaabaa....`,`...baaaabaaaaaaaaaaaaaaaaaaaaaaaa...`,`...aababaaaaaabaaaaabaaaaaaabaaaa...`,`...aaabbbaaaaaaaaaaabaaaaaaaaaaaa...`,`...aaabbbaabaabaaaaaaaaaabaaaabaa...`,`....baabaaaaaaaabbaaababaaaaaabab...`,`....baaaaaaaabaaabbaabaaaabaaaaa....`,`.....aaaaabaaaabbaaaaaabaaabaaa.....`,`......baaabbaaaaabaaaaaaaaaaab......`,`........aaababaaaaaaabaaaaa.........`,`....................................`,`....................................`],[`....................................`,`...........aabaaabaaaaaaba..........`,`.......baaaaaaaaaaaaaaabbaaaa.......`,`.....aaabaaaaaabbaaaaaababaaaba.....`,`....aaaabaaaaabaabaabaaaaaaaaaba....`,`...aaaaaabaabaababaaaaaaaaaaaabaa...`,`..aaaabaaabaaaaaaaaaaaaaaaaaaaaaab..`,`..babaaaaaaaaaaaaabaabaaaaaaaaaaaa..`,`..babaaaaaaaabaaaaaabbbaaabaabaaaa..`,`..abbaabaabaaaaabaabaaabbaababaaba..`,`...abaaaaaaaaaaaaabbaaaaaaabbaaaaa..`,`...ababbbabaaaaabaababbaaaaaaaaaa...`,`...aabaaaaaaaababaaababaaaabbaaaa...`,`....aabaaaaaaaaaaabababaaababaab....`,`.....aabaabaaabaaaaaaaabaaaaaaa.....`,`.......aaaabaaaaaabbaaaaaaaab.......`,`...........abaaabaaaababa...........`,`....................................`],[`....................................`,`.........aaaaaaaabbaaaaaaa..........`,`......baaabaaaaaaaaaaaabaabaaa......`,`....aaabaaaaaaaabbaaaaaaaaaaaaaa....`,`...aaababaabaaaabaaabaaaaabaaabaa...`,`...aaaaaaaaaabaaaabbaaaaaaaaaaaaa...`,`..aaaabaaaaaabaabaaaaaaaaaaaaababa..`,`..abaaaaabaaaabaaaabbbaaabbabaaaba..`,`..aababbaabaababaaaaaaaaaabaabbaaa..`,`..aabaaabaaabaaaaabbaaaaaaaaaaaaab..`,`..baaababaaaaaaaaaababaaaaaaaaaaab..`,`..aaaaaaaaabaaaabaaaabaaaaaaaabaaa..`,`...abaaaabbaababbaaaaaaaaaaaabbba...`,`...aaaaaabbbaaaaaabbbaabaaaaaaaab...`,`....aaaaaaaabaaaababbabaaaabaaba....`,`......aaaaaaaaababaaabbbaaaaaa......`,`.........aaaabaaaaabaaaaaa..........`,`....................................`],[`....................................`,`........aaabaaaaaaaabbbaaa..........`,`......aaaaaabbaaaaaaaabaaaaaaa......`,`....abaaabaaaaaaaaaaaaabaabaaaaa....`,`...abaaabbaaaaaaabaaabaaaaaaaaaaa...`,`...baaabbabbabaaaaaabaaaabaaaaaaa...`,`..abaaabaaaaaaaabbaaaabbaaaaabbaaa..`,`..aaaaaaaaaaaabaabaaabaabaaaaaaaaa..`,`..aabbabaabbaaaaaaaaaaaaaaaaababaa..`,`..aaaabaaaababaaaaaaaaabaaaabbabaa..`,`..baaaaaaabaaaaaababbaaaaabbabaaaa..`,`..aabaabaaabbaaaaabaaaaababaaaaaaa..`,`..abaabaabaaaaaabbabbaaaaaaaaabab...`,`...aaaaabaabbabaaaababbaaaabaabaa...`,`....aaabbaabaaaaaaaaaaaaaaaabaaa....`,`......aaaaaabbaaabbaaabaaaaaaba.....`,`.........baaaaaaaaaaabaaaaa.........`,`....................................`],[`....................................`,`.........aaaaaaaaaaaaabaaab.........`,`......aaaabaaaaaaaaaaaaaaaaaaa......`,`....abaaaabaabaaaaaaaaaabaabaaaa....`,`...aaabaaaaaaaabaaaaaaaabaaaaaaaa...`,`..baaabaaaaaabaaaaaaaaaaaabaabaaa...`,`..abaaaaababaababaabaaaaaaaaaaaaaa..`,`..aababbaaaaaababaaaaaaaaaaaaaaaab..`,`..aaaaaaaaaaaaabaaaaaaaaaaabaaaaaa..`,`..aabaaaaaaaaabbaaaaabaaaabaaabaaa..`,`..aaabaaaaaaababaaaaaaaaabaaaaaaba..`,`..baabaaaaaaaabbbaaaabaaaaaaababab..`,`..bbaaaabbaabaaaabaaaaaaaabaabaaaa..`,`...ababaaabaaaaaabaaaaaabbaaaaaaa...`,`....aaaaaaabaabbabaaaaaabaaaaaab....`,`......aaababaaaaaaaaaabaaaaaba......`,`........aaaaaaabaaaabaaaaaa.........`,`....................................`],[`....................................`,`...c......aabaabaaaaabaabba.........`,`......abbaaabaaaabaaaabaaaaaaa......`,`.cc.abaaaaaababaaaaaaaaaabaabaaa....`,`...aaaaaaaaaaaaaaabaabaaaaaababab...`,`...aaaaaaababaaaaaaaaaabbaaaaabaa...`,`..abbaaabbbaaaaaaaaaabaaaaaabaaaaa..`,`..aaaabaaaaaaaaaaabaababbaabaaabaa..`,`..aabbaaaaababaaaaaaaaabbaaabbbaaa..`,`..aaaaaaaaaabaaaaaaaabaaaaaabaabaa..`,`..abaababaabbbabaaabaaaaabaaabbbaa..`,`..aaaaaaaaaaaabaaabaaaaabbaaaabaaa..`,`...bbaaaaaaaaaaaaaaaaabaaabaabaaba..`,`...abaaaaaaabaaaabaabaaaaaaaabaab...`,`....aaaaabaaaaaaaaaaaaaaaabaaaba.de.`,`......aaaaaaaaaaaaaaaaabbbaaaa......`,`.........abbaaaaabaaaaabaaa.....e...`,`....................................`],[`....................................`,`...cde.....aaaaaababbaaa.a..........`,`...cd..baaaabaaaaabaaaaaaaaaaa......`,`.ccc.aaabaaaaaabaaaaaaaaaabaaba.....`,`..ccabaaaaaabaaaababbaaabaaaaaaa....`,`..cdbabaaaabbaaaaabaabbaaababaaa....`,`..cdbaaaabbaabaaaabbaaaabaaabaaa....`,`...eaaaaaaaaabbbbbbbababaaaabaaad...`,`...ebbabaabaaaaaabaaaaaaaaaaabaae...`,`...caabaaaabbabaabababaaaaabbaaae...`,`...caaaaaabaaaababbabbaaaaaaabaac...`,`....aaaaaaaaaaaabaabaaaabaaaaaaacc..`,`....aabababbbaaaaaaaaaaaaabaaaaacc..`,`....aaaaaaaabbaaaaabaaaabaaaabbacc..`,`.....baaaaaaaabaaaabaaaaaaabaaa.cde.`,`.......aaaaaaaaaaaaabaaababba..cd...`,`............abaabaabaabb.b....cde...`,`....................................`],[`....................................`,`...cdeecccccdecccccdeecccccde.......`,`...cdecc.baaaabaaaaaaaaaaaaae.......`,`.cccdecabaabaaaabaaaaaaaaaaabcc.....`,`..ccdeaaaaaaaaabaaaaaaaabaabaacc....`,`..cdecaaaaaaaabaaaaaaaaaaaaaabcc....`,`..cdecaaaaaabaaaaaaaaaaaaaaabacc....`,`...eccaaaaaabbaabbaaaabbabbbaaccd...`,`...eccaaabbbaaaaaaaaaaaaaabaaacde...`,`...cccaababaaabaaaaabaaaabaaaacde...`,`...cccaaaaabaabaaaaaababaaaaaadec...`,`....ccaaaaaaaaaaabaabbaabaaaabeccc..`,`....cdaaaaaaaabbbaaaaaaaaaaaaacccc..`,`....deababaaaaaaaaabaaaaaaaaaacccc..`,`.....ccaaaaaabaaaabbaaaaaaaaaccccde.`,`.......caaaaababbaaaabaabaa.ccccd...`,`.......cdeccccccdecccccdeccccccde...`,`....................................`],[`....................................`,`....deecccccdecccccdeecccccde.......`,`...cdeccccccdecccccdeccccccde.......`,`...cdecccccddecccccdecccccddecc.....`,`..ccdecccccdeccccccdecccccdecccc....`,`..cdeccccccdecccccdeccccccdecccc....`,`..cdecccccaaabaaaabaaaabaaeccccc....`,`...eccccccaabaaaaaaabaaaaaecccccd...`,`...ecccccdaabaaaabaaaaaaaacccccde...`,`...cccccdeaabaaaaaaaabaaaacccccde...`,`...ccccdecaaaaaaaaabbaaaaaccccdec...`,`....ccdeecbbbbbbaaaaabaaabcccdeccc..`,`....cdeecccccdecccccdeecccccdecccc..`,`....deecccccdecccccdeecccccdeccccc..`,`.....ccccccdecccccdeccccccdeccccc...`,`.......ccddecccccdecccccddecccccd...`,`.......cdeccccccdecccccdeccccccd....`,`....................................`],[`....................................`,`......ecccccdecccccdeecccccde.......`,`.....eccccccdecccccdeccccccde.......`,`....decccccddecccccdecccccddecc.....`,`....decccccdeccccccdecccccdecccc....`,`....eccccccdecccccdeccccccdecccc....`,`....ecccccdeccccccdecccccdeccccc....`,`....ccccccdecccccdeccccccdeccccc....`,`....cccccdecccccdeecccccdecccccd....`,`....ccccdeccccccdecccccdeccccccd....`,`....cccdeccccccdecccccdeccccccde....`,`....ccdeecccccdecccccdeecccccdec....`,`....cdeecccccdecccccdeecccccdecc....`,`....deecccccdecccccdeecccccdeccc....`,`.....ccccccdecccccdeccccccdecccc....`,`.......ccddecccccdecccccddecccc.....`,`.......cdeccccccdecccccdeccccc......`,`....................................`],[`....................................`,`....................................`,`........ccccdecccccdeccccccd........`,`.......ccccddecccccdecccccdde.......`,`......cccccdeccccccdecccccdecc......`,`......cccccdecccccdeccccccdecc......`,`......ccccdeccccccdecccccdeccc......`,`......ccccdecccccdeccccccdeccc......`,`......cccdecccccdeecccccdecccc......`,`......ccdeccccccdecccccdeccccc......`,`......cdeccccccdecccccdecccccc......`,`......deecccccdecccccdeecccccd......`,`......eecccccdecccccdeecccccde......`,`......ecccccdecccccdeecccccdec......`,`.......ccccdecccccdeccccccdec.......`,`........cddecccccdecccccddec........`,`....................................`,`....................................`],[`....................................`,`....................................`,`....................................`,`....................................`,`.......ccccdeccccccdecccccdec.......`,`.......ccccdecccccdeccccccdec.......`,`.......cccdeccccccdecccccdecc.......`,`.......cccdecccccdeccccccdecc.......`,`.......ccdecccccdeecccccdeccc.......`,`.......cdeccccccdecccccdecccc.......`,`.......deccccccdecccccdeccccc.......`,`.......eecccccdecccccdeeccccc.......`,`.......ecccccdecccccdeecccccd.......`,`.......cccccdecccccdeecccccde.......`,`....................................`,`....................................`,`....................................`,`....................................`],[`....................................`,`....................................`,`....................................`,`....................................`,`....................................`,`....................................`,`..........deccccccdecccccd..........`,`..........decccccdeccccccd..........`,`..........ecccccdeecccccde..........`,`..........ccccccdecccccdec..........`,`..........cccccdecccccdecc..........`,`..........ccccdecccccdeecc..........`,`....................................`,`....................................`,`....................................`,`....................................`,`....................................`,`....................................`]]},h_={id:`lachsblock`,voxel:1,farben:{a:`lachs`,b:`lachs-fett`,c:`lachs-hell`},schichten:[`..aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaa..,..aaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaa..,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa,caaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaa,caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa,aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaa,aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa,aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa,aaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaab,aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab,aaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabb,aaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc,aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc,aaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabca,aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca,abbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaa,abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa,bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,caaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaa,aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaa,aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa,aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab,aaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc,aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc,aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca,..ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc..,..caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca..`.split(`,`),`..caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca..,..aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaa..,bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa,bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaa,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa,caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa,caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa,aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaa,aaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaa,aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa,aaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaab,aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab,aaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabb,aaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc,aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc,aaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabca,aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca,abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa,bbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaa,bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa,aaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaa,aaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaab,aaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab,aaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc,aaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabca,..bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc..,..caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabca..`.split(`,`),`..caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabca..,..caaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbca..,bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa,bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa,bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa,bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaa,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa,caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa,aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaa,aaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaa,aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa,aaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaab,aaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab,aaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc,aaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc,aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc,aabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbca,aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaa,abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa,bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa,bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaa,caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa,aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaa,aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa,aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab,aaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc,aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc,..bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc..,..ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc..`.split(`,`),`..ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc..,..caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabca..,abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa,bbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaa,bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa,bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa,bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa,caaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaa,aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaa,aaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaa,aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa,aaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaab,aaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab,aaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc,aaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc,aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc,aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca,abbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaa,abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa,bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,caaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaa,aaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaa,aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa,aaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab,aaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc,..abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab..,..bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc..`.split(`,`),`..bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc..,..bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbc..,abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa,abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa,abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa,bbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaa,bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa,bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa,caaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaa,caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa,aaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaa,aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa,aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab,aaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab,aaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc,aaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbc,aaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabca,aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca,abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa,bbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaa,bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa,caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa,caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa,aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa,aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab,aaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc,..abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab..,..bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc..`.split(`,`),`..bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc..,..bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc..,aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaa,abbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaa,abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa,abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa,abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa,bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa,bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa,bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaa,caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa,caaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaa,caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa,aaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaa,aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa,aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab,aaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab,aaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc,aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc,aabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbca,aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaa,abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa,bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa,bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaa,caaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaa,aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaa,aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa,aaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab,..aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa..,..abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab..`.split(`,`),`..abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab..,..bbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabb..,aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca,aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca,aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaa,abbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaa,abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa,abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa,bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa,bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa,bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaa,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,caaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaa,aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaa,aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa,aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa,aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab,aaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabb,aaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc,aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc,aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca,abbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaa,abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa,bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa,aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa,aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab,..aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa..,..abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab..`.split(`,`),`..abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab..,..abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab..,aaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabca,aabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbca,aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca,aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaa,aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaa,abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa,abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa,bbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaa,bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa,bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaa,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,caaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaa,aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaa,aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa,aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa,aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab,aaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc,aaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbc,aaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabca,aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca,abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa,bbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaa,bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaa,caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa,aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaa,aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa,..aaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaa..,..aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa..`.split(`,`),`..aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa..,..abbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaab..,aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc,aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc,aaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabca,aabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbca,aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca,aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaa,abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa,abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa,bbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaa,bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa,bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaa,caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa,caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa,aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaa,aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa,aaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaab,aaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab,aaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc,aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc,aabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbca,aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaa,abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa,bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa,ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa,caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa,aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa,..aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa..,..aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa..`.split(`,`),`............................................................,..aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa..,.aaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab.,.aabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabb.,.aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc.,.aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc.,.aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc.,.abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc.,.abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabca.,.bbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbca.,.bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaa.,.bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaa.,.ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa.,.caaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaa.,.aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa.,.aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaa.,.aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa.,.aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa.,.aaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa.,.aaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaab.,.aaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab.,.aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc.,.abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc.,.bbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbca.,.bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaa.,.caaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa.,.aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaa.,.aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa.,..aaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa..,............................................................`.split(`,`),`............................................................,............................................................,..aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa..,..aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa..,..aabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaa..,..abbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaab..,..abccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaab..,..abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab..,..bccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabc..,..bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc..,..bcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbc..,..ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc..,..caaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbca..,..aaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaa..,..aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa..,..aaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaa..,..aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa..,..aaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaa..,..aaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaa..,..aaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaa..,..aabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaa..,..abbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaabbcaaaaaab..,..abcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaab..,..bcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabcaaaaaaabc..,..ccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcc..,..caaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabcca..,..aaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaa..,..aaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaaaaabccaaa..,............................................................,............................................................`.split(`,`)]},g_={id:`lachsscheibe`,voxel:1,farben:{a:`lachs`,b:`lachs-fett`,c:`lachs-hell`},schichten:[[`..abccaaaaabcaaaaabccaaaaabc......`,`..abcaaaaaabcaaaaabcaaaaaabc......`,`aaabcaaaaabbcaaaaabcaaaaabbcaa....`,`.aabcaaaaabcaaaaaabcaaaaabcaaaa...`,`.abcaaaaaabcaaaaabcaaaaaabcaaaa...`,`.abcaaaaabcaaaaaabcaaaaabcaaaaa...`,`..caaaaaabcaaaaabcaaaaaabcaaaaab..`,`..caaaaabcaaaaabccaaaaabcaaaaabc..`,`..aaaaabcaaaaaabcaaaaabcaaaaaabc..`,`..aaaabcaaaaaabcaaaaabcaaaaaabca..`,`...aabccaaaaabcaaaaabccaaaaabcaaa.`,`...abccaaaaabcaaaaabccaaaaabcaaaa.`,`...bccaaaaabcaaaaabccaaaaabcaaaaa.`,`....aaaaaabcaaaaabcaaaaaabcaaaaabc`,`......aabbcaaaaabcaaaaabbcaaaaab..`,`......abcaaaaaabcaaaaabcaaaaaabc..`],[`..abccaaaaabcaaaaabccaaaaabc......`,`..abcaaaaaabcaaaaabcaaaaaabc......`,`aaabcaaaaabbcaaaaabcaaaaabbcaa....`,`.aabcaaaaabcaaaaaabcaaaaabcaaaa...`,`.abcaaaaaabcaaaaabcaaaaaabcaaaa...`,`.abcaaaaabcaaaaaabcaaaaabcaaaaa...`,`..caaaaaabcaaaaabcaaaaaabcaaaaab..`,`..caaaaabcaaaaabccaaaaabcaaaaabc..`,`..aaaaabcaaaaaabcaaaaabcaaaaaabc..`,`..aaaabcaaaaaabcaaaaabcaaaaaabca..`,`...aabccaaaaabcaaaaabccaaaaabcaaa.`,`...abccaaaaabcaaaaabccaaaaabcaaaa.`,`...bccaaaaabcaaaaabccaaaaabcaaaaa.`,`....aaaaaabcaaaaabcaaaaaabcaaaaabc`,`......aabbcaaaaabcaaaaabbcaaaaab..`,`......abcaaaaaabcaaaaabcaaaaaabc..`],[`..abccaaaaabcaaaaabccaaaaabc......`,`..abcaaaaaabcaaaaabcaaaaaabc......`,`..abcaaaaabbcaaaaabcaaaaabbc......`,`...bcaaaaabcaaaaaabcaaaaabcaa.....`,`...caaaaaabcaaaaabcaaaaaabcaa.....`,`...caaaaabcaaaaaabcaaaaabcaaa.....`,`....aaaaabcaaaaabcaaaaaabcaaaa....`,`....aaaabcaaaaabccaaaaabcaaaaa....`,`....aaabcaaaaaabcaaaaabcaaaaaa....`,`....aabcaaaaaabcaaaaabcaaaaaab....`,`.....bccaaaaabcaaaaabccaaaaabca...`,`.....ccaaaaabcaaaaabccaaaaabcaa...`,`.....caaaaabcaaaaabccaaaaabcaaa...`,`......aaaabcaaaaabcaaaaaabcaaaaa..`,`......aabbcaaaaabcaaaaabbcaaaaab..`,`......abcaaaaaabcaaaaabcaaaaaabc..`],[`..................................`,`..................................`,`..................................`,`......aaaabcaaaaaabcaaaaabca......`,`......aaaabcaaaaabcaaaaaabca......`,`......aaabcaaaaaabcaaaaabcaa......`,`......aaabcaaaaabcaaaaaabcaa......`,`......aabcaaaaabccaaaaabcaaa......`,`......abcaaaaaabcaaaaabcaaaa......`,`......bcaaaaaabcaaaaabcaaaaa......`,`......ccaaaaabcaaaaabccaaaaa......`,`......caaaaabcaaaaabccaaaaab......`,`......aaaaabcaaaaabccaaaaabc......`,`..................................`,`..................................`,`..................................`]]},__={id:`laternen`,voxel:2,farben:{a:`lack-rot`,b:`laterne-rippe`,c:`laterne`},schichten:[[`................................................`,`................................................`,`.....aa..................................aa.....`,`...aaaaaa..............................aaaaaa...`,`...aaaaaa..............................aaaaaa...`,`..aaaaaaaa............................aaaaaaaa..`,`..aaaaaaaa............................aaaaaaaa..`,`...aaaaaa..............................aaaaaa...`,`...aaaaaa..............................aaaaaa...`,`.....aa..................................aa.....`,`................................................`,`................................................`],[`................................................`,`................................................`,`...bbbbbb..............................bbbbbb...`,`..bbbbbbbb............................bbbbbbbb..`,`..bbbbbbbb............................bbbbbbbb..`,`..bbbbbbbb............................bbbbbbbb..`,`..bbbbbbbb............................bbbbbbbb..`,`..bbbbbbbb............................bbbbbbbb..`,`..bbbbbbbb............................bbbbbbbb..`,`...bbbbbb..............................bbbbbb...`,`................................................`,`................................................`],[`................................................`,`....cccc................................cccc....`,`...cccccc..............................cccccc...`,`..cccccccc............................cccccccc..`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`..cccccccc............................cccccccc..`,`...cccccc..............................cccccc...`,`....cccc................................cccc....`,`................................................`],[`................................................`,`...cccccc..............................cccccc...`,`..cccccccc............................cccccccc..`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`..cccccccc............................cccccccc..`,`...cccccc..............................cccccc...`,`................................................`],[`.....bb..................................bb.....`,`...bbbbbb..............................bbbbbb...`,`..bbbbbbbb............................bbbbbbbb..`,`.bbbbbbbbbb..........................bbbbbbbbbb.`,`.bbbbbbbbbb..........................bbbbbbbbbb.`,`bbbbbbbbbbbb........................bbbbbbbbbbbb`,`bbbbbbbbbbbb........................bbbbbbbbbbbb`,`.bbbbbbbbbb..........................bbbbbbbbbb.`,`.bbbbbbbbbb..........................bbbbbbbbbb.`,`..bbbbbbbb............................bbbbbbbb..`,`...bbbbbb..............................bbbbbb...`,`.....bb..................................bb.....`],[`....cccc................................cccc....`,`..cccccccc............................cccccccc..`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`cccccccccccc........................cccccccccccc`,`cccccccccccc........................cccccccccccc`,`cccccccccccc........................cccccccccccc`,`cccccccccccc........................cccccccccccc`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`..cccccccc............................cccccccc..`,`....cccc................................cccc....`],[`....cccc................................cccc....`,`..cccccccc............................cccccccc..`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`cccccccccccc........................cccccccccccc`,`cccccccccccc........................cccccccccccc`,`cccccccccccc........................cccccccccccc`,`cccccccccccc........................cccccccccccc`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`..cccccccc............................cccccccc..`,`....cccc................................cccc....`],[`....bbbb................................bbbb....`,`..bbbbbbbb............................bbbbbbbb..`,`.bbbbbbbbbb..........................bbbbbbbbbb.`,`.bbbbbbbbbb..........................bbbbbbbbbb.`,`bbbbbbbbbbbb........................bbbbbbbbbbbb`,`bbbbbbbbbbbb........................bbbbbbbbbbbb`,`bbbbbbbbbbbb........................bbbbbbbbbbbb`,`bbbbbbbbbbbb........................bbbbbbbbbbbb`,`.bbbbbbbbbb..........................bbbbbbbbbb.`,`.bbbbbbbbbb..........................bbbbbbbbbb.`,`..bbbbbbbb............................bbbbbbbb..`,`....bbbb................................bbbb....`],[`....cccc................................cccc....`,`..cccccccc............................cccccccc..`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`cccccccccccc........................cccccccccccc`,`cccccccccccc........................cccccccccccc`,`cccccccccccc........................cccccccccccc`,`cccccccccccc........................cccccccccccc`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`..cccccccc............................cccccccc..`,`....cccc................................cccc....`],[`....cccc................................cccc....`,`..cccccccc............................cccccccc..`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`cccccccccccc........................cccccccccccc`,`cccccccccccc........................cccccccccccc`,`cccccccccccc........................cccccccccccc`,`cccccccccccc........................cccccccccccc`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`..cccccccc............................cccccccc..`,`....cccc................................cccc....`],[`.....bb..................................bb.....`,`...bbbbbb..............................bbbbbb...`,`..bbbbbbbb............................bbbbbbbb..`,`.bbbbbbbbbb..........................bbbbbbbbbb.`,`.bbbbbbbbbb..........................bbbbbbbbbb.`,`bbbbbbbbbbbb........................bbbbbbbbbbbb`,`bbbbbbbbbbbb........................bbbbbbbbbbbb`,`.bbbbbbbbbb..........................bbbbbbbbbb.`,`.bbbbbbbbbb..........................bbbbbbbbbb.`,`..bbbbbbbb............................bbbbbbbb..`,`...bbbbbb..............................bbbbbb...`,`.....bb..................................bb.....`],[`................................................`,`...cccccc..............................cccccc...`,`..cccccccc............................cccccccc..`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`..cccccccc............................cccccccc..`,`...cccccc..............................cccccc...`,`................................................`],[`................................................`,`....cccc................................cccc....`,`...cccccc..............................cccccc...`,`..cccccccc............................cccccccc..`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`.cccccccccc..........................cccccccccc.`,`..cccccccc............................cccccccc..`,`...cccccc..............................cccccc...`,`....cccc................................cccc....`,`................................................`],[`................................................`,`................................................`,`...bbbbbb..............................bbbbbb...`,`..bbbbbbbb............................bbbbbbbb..`,`..bbbbbbbb............................bbbbbbbb..`,`..bbbbbbbb............................bbbbbbbb..`,`..bbbbbbbb............................bbbbbbbb..`,`..bbbbbbbb............................bbbbbbbb..`,`..bbbbbbbb............................bbbbbbbb..`,`...bbbbbb..............................bbbbbb...`,`................................................`,`................................................`],[`................................................`,`................................................`,`.....aa..................................aa.....`,`...aaaaaa..............................aaaaaa...`,`...aaaaaa..............................aaaaaa...`,`..aaaaaaaa............................aaaaaaaa..`,`..aaaaaaaa............................aaaaaaaa..`,`...aaaaaa..............................aaaaaa...`,`...aaaaaa..............................aaaaaa...`,`.....aa..................................aa.....`,`................................................`,`................................................`],[`................................................`,`................................................`,`................................................`,`................................................`,`................................................`,`.....aa..................................aa.....`,`.....aa..................................aa.....`,`................................................`,`................................................`,`................................................`,`................................................`,`................................................`],[`................................................`,`................................................`,`................................................`,`................................................`,`................................................`,`.....aa..................................aa.....`,`.....aa..................................aa.....`,`................................................`,`................................................`,`................................................`,`................................................`,`................................................`],[`................................................`,`................................................`,`................................................`,`................................................`,`................................................`,`.....aa..................................aa.....`,`.....aa..................................aa.....`,`................................................`,`................................................`,`................................................`,`................................................`,`................................................`],[`................................................`,`................................................`,`................................................`,`................................................`,`................................................`,`.....aa..................................aa.....`,`.....aa..................................aa.....`,`................................................`,`................................................`,`................................................`,`................................................`,`................................................`]]},v_={id:`messer`,voxel:1,farben:{a:`porzellan-rand`,b:`stahl`,c:`nacht`,d:`holz-hinoki`},schichten:[`................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,...............a,.............aab,............aabb,...........aabbb,..........aabbbb,..........aabbbb,.........aabbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,..........cccc..,..........cccc..,..........cccc..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..`.split(`,`),`................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,...............a,.............aab,............aabb,...........aabbb,..........aabbbb,..........aabbbb,.........aabbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,........aabbbbbb,.........cccccc.,.........cccccc.,.........cccccc.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.`.split(`,`),`................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,.........cccccc.,.........cccccc.,.........cccccc.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.,.........dddddd.`.split(`,`),`................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,................,..........cccc..,..........cccc..,..........cccc..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..,..........dddd..`.split(`,`)]},y_={id:`noren-eingang`,voxel:2,farben:{a:`stoff-indigo`,b:`stoff-creme`,c:`holz-dunkel`},schichten:[[`..............................................................`,`..aaaaaaaaaaaa..................................aaaaaaaaaaaa..`],[`..............................................................`,`aaaaaaaaaaaaaaa................................aaaaaaaaaaaaaaa`],[`..............................................................`,`bbbbbbbbbbbbbbb................................bbbbbbbbbbbbbbb`],[`..............................................................`,`aaaaaaaaaaaaaaa................................aaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaa.aaaaaaaaaaaaabbaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaa.aaaaaaaaaaabbbbbbbaaabaaaaaaaa.aaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaa.aaaaaaaaabbbbbbbbbbabbaaaaaaaa.aaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaa.aaaaaaaabbabbbbbbbbbbbaaaaaaaa.aaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaaaaaaabbbbbbbbbbabbaaaaaaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbbbaaabaaaaaaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`],[`cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc`,`..............................................................`],[`cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc`,`..............................................................`],[`cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc`,`..............................................................`]]},b_={id:`noren`,voxel:2,farben:{a:`stoff-indigo`,b:`porzellan-rand`,c:`holz-dunkel`},schichten:[[`..............................................................`,`..aaaaaaaaaaaaaaaa.....aaaaaaaaaaaaaaaa.....aaaaaaaaaaaaaaaa..`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`bbbbbbbbbbbbbbbbbbbb.bbbbbbbbbbbbbbbbbbbb.bbbbbbbbbbbbbbbbbbbb`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaa.aaaaaaaabbaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaa.aaaaaabbbbbbbaaabaaa.aaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaa.aaaabbbbbbbbbbabbaaa.aaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaa.aaabbabbbbbbbbbbbaaa.aaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaa.aaaabbbbbbbbbbabbaaa.aaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaa.aaaaaabbbbbbbaaabaaa.aaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`],[`..............................................................`,`aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`],[`cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc`,`..............................................................`],[`cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc`,`..............................................................`]]},x_={id:`reis-fast-fertig`,voxel:1,farben:{a:`reis`,b:`reis-schatten`},schichten:[[`................................`,`................................`,`.......aababaaaaaaabbbbab.......`,`.....aaababbaaabbaaaabaabaa.....`,`....aaabbaababbbaaababaaaaba....`,`...bbabaaababaabaaabbabaaaaaa...`,`..aaaabaaaaaaaaabbabaaaaaaabaa..`,`..aabaaaaaaaabaaaaaaaaaaaaaaaa..`,`..aaaaaaabaaaabbbaaabaaabaaaba..`,`..aaaaaaababaaaaabaaaaaabaabaa..`,`..aaababaaaaaaaaaaaaaaabaaabaa..`,`..aaaaaabaaaaaabbaaaaaaaaabaaa..`,`..aaabaabaaabaaaaabaabbabaaaaa..`,`..abaaaaaaaaaaaaaabaaaabbaaaaa..`,`...abaabaaabbaaaaaababbaabaab...`,`....abaaaaaaaaaabaaabbaaaaaa....`,`.....aaaaaaaaaaaaaababaaaaa.....`,`.......abaaaaaaaaabaaaaaa.......`,`................................`,`................................`],[`................................`,`.......baaaaabaababaaaaaa.......`,`.....abaaaaaaaababaaaaaabaa.....`,`...abaaababbaaabbaaaaaaaaaaaa...`,`..aaabaaaababaaaaaaaaaaaaaaaab..`,`..aabaabaaaabaabbaaaaaababbbaa..`,`.aaabaaaaaaaaaaabaaaaaaabbaaaab.`,`.baaabaaaabaaaabaaaaaaabbaabaaa.`,`.baaaabaaaaaaaaaaaaaaaaaaaaaaaa.`,`.aababaaaaaabaaaaabaaaaaaabaaaa.`,`.aaabbbaaaaaaaaaaabaaaaaaaaaaaa.`,`.aaabbbaabaabaaaaaaaaaabaaaabaa.`,`.abaabaaaaaaaabbaaababaaaaaabab.`,`.bbaaaaaaaabaaabbaabaaaabaaaaaa.`,`..aaaaaabaaaabbaaaaaabaaabaaaa..`,`..aabaaabbaaaaabaaaaaaaaaaabaa..`,`...abaaaababaaaaaaabaaaaaaaaa...`,`.....aaabaaabaaaaabaabaaaaa.....`,`.......baabaaaaaaaaaaaaaa.......`,`................................`],[`........aabaaaaaaaaa............`,`.....baaaabaaaaabaab....aaa.....`,`...babaaaaabaaabaaaaaabaabbaa...`,`..aaabaaaaaaaaaaaaaaabbaaaaaab..`,`.aaaaabaaaaaabbaaaaaababaaabaab.`,`.aaaaabaaaaabaabaabaaaaaaaaabab.`,`aaaaaaabaabaababaaaaaaaaaaaabaaa`,`aaaabaaabaaaaaaaaaaaaaaaaaaaaaab`,`babaaaaaaaaaaaaabaabaaaaaaaaaaaa`,`babaaaaaaaabaaaaaabbbaaabaabaaaa`,`abbaabaabaaaaabaabaaabbaababaaba`,`aabaaaaaaaaaaaaabbaaaaaaabbaaaaa`,`aababbbabaaaaabaababbaaaaaaaaaaa`,`aaabaaaaaaaababaaababaaaabbaaaab`,`.aaabaaaaaaaaaaabababaaababaaba.`,`.abaabaabaaabaaaaaaaabaaaaaaaaa.`,`..aaaaaaabaaaaaabbaaaaaaaababa..`,`...bbbaaaabaaabaaaababaabaaaa...`,`.........baaabaaaabaaa....a.....`,`.........aaabaaaaaaaaa..........`],[`........aaaaaabaaaaa............`,`.....aababaaaabaaaaa....bba.....`,`...aaaaaaaaaaaabbaaaaaaaaaaba...`,`..aabaaabaaaaaaaaaaaabaabaaaaa..`,`.aaaabaaaaaaaabbaaaaaaaaaaaaaaa.`,`.aaababaabaaaabaaabaaaaabaaabaa.`,`aaaaaaaaaaabaaaabbaaaaaaaaaaaaaa`,`aaaabaaaaaabaabaaaaaaaaaaaaababa`,`abaaaaabaaaabaaaabbbaaabbabaaaba`,`aababbaabaababaaaaaaaaaabaabbaaa`,`aabaaabaaabaaaaabbaaaaaaaaaaaaab`,`baaababaaaaaaaaaababaaaaaaaaaaab`,`aaaaaaaaabaaaabaaaabaaaaaaaabaaa`,`babaaaabbaababbaaaaaaaaaaaabbbaa`,`.aaaaaabbbaaaaaabbbaabaaaaaaaab.`,`.aaaaaaaaabaaaababbabaaaabaabaa.`,`..baaaaaaaaaababaaabbbaaaaaaaa..`,`...babbaaaabaaaaabaaaaaaababa...`,`.........aaabaaaabaaaa....a.....`,`.........bbaaaaaaaabab..........`],[`........aaaaaaaaabaa............`,`.....aaaaaaaaaabaaba....aab.....`,`...aaaaaabaaaaaaaabbbaaabaaba...`,`..aaaaaaaabbaaaaaaaabaaaaaaaaa..`,`.aabaaabaaaaaaaaaaaaabaabaaaaaa.`,`.abaaabbaaaaaaabaaabaaaaaaaaaaa.`,`abaaabbabbabaaaaaabaaaabaaaaaaaa`,`abaaabaaaaaaaabbaaaabbaaaaabbaaa`,`aaaaaaaaaaaabaabaaabaabaaaaaaaaa`,`aabbabaabbaaaaaaaaaaaaaaaaababaa`,`aaaabaaaababaaaaaaaaabaaaabbabaa`,`baaaaaaabaaaaaababbaaaaabbabaaaa`,`aabaabaaabbaaaaabaaaaababaaaaaaa`,`abaabaabaaaaaabbabbaaaaaaaaababa`,`.aaaaabaabbabaaaababbaaaabaabaa.`,`.aaaabbaabaaaaaaaaaaaaaaaabaaaa.`,`..aaaaaaaabbaaabbaaabaaaaaabab..`,`...aaaabaaaaaaaaaaabaaaaaabaa...`,`.........aaaaaaaaaaaaa....a.....`,`.........aaaaaaabaabaa..........`],[`........aaaaaaaabaaa............`,`.....aabaaaaaaaaabba....aaa.....`,`...baaaaaaaaaaaaaaaabaaababba...`,`..aaaaaabaaaaaaaaaaaaaaaaaaaaa..`,`.babaaaabaabaaaaaaaaaabaabaaaaa.`,`.aaabaaaaaaaabaaaaaaaabaaaaaaaa.`,`baaabaaaaaabaaaaaaaaaaaabaabaaaa`,`abaaaaababaababaabaaaaaaaaaaaaaa`,`aababbaaaaaababaaaaaaaaaaaaaaaab`,`aaaaaaaaaaaaabaaaaaaaaaaabaaaaaa`,`aabaaaaaaaaabbaaaaabaaaabaaabaaa`,`aaabaaaaaaababaaaaaaaaabaaaaaaba`,`baabaaaaaaaabbbaaaabaaaaaaababab`,`bbaaaabbaabaaaabaaaaaaaabaabaaaa`,`.ababaaabaaaaaabaaaaaabbaaaaaaa.`,`.baaaaaaabaabbabaaaaaabaaaaaaba.`,`..abaaababaaaaaaaaaabaaaaabaaa..`,`...aaaaaaaaaabaaaabaaaaaaabaa...`,`.........aabaaabaaaaab....b.....`,`.........aaaaaaaaaabaa..........`],[`........bababaaababa............`,`.....baaaabaaaaaabab....aaa.....`,`...baabaaabaabaaaaabaabbabaab...`,`..aaabbaaabaaaabaaaabaaaaaaaaa..`,`.aabaaaaaababaaaaaaaaaabaabaaaa.`,`.aaaaaaaaaaaaaaabaabaaaaaababab.`,`baaaaaaababaaaaaaaaaabbaaaaabaaa`,`abbaaabbbaaaaaaaaaabaaaaaabaaaaa`,`aaaabaaaaaaaaaaabaababbaabaaabaa`,`aabbaaaaababaaaaaaaaabbaaabbbaaa`,`aaaaaaaaaabaaaaaaaabaaaaaabaabaa`,`abaababaabbbabaaabaaaaabaaabbbaa`,`aaaaaaaaaaaabaaabaaaaabbaaaabaaa`,`abbaaaaaaaaaaaaaaaaabaaabaabaaba`,`.abaaaaaaabaaaabaabaaaaaaaabaab.`,`.aaaaaabaaaaaaaaaaaaaaaabaaabaa.`,`..baaaaaaaaaaaaaaaaaabbbaaaaaa..`,`...bbaaabbaaaaabaaaaabaaaaaaa...`,`.........baabaaaaaaaaa....a.....`,`.........abbbabbabaaaa..........`],[`................................`,`.......abaabaaaaaaaa....b.......`,`.....aaabaaaaaababbaaaaaabb.....`,`...abbaaaabaaaaabaaaaaaaaaaaa...`,`..baaabaaaaaabaaaaaaaaaabaabaa..`,`..abaaaaaabaaaababbaaabaaaaaaa..`,`.ababaaaabbaaaaabaabbaaababaaaa.`,`.bbaaaabbaabaaaabbaaaabaaabaaaa.`,`.baaaaaaaaabbbbbbbababaaaabaaaa.`,`.abbabaabaaaaaabaaaaaaaaaaabaaa.`,`.baabaaaabbabaabababaaaaabbaaaa.`,`.aaaaaaabaaaababbabbaaaaaaabaaa.`,`.baaaaaaaaaaaabaabaaaabaaaaaaaa.`,`.aaabababbbaaaaaaaaaaaaabaaaaaa.`,`..aaaaaaaabbaaaaabaaaabaaaabba..`,`..abaaaaaaaabaaaabaaaaaaabaaaa..`,`...abaaaaaaaaaaaaabaaababbaaa...`,`.....aabaaabaabaabaabbabaaa.....`,`.........aaaaaaaabbaaa..........`,`................................`],[`................................`,`................................`,`.......aabaaaaaaaaaaabaaa.......`,`.....aabaaaabaaaaaaaaaaaaaa.....`,`....aabaabaaaabaaaaaaaaaaaba....`,`...aaaaaaaaaabaaaaaaaabaabaaa...`,`..bbaaaaaaaabaaaaaaaaaaaaaabba..`,`..aaaaaaaabaaaaaaaaaaaaaaabaaa..`,`..abaaaaaabbaabbaaaabbabbbaaba..`,`..aaaaabbbaaaaaaaaaaaaaabaaaaa..`,`..aaaababaaabaaaaabaaaabaaaaaa..`,`..aaaaaaabaabaaaaaababaaaaaaaa..`,`..aaaaaaaaaaaaabaabbaabaaaabab..`,`..aaaaaaaaaabbbaaaaaaaaaaaaaaa..`,`...aababaaaaaaaaabaaaaaaaaaab...`,`....aaaaaaabaaaabbaaaaaaaaaa....`,`.....aaaaaababbaaaabaabaaaa.....`,`.......baabaaaaabbabaaaab.......`,`................................`,`................................`],[`................................`,`................................`,`................................`,`..........aaba..aababa..........`,`.......aaaaab....bbaaaaaa.......`,`......aababaa....aaaaba..a......`,`.....baa..abaa..ababaa....a.....`,`....aaa....baaaabaaaab....aa....`,`....bba....aaaaaaabaaaa..aaa....`,`....aaaa..baaaabaaaaaaaababa....`,`....aabaaabaaaaaaaabaaaaaaba....`,`....aaaaaaaaaaaaab..aaaabbaa....`,`....aaabbbbbbbaaa....aabaaaa....`,`.....abaaaaaaaaab....baaaaa.....`,`......aabaabaaaaaa..abaaab......`,`.......aaaabaaaabaaaaaaba.......`,`..........aaaaaabaaaaa..........`,`................................`,`................................`,`................................`]]},S_={id:`reis-halb-geformt`,voxel:1,farben:{a:`reis`,b:`reis-schatten`},schichten:[`..................................,...............abba...............,.............baabaaaa.............,.......abaaaaabaaabbaaaaaaa.......,.....aaaabaaaaaabaaaaaabaaaba.....,....aaaaaababaaaaaaabbbbabaaaa....,....baaaababbaaabbaaaabaabaaba....,....baaabbaababbbaaababaaaabaa....,....bbabaaababaabaaabbabaaaaaa....,....aaabaaaaaaaaabbabaaaaaaaba....,...aabaaaaaaaabaaaaaaaaaaaaaaaa...,..aaaaaaaabaaaabbbaaabaaabaaabaa..,..aaaaaaaababaaaaabaaaaaabaabaab..,..baaababaaaaaaaaaaaaaaabaaabaaa..,..aaaaaaabaaaaaabbaaaaaaaaabaaaa..,...aaabaabaaabaaaaabaabbabaaaaa...,....baaaaaaaaaaaaaabaaaabbaaaa....,....abaabaaabbaaaaaababbaabaab....,....babaaaaaaaaaabaaabbaaaaaaa....,....aaaaaaaaaaaaaaaababaaaaaaa....,....baaaabaaaaaaaaabaaaaaaaaab....,.....baaaaababaababaaabaaabbb.....,.......baabaaaaaabbabaaaaaa.......,.............aabaabaa.............,...............baaa...............,..................................`.split(`,`),`..............aaaaaa..............,.............baaabaaa.............,.....aaaaaabaaabbaaaabaabbaba.....,....abaaababaaaaaaaabbbaaaaaab....,...aabaabaaaaabaababaaaaaaaabaa...,...bababaaaaaaaababaaaaaabaaaaa...,...aabaaababbaaabbaaaaaaaaaaaaa...,...aaabaaaababaaaaaaaaaaaaaaaab...,...aabaabaaaabaabbaaaaaababbbaa...,..aaabaaaaaaaaaaabaaaaaaabbaaaab..,.bbaaabaaaabaaaabaaaaaaabbaabaaaa.,aabaaaabaaaaaaaaaaaaaaaaaaaaaaaaba,aaaababaaaaaabaaaaabaaaaaaabaaaaab,bbaaabbbaaaaaaaaaaabaaaaaaaaaaaaaa,aaaaabbbaabaabaaaaaaaaaabaaaabaaab,.aabaabaaaaaaaabbaaababaaaaaababa.,..bbaaaaaaaabaaabbaabaaaabaaaaaa..,...aaaaaabaaaabbaaaaaabaaabaaaa...,...aabaaabbaaaaabaaaaaaaaaaabaa...,...aabaaaababaaaaaaabaaaaaaaaaa...,...aaaaaabaaabaaaaabaabaaaaabaa...,...baaaabaabaaaaaaaaaaaaaaaaaaa...,....abaaaaabaaaaabaababaabaaba....,.....aabbaaaabaaaaaababaaaaaa.....,.............aaabaaaa.............,..............baaaab..............`.split(`,`),`..............babaaa..............,.............aaabaaab.............,.....aabbbabbbbbaaaaaaaabaaba.....,....aaaabaabaaaaaaaaabbabbaaaa....,...baabaaaabaaaaabaabbaaaaaaaaa...,...ababaaaaabaaabaaaaaabaabbaab...,...aaabaaaaaaaaaaaaaaabbaaaaaab...,...aaaabaaaaaabbaaaaaababaaabaa...,...aaaabaaaaabaabaabaaaaaaaaaba...,..aaaaaabaabaababaaaaaaaaaaaabaa..,.aaaabaaabaaaaaaaaaaaaaaaaaaaaaab.,ababaaaaaaaaaaaaabaabaaaaaaaaaaaaa,ababaaaaaaaabaaaaaabbbaaabaabaaaab,aabbaabaabaaaaabaabaaabbaababaabaa,aaabaaaaaaaaaaaaabbaaaaaaabbaaaaaa,.aababbbabaaaaabaababbaaaaaaaaaaa.,..aabaaaaaaaababaaababaaaabbaaaa..,...aabaaaaaaaaaaabababaaababaab...,...baabaabaaabaaaaaaaabaaaaaaaa...,...aaaaaaabaaaaaabbaaaaaaaababa...,...abbbaaaabaaabaaaababaabaaaaa...,...abbababbaaabaaaabaaaaabaaaaa...,....bbbbaaaaabaaaaaaaaaaaaaaba....,.....aabbaaaaaaaabaaaaabaabaa.....,.............aaaaaaab.............,..............abaaab..............`.split(`,`),`..............aaaaaa..............,.............aaaaabaa.............,.....aaaabaaaaabaaaaaabaabaaa.....,....aaaaaaaaaaabaaaaaabbbaaaaa....,...baaaababaaaabaaaaaaababbaaab...,...aaaaaaaaaaaaabbaaaaaaaaaabab...,...aabaaabaaaaaaaaaaaabaabaaaaa...,...aaabaaaaaaaabbaaaaaaaaaaaaaa...,...aababaabaaaabaaabaaaaabaaaba...,..aaaaaaaaaabaaaabbaaaaaaaaaaaaa..,.aaaabaaaaaabaabaaaaaaaaaaaaababa.,aabaaaaabaaaabaaaabbbaaabbabaaaba.,baababbaabaababaaaaaaaaaabaabbaaaa,aaabaaabaaabaaaaabbaaaaaaaaaaaaaba,abaaababaaaaaaaaaababaaaaaaaaaaaba,.aaaaaaaaabaaaabaaaabaaaaaaaabaaa.,..abaaaabbaababbaaaaaaaaaaaabbba..,...aaaaabbbaaaaaabbbaabaaaaaaaa...,...aaaaaaaabaaaababbabaaaabaaba...,...baaaaaaaaaababaaabbbaaaaaaaa...,...ababbaaaabaaaaabaaaaaaababaa...,...aaaaaaaaaabaaaabaaaaabaaaaaa...,....aaaaabbbaaaaaaaabababbaaaa....,.....abaabaaaaaaaabababaaaaaa.....,.............aabaabba.............,..............aaaaaa..............`.split(`,`),`..............aaabaa..............,.............aabbaaab.............,.....aaabaaabbaaababaaaaaba.......,.....aaaaaaaaaaaaabaaaababaaaa....,...baaaaaaaaaaaabaababaaaaabbbb...,...aaaaaaabaaaaaaaabbbaaabaabaa...,....aaaaaaabbaaaaaaaabaaaaaaaa....,....baaabaaaaaaaaaaaaabaabaaaa....,....aaabbaaaaaaabaaabaaaaaaaaa....,..baaabbabbabaaaaaabaaaabaaaaaa...,.abaaabaaaaaaaabbaaaabbaaaaabbaa..,.aaaaaaaaaaaabaabaaabaabaaaaaaaa..,aaabbabaabbaaaaaaaaaaaaaaaaababaaa,aaaaabaaaababaaaaaaaaabaaaabbabaaa,abaaaaaaabaaaaaababbaaaaabbabaaaa.,.aabaabaaabbaaaaabaaaaababaaaaaa..,..baabaabaaaaaabbabbaaaaaaaaaba...,...aaaabaabbabaaaababbaaaabaaba...,...aaabbaabaaaaaaaaaaaaaaaabaaa...,...aaaaaaaabbaaabbaaabaaaaaabab...,...aaaaabaaaaaaaaaaabaaaaaabaaa...,...aabbaaaaaaaaaaaaaaaabbaaaaab...,....aaaabaaaaaaaabaabaabaaabaa....,.....aaaabaababaaabbaa...baba.....,.............baaabaab.............,...............aaaaa..............`.split(`,`),`...............aaaa...............,.............aaaaaabb.............,.......abbabbaaaaaaaababa.........,.......abaaaaaaaabaaabaaabbaa.....,...a..aabaaaaaaaaabbaabaaaaaaa....,...a.aaaaaaaaaaaaaaaabaaababba....,.....aaaabaaaaaaaaaaaaaaaaaaa.....,.....aaaabaabaaaaaaaaaabaabaa.....,.....baaaaaaaabaaaaaaaabaaaaa.....,..aaabaaaaaabaaaaaaaaaaaabaaba....,.abaaaaababaababaabaaaaaaaaaaa....,.aababbaaaaaababaaaaaaaaaaaaaaa...,aaaaaaaaaaaaaabaaaaaaaaaaabaaaaaa.,aaabaaaaaaaaabbaaaaabaaaabaaabaaa.,.aaabaaaaaaababaaaaaaaaabaaaaaab..,.baabaaaaaaaabbbaaaabaaaaaaabab...,..baaaabbaabaaaabaaaaaaaabaabaa...,...babaaabaaaaaabaaaaaabbaaaaaa...,...aaaaaaabaabbabaaaaaabaaaaaab...,...abaaababaaaaaaaaaabaaaaabaaa...,...aaaaaaaaaaabaaaabaaaaaaabaaa...,...baaaaaaaabaaabaaaaabaaabbbaa...,....aaaaaaaaaaaaaaaaba...abbba....,.......aaa..baabaaabaa...aa.......,..............aaaabaa.............,..................................`.split(`,`),`..................................,..............bbaaaa..............,............aaaaaaabaa............,.......aab..abaaaba...aaabaa......,.......aaaabaaaaaababbabaaaa......,.......baaabaabaaaaabaabbabaa.....,......bbaaabaaaabaaaabaaaaaa......,......aaaaababaaaaaaaaaabaab......,......aaaaaaaaaaabaabaaaaaab......,...aaaaaababaaaaaaaaaabbaaaa......,..bbaaabbbaaaaaaaaaabaaaaaaba.....,..aaabaaaaaaaaaaabaababbaabaaa....,.aabbaaaaababaaaaaaaaabbaaabbb.a..,.aaaaaaaaaabaaaaaaaabaaaaaabaa.a..,..baababaabbbabaaabaaaaabaaabb....,..aaaaaaaaaaabaaabaaaaabbaaaaba...,...baaaaaaaaaaaaaaaaabaaabaabaa...,....aaaaaaabaaaabaabaaaaaaaaba....,....aaaabaaaaaaaaaaaaaaaabaaab....,....aaaaaaaaaaaaaaaaaabbbaaaaa....,....bbaaabbaaaaabaaaaabaaaaaaa....,....aabaaabaabaaaaaaaa...aaaba....,.....aaaab..bbabbabaaa...aaab.....,..............ba...aaa............,...................a..............,..................................`.split(`,`),`..................................,..................................,..............aabaaa..............,.............abaaaa...............,.......aab..baaaaaa...aaabba......,.......aabaaaaaababb..aaaabb......,.......aaaabaaaaabaaaaaaaaaa......,.......baaaaaabaaaaaaaaaabaa......,.......aaaabaaaababbaaabaaaa......,......a.aabbaaaaabaabbaaab........,.....aa.bbaabaaaabbaaaabaa........,...aaaaaaaaabbbbbbbababaaaa.......,..abbabaabaaaaaabaaaaaaaaaaa......,..baabaaaabbabaabababaaaaabb......,...aaaaaabaaaababbabbaaaaaa.......,....aaa.aaaaaaabaabaaaabaaaaaa....,....aba.abbbaaaaaaaaaaaaabaaaa....,.....aa.aaabbaaaaabaaaabaaaab.....,.....aa.aaaaabaaaabaaaaaaabaa.....,.....ba..aaaaaaaaaabaaababbaa.....,.....aa...aabaabaabaab...aaab.....,......aaaa..aaaaaa.baa...baa......,...............a...aaa............,...................b..............,..................................,..................................`.split(`,`),`..................................,..................................,..................................,...............abaa...............,.............ababaa...............,.......aaa...aaaaaa...baaaa.......,.........a......aaaaaaaaaaaa......,........aa......aaaaaaaaaaab......,........aa..aabaaaaaaaabaaba......,..........aaabaaaaaaaaa...........,..........abaaaaaaaaaaa...........,..........abbaabbaaaabb...........,....aaaabbbaaaaaaaaaaaaa..........,....aaababaaabaaaaabaaaa..........,....aaaaaabaabaaaaaabab...........,.....aa...aaaaaabaabbaabaa..b.....,......a...aaabbbaaaaaaaaaa........,......b...aaaaaaaabaaaaaaa........,......a...aabaaaabbaaa...aaa......,......a...aababbaaaaba...aaa......,..........abaaaaabbaba...ba.......,...................aaa............,..................................,..................................,..................................,..................................`.split(`,`),`..................................,..................................,..................................,..................................,................ab................,..............baaaa...............,................aaababaaa.........,................babbaaaaaa........,................abaaaabaaa........,..........aabaaabababa............,..........aabaaaabaaaa............,..........abaaaaaaabaa............,......aaaaabaaaabaaaaa............,......abaaabaaaaaaaaba............,.......aaaaaaaaaaabbaa............,...........bbbba...abaa...........,...........aaaaa...baab...........,............baaa...aaa............,..........aabaaaabaaaa...a........,..........aaaaaaabaaaa............,..............babaaa..............,..................................,..................................,..................................,..................................,..................................`.split(`,`)]},C_={id:`reisballen-eigenwillig`,voxel:1,farben:{a:`reis`,b:`reis-schatten`},schichten:[[`................................`,`................................`,`........................aabaaa..`,`.......aaababaabaaabbabaaaaaaa..`,`.....abaaaaaaaaabbabaaaaaaabaa..`,`....baaaaaaaabaaaaaaaaaaaaaaaa..`,`...aaaaaabaaaabbbaaabaaabaaaba..`,`...aaaaaababaaaaabaaaaaabaaba...`,`...aababaaaaaaaaaaaaaaabaaaba...`,`...aaaaabaaaaaabbaaaaaaaaabaa...`,`...aabaabaaabaaaaabaabbabaaa....`,`...baaaaaaaaaaaaaabaaaabbaa.....`,`...abaabaaabbaaaaaababbaa.......`,`....abaaaa......................`,`......aa........................`,`................................`],[`................................`,`........................aaaaaa..`,`..........babaaaaaaaaaaaaaaaaba.`,`......abaaaabaabbaaaaaababbbaaa.`,`....baaaaaaaaaaabaaaaaaabbaaaab.`,`...aabaaaabaaaabaaaaaaabbaabaaa.`,`..aaaabaaaaaaaaaaaaaaaaaaaaaaaa.`,`..ababaaaaaabaaaaabaaaaaaabaaa..`,`..aabbbaaaaaaaaaaabaaaaaaaaaaa..`,`..aabbbaabaabaaaaaaaaaabaaaaba..`,`..baabaaaaaaaabbaaababaaaaaab...`,`.bbaaaaaaaabaaabbaabaaaabaaa....`,`.aaaaaaabaaaabbaaaaaabaaab......`,`..aabaaabbaaaaabaaaaaa..........`,`...abaaaaba.....................`,`................................`],[`.........................bbaa...`,`.......................aaaaaaba.`,`......baaaaaabbaaaaaababaaabaab.`,`....aabaaaaabaabaabaaaaaaaaababa`,`...aaaabaabaababaaaaaaaaaaaabaaa`,`..aabaaabaaaaaaaaaaaaaaaaaaaaaab`,`.abaaaaaaaaaaaaabaabaaaaaaaaaaaa`,`.abaaaaaaaabaaaaaabbbaaabaabaaa.`,`.bbaabaabaaaaabaabaaabbaababaab.`,`.abaaaaaaaaaaaaabbaaaaaaabbaaaa.`,`.ababbbabaaaaabaababbaaaaaaaaa..`,`.aabaaaaaaaababaaababaaaabbaa...`,`.aaabaaaaaaaaaaabababaaababa....`,`.abaabaabaaabaaaaaaaabaaaa......`,`..aaaaaaabaa....................`,`....bbaaaa......................`],[`........................aaabab..`,`.......................abaaaaaa.`,`......aaaaaaaabbaaaaaaaaaaaaaaaa`,`....babaabaaaabaaabaaaaabaaabaaa`,`...aaaaaaaabaaaabbaaaaaaaaaaaaaa`,`..aabaaaaaabaabaaaaaaaaaaaaababa`,`.baaaaabaaaabaaaabbbaaabbabaaaba`,`.ababbaabaababaaaaaaaaaabaabbaa.`,`.abaaabaaabaaaaabbaaaaaaaaaaaaa.`,`.aaababaaaaaaaaaababaaaaaaaaaaa.`,`aaaaaaaaabaaaabaaaabaaaaaaaaba..`,`babaaaabbaababbaaaaaaaaaaaabb...`,`aaaaaaabbbaaaaaabbbaabaaaaaa....`,`.aaaaaaaaabaaaababbabaaaab......`,`..baaaaaaaaa....................`,`....abbaaa......................`],[`........................baabaa..`,`.......................aaaaaaaa.`,`......abaaaaaaaaaaaaabaabaaaaaaa`,`....aabbaaaaaaabaaabaaaaaaaaaaaa`,`...aabbabbabaaaaaabaaaabaaaaaaaa`,`..aaabaaaaaaaabbaaaabbaaaaabbaaa`,`.aaaaaaaaaaabaabaaabaabaaaaaaaaa`,`.abbabaabbaaaaaaaaaaaaaaaaababa.`,`.aaabaaaababaaaaaaaaabaaaabbaba.`,`.aaaaaaabaaaaaababbaaaaabbabaaa.`,`aabaabaaabbaaaaabaaaaababaaaaa..`,`abaabaabaaaaaabbabbaaaaaaaaab...`,`aaaaaabaabbabaaaababbaaaabaa....`,`.aaaabbaabaaaaaaaaaaaaaaaa......`,`..aaaaaaaabb....................`,`...aaaabaaa.....................`],[`........................babbaa..`,`.......................aaaaaaaa.`,`......aabaabaaaaaaaaaabaabaaaaab`,`....baaaaaaaabaaaaaaaabaaaaaaaaa`,`...abaaaaaabaaaaaaaaaaaabaabaaaa`,`..aaaaababaababaabaaaaaaaaaaaaaa`,`.ababbaaaaaababaaaaaaaaaaaaaaaab`,`.aaaaaaaaaaaabaaaaaaaaaaabaaaaa.`,`.abaaaaaaaaabbaaaaabaaaabaaabaa.`,`.aabaaaaaaababaaaaaaaaabaaaaaab.`,`baabaaaaaaaabbbaaaabaaaaaaabab..`,`bbaaaabbaabaaaabaaaaaaaabaaba...`,`bababaaabaaaaaabaaaaaabbaaaa....`,`.baaaaaaabaabbabaaaaaabaaa......`,`..abaaababaa....................`,`....aaaaaa......................`],[`.........................baab...`,`.......................aaaaaaab.`,`......aaaababaaaaaaaaaabaabaaaa.`,`....aaaaaaaaaaaabaabaaaaaabababb`,`...aaaaababaaaaaaaaaabbaaaaabaaa`,`..baaabbbaaaaaaaaaabaaaaaabaaaaa`,`.aaabaaaaaaaaaaabaababbaabaaabaa`,`.abbaaaaababaaaaaaaaabbaaabbbaa.`,`.aaaaaaaaabaaaaaaaabaaaaaabaaba.`,`.baababaabbbabaaabaaaaabaaabbba.`,`.aaaaaaaaaaabaaabaaaaabbaaaaba..`,`.bbaaaaaaaaaaaaaaaaabaaabaaba...`,`.abaaaaaaabaaaabaabaaaaaaaab....`,`.aaaaaabaaaaaaaaaaaaaaaaba......`,`..baaaaaaaaa....................`,`....baaabb......................`],[`................................`,`........................aaaaaa..`,`.......aaaaaabaaaaaaaaaabaabaaa.`,`.....aaaaabaaaababbaaabaaaaaaab.`,`...abaaaabbaaaaabaabbaaababaaaa.`,`..baaaabbaabaaaabbaaaabaaabaaaa.`,`..aaaaaaaaabbbbbbbababaaaabaaaa.`,`..bbabaabaaaaaabaaaaaaaaaaabaaa.`,`.baabaaaabbabaabababaaaaabbaaa..`,`.aaaaaaabaaaababbabbaaaaaaabaa..`,`..aaaaaaaaaaaabaabaaaabaaaaaaa..`,`.aaabababbbaaaaaaaaaaaaabaaaa...`,`.aaaaaaaaabbaaaaabaaaabaaaa.....`,`..abaaaaaaaabaaaabaaaaaaa.......`,`...abaaaaaa.....................`,`................................`],[`................................`,`................................`,`...........aaabaaaaaaaa.aabaab..`,`......aaaaaaabaaaaaaaabaabaaaa..`,`....aaaaaaaabaaaaaaaaaaaaaabba..`,`...aaaaaaabaaaaaaaaaaaaaaabaaa..`,`...baaaaaabbaabbaaaabbabbbaaba..`,`..aaaaabbbaaaaaaaaaaaaaabaaaaa..`,`..aaaababaaabaaaaabaaaabaaaaaa..`,`..aaaaaaabaabaaaaaababaaaaaaa...`,`...aaaaaaaaaaaabaabbaabaaaaba...`,`...aaaaaaaaabbbaaaaaaaaaaaaa....`,`...aababaaaaaaaaabaaaaaaaa......`,`....aaaaaaabaaaabbaaa...........`,`......aa........................`,`................................`],[`................................`,`................................`,`................................`,`.......ababaaaaabaaaabaaaaaa....`,`.....baabaabaaabababaaabaaaa....`,`....aaaaaaabaaaabaaaabaaaaaaa...`,`...abbaaaabaaaaaaabaaaaaaaaaa...`,`...baaaaaabaaaabaaaaaaaababaa...`,`...aaabaaabaaaaaaaabaaaaaabaa...`,`...aaaaaaaaaaaaaabbaaaaabbaab...`,`...aaaabbbbbbbaaaaabaaabaaaa....`,`....babaaaaaaaaababaabaaaaa.....`,`......aabaabaaaaaaaaabaaa.......`,`................................`,`................................`,`................................`]]},w_={id:`reisballen-ordentlich`,voxel:1,farben:{a:`reis-schatten`,b:`reis`},schichten:[[`................................`,`................................`,`........abbabaaabbbababb........`,`......abbbababbabbbaababbb......`,`....bbabbbbbbbbbaababbbbbbba....`,`...babbbbbbbbabbbbbbbbbbbbbbb...`,`...bbbbbbabbbbaaabbbabbbabbba...`,`...bbbbbbababbbbbabbbbbbabbab...`,`...bbababbbbbbbbbbbbbbbabbbab...`,`...bbbbbabbbbbbaabbbbbbbbbabb...`,`...bbabbabbbabbbbbabbaababbbb...`,`....bbbbbbbbbbbbbbabbbbaabbb....`,`......babbbaabbbbbbabaabba......`,`........bbbbbbbbabbbaabb........`,`................................`,`................................`],[`................................`,`................................`,`......bbbbababbbbbbbbbbbbb......`,`....abbabbbbabbaabbbbbbabaaa....`,`...babbbbbbbbbbbabbbbbbbaabbb...`,`..bbbabbbbabbbbabbbbbbbaabbabb..`,`..bbbbabbbbbbbbbbbbbbbbbbbbbbb..`,`..bababbbbbbabbbbbabbbbbbbabbb..`,`..bbaaabbbbbbbbbbbabbbbbbbbbbb..`,`..bbaaabbabbabbbbbbbbbbabbbbab..`,`..abbabbbbbbbbaabbbababbbbbbab..`,`...bbbbbbbbabbbaabbabbbbabbbb...`,`....bbbbabbbbaabbbbbbabbbabb....`,`......bbaabbbbbabbbbbbbbbb......`,`................................`,`................................`],[`................................`,`........bbbbbbbbbbbbbaab........`,`....bbabbbbbbaabbbbbbababbba....`,`...bbbabbbbbabbabbabbbbbbbbba...`,`..bbbbbabbabbababbbbbbbbbbbbab..`,`.bbbabbbabbbbbbbbbbbbbbbbbbbbbb.`,`.babbbbbbbbbbbbbabbabbbbbbbbbbb.`,`.babbbbbbbbabbbbbbaaabbbabbabbb.`,`.aabbabbabbbbbabbabbbaabbababba.`,`.babbbbbbbbbbbbbaabbbbbbbaabbbb.`,`.babaaababbbbbabbabaabbbbbbbbbb.`,`..babbbbbbbbababbbababbbbaabbb..`,`...babbbbbbbbbbbabababbbababb...`,`....babbabbbabbbbbbbbabbbbbb....`,`........babbbbbbaabbbbbb........`,`................................`],[`................................`,`........abbbbbbbbbbbbabb........`,`....babbbbbbbbaabbbbbbbbbbbb....`,`...bababbabbbbabbbabbbbbabbba...`,`..bbbbbbbbbabbbbaabbbbbbbbbbbb..`,`.bbbabbbbbbabbabbbbbbbbbbbbbaba.`,`.abbbbbabbbbabbbbaaabbbaababbba.`,`.babaabbabbababbbbbbbbbbabbaabb.`,`.babbbabbbabbbbbaabbbbbbbbbbbbb.`,`.bbbababbbbbbbbbbababbbbbbbbbbb.`,`.bbbbbbbbabbbbabbbbabbbbbbbbabb.`,`..abbbbaabbabaabbbbbbbbbbbbaaa..`,`...bbbbaaabbbbbbaaabbabbbbbbb...`,`....bbbbbbabbbbabaababbbbabb....`,`........bbbbbababbbaaabb........`,`................................`],[`................................`,`........bbaabbbbbbbbabbb........`,`....bbbabbbbbbbbbbbbbabbabbb....`,`...bbbaabbbbbbbabbbabbbbbbbbb...`,`..bbbaabaababbbbbbabbbbabbbbbb..`,`.abbbabbbbbbbbaabbbbaabbbbbaabb.`,`.bbbbbbbbbbbabbabbbabbabbbbbbbb.`,`.baababbaabbbbbbbbbbbbbbbbbabab.`,`.bbbabbbbababbbbbbbbbabbbbaabab.`,`.bbbbbbbabbbbbbabaabbbbbaababbb.`,`.babbabbbaabbbbbabbbbbababbbbbb.`,`..bbabbabbbbbbaabaabbbbbbbbbab..`,`...bbbabbaababbbbabaabbbbabba...`,`....baabbabbbbbbbbbbbbbbbbab....`,`........bbaabbbaabbbabbb........`,`................................`],[`................................`,`........abbbbbbbbbbbbbbb........`,`....bbbbabbabbbbbbbbbbabbabb....`,`...babbbbbbbbabbbbbbbbabbbbbb...`,`..bbabbbbbbabbbbbbbbbbbbabbabb..`,`.abbbbbababbababbabbbbbbbbbbbbb.`,`.babaabbbbbbababbbbbbbbbbbbbbbb.`,`.bbbbbbbbbbbbabbbbbbbbbbbabbbbb.`,`.babbbbbbbbbaabbbbbabbbbabbbabb.`,`.bbabbbbbbbababbbbbbbbbabbbbbba.`,`.bbabbbbbbbbaaabbbbabbbbbbbabab.`,`..bbbbaabbabbbbabbbbbbbbabbabb..`,`...babbbabbbbbbabbbbbbaabbbbb...`,`....bbbbbabbaababbbbbbabbbbb....`,`........babbbbbbbbbbabbb........`,`......................bb........`],[`................................`,`........bbabbbbabbbbabbb........`,`....bbbbbbababbbbbbbbbbabbab....`,`...bbbbbbbbbbbbbabbabbbbbbaba...`,`..bbbbbbababbbbbbbbbbaabbbbbab..`,`.aabbbaaabbbbbbbbbbabbbbbbabbbb.`,`.bbbabbbbbbbbbbbabbabaabbabbbab.`,`.baabbbbbababbbbbbbbbaabbbaaabb.`,`.bbbbbbbbbabbbbbbbbabbbbbbabbab.`,`babbababbaaababbbabbbbbabbbaaab.`,`bbbbbbbbbbbbabbbabbbbbaabbbbabb.`,`..abbbbbbbbbbbbbbbbbabbbabbabb..`,`...bbbbbbbabbbbabbabbbbbbbbab...`,`....bbbabbbbbbbbbbbbbbbbabbb....`,`........bbbbbbbbbbbbbaaa........`,`......................bb........`],[`.......bb.......................`,`.......bbbabbbbbabbbbbb.........`,`.....babbbbbbabbbbbbbbbbabb.....`,`...abbbbbbabbbbabaabbbabbbbbb...`,`..ababbbbaabbbbbabbaabbbababbb..`,`..abbbbaabbabbbbaabbbbabbbabbb..`,`..bbbbbbbbbaaaaaaabababbbbabbbbb`,`..aababbabbbbbbabbbbbbbbbbbabbbb`,`..bbabbbbaababbabababbbbbaabbb..`,`bbbbbbbbabbbbabaabaabbbbbbbabb..`,`bbbbbbbbbbbbbbabbabbbbabbbbbbb..`,`..bbababaaabbbbbbbbbbbbbabbbbb..`,`...bbbbbbbaabbbbbabbbbabbbbaa...`,`.....bbbbbbbabbbbabbbbbbbab.....`,`.........bbbbbbbbbabbba.........`,`................................`],[`.......bb.......................`,`.......bb.......................`,`.......bbabbbbabbbbbbbbbb.......`,`.....bbbbbbbbabbbbbbbbabbab.....`,`...abbbbbbbbabbbbbbbbbbbbbbaa...`,`...bbbbbbbabbbbbbbbbbbbbbbabb...`,`...abbbbbbaabbaabbbbaabaaabba.bb`,`..bbbbbaaabbbbbbbbbbbbbbabbbbbbb`,`..bbbbababbbabbbbbabbbbabbbbbb..`,`...bbbbbbabbabbbbbbababbbbbbb...`,`...bbbbbbbbbbbbabbaabbabbbbab...`,`...bbbbbbbbbaaabbbbbbbbbbbbbb...`,`.....ababbbbbbbbbabbbbbbbbb.....`,`.......bbbbabbbbaabbbbbbb.......`,`................................`,`................................`],[`................................`,`................................`,`........bbbbaababaabbbbb........`,`......bbababbbbbabbbbabbbb......`,`....babbabbabbbabababbbabbbb....`,`...bbbbbbbbabbbbabbbbabbbbbbb...`,`...baabbbbabbbbbbbabbbbbbbbbb...`,`...abbbbbbabbbbabbbbbbbbababb...`,`...bbbabbbabbbbbbbbabbbbbbabb...`,`...bbbbbbbbbbbbbbaabbbbbaabba...`,`...bbbbaaaaaaabbbbbabbbabbbbb...`,`....ababbbbbbbbbababbabbbbbb....`,`......bbabbabbbbbbbbbabbba......`,`........bbbabbbbabbbbbba........`,`................................`,`................................`]]},T_={id:`reisballen-sauber`,voxel:1,farben:{a:`reis-schatten`,b:`reis`},schichten:[[`................................`,`........abaabbbaabbbbabb........`,`.....bbaabbabaaabbbababbbba.....`,`....ababbbababbabbbaababbbbb....`,`...bbbabbbbbbbbbaababbbbbbbab...`,`..bbabbbbbbbbabbbbbbbbbbbbbbbb..`,`..bbbbbbbabbbbaaabbbabbbabbbab..`,`..bbbbbbbababbbbbabbbbbbabbabb..`,`..bbbababbbbbbbbbbbbbbbabbbabb..`,`..bbbbbbabbbbbbaabbbbbbbbbabbb..`,`..bbbabbabbbabbbbbabbaababbbbb..`,`...abbbbbbbbbbbbbbabbbbaabbbb...`,`....abbabbbaabbbbbbabaabbabb....`,`.....abbbbbbbbbbabbbaabbbbb.....`,`........bbbbbbbbbbbababb........`,`................................`],[`................................`,`......bbabaabbbaabbbbbbbbb......`,`....babbbbababbbbbbbbbbbbbbb....`,`...babbabbbbabbaabbbbbbabaaab...`,`..bbabbbbbbbbbbbabbbbbbbaabbbb..`,`.abbbabbbbabbbbabbbbbbbaabbabbb.`,`.abbbbabbbbbbbbbbbbbbbbbbbbbbbb.`,`.bbababbbbbbabbbbbabbbbbbbabbbb.`,`.bbbaaabbbbbbbbbbbabbbbbbbbbbbb.`,`.bbbaaabbabbabbbbbbbbbbabbbbabb.`,`.babbabbbbbbbbaabbbababbbbbbaba.`,`..abbbbbbbbabbbaabbabbbbabbbbb..`,`...bbbbbabbbbaabbbbbbabbbabbb...`,`....abbbaabbbbbabbbbbbbbbbba....`,`......bbbababbbbbbbabbbbbb......`,`................................`],[`.......bbbbabbbabbbbbbabb.......`,`....babbbbbbbbbbbbbbbaabbbbb....`,`..bbbbabbbbbbaabbbbbbababbbabb..`,`.bbbbbabbbbbabbabbabbbbbbbbbaba.`,`.bbbbbbabbabbababbbbbbbbbbbbabb.`,`bbbbabbbabbbbbbbbbbbbbbbbbbbbbba`,`ababbbbbbbbbbbbbabbabbbbbbbbbbbb`,`ababbbbbbbbabbbbbbaaabbbabbabbbb`,`baabbabbabbbbbabbabbbaabbababbab`,`bbabbbbbbbbbbbbbaabbbbbbbaabbbbb`,`bbabaaababbbbbabbabaabbbbbbbbbbb`,`.bbabbbbbbbbababbbababbbbaabbbb.`,`.bbbabbbbbbbbbbbabababbbababbab.`,`..abbabbabbbabbbbbbbbabbbbbbbb..`,`....bbbbbabbbbbbaabbbbbbbbab....`,`.......bbbabbbabbbbababba.......`],[`.......bbbbbbbbaabbbbbbbb.......`,`....abbbabbbbbbbbbbbbabbabbb....`,`..bbbabbbbbbbbaabbbbbbbbbbbbbb..`,`.bbbababbabbbbabbbabbbbbabbbabb.`,`.bbbbbbbbbbabbbbaabbbbbbbbbbbbb.`,`bbbbabbbbbbabbabbbbbbbbbbbbbabab`,`babbbbbabbbbabbbbaaabbbaababbbab`,`bbabaabbabbababbbbbbbbbbabbaabbb`,`bbabbbabbbabbbbbaabbbbbbbbbbbbba`,`abbbababbbbbbbbbbababbbbbbbbbbba`,`bbbbbbbbbabbbbabbbbabbbbbbbbabbb`,`.babbbbaabbabaabbbbbbbbbbbbaaab.`,`.bbbbbbaaabbbbbbaaabbabbbbbbbba.`,`..bbbbbbbbabbbbabaababbbbabbab..`,`....bbbbbbbbbababbbaaabbbbbb....`,`.......bbbbabbbbbabbbbbbb.......`],[`.......bbabbbbbbbbaaabbba.......`,`....bbbbbbaabbbbbbbbabbbbbbb....`,`..babbbabbbbbbbbbbbbbabbabbbbb..`,`.babbbaabbbbbbbabbbabbbbbbbbbbb.`,`.abbbaabaababbbbbbabbbbabbbbbbb.`,`babbbabbbbbbbbaabbbbaabbbbbaabbb`,`bbbbbbbbbbbbabbabbbabbabbbbbbbbb`,`bbaababbaabbbbbbbbbbbbbbbbbababb`,`bbbbabbbbababbbbbbbbbabbbbaababb`,`abbbbbbbabbbbbbabaabbbbbaababbbb`,`bbabbabbbaabbbbbabbbbbababbbbbbb`,`.abbabbabbbbbbaabaabbbbbbbbbaba.`,`.bbbbbabbaababbbbabaabbbbabbabb.`,`..bbbaabbabbbbbbbbbbbbbbbbabbb..`,`....bbbbbbaabbbaabbbabbbbbba....`,`.......abbbbbbbbbbbabbbbb.......`],[`.......bbbbbbbbbbbbbabbba.......`,`....bbbbabbbbbbbbbbbbbbbbbbb....`,`..babbbbabbabbbbbbbbbbabbabbbb..`,`.bbbabbbbbbbbabbbbbbbbabbbbbbbb.`,`.bbbabbbbbbabbbbbbbbbbbbabbabbb.`,`babbbbbababbababbabbbbbbbbbbbbbb`,`bbabaabbbbbbababbbbbbbbbbbbbbbba`,`bbbbbbbbbbbbbabbbbbbbbbbbabbbbbb`,`bbabbbbbbbbbaabbbbbabbbbabbbabbb`,`bbbabbbbbbbababbbbbbbbbabbbbbbab`,`abbabbbbbbbbaaabbbbabbbbbbbababa`,`.abbbbaabbabbbbabbbbbbbbabbabbb.`,`.bababbbabbbbbbabbbbbbaabbbbbbb.`,`..bbbbbbbabbaababbbbbbabbbbbba..`,`....bbbababbbbbbbbbbabbbbbab....`,`.......bbbbbbabbbbabbbbbb.......`],[`.......bbbabbabbbbbabbaab.......`,`....baabbbabbbbabbbbabbbbbbb....`,`..babbbbbbababbbbbbbbbbabbabbb..`,`.bbbbbbbbbbbbbbbabbabbbbbbababa.`,`.bbbbbbbababbbbbbbbbbaabbbbbabb.`,`baabbbaaabbbbbbbbbbabbbbbbabbbbb`,`bbbbabbbbbbbbbbbabbabaabbabbbabb`,`bbaabbbbbababbbbbbbbbaabbbaaabbb`,`bbbbbbbbbbabbbbbbbbabbbbbbabbabb`,`babbababbaaababbbabbbbbabbbaaabb`,`bbbbbbbbbbbbabbbabbbbbaabbbbabbb`,`.aabbbbbbbbbbbbbbbbbabbbabbabba.`,`.babbbbbbbabbbbabbabbbbbbbbabba.`,`..bbbbbabbbbbbbbbbbbbbbbabbbab..`,`....bbbbbbbbbbbbbbbbbaaabbbb....`,`.......baabbbbbabbbbbabbb.......`],[`.........bbbbbbabaabbbb.........`,`.....abbbbabbbbbabbbbbbbbbb.....`,`...bbbabbbbbbabbbbbbbbbbabbab...`,`..babbbbbbabbbbabaabbbabbbbbbb..`,`.bababbbbaabbbbbabbaabbbababbbb.`,`.aabbbbaabbabbbbaabbbbabbbabbbb.`,`.abbbbbbbbbaaaaaaabababbbbabbbb.`,`.baababbabbbbbbabbbbbbbbbbbabbb.`,`.abbabbbbaababbabababbbbbaabbbb.`,`.bbbbbbbabbbbabaabaabbbbbbbabbb.`,`.abbbbbbbbbbbbabbabbbbabbbbbbbb.`,`.bbbababaaabbbbbbbbbbbbbabbbbbb.`,`..bbbbbbbbaabbbbbabbbbabbbbaab..`,`...abbbbbbbbabbbbabbbbbbbabbb...`,`.....bbbbbbbbbbbbbabbbabaab.....`,`.........bbabbabbabbaab.........`],[`................................`,`.......abbbbabbbbbbbbbbbb.......`,`....bbabbabbbbabbbbbbbbbbbab....`,`...bbbbbbbbbbabbbbbbbbabbabbb...`,`..aabbbbbbbbabbbbbbbbbbbbbbaab..`,`..bbbbbbbbabbbbbbbbbbbbbbbabbb..`,`.ababbbbbbaabbaabbbbaabaaabbabb.`,`.bbbbbbaaabbbbbbbbbbbbbbabbbbbb.`,`.bbbbbababbbabbbbbabbbbabbbbbbb.`,`.bbbbbbbbabbabbbbbbababbbbbbbbb.`,`..bbbbbbbbbbbbbabbaabbabbbbaba..`,`..bbbbbbbbbbaaabbbbbbbbbbbbbbb..`,`...bbababbbbbbbbbabbbbbbbbbba...`,`....bbbbbbbabbbbaabbbbbbbbbb....`,`.......bbbbabaabbbbabbabb.......`,`................................`],[`................................`,`........abbbabbbbbababbb........`,`.....abbbbbbaababaabbbbbbaa.....`,`....bbbbababbbbbabbbbabbbbbb....`,`...ababbabbabbbabababbbabbbbb...`,`..bbbbbbbbbabbbbabbbbabbbbbbbb..`,`..bbaabbbbabbbbbbbabbbbbbbbbbb..`,`..babbbbbbabbbbabbbbbbbbababbb..`,`..bbbbabbbabbbbbbbbabbbbbbabbb..`,`..abbbbbbbbbbbbbbaabbbbbaabbab..`,`..abbbbaaaaaaabbbbbabbbabbbbbb..`,`...bababbbbbbbbbababbabbbbbbb...`,`....bbbbabbabbbbbbbbbabbbabb....`,`.....abbbbbabbbbabbbbbbabbb.....`,`........bbbbbbbbabbbbbbb........`,`................................`]]},E_={id:`reishaeufchen`,voxel:1,farben:{a:`reis`,b:`reis-schatten`},schichten:[`...........aa.........ba..........,...........aa.........ab..........,..................................,.............aaa....bbaaaba.......,.....ba...ababaabaaaaaaaaaaab.....,.....aa..aaaaabaaabbaaaaaaaab.....,........abaaaaaabaaaaaabaaabaa....,......aaaababaaaaaaabbbbabaaaa....,.....aaaababbaaabbaaaabaabaaba....,....baaabbaababbbaaababaaaabaa....,...abbabaaababaabaaabbabaaaaaa.aa.,..aaaaabaaaaaaaaabbabaaaaaaaba.ba.,.aaaabaaaaaaaabaaaaaaaaaaaaaa.....,.baaaaaaaabaaaabbbaaabaaabaaa.....,aaaaaaaaaababaaaaabaaaaaabaab...aa,aabaaababaaaaaaaaaaaaaaabaaab...aa,.aaaaaaaabaaaaaabbaaaaaaaaaba.....,.abaaabaabaaabaaaaabaabbabaaa.....,..aabaaaaaaaaaaaaaabaaaabbaaa.....,...aabaabaaabbaaaaaababbaabaa.....,.....abaaaaaaaaaabaaabbaaaaaa.aa..,.......aaaaaaaaaaaaababaaaaaa.ba..,...ab...abaaaaaaaaabaaaaaaaaa.....,...ba.....ababaababaaabaaabb......,..........baaaaaabbabaaaaaa.......,...........baaabaabaaaaaa.........,........aa..aaabaaaaaab...........,........aa...aaaabaaa...aa........,.............ba.a.......aa........,.............aa...................`.split(`,`),`..................................,..................................,..................................,....................a.aaaaa.......,...........baaabbaaaabaabbaba.....,..........abaaaaaaaabbbaaaaaa.....,........baaaaabaaba..aaaaaaaba....,.......baaaaaaaababaaaaaabaaaa....,......aaababbaaabbaaaaaaaaaaaa....,....aabaaaababaaaaaaaaaaaaaaaa....,...aabaab..aabaabbaaaaaababbba....,...aabaaaaaaaaaaabaaaaaaabbaa.....,..baaabaaaabaaaabaaaaaaabbaab.....,..baaaabaaaaaaaaaaaaaaaaaaaaa.....,.aaababaaaaaabaaaaabaaaaaaaba.....,.baaabbbaaaaaaaaaaabaaaaaaaaa.....,.aaaabbbaabaabaaaaaaaaaabaaaa.....,..abaabaaaaaaaabbaaababaaaaaa.....,...baaaaaaaabaaabbaabaa.abaaa.....,....aaaaabaaaabbaaaaaab.aabaa.....,.....baaabbaaaaabaaaaaaaaaaab.....,........aababaaaaaaabaaaaaaa......,.........baaaba.aaabaabaaaaa......,..........abaaaaaaaaaaaaaaa.......,...........baaaaabaababaaba.......,............abaaaaaababaa.........,.............aaabaaaaaa...........,...............aaaab..............,..................................,..................................`.split(`,`),`..................................,..................................,..................................,.........................b........,............bbbbaaaaaaaabaab......,...........baaaaaaaaabbabbaaa.....,........aaabaaaaaba....aaaaaaa....,.......aaaaabaaabaa....baabbaa....,......baaaaaaaaaaaa..abbaaaaaa....,.....aabaaaaaabbaaaaaa.abaaaba....,....aaaba..aabaabaabaaaaaaaaab....,...aaaaabaabaababaaaaaaaaaaaa.....,...aabaaaba..aaaaaaaaaaaaaaaa.....,..abaaaaa.a..aaaabaabaaaaaaaa.....,..abaaaaaaaabaaaaaabbbaaabaab.....,.abbaabaabaaaaabaabaaabbaabab.....,..abaaaaaaaaaaaaabbaaaaaaabba.....,...babbbabaaaaabaababbaaaaaaa.....,...abaaaaaaaababaaababa.aabba.....,....abaaaaaa.aaaabababa.ababa.....,......baabaa.ba.aaaaaabaaaaa......,.........aba.aa.abbaaaaaaaab......,.........aab..a.aaaababaabaa......,...........aaabaaaabaaaaaba.......,............abaaaaaaaaaaaaa.......,.............aaaabaaaaaba.........,.............aaaaaaabaa...........,...............baaa...............,..................................,..................................`.split(`,`),`..................................,..................................,..................................,..................................,.............aabaaaaaabaabaa......,...........aaaabaaaaaabbbaaaa.....,..........baaaabaaa....babbaa.....,.......aaaaaaaaabba....aaaaab.....,.......aabaaaaaaaaa....aabaaa.....,......baaaaaaaabbaa....aaaaaaa....,....ababa....aabaaabaaaaabaa......,...aaaaaa....aaaabbaaaaaaaaa......,...aabaaa.a..aabaaaaaaaaaaaaa.....,...aaaaab....baaaabbbaaabbaba.....,...babbaabaababaaaaaaaaaabaab.....,..abaaabaaabaaaaabbaaaaaaaaaa.....,..aaababaaaaaaaaaababaaaaaaa......,...aaaaaaabaaaabaaaa....aaaaa.....,....aaaabbaababbaaaaa...aaaab.....,.....aaabbba.aa.abbbaab.aaaaa.....,......a.aaab..a.babb.ba.aaba......,.........aaa..b.baaabbbaaaa.......,.........aaa....aabaaaaaaab.......,...........aabaaaabaaaaabaa.......,.............aaaaaaabababb........,.............aaaaabababa..........,.............aabaabb.b............,.................aa...............,..................................,..................................`.split(`,`),`..................................,..................................,..................................,..................................,...............aa...a..aab........,.............aaaaabaaaaba..a......,............aaaabaa....aaaab......,........aabaaaaaaaa....aabaa......,........aaabbaaaaaa....aaaaaa.....,.......abaaaaaaaaaa....aabaaa.....,......abb....aaabaaabaaaaaa.......,....aabba....aaaaaabaaaabaa.......,...aaabaa....aabbaaaabbaaaaa......,...aaaaaa....baabaaabaabaaaa......,...bbabaabbaaaaaaaaaaaaaaaaa......,...aabaaaababaaaaaaaaabaaaab......,...aaaaaabaaaaaababbaaaaabba......,...baabaaabbaaaaabaa....abaa......,.....baabaaaaaabbabba...aaaaa.....,......abaabb....aaba.b..aabaa.....,.........aba....aaaa....aaa.......,.........aab....bbaaabaaaaa.......,..........aa....aaaabaaaaaa.......,...........aaaaaaaaaaaabba........,.............aaaabaabaaba.........,.............abaaabb.ab...........,.............baaa.................,.................a................,..................................,..................................`.split(`,`),`..................................,..................................,..................................,..................................,..................................,.............aaaa..aabaaa.........,.............aaaaab....aa.........,.........aa.aaaaaaa....aaba.......,.........baaaaaaaaa....aaaaaa.....,........a.aabaaaaaa....baabaa.....,........a....abaaaaaaaabaaa.......,.....baaa....aaaaaaaaaaaab........,....aaaab....babaabaaaaaaa.a......,...babbaa....babaaaaaaaaaaaa......,...aaaaaaaaaaabaaaaaaaaaaaba......,...baaaaaaaaabbaaaaabaaaabaa......,...abaaaaaaababaaaaaaaaabaa.......,....baaaaaaaabbbaaaa....aaa.......,.....aabbaabaaaabaaa....abaa......,.......aabaa....baaa....ba.a......,.........aba....baaa....a.........,.........aba....aaaaabaaaaa.......,..........aa....aaabaaaaaa........,...........abaaabaaaaab..a........,.............aaaaaaa.aaa..........,.............aa..a...a............,..............a...................,..................................,..................................,..................................`.split(`,`),`..................................,..................................,..................................,..................................,..................................,.............baaa....ba...........,.............aa........ba.........,...............aa......bbab.......,.........aabaaaabaa....aaaaa......,...........babaaaaa....abaab......,.............aaaabaabaaaaaa.......,.....aa.a....aaaaaaaaabba.........,.....aabb....aaaaaaabaaaa.........,....a.aaa....aaaabaababbaab.......,....baaaaababaaaaaaaaabbaaa.......,....a..aaaabaaaaaaaabaaaaa........,....a..baabbbabaaabaaaaaba........,....aaaaaaaaabaaabaa....ba........,.....aaaaaaaaaaaaaaa....ab.a......,.......aaaab....baab.......a......,.........aaa....aaaa....a.........,..........aa....aaaaaabbba........,...........a....baaaaab...........,............abaaaaaaaaa...........,..............a..ab..aa...........,..............b...................,..................................,..................................,..................................,..................................`.split(`,`),`..................................,..................................,..................................,..................................,..................................,..................................,.............aa........a..........,.......................aaa........,...............aa......aaaa.......,............aabaaaa....aaba.......,.............aaababbaaabaaa.......,.............aaaabaabbaaa.........,......aab....aaaabbaaaa...........,.......aa....bbbbbbabab..a........,.......aabaaaaaabaaaaaaaaa........,.......aaabbabaabababaaaa.........,.......aabaaaababbabbaaaa.........,.....aaaaaaaaaabaaba....a.........,......ababbbaaaaaaaa..............,.........aa.....aaba..............,..........aa....aaba....a.........,................aaabaaaba.........,.................abaabb...........,..............a..abb.aa...........,..................................,..................................,..................................,..................................,..................................,..................................`.split(`,`),`..................................,..................................,..................................,..................................,..................................,..................................,..................................,..................................,.........................a........,.............aabaaa....a.a........,.............abaaaaaaaabaa........,.............baaaaaaaaaaa.........,.............aaaaaaaaaa...........,........a....aabbaaaabb...........,.......ab.baaaaaaaaaaaa...........,.......ba.aaabaaaaabaaa...........,.......aa..aabaaaaaababa..........,........aaaaaaaabaab..............,..........a..bbbaaaa..............,.........aa.....aaba..............,...................a....a.........,.................aaaba.b..........,.................bb...............,..................................,..................................,..................................,..................................,..................................,..................................,..................................`.split(`,`),`..................................,..................................,..................................,..................................,..................................,..................................,..................................,..................................,..................................,.............bb...................,.............aaaa......a..........,..............aabab..aaa..........,.............aa..ba..ab...........,.............aaaaaab..............,........a....aa..aaaa.............,........a....aa..aaaba............,...........aaaaaaabb.a............,...........bbbbaaaa...............,.............aa..bab..............,...................a..............,...................a..............,..................................,..................................,..................................,..................................,..................................,..................................,..................................,..................................,..................................`.split(`,`)]},e1={id:`rueckwand`,voxel:8,farben:{a:`holz-dunkel`,b:`holz-nacht`},schichten:[[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`],[`abbabbabbabbabbabbab`]]},t1={id:`schneidebrett`,voxel:1,farben:{a:`holz-hinoki`},schichten:[`..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa..,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa..`.split(`,`),`..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa..,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa..`.split(`,`),`..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa..,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa..`.split(`,`),`..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa..,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.,..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa..`.split(`,`)]},n1={id:`sojaschale`,voxel:1,farben:{a:`porzellan`,b:`sojasauce`,c:`porzellan-rand`},schichten:[[`..................`,`..................`,`..................`,`......aaaaaa......`,`....aaaaaaaaaa....`,`....aaaaaaaaaa....`,`...aaaaaaaaaaaa...`,`...aaaaaaaaaaaa...`,`...aaaaaaaaaaaa...`,`...aaaaaaaaaaaa...`,`...aaaaaaaaaaaa...`,`...aaaaaaaaaaaa...`,`....aaaaaaaaaa....`,`....aaaaaaaaaa....`,`......aaaaaa......`,`..................`,`..................`,`..................`],[`......aaaaaa......`,`....aaaaaaaaaa....`,`...aaaaaaaaaaaa...`,`..aaaaaaaaaaaaaa..`,`.aaaaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaaaa.`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`aaaaaaaaaaaaaaaaaa`,`.aaaaaaaaaaaaaaaa.`,`.aaaaaaaaaaaaaaaa.`,`..aaaaaaaaaaaaaa..`,`...aaaaaaaaaaaa...`,`....aaaaaaaaaa....`,`......aaaaaa......`],[`......aaaaaa......`,`....aaaaaaaaaa....`,`...aaaabbbbaaaa...`,`..aaabbbbbbbbaaa..`,`.aaabbbbbbbbbbaaa.`,`.aabbbbbbbbbbbbaa.`,`aaabbbbbbbbbbbbaaa`,`aabbbbbbbbbbbbbbaa`,`aabbbbbbbbbbbbbbaa`,`aabbbbbbbbbbbbbbaa`,`aabbbbbbbbbbbbbbaa`,`aaabbbbbbbbbbbbaaa`,`.aabbbbbbbbbbbbaa.`,`.aaabbbbbbbbbbaaa.`,`..aaabbbbbbbbaaa..`,`...aaaabbbbaaaa...`,`....aaaaaaaaaa....`,`......aaaaaa......`],[`......cccccc......`,`....cccccccccc....`,`...cc........cc...`,`..cc..........cc..`,`.cc............cc.`,`.c..............c.`,`cc..............cc`,`cc..............cc`,`cc..............cc`,`cc..............cc`,`cc..............cc`,`cc..............cc`,`.c..............c.`,`.cc............cc.`,`..cc..........cc..`,`...cc........cc...`,`....cccccccccc....`,`......cccccc......`]]},r1={id:`staebchen`,voxel:1,farben:{a:`porzellan-rand`,b:`lack-rot`},schichten:[[`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`],[`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`,`......aaaaaa..................................`],[`..............................................`,`..............................................`,`bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbaaaaaaa`,`bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...............`,`..............................................`,`..............................................`,`bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbaaaaaaa`,`bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...............`,`..............................................`,`..............................................`],[`..............................................`,`..............................................`,`bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...............`,`bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...............`,`..............................................`,`..............................................`,`bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...............`,`bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...............`,`..............................................`,`..............................................`],[`..............................................`,`..............................................`,`..............................................`,`..............................................`,`..............................................`,`..............................................`,`..............................................`,`..............................................`,`..............................................`,`..............................................`]]},i1={id:`teller`,voxel:1,farben:{a:`porzellan`,b:`porzellan-hell`,c:`porzellan-rand`},schichten:[`............................................,............................................,............................................,............................................,............................................,............................................,..................aaaaaaaa..................,...............aaaaaaaaaaaaaa...............,.............aaaaaaaaaaaaaaaaaa.............,............aaaaaaaaaaaaaaaaaaaa............,...........aaaaaaaaaaaaaaaaaaaaaa...........,..........aaaaaaaaaaaaaaaaaaaaaaaa..........,.........aaaaaaaaaaaaaaaaaaaaaaaaaa.........,........aaaaaaaaaaaaaaaaaaaaaaaaaaaa........,........aaaaaaaaaaaaaaaaaaaaaaaaaaaa........,.......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.......,.......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.......,.......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.......,......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa......,......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa......,......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa......,......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa......,......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa......,......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa......,......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa......,......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa......,.......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.......,.......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.......,.......aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.......,........aaaaaaaaaaaaaaaaaaaaaaaaaaaa........,........aaaaaaaaaaaaaaaaaaaaaaaaaaaa........,.........aaaaaaaaaaaaaaaaaaaaaaaaaa.........,..........aaaaaaaaaaaaaaaaaaaaaaaa..........,...........aaaaaaaaaaaaaaaaaaaaaa...........,............aaaaaaaaaaaaaaaaaaaa............,.............aaaaaaaaaaaaaaaaaa.............,...............aaaaaaaaaaaaaa...............,..................aaaaaaaa..................,............................................,............................................,............................................,............................................,............................................,............................................`.split(`,`),`.................aaaaaaaaaa.................,..............aaaaaaaaaaaaaaaa..............,............aabaaaaaaaaabaaaaaaa............,..........aaaaaaaaaaaaaaaaaaaaaaaa..........,.........aaaaaaaaaabbbbbbaaaaaaabaa.........,.......aaaaaaaabbbbbbbbbbbbbbabaaaaaa.......,......baaaaaabbbaaaaaaaaaaaabbbaaaaaaa......,.....abaaaaabbaaaaaaaaaaaaaaaabbaaaaaaa.....,.....aaababbbaaaaaaaaaaaaaaaaaabbbaaaaa.....,....aaaaabbaaaaaabaaaaaaaaaaaaaaabbaaaba....,...aaaaabbaaaaaaaaaaaaaaaaaaaaaaaabbaaaaa...,...aaaaabaaaaaaaaaaaaaaaaaaaaaaaaaabaaaaa...,..aaaaabbaaaaaaaaaaaaaaaaaaaaaaaaaabbaaaaa..,..aaabbbaabaaaaaaaaaaaaaaaaaaaaaaaaabbaaaa..,.aaaabbbaaaaabaaaaaaaaaaaaaaaaaaaaaaabaaaaa.,.aaaabbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbaaaa.,.aaaabaaaaaaaaaaaaaaaaaaaaababaaaaaaaabaaaa.,abaaabaaaaaaaaaaaaaaabaaaaaaaabaaaaaaabaaaaa,aaaaabaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabaaaaa,aaaabbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaababbaaaa,aaaabbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbaaaa,aaaabbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbaaaa,aaaabbaaaaaaaaaaaabaaaabaaaaaaaaaaaaaabbaaaa,aaaabbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbaaab,aaaabbbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbaaaa,aaaaabaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbaabaa,abababaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabaaaaa,.aaaabaaaaaaaaaaaaabaaaaaaaaaaaaaaaaaabaaaa.,.aaaabbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbaaaa.,.aaaaabaabaaaaaaaaaaaaaaaaaaaaaaaaaaabaaaaa.,..aaaabbaaaaaaaaaaaaaaaaaaaaaaaaaaaabbaaaa..,..aaaaabbaaaaaaaaaaaaaaabaaaaaaaaaabbaaaaa..,...aaaaabaaaaaaaaaaaabaaaaaaaaabaabbabaaa...,...aaaaabbaaaaaaaaabaaaaaaaaaaaaaabbaaaaa...,....abaaabbaaaaaaaaaaaaaaaaaaaaaabbaaaaa....,.....aaaaabbbaaaaaaabaaaaaaaaaabbbaaaaa.....,.....aaaaaaabbaaaaaaaaaaaaaaaabbaaaaaaa.....,......aaaaaaabbbaaaaaaaaabaabbbaaaaaba......,.......aaaaaaaabbbbbbbbbbbbbbaaaaaaaa.......,.........aaaaaaaaaabbbbbbabaaaaaaaa.........,..........aaaaaaaaaaaaaaaaaaaaaaaa..........,............aaaaaaaaaaaabaabaaaa............,..............aaabaaaaaaaaaaaa..............,.................aaaaaaaaaa.................`.split(`,`),`.................cccccccccc.................,..............ccccaaaaaaaacccc..............,............ccaaaaa......aaaaacc............,..........ccaaa..............aaacc..........,.........ccaa..................aacc.........,.......ccaa......................aacc.......,......ccaa........................aacc......,.....ccaa..........................aacc.....,.....caa............................aac.....,....caa..............................aac....,...cca................................acc...,...ca..................................ac...,..caa..................................aac..,..ca....................................ac..,.caa....................................aac.,.ca......................................ac.,.ca......................................ac.,cca......................................acc,caa......................................aac,ca........................................ac,ca........................................ac,ca........................................ac,ca........................................ac,ca........................................ac,ca........................................ac,caa......................................aac,cca......................................acc,.ca......................................ac.,.ca......................................ac.,.caa....................................aac.,..ca....................................ac..,..caa..................................aac..,...ca..................................ac...,...cca................................acc...,....caa..............................aac....,.....caa............................aac.....,.....ccaa..........................aacc.....,......ccaa........................aacc......,.......ccaa......................aacc.......,.........ccaa..................aacc.........,..........ccaaa..............aaacc..........,............ccaaaaa......aaaaacc............,..............ccccaaaaaaaacccc..............,.................cccccccccc.................`.split(`,`)]},a1={id:`theke`,voxel:4,farben:{a:`lack`,b:`holz-dunkel`},schichten:[`aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`.split(`.`),`bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................,................................`.split(`,`)]},o1={id:`tuer`,voxel:4,farben:{a:`holz-hell`,b:`nacht`,c:`stoff-indigo`,d:`porzellan-rand`,e:`holz-dunkel`},schichten:[[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.a..........a.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.acccc..cccca.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.adddd..dddda.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.acccc..cccca.`,`.a..........a.`],[`.abbbbbbbbbba.`,`.acccccccccca.`,`.a..........a.`],[`.aaaaaaaaaaaa.`,`.aaaaaaaaaaaa.`,`.aaaaaaaaaaaa.`],[`..............`,`eeeeeeeeeeeeee`,`eeeeeeeeeeeeee`]]},s1={id:`beispiel`,hintergrund:`nacht`,kamera:{ort:[0,150,190],ziel:[0,18,0],bildwinkel:42},modelle:[{modell:`beispiel-theke`,ort:[0,-8,0]},{modell:`beispiel-teller`,ort:[0,0,20]},{modell:`beispiel-nigiri`,ort:[0,6,20],drehung:-20},{modell:`beispiel-laterne`,ort:[-32,0,-34],groesse:1.5},{modell:`beispiel-laterne`,ort:[32,0,-34],groesse:1.5}],spiegelflaechen:[{ort:[0,.05,0],breite:160,tiefe:144,staerke:.8}]},c1={id:`stil-referenz`,hintergrund:`nacht`,kamera:{ort:[0,348,212],ziel:[0,0,-60],bildwinkel:30},modelle:[{modell:`rueckwand`,ort:[0,-48,-132]},{modell:`noren`,ort:[0,52,-116]},{modell:`laternen`,ort:[0,34,-92]},{modell:`gast-frosch`,ort:[-19,-8,-82],drehung:8},{modell:`gast-katze`,ort:[19,-8,-82],drehung:-10},{modell:`theke`,ort:[0,-4,10]},{modell:`teller`,ort:[17,0,-24]},{modell:`gurken-maki`,ort:[17,2,-24],drehung:-12},{modell:`teller`,ort:[-13,0,21]},{modell:`lachs-nigiri`,ort:[-13,2,21],drehung:-20},{modell:`sojaschale`,ort:[-28,0,-25]},{modell:`staebchen`,ort:[24,0,30],drehung:34}],spiegelflaechen:[{ort:[0,.05,8],breite:128,tiefe:130,staerke:.9}]},l1={id:`symbol`,hintergrund:`nacht`,kamera:{ort:[-.45,83.89,125.18],ziel:[-.45,-.55,0],bildwinkel:20},modelle:[{modell:`lachs-nigiri`,ort:[0,0,0],drehung:32}],spiegelflaechen:[{ort:[0,-.01,0],breite:400,tiefe:400,staerke:.55}]},u1={id:`theke`,hintergrund:`nacht`,kamera:{ort:[0,348,212],ziel:[0,0,-60],bildwinkel:30},modelle:[{modell:`rueckwand`,ort:[0,-72,-176]},{modell:`boden`,ort:[0,-48,-136]},{modell:`tuer`,ort:[0,-40,-166]},{modell:`noren-eingang`,ort:[0,46,-146]},{modell:`laternen`,ort:[0,46,-104]},{modell:`hocker`,ort:[-22,-40,-73]},{modell:`hocker`,ort:[22,-40,-73]},{modell:`arbeitstheke`,ort:[0,-40,10]}],eingang:[0,-40,-184],plaetze:[{ort:[-22,-8,-73],drehung:8,absprung:[-22,-40,-106]},{ort:[22,-8,-73],drehung:-10,absprung:[22,-40,-106]}],spiegelflaechen:[{ort:[0,-42,8],breite:128,tiefe:130,staerke:.9}]},d1={id:`gurken-maki`,zutaten:[`reis`,`noriblatt`,`gurke`],ergibt:{stuecke:8,modell:`gurken-maki-stueck`,breite:6},handgriffe:[{id:`noriblatt-legen`,geste:`ablegen`,aufbau:[{modell:`bambusmatte`,ort:[0,6]},{modell:`noristapel`,ort:[0,-35]}],gegenstand:`noriblatt`,start:[0,-35],ziel:[0,6],versatz:`auflegen`},{id:`reis-verteilen`,geste:`ausstreichen`,aufbau:[{modell:`bambusmatte`,ort:[0,6]},{modell:`noriblatt`,ort:[0,6]}],feldVon:[-30,-18],feldBis:[30,20],spalten:10,zeilen:6,noetig:57},{id:`gurke-legen`,geste:`linie`,grenzwert:`legen`,aufbau:[{modell:`bambusmatte`,ort:[0,6]},{modell:`noriblatt-mit-reis`,ort:[0,6]}],linien:[{von:[-28,-6],bis:[28,-6],messVon:[-28,-6],messBis:[28,-6]}]},{id:`rollen`,geste:`rollen`,aufbau:[{modell:`bambusmatte`,ort:[0,6]},{modell:`noriblatt-belegt`,ort:[0,6]}],weg:48,abschnitte:3},{id:`schneiden`,geste:`linie`,grenzwert:`schnitt`,aufbau:[{modell:`schneidebrett`,ort:[0,0]},{modell:`makirolle`,ort:[0,0]}],linien:[{von:[-18,17],bis:[-18,-17],messVon:[-18,7],messBis:[-18,-7]},{von:[0,17],bis:[0,-17],messVon:[0,7],messBis:[0,-7]},{von:[18,17],bis:[18,-17],messVon:[18,7],messBis:[18,-7]}]},{id:`anrichten`,geste:`ablegen`,aufbau:[{modell:`teller`,ort:[0,16]}],gegenstand:`gurken-maki`,start:[0,-26],ziel:[0,16],versatz:`anrichten`}]},f1={id:`lachs-nigiri`,zutaten:[`reis`,`lachs`],ergibt:{stuecke:1,modell:`lachs-nigiri`,breite:14},werkstuecke:{reisballen:[{modell:`reisballen`,fassungNach:`reis-formen`}],nigiri:[{modell:`reisballen`,fassungNach:`reis-formen`},{modell:`lachsscheibe`,versatzNach:`fisch-auflegen`}]},handgriffe:[{id:`reis-formen`,geste:`kreisen`,aufbau:[{modell:`lachsscheibe`,ort:[0,-30],von:[70,-30]}],mitte:[0,0],breite:44,hoehe:34,runden:2,stufen:[{ab:0,modell:`reishaeufchen`},{ab:240,modell:`reis-halb-geformt`},{ab:480,modell:`reis-fast-fertig`}],wird:`reisballen`},{id:`fisch-auflegen`,geste:`ablegen`,aufbau:[{modell:`reisballen`,ort:[0,10]}],gegenstand:`lachsscheibe`,start:[0,-30],ziel:[0,10],versatz:`auflegen`},{id:`andruecken`,geste:`tippen`,aufbau:[{modell:`nigiri`,ort:[0,0]}],markierungen:[[-10,0],[10,0]],rueckt:`fisch-auflegen`},{id:`anrichten`,geste:`ablegen`,aufbau:[{modell:`teller`,ort:[0,16]}],gegenstand:`nigiri`,start:[0,-26],ziel:[0,16],versatz:`anrichten`}]};function p1(e){let t=Object.values(e).filter(e=>typeof e==`number`);return Object.entries(e).filter(([e,n])=>t.indexOf(+e)===-1).map(([e,t])=>t)}function m1(e,t=`|`){return e.map(e=>c0(e)).join(t)}function h1(e,t){return typeof t==`bigint`?t.toString():t}var g1=class{constructor(e){this._getter=e,this._value=void 0}get value(){let e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}};function _1(e){return new g1(e)}function v1(e){let t=+!!e.startsWith(`^`),n=e.endsWith(`$`)?e.length-1:e.length;return e.slice(t,n)}function y1(e,t,n){Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0})}function b1(e){let t=Object.getOwnPropertyDescriptor(e,`shape`);return t?.get?t.get.raw:t?.value}function x1(e){return b1(e._zod.def)??e._zod.def.shape}function S1(e,t,n){Object.defineProperty(e,t,{get(){let e=n();return y1(this,t,e),e},enumerable:!0,configurable:!0})}function C1(e,t,n){t in e?y1(e,t,n):e[t]=n}function w1(e,t,n,r){let i=x1(t);for(let a of n){let n=Object.getOwnPropertyDescriptor(i,a);n.enumerable&&(n.get?S1(e,a,()=>{let e=t._zod.def.shape[a];return r?r(e,a):e}):C1(e,a,r?r(n.value,a):n.value))}}function T1(...e){let t={};for(let n of e){let e=Object.getOwnPropertyDescriptors(n);Object.assign(t,e)}return Object.defineProperties({},t)}function E1(e){return JSON.stringify(e)}var e0=`captureStackTrace`in Error?Error.captureStackTrace:(...e)=>{};function t0(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var n0=_1(()=>{if(pv.jitless||typeof navigator<`u`&&navigator?.userAgent?.includes(`Cloudflare`))return!1;try{return Function(``),!0}catch{return!1}});function r0(e){if(t0(e)===!1)return!1;let t=e.constructor;if(t===void 0||typeof t!=`function`)return!0;let n=t.prototype;return t0(n)!==!1&&Object.prototype.hasOwnProperty.call(n,`isPrototypeOf`)!==!1}function i0(e){return r0(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}var a0=new Set([`string`,`number`,`symbol`]);function o0(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function s0(e,t,n){let r=new e._zod.constr(t??e._zod.def);return(!t||n?.parent)&&(r._zod.parent=e),r}function Y(e){let t=e;if(!t)return{};if(typeof t==`string`)return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw Error("Cannot specify both `message` and `error` params");t.error=t.message}return delete t.message,typeof t.error==`string`?{...t,error:()=>t.error}:t}function c0(e){return typeof e==`bigint`?e.toString()+`n`:typeof e==`string`?`"${e}"`:`${e}`}var l0={safeint:[-(2**53-1),2**53-1],int32:[-0x80000000,0x7fffffff],uint32:[0,0xffffffff],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},u0={int64:[BigInt(`-9223372036854775808`),BigInt(`9223372036854775807`)],uint64:[BigInt(0),BigInt(`18446744073709551615`)]};function d0(e,t){let n=x1(e),r=[];for(let e of Reflect.ownKeys(t)){if(!Object.getOwnPropertyDescriptor(n,e)?.enumerable)throw Error(`Unrecognized key: "${String(e)}"`);t[e]&&r.push(e)}return r}function f0(e,t){let n={};return w1(n,e,Reflect.ownKeys(x1(e))),function(e,t){for(let n of Reflect.ownKeys(t)){let r=Object.getOwnPropertyDescriptor(t,n);r.enumerable&&(r.get?S1(e,n,()=>t[n]):C1(e,n,r.value))}}(n,t),n}function p0(e,t,n,r=`partial`){let i=t._zod.def.checks;if(i&&i.length>0)throw Error(`.${r}() cannot be used on object schemas containing refinements`);let a=n?new Set(d0(t,n)):void 0,o={};return w1(o,t,Reflect.ownKeys(x1(t)),e&&((t,n)=>a&&!a.has(n)?t:new e({type:`optional`,innerType:t}))),s0(t,T1(t._zod.def,{shape:o,checks:[]}))}function m0(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue!==!0)return!0;return!1}function h0(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue===!1)return!0;return!1}function g0(e,t){return t.map(t=>{var n;return(n=t).path??(n.path=[]),t.path.unshift(e),t})}function _0(e){return typeof e==`string`?e:e?.message}function v0(e){let t=[];for(let n of e??[]){let e=n._zod.def;if(!/_(length|size)$|_equals$/.test(e.check))break;let r=e.maximum??e.length??e.size;r>=0&&t.push([r,n])}return t}function y0(e,t,n){var r;for(let i=t;i<e.length;i++)(r=e[i]).schema??(r.schema=n)}function b0(e,t,n){var r;let i=e.inst?._zod?.traits;i?.has(`$ZodType`)&&(i.has(`$ZodCheck`)?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);let a=e.schema===e.inst?void 0:e.schema?._zod.def?.error,o=e.message?e.message:_0(e.inst?._zod.def?.error?.(e))??_0(a?.(e))??_0(t?.error?.(e))??_0(n.customError?.(e))??_0(n.localeError?.(e))??`Invalid input`,s={};for(let t of Object.keys(e))t!==`inst`&&t!==`schema`&&t!==`continue`&&t!==`input`&&t!==`__proto__`&&(s[t]=e[t]);return s.path??=[],s.message=o,t?.reportInput&&(s.input=e.input),s}var x0=/[\uD800-\uDBFF]/;function S0(e){let t=e.length;if(!x0.test(e))return t;let n=t;for(let r=0;r<t-1;r++)(e.charCodeAt(r)&64512)==55296&&(e.charCodeAt(r+1)&64512)==56320&&(n--,r++);return n}function C0(e){return Array.isArray(e)?`array`:typeof e==`string`?`string`:`unknown`}function w0(e){let t=typeof e;switch(t){case`number`:return Number.isNaN(e)?`nan`:`number`;case`object`:if(e===null)return`null`;if(Array.isArray(e))return`array`;if(e&&Object.getPrototypeOf(e)!==Object.prototype&&`constructor`in e&&e.constructor)return e.constructor.name}return t}function T0(...e){let[t,n,r]=e;return typeof t==`string`?{message:t,code:`custom`,input:n,inst:r}:{...t}}function E0(e,t,n,r=!0){return Object.defineProperty(e,t,{configurable:!0,writable:!0,enumerable:r,value:n}),n}function ev(e,t,n){return E0(e,t,n,!1)}function tv(e,t){for(let n in e){let r=e[n];Object.defineProperty(t,n,{configurable:!0,enumerable:!0,get(){return E0(this,n,r(this))},set(e){E0(this,n,e)}})}return t}function nv(e,t,n){Object.defineProperty(e,t,{configurable:!0,get(){return this==null?n:E0(this,t,n.bind(this))},set(e){E0(this,t,e)}})}var rv,iv=!1,av={configurable:!0,get(){iv=!0}};function ov(e,t,n){let r=Object.getPrototypeOf(e._zod);t in r&&rv!==e._zod?rv=void 0:(rv=e._zod,Object.defineProperty(r,t,{configurable:!0,get(){Object.defineProperty(this,t,av);let e=iv;iv=!1;try{let r=n(this);return iv?delete this[t]:Object.defineProperty(this,t,{configurable:!0,writable:!0,value:r}),iv||=e,r}catch(n){throw delete this[t],iv||=e,n}},set(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}}))}var sv=`~constantCatch`,cv,lv={value:void 0,enumerable:!1},uv=`captureStackTrace`in Error?Error:null;function X(e,t,n,r){function i(e){this.def=e,this.constr=u,this.traits=new Set}i.prototype={};let a=n,o=a&&new WeakSet;function s(n,r){if(!n._zod){lv.value=new i(r);try{Object.defineProperty(n,"_zod",lv)}finally{lv.value=void 0}}else if(n._zod.traits.has(e))return;if(n._zod.traits.add(e),t(n,r),o){let e=Object.getPrototypeOf(n),t=n._zod.constr.prototype,r=e;for(;r&&r!==t;)r=Object.getPrototypeOf(r);let i=r??e;o.has(i)||(o.add(i),function(e,t){for(let n in t){let r=Object.getOwnPropertyDescriptor(t,n);r.get?Object.defineProperty(e,n,{...r,enumerable:!1}):nv(e,n,r.value)}}(i,a))}let s=u.prototype;for(let e in s)Object.prototype.hasOwnProperty.call(s,e)&&(e in n||(n[e]=s[e].bind(n)))}let c=r?.Parent??Object;class l extends c{}function u(e){let t=r?.Parent?function(e){let t=uv;if(t){let n=t.stackTraceLimit;if(typeof n==`number`){try{t.stackTraceLimit=0}catch{return uv=null,new e}try{return new e}finally{t.stackTraceLimit=n}}}return new e}(l):this;s(t,e);let n=t._zod.deferred;if(n){for(let e of n)e();t._zod.deferred=void 0}let i=globalThis.__zod_globalConfig?.postProcessor;return i&&i(t),t}return Object.defineProperty(l,"name",{value:e}),Object.defineProperty(u,"init",{value:s}),Object.defineProperty(u,Symbol.hasInstance,{value:t=>r?.Parent&&t instanceof r.Parent?!0:t?._zod?.traits?.has(e)}),Object.defineProperty(u,"name",{value:e}),u}var dv=class extends Error{constructor(){super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`)}},fv=class extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name=`ZodEncodeError`}};(cv=globalThis).__zod_globalConfig??(cv.__zod_globalConfig={});var pv=globalThis.__zod_globalConfig;function mv(e){return e&&Object.assign(pv,e),pv}var hv={get:function(){let e=this._zod;return e.message??=JSON.stringify(e.def,h1,2),e.message},set:function(e){this._zod.message=e},enumerable:!0,configurable:!0},gv={value:void 0,enumerable:!1},_v=new WeakSet([Object.prototype,Error.prototype]),vv=X(`$ZodError`,(e,t)=>{e.name=`$ZodError`,gv.value=t,Object.defineProperty(e,"issues",gv),gv.value=void 0,Object.defineProperty(e,"message",hv);let n=Object.getPrototypeOf(e);_v.has(n)||(_v.add(n),Object.defineProperty(n,"toString",{configurable:!0,enumerable:!1,get(){let e=()=>this.message;return Object.defineProperty(this,"toString",{value:e,configurable:!0,writable:!0}),e},set(e){Object.defineProperty(this,"toString",{value:e,configurable:!0,writable:!0})}}))});function yv(e,t,n){return Object.prototype.hasOwnProperty.call(e,t)||(t===`__proto__`?Object.defineProperty(e,t,{value:n(),writable:!0,enumerable:!0,configurable:!0}):e[t]=n()),e[t]}function bv(e,t=e=>e.message){let n={},r=[];for(let i of e.issues)i.path.length>0?yv(n,i.path[0],()=>[]).push(t(i)):r.push(t(i));return{formErrors:r,fieldErrors:n}}function xv(e,t=e=>e.message){let n={_errors:[]},r=(e,i=[])=>{for(let a of e.issues)if(a.code===`invalid_union`&&a.errors.length)a.errors.map(e=>r({issues:e},[...i,...a.path]));else if(a.code===`invalid_key`)r({issues:a.issues},[...i,...a.path]);else if(a.code===`invalid_element`)r({issues:a.issues},[...i,...a.path]);else{let e=[...i,...a.path];if(e.length===0)n._errors.push(t(a));else{let r=n,i=0;for(;i<e.length;){let n=e[i],o=i===e.length-1;if(n===`_errors`){o&&r._errors.push(t(a)),i++;continue}Object.prototype.hasOwnProperty.call(r,n)||Object.defineProperty(r,n,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});let s=r[n];o&&s._errors.push(t(a)),r=s,i++}}}};return r(e),n}function Sv(e,t){return{callee:t?.callee??e,Err:t?.Err}}var Cv=e=>{let t=(n,r,i,a)=>{let o=i?{...i,async:!1}:{async:!1},s=n._zod.run({value:r,issues:[]},o);if(s instanceof Promise)throw new dv;if(s.issues.length){let n=new((a?.Err)??e)(s.issues.map(e=>b0(e,o,mv())));throw e0(n,a?.callee??t),n}return s.value};return t},wv=e=>{let t=async(n,r,i,a)=>{let o=i?{...i,async:!0}:{async:!0},s=n._zod.run({value:r,issues:[]},o);if(s instanceof Promise&&(s=await s),s.issues.length){let n=new((a?.Err)??e)(s.issues.map(e=>b0(e,o,mv())));throw e0(n,a?.callee??t),n}return s.value};return t},Tv=e=>(t,n,r)=>{let i=r?{...r,async:!1}:{async:!1},a=t._zod.run({value:n,issues:[]},i);if(a instanceof Promise)throw new dv;return a.issues.length?Ev(e,a.issues,i):{success:!0,data:a.value}};function Ev(e,t,n){let r;return{success:!1,get error(){return r||(r=new e(t.map(e=>b0(e,n,mv()))),n=t=void 0),r},set error(e){r=e,n=t=void 0}}}var ey=e=>async(t,n,r)=>{let i=r?{...r,async:!0}:{async:!0},a=t._zod.run({value:n,issues:[]},i);return a instanceof Promise&&(a=await a),a.issues.length?Ev(e,a.issues,i):{success:!0,data:a.value}},ty=Symbol.for(`zod.compile.invalid`),ny=Symbol.for(`zod.compile.fallback`),ry=((e,t,n)=>{let r=e._zod.bag.validator;if(r!==void 0){if(r(t)!==ty)return!0;if(r.definite===!0&&n===void 0)return!1}return function(e,t,n){let r=n?{...n,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},i=e._zod.bag.fallbackRun,a;if(i?(r[ny]=!0,a=i({value:t,issues:[]},r)):a=e._zod.run({value:t,issues:[]},r),a instanceof Promise)throw new dv;return a.issues.length===0}(e,t,n)}),iy=async(e,t,n)=>{let r=n?{...n,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0},i=e._zod.run({value:t,issues:[]},r);return i instanceof Promise&&(i=await i),i.issues.length===0},ay=e=>{let t=Cv(e),n=(e,r,i,a)=>{let o=i?{...i,direction:`backward`}:{direction:`backward`};return t(e,r,o,Sv(n,a))};return n},oy=e=>{let t=Cv(e),n=(e,r,i,a)=>t(e,r,i,Sv(n,a));return n},sy=e=>{let t=wv(e),n=async(e,r,i,a)=>{let o=i?{...i,direction:`backward`}:{direction:`backward`};return await t(e,r,o,Sv(n,a))};return n},cy=e=>{let t=wv(e),n=async(e,r,i,a)=>await t(e,r,i,Sv(n,a));return n},ly=/^[cC][0-9a-z]{6,}$/,uy=/^[0-9a-z]+$/,dy=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,fy=/^[0-9a-vA-V]{20}$/,py=/^[A-Za-z0-9]{27}$/,my=/^[a-zA-Z0-9_-]{21}$/,hy=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,gy=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,_y=e=>e?RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,vy=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,yy=`^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`,by=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,xy=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,Sy=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,Cy=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,wy=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Ty=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,Ey=/^https?$/,e2=/^\+[1-9]\d{6,14}$/,t2=`(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`,n2=function(e){return RegExp(`^${e}$`)}(t2);function r2(e){let t=`(?:[01]\\d|2[0-3]):[0-5]\\d`;return typeof e.precision==`number`?e.precision===-1?`${t}`:e.precision===0?`${t}:[0-5]\\d`:`${t}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${t}:[0-5]\\d(?:\\.\\d+)?`:`${t}(?::[0-5]\\d(?:\\.\\d+)?)?`}var i2=/^[\s\S]{0,}$/,a2=/^-?\d+$/,o2=/^-?\d+(?:\.\d+)?$/,s2=/^(?:true|false)$/i,c2=/^[^A-Z]*$/,l2=/^[^a-z]*$/,u2=X(`$ZodCheck`,(e,t)=>{var n;e._zod??={},e._zod.def=t,(n=e._zod).onattach??(n.onattach=[])}),d2=e=>{let t=e.value;return t!=null&&t.length!==void 0},f2={number:`number`,bigint:`bigint`,object:`date`},p2=X(`$ZodCheckLessThan`,(e,t)=>{u2.init(e,t);let n=f2[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value<=t.value:r.value<t.value)||r.issues.push({origin:f2[typeof r.value]??n,code:`too_big`,maximum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),m2=X(`$ZodCheckGreaterThan`,(e,t)=>{u2.init(e,t);let n=f2[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value>=t.value:r.value>t.value)||r.issues.push({origin:f2[typeof r.value]??n,code:`too_small`,minimum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),h2=X(`$ZodCheckMultipleOf`,(e,t)=>{u2.init(e,t),e._zod.check=n=>{if(typeof n.value!=typeof t.value)throw Error(`Cannot mix number and bigint in multiple_of check.`);(typeof n.value==`bigint`?t.value!==BigInt(0)&&n.value%t.value===BigInt(0):function(e,t){let n=e/t,r=Math.round(n),i=4*2**-52*Math.max(Math.abs(n),1);return Math.abs(n-r)<i?0:n-r}(n.value,t.value)===0)||n.issues.push({origin:typeof n.value,code:`not_multiple_of`,divisor:t.value,input:n.value,inst:e,continue:!t.abort})}}),g2=X(`$ZodCheckNumberFormat`,(e,t)=>{u2.init(e,t),t.format=t.format||`float64`;let n=t.format?.includes(`int`),r=n?`int`:`number`,[i,a]=l0[t.format];e._zod.check=o=>{let s=o.value;if(n){if(!Number.isInteger(s)){o.issues.push({expected:r,format:t.format,code:`invalid_type`,continue:!1,input:s,inst:e});return}if(!Number.isSafeInteger(s)){s>0?o.issues.push({input:s,code:`too_big`,maximum:2**53-1,note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort}):o.issues.push({input:s,code:`too_small`,minimum:-(2**53-1),note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort});return}}s<i&&o.issues.push({origin:`number`,input:s,code:`too_small`,minimum:i,inclusive:!0,inst:e,continue:!t.abort}),s>a&&o.issues.push({origin:`number`,input:s,code:`too_big`,maximum:a,inclusive:!0,inst:e,continue:!t.abort})}}),_2=X(`$ZodCheckMaxLength`,(e,t)=>{var n;u2.init(e,t),(n=e._zod.def).when??(n.when=d2),e._zod.check=n=>{let r=n.value,i=r.length;if((typeof r==`string`&&i>t.maximum?S0(r):i)<=t.maximum)return;let a=C0(r);n.issues.push({origin:a,code:`too_big`,maximum:t.maximum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),v2=X(`$ZodCheckMinLength`,(e,t)=>{var n;u2.init(e,t),(n=e._zod.def).when??(n.when=d2),e._zod.check=n=>{let r=n.value,i=r.length;if((typeof r==`string`&&i>=t.minimum&&i<t.minimum*2?S0(r):i)>=t.minimum)return;let a=C0(r);n.issues.push({origin:a,code:`too_small`,minimum:t.minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),y2=X(`$ZodCheckLengthEquals`,(e,t)=>{var n;u2.init(e,t),(n=e._zod.def).when??(n.when=d2),e._zod.check=n=>{let r=n.value,i=r.length,a=typeof r==`string`&&i>=t.length&&i<=t.length*2?S0(r):i;if(a===t.length)return;let o=C0(r),s=a>t.length;n.issues.push({origin:o,...s?{code:`too_big`,maximum:t.length}:{code:`too_small`,minimum:t.length},inclusive:!0,exact:!0,input:n.value,inst:e,continue:!t.abort})}}),b2=X(`$ZodCheckStringFormat`,(e,t)=>{var n,r;u2.init(e,t),t.pattern?(n=e._zod).check??(n.check=n=>{t.pattern.lastIndex=0,t.pattern.test(n.value)||n.issues.push({origin:`string`,code:`invalid_format`,format:t.format,input:n.value,...t.pattern?{pattern:t.pattern.toString()}:{},inst:e,continue:!t.abort})}):(r=e._zod).check??(r.check=()=>{})}),x2=X(`$ZodCheckRegex`,(e,t)=>{b2.init(e,t),e._zod.check=n=>{t.pattern.lastIndex=0,t.pattern.test(n.value)||n.issues.push({origin:`string`,code:`invalid_format`,format:`regex`,input:n.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}}),S2=X(`$ZodCheckLowerCase`,(e,t)=>{t.pattern??=c2,b2.init(e,t)}),C2=X(`$ZodCheckUpperCase`,(e,t)=>{t.pattern??=l2,b2.init(e,t)}),w2=X(`$ZodCheckIncludes`,(e,t)=>{u2.init(e,t);let n=o0(t.includes);t.pattern=new RegExp(typeof t.position==`number`?`^.{${t.position},}${n}`:n),e._zod.check=n=>{n.value.includes(t.includes,t.position)||n.issues.push({origin:`string`,code:`invalid_format`,format:`includes`,includes:t.includes,input:n.value,inst:e,continue:!t.abort})}}),T2=X(`$ZodCheckStartsWith`,(e,t)=>{u2.init(e,t);let n=RegExp(`^${o0(t.prefix)}.*`);t.pattern??=n,e._zod.check=n=>{n.value.startsWith(t.prefix)||n.issues.push({origin:`string`,code:`invalid_format`,format:`starts_with`,prefix:t.prefix,input:n.value,inst:e,continue:!t.abort})}}),E2=X(`$ZodCheckEndsWith`,(e,t)=>{u2.init(e,t);let n=RegExp(`.*${o0(t.suffix)}$`);t.pattern??=n,e._zod.check=n=>{n.value.endsWith(t.suffix)||n.issues.push({origin:`string`,code:`invalid_format`,format:`ends_with`,suffix:t.suffix,input:n.value,inst:e,continue:!t.abort})}}),e4=X(`$ZodCheckOverwrite`,(e,t)=>{u2.init(e,t),e._zod.check=e=>{e.value=t.tx(e.value)}}),t4=class{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{--this.indent}}write(e){if(typeof e==`function`){e(this,{execution:`sync`}),e(this,{execution:`async`});return}let t=e.split(`
`).filter(e=>e),n=Math.min(...t.map(e=>e.length-e.trimStart().length)),r=t.map(e=>e.slice(n)).map(e=>` `.repeat(this.indent*2)+e);for(let e of r)this.content.push(e)}compile(){let e=Function,t=this?.content??[``];return new e(...Object.keys(this.closed),`return function (${this.args.join(`, `)}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}},n4={major:4,minor:6,patch:7},r4=X(`$ZodType`,(e,t)=>{var n;e??={},e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=n4;let r=e._zod.def.checks,i=e._zod.traits.has(`$ZodCheck`)?[e,...r??[]]:r?.length?[...r]:[];for(let t of i)for(let n of t._zod.onattach)n(e);if(i.length===0)(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let t=(t,n,r)=>{if(t.memo)return t;let i=m0(t),a;for(let o of n){if(o._zod.def.when){if(h0(t)||!o._zod.def.when(t))continue}else if(i)continue;let n=t.issues.length,s=o._zod.check(t);if(s instanceof Promise&&r?.async===!1)throw new dv;if(a||s instanceof Promise)a=(a??Promise.resolve()).then(async()=>{await s,t.issues.length!==n&&(y0(t.issues,n,e),i||=m0(t,n))});else{if(t.issues.length===n)continue;y0(t.issues,n,e),i||=m0(t,n)}}return a?a.then(()=>t):t},n=(n,r,a)=>{if(m0(n))return n.aborted=!0,n;let o=t(r,i,a);if(o instanceof Promise){if(a.async===!1)throw new dv;return o.then(t=>e._zod.parse(t,a))}return e._zod.parse(o,a)};e._zod.run=(r,a)=>{if(a.skipChecks)return e._zod.parse(r,a);if(a.direction===`backward`){let t=e._zod.parse({value:r.value,issues:[]},{...a,skipChecks:!0});return t instanceof Promise?t.then(e=>n(e,r,a)):n(t,r,a)}let o=e._zod.parse(r,a);if(o instanceof Promise){if(a.async===!1)throw new dv;return o.then(e=>t(e,i,a))}return t(o,i,a)}}},{get"~standard"(){return ev(this,`~standard`,o4(this))},set"~standard"(e){E0(this,`~standard`,e)}}),i4=(e,t)=>e.issues.length?{issues:e.issues.map(e=>b0(e,t,mv()))}:{value:e.value};async function a4(e,t){let n={async:!0};return i4(await e._zod.run({value:t,issues:[]},n),n)}function o4(e){return{validate:t=>{let n={async:!1};try{let r=e._zod.run({value:t,issues:[]},n);if(!(r instanceof Promise))return i4(r,n)}catch{}return a4(e,t)},vendor:`zod`,version:1}}var s4=X(`$ZodString`,(e,t)=>{r4.init(e,t),e._zod.pattern=t.pattern??i2,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=String(n.value)}catch{}return typeof n.value==`string`||n.issues.push({expected:`string`,code:`invalid_type`,input:n.value,inst:e}),n}}),c4=X(`$ZodStringFormat`,(e,t)=>{b2.init(e,t),s4.init(e,t)}),l4=X(`$ZodGUID`,(e,t)=>{t.pattern??=gy,c4.init(e,t)}),u4=X(`$ZodUUID`,(e,t)=>{if(t.version){let e={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[t.version];if(e===void 0)throw Error(`Invalid UUID version: "${t.version}"`);t.pattern??=_y(e)}else t.pattern??=_y();c4.init(e,t)}),d4=X(`$ZodEmail`,(e,t)=>{t.pattern??=vy,c4.init(e,t)});function f4(e){try{return typeof URL<`u`&&typeof URL.canParse==`function`?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function p4(e,t){return!(`normalize`in t)&&!(`hostname`in t)&&!(`protocol`in t)?f4(e)||2:function(e,t){if(!t.normalize&&t.protocol?.source===Ey.source&&!/^https?:\/\//i.test(e))return 1;try{if(typeof URL<`u`){let t=URL;if(typeof t.parse==`function`)return t.parse(e)??2}return new URL(e)}catch{return 2}}(e,t)}var m4=/[\t\n\r]/g;function h4(e){return e.replace(m4,``)}function g4(e,t){return t.lastIndex=0,t.test(e.hostname)}function _4(e,t){return t.lastIndex=0,t.test(e.protocol.endsWith(`:`)?e.protocol.slice(0,-1):e.protocol)}var v4=X(`$ZodURL`,(e,t)=>{c4.init(e,t),e._zod.check=n=>{try{let r=n.value.trim(),i=p4(r,t);if(i===1){n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid URL format`,input:n.value,inst:e,continue:!t.abort});return}if(i===2){n.issues.push({code:`invalid_format`,format:`url`,input:n.value,inst:e,continue:!t.abort});return}if(i===!0){n.value=h4(r);return}t.hostname&&!g4(i,t.hostname)&&n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid hostname`,pattern:t.hostname.source,input:n.value,inst:e,continue:!t.abort}),t.protocol&&!_4(i,t.protocol)&&n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid protocol`,pattern:t.protocol.source,input:n.value,inst:e,continue:!t.abort}),n.value=t.normalize?i.href:h4(r)}catch{n.issues.push({code:`invalid_format`,format:`url`,input:n.value,inst:e,continue:!t.abort})}}}),y4=X(`$ZodEmoji`,(e,t)=>{t.pattern??=new RegExp(yy,`u`),c4.init(e,t)}),b4=X(`$ZodNanoID`,(e,t)=>{if(t.length!==void 0&&(!Number.isInteger(t.length)||t.length<1))throw Error(`Invalid nanoid length: ${t.length}`);t.pattern??=t.length===void 0?my:function(e){return RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}(t.length),c4.init(e,t)}),x4=X(`$ZodCUID`,(e,t)=>{t.pattern??=ly,c4.init(e,t)}),S4=X(`$ZodCUID2`,(e,t)=>{t.pattern??=uy,c4.init(e,t)}),C4=X(`$ZodULID`,(e,t)=>{t.pattern??=dy,c4.init(e,t)}),w4=X(`$ZodXID`,(e,t)=>{t.pattern??=fy,c4.init(e,t)}),T4=X(`$ZodKSUID`,(e,t)=>{t.pattern??=py,c4.init(e,t)}),E4=X(`$ZodISODateTime`,(e,t)=>{t.pattern??=function(e){let t=[`Z`];e.offset&&t.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);let n=`${r2({precision:e.precision,seconds:!0})}(?:${t.join(`|`)})`,r=e.local?`${n}|${r2({precision:e.precision})}`:n;return RegExp(`^${t2}T(?:${r})$`)}(t),c4.init(e,t)}),e3=X(`$ZodISODate`,(e,t)=>{t.pattern??=n2,c4.init(e,t)}),t3=X(`$ZodISOTime`,(e,t)=>{t.pattern??=function(e){return RegExp(`^${r2(e)}$`)}(t),c4.init(e,t)}),n3=X(`$ZodISODuration`,(e,t)=>{t.pattern??=hy,c4.init(e,t)}),r3=X(`$ZodIPv4`,(e,t)=>{t.pattern??=by,c4.init(e,t)}),i3=/^[0-9a-fA-F:.]+$/;function a3(e){return i3.test(e)?f4(`http://[${e}]`):!1}var o3=X(`$ZodIPv6`,(e,t)=>{t.pattern??=xy,c4.init(e,t),e._zod.check=n=>{a3(n.value)||n.issues.push({code:`invalid_format`,format:`ipv6`,input:n.value,inst:e,continue:!t.abort})}}),s3=X(`$ZodCIDRv4`,(e,t)=>{t.pattern??=Sy,c4.init(e,t)}),c3=X(`$ZodCIDRv6`,(e,t)=>{t.pattern??=Cy,c4.init(e,t),e._zod.check=n=>{(function(e){let t=e.split(`/`);if(t.length!==2)return!1;let[n,r]=t;if(!r)return!1;let i=Number(r);return`${i}`!==r||i<0||i>128?!1:a3(n)})(n.value)||n.issues.push({code:`invalid_format`,format:`cidrv6`,input:n.value,inst:e,continue:!t.abort})}});function l3(e){if(e===``)return!0;if(/\s/.test(e)||e.length%4!=0)return!1;try{return atob(e),!0}catch{return!1}}var u3=/^[0-9a-zA-Z+/]*={0,2}$/,d3=X(`$ZodBase64`,(e,t)=>{t.pattern??=u3,c4.init(e,t),e._zod.check=n=>{l3(n.value)||n.issues.push({code:`invalid_format`,format:`base64`,input:n.value,inst:e,continue:!t.abort})}}),f3=/^[A-Za-z0-9_-]*$/,p3=X(`$ZodBase64URL`,(e,t)=>{t.pattern??=f3,c4.init(e,t),e._zod.check=n=>{(function(e){if(!f3.test(e))return!1;let t=e.replace(/[-_]/g,e=>e===`-`?`+`:`/`);return l3(t.padEnd(Math.ceil(t.length/4)*4,`=`))})(n.value)||n.issues.push({code:`invalid_format`,format:`base64url`,input:n.value,inst:e,continue:!t.abort})}}),m3=X(`$ZodE164`,(e,t)=>{t.pattern??=e2,c4.init(e,t)});function h3(e,t=null){try{let n=e.split(`.`);if(n.length!==3)return!1;let[r]=n;if(!r)return!1;let i=JSON.parse(atob(r));return!(`typ`in i&&i?.typ!==`JWT`||!i.alg||t&&(!(`alg`in i)||i.alg!==t))}catch{return!1}}var g3=X(`$ZodJWT`,(e,t)=>{c4.init(e,t),e._zod.check=n=>{h3(n.value,t.alg)||n.issues.push({code:`invalid_format`,format:`jwt`,input:n.value,inst:e,continue:!t.abort})}}),_3=X(`$ZodNumber`,(e,t)=>{r4.init(e,t),e._zod.pattern=o2,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=Number(n.value)}catch{}let i=n.value;if(typeof i==`number`&&!Number.isNaN(i)&&Number.isFinite(i))return n;let a=typeof i==`number`?Number.isNaN(i)?`NaN`:Number.isFinite(i)?void 0:String(i):void 0;return n.issues.push({expected:`number`,code:`invalid_type`,input:i,inst:e,...a?{received:a}:{}}),n}}),v3=X(`$ZodNumberFormat`,(e,t)=>{g2.init(e,t),_3.init(e,t)}),y3=X(`$ZodBoolean`,(e,t)=>{r4.init(e,t),e._zod.pattern=s2,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=!!n.value}catch{}let i=n.value;return typeof i==`boolean`||n.issues.push({expected:`boolean`,code:`invalid_type`,input:i,inst:e}),n}}),b3=X(`$ZodUnknown`,(e,t)=>{r4.init(e,t),e._zod.parse=e=>e}),x3=X(`$ZodNever`,(e,t)=>{r4.init(e,t),e._zod.parse=(t,n)=>(t.issues.push({expected:`never`,code:`invalid_type`,input:t.value,inst:e}),t)}),S3=e=>Array.isArray(e)?e.length:-1;function C3(e,t,n){e.issues.length&&t.issues.push(...g0(n,e.issues)),t.value[n]=e.value}var w3=X(`$ZodArray`,(e,t)=>{r4.init(e,t);let n=pv.memoizer;n?.attach(e),e._zod.parse=(r,i)=>{let a=r.value;if(!Array.isArray(a))return r.issues.push({expected:`array`,code:`invalid_type`,input:a,inst:e}),r;r.value=n?n.alloc(e,r,Array(a.length),i):Array(a.length);let o=[],s=i?.abortEarly;for(let e=0;e<a.length;e++){let n=a[e],c=t.element._zod.run({value:n,issues:[]},i);if(c instanceof Promise)o.push(c.then(t=>C3(t,r,e)));else if(C3(c,r,e),s&&c.issues.length!==0&&m0(c))break}return o.length?Promise.all(o).then(()=>r):r},function(e,t){let n=v0(e._zod.def.checks);if(!n.length)return;let r=Math.min(...n.map(e=>e[0])),i=e._zod.parse;e._zod.parse=(n,a)=>{let o=t(n.value);if(o>r&&!a?.skipChecks&&a?.direction!==`backward`){for(let[t,r]of v0(e._zod.def.checks))if(o>t&&r._zod.def.when(n)){let t=n.issues.length;return r._zod.check(n),n.issues[t].continue=!1,y0(n.issues,t,e),n}}return i(n,a)}}(e,S3)});function T3(e,t,n,r,i,a){let o=n in r,s=a===`optional`;if(o||!s||i!==`optional`){if(e.issues.length){if(i!==void 0&&s&&!o)return;t.issues.push(...g0(n,e.issues))}!o&&i===void 0?e.issues.length||t.issues.push({code:`invalid_type`,expected:`nonoptional`,input:void 0,path:[n]}):e.value===void 0?(o||i===`defaulted`&&!s)&&(t.value[n]=void 0):t.value[n]=e.value}}var E3=[];function e6(e){let t=Object.keys(e.shape),n=Object.getOwnPropertySymbols(e.shape),r=n.length?n:E3,i=r.length?[...t,...r]:t;for(let t of i)if(!e.shape?.[t]?._zod?.traits?.has(`$ZodType`))throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);let a=function(e){return Object.keys(e).filter(t=>e[t]._zod.optin!==void 0&&e[t]._zod.optout===`optional`)}(e.shape);return{...e,allKeys:i,symbolKeys:r,keySet:new Set(t),numKeys:t.length,optionalKeys:new Set(a)}}function t6(e,t,n,r,i,a,o){let s=[],c=i.keySet,l=i.catchall._zod,u=l.def.type,d=l.optin,f=l.optout,p=0;for(let i in t){if(o&&n.issues.length!==p){if(m0(n,p))break;p=n.issues.length}if(c.has(i))continue;if(i===`__proto__`){u===`never`&&s.push(i);continue}if(u===`never`){s.push(i);continue}let a=l.run({value:t[i],issues:[]},r);a instanceof Promise?e.push(a.then(e=>T3(e,n,i,t,d,f))):T3(a,n,i,t,d,f)}return s.length&&n.issues.push({code:`unrecognized_keys`,keys:s,input:t,inst:a,continue:!0}),e.length?Promise.all(e).then(()=>n):n}var n6=X(`$ZodObject`,(e,t)=>{r4.init(e,t);let n=Object.getOwnPropertyDescriptor(t,`shape`),r=n?.get?n.get.raw:t.shape??{};if(r){let e=()=>{let n={...r};return Object.defineProperty(t,"shape",{value:n}),e.raw=n,n};e.raw=r,Object.defineProperty(t,"shape",{get:e})}let i=_1(()=>e6(t));ov(e,`propValues`,e=>{let t=e.def.shape,n={};for(let e in t){let r=t[e]._zod;if(r.values){Object.prototype.hasOwnProperty.call(n,e)||y1(n,e,new Set);for(let t of r.values)n[e].add(t);r.optin!==void 0&&n[e].add(void 0)}}return n});let a=t0,o=t.catchall,s,c=pv.memoizer;c?.attach(e),e._zod.parse=(t,n)=>{s??=i.value;let r=t.value;if(!a(r))return t.issues.push({expected:`object`,code:`invalid_type`,input:r,inst:e}),t;t.value=c?c.alloc(e,t,{},n):{};let l=[],u=s.shape,d=n?.abortEarly,f=t.issues.length;for(let e of s.allKeys){if(d&&t.issues.length!==f){if(m0(t,f))break;f=t.issues.length}if(e===`__proto__`)continue;let i=u[e],a=i._zod.optin,o=i._zod.optout,s=i._zod.run({value:r[e],issues:[]},n);s instanceof Promise?l.push(s.then(n=>T3(n,t,e,r,a,o))):T3(s,t,e,r,a,o)}return o?t6(l,r,t,n,i.value,e,d===!0):l.length?Promise.all(l).then(()=>t):t}}),r6=X(`$ZodObjectJIT`,(e,t)=>{n6.init(e,t);let n=e._zod.parse,r=_1(()=>e6(t)),i=pv.memoizer,a=t=>{let n=r.value,a=n.symbolKeys,o=new t4([`payload`,`ctx`],{shape:t,inst:e,memo:i,syms:a}),s=e=>`shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,c=(e,t)=>`
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;o.write(`const input = payload.value;`);let l=Object.create(null),u=0;for(let e of n.allKeys)l[e]=`key_${u++}`;o.write(i?`const newResult = memo.alloc(inst, payload, {}, ctx);`:`const newResult = {};`);for(let e of n.allKeys){if(e===`__proto__`)continue;let n=l[e],r=typeof e==`symbol`?`syms[${a.indexOf(e)}]`:E1(e),i=`${r} in input`,u=t[e],d=u?._zod?.optin,f=d!==void 0,p=u?._zod?.optout===`optional`;if(o.write(`const ${n} = ${s(r)};`),f&&p){let e=d===`optional`?`${n}_present`:`${n}.value !== undefined || ${n}_present`;o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n,r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `)}else f?(o.write(`
        if (${n}.issues.length) {${c(n,r)}
        }
      `),d===`defaulted`?o.write(`newResult[${r}] = ${n}.value;`):o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)):o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n,r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `)}return o.write(`payload.value = newResult;`),o.write(`return payload;`),o.compile()},o,s=t0,c=!pv.jitless,l=c&&n0.value,u=t.catchall,d;e._zod.parse=(i,f)=>{d??=r.value;let p=i.value;return s(p)?c&&l&&f?.async===!1&&f.jitless!==!0?(o||=a(t.shape),i=o(i,f),u?t6([],p,i,f,d,e,f?.abortEarly===!0):i):n(i,f):(i.issues.push({expected:`object`,code:`invalid_type`,input:p,inst:e}),i)}});function i6(e,t,n,r){for(let n of e)if(n.issues.length===0)return t.value=n.value,t;let i=e.filter(e=>!m0(e));return i.length===1?(t.value=i[0].value,i[0]):(t.issues.push({code:`invalid_union`,input:t.value,inst:n,errors:e.map(e=>e.issues.map(e=>b0(e,r,mv())))}),t)}var a6=X(`$ZodUnion`,(e,t)=>{r4.init(e,t),ov(e,`optin`,e=>e.def.options.some(e=>e._zod.optin===`defaulted`)?`defaulted`:e.def.options.some(e=>e._zod.optin!==void 0)?`optional`:void 0),ov(e,`optout`,e=>e.def.options.some(e=>e._zod.optout===`optional`)?`optional`:void 0),ov(e,`values`,e=>{if(e.def.options.every(e=>e._zod.values))return new Set(e.def.options.flatMap(e=>Array.from(e._zod.values)))}),ov(e,`pattern`,e=>{if(e.def.options.every(e=>e._zod.pattern)){let t=e.def.options.map(e=>e._zod.pattern);return RegExp(`^(${t.map(e=>v1(e.source)).join(`|`)})$`)}});let n=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(r,i)=>{if(n)return n(r,i);let a=!1,o=[];for(let e of t.options){let t=e._zod.run({value:r.value,issues:[]},i);if(t instanceof Promise)o.push(t),a=!0;else{if(t.issues.length===0)return t;o.push(t)}}return a?Promise.all(o).then(t=>i6(t,r,e,i)):i6(o,r,e,i)}}),o6=X(`$ZodDiscriminatedUnion`,(e,t)=>{t.inclusive=!1,a6.init(e,t);let n=e._zod.parse;ov(e,`propValues`,e=>{let t={},n=0;for(let r of e.def.options){let i=r._zod.propValues;if(!i||Object.keys(i).length===0)throw Error(`Invalid discriminated union option at index "${e.def.options.indexOf(r)}"`);i[e.def.discriminator]?.has(void 0)&&n++;for(let[e,n]of Object.entries(i)){Object.prototype.hasOwnProperty.call(t,e)||y1(t,e,new Set);for(let r of n)t[e].add(r)}}return!e.def.unionFallback&&n>1&&t[e.def.discriminator]?.delete(void 0),t}),t.options.forEach((e,n)=>{let r=b1(e._zod.def);if(r&&!Object.prototype.hasOwnProperty.call(r,t.discriminator))throw Error(`Invalid discriminated union option at index "${n}"`)});let r=_1(()=>function(e){let t=new Map;for(let n of e.options){let r=n._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw Error(`Invalid discriminated union option at index "${e.options.indexOf(n)}"`);for(let e of r)if(t.has(e)){if(e!==void 0)throw Error(`Duplicate discriminator value "${String(e)}"`);t.set(e,null)}else t.set(e,n)}return t}(t));e._zod.parse=(i,a)=>{let o=i.value;if(!t0(o))return i.issues.push({code:`invalid_type`,expected:`object`,input:o,inst:e}),i;let s=o?.[t.discriminator],c=r.value.get(s);return c&&(s!==void 0||a.direction!==`backward`)?c._zod.run(i,a):t.unionFallback||a.direction===`backward`?n(i,a):(i.issues.push({code:`invalid_union`,errors:[],note:`No matching discriminator`,discriminator:t.discriminator,options:Array.from(r.value.keys()).filter(e=>r.value.get(e)!==null),input:o,path:[t.discriminator],inst:e}),i)}}),s6=X(`$ZodIntersection`,(e,t)=>{r4.init(e,t),e._zod.parse=(e,n)=>{let r=e.value,i=t.left._zod.run({value:r,issues:[]},n),a=t.right._zod.run({value:r,issues:[]},n);return i instanceof Promise||a instanceof Promise?Promise.all([i,a]).then(([t,n])=>l6(e,t,n)):l6(e,i,a)}});function c6(e,t){if(e===t||e instanceof Date&&t instanceof Date&&+e==+t)return{valid:!0,data:e};if(r0(e)&&r0(t)){let n=Object.keys(t),r=Object.keys(e).filter(e=>n.indexOf(e)!==-1),i={...e,...t};Object.prototype.hasOwnProperty.call(i,`__proto__`)&&delete i.__proto__;for(let n of r){if(n===`__proto__`)continue;let r=c6(e[n],t[n]);if(!r.valid)return{valid:!1,mergeErrorPath:[n,...r.mergeErrorPath]};i[n]=r.data}return{valid:!0,data:i}}if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return{valid:!1,mergeErrorPath:[]};let n=[];for(let r=0;r<e.length;r++){let i=c6(e[r],t[r]);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};n.push(i.data)}return{valid:!0,data:n}}return{valid:!1,mergeErrorPath:[]}}function l6(e,t,n){let r=new Map,i,a=new Map,o=(e,t)=>{let n;if(e.code===`unrecognized_keys`&&!e.path?.length)i??=e,n=e.keys;else if(e.code===`invalid_key`&&e.origin===`record`&&e.path?.length===1){let t=String(e.path[0]);a.has(t)||a.set(t,e),n=[t]}else return!1;for(let e of n)r.has(e)||r.set(e,{}),r.get(e)[t]=!0;return!0};for(let n of t.issues)o(n,`l`)||e.issues.push(n);for(let t of n.issues)o(t,`r`)||e.issues.push(t);let s=[...r].filter(([,e])=>e.l&&e.r).map(([e])=>e);if(s.length){let t=i?s.filter(e=>i.keys.includes(e)):[];t.length&&e.issues.push({...i,keys:t});for(let n of s)!t.includes(n)&&a.has(n)&&e.issues.push(a.get(n))}let c=c6(t.value,n.value);if(!c.valid){if(m0(e))return e;throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}var u6=X(`$ZodTuple`,(e,t)=>{r4.init(e,t);let n=t.items,r=pv.memoizer;r?.attach(e),e._zod.parse=(i,a)=>{let o=i.value;if(!Array.isArray(o))return i.issues.push({input:o,inst:e,expected:`tuple`,code:`invalid_type`}),i;i.value=r?r.alloc(e,i,[],a):[];let s=[],c=d6(n,`optin`),l=d6(n,`optout`);if(!t.rest){if(o.length<c)return i.issues.push({code:`too_small`,minimum:c,inclusive:!0,input:o,inst:e,origin:`array`}),i;o.length>n.length&&i.issues.push({code:`too_big`,maximum:n.length,inclusive:!0,input:o,inst:e,origin:`array`})}let u=Array(n.length),d=t.rest?a?.abortEarly:void 0,f=!1;for(let e=0;e<n.length;e++){let t=n[e]._zod.run({value:o[e],issues:[]},a);t instanceof Promise?s.push(t.then(t=>{u[e]=t})):(u[e]=t,d&&!f&&t.issues.length&&(f=m0(t)))}if(t.rest&&!f){let e=n.length-1,r=o.slice(n.length),c=i.issues.length;for(let n of r){if(d&&i.issues.length!==c){if(m0(i,c))break;c=i.issues.length}e++;let r=t.rest._zod.run({value:n,issues:[]},a);r instanceof Promise?s.push(r.then(t=>f6(t,i,e))):f6(r,i,e)}}return s.length?Promise.all(s).then(()=>p6(u,i,n,o,l)):p6(u,i,n,o,l)}});function d6(e,t){for(let n=e.length-1;n>=0;n--)if(!(t===`optin`?e[n]._zod.optin!==void 0:e[n]._zod.optout===`optional`))return n+1;return 0}function f6(e,t,n){e.issues.length&&t.issues.push(...g0(n,e.issues)),t.value[n]=e.value}function p6(e,t,n,r,i){for(let a=0;a<n.length;a++){let o=e[a],s=a<r.length;if(!s&&a>=i&&n[a]._zod.optin===`optional`){t.value.length=a;break}if(o.issues.length){if(!s&&a>=i){t.value.length=a;break}t.issues.push(...g0(a,o.issues))}t.value[a]=o.value}for(let e=t.value.length-1;e>=r.length&&n[e]._zod.optout===`optional`&&t.value[e]===void 0;e--)t.value.length=e;return t}var m6=X(`$ZodRecord`,(e,t)=>{r4.init(e,t);let n=pv.memoizer;n?.attach(e),e._zod.parse=(r,i)=>{let a=r.value;if(!r0(a))return r.issues.push({expected:`record`,code:`invalid_type`,input:a,inst:e}),r;let o=[],s=t.keyType._zod.values;if(s&&!t.partial){r.value=n?n.alloc(e,r,{},i):{};let c=new Set,l;for(let n of s)if(typeof n==`string`||typeof n==`number`||typeof n==`symbol`){if(c.add(typeof n==`number`?n.toString():n),n===`__proto__`)continue;let s=t.keyType._zod.run({value:n,issues:[]},i);if(s instanceof Promise)throw Error(`Async schemas not supported in object keys currently`);if(s.issues.length){r.issues.push({code:`invalid_key`,origin:`record`,issues:s.issues.map(e=>b0(e,i,mv())),input:n,path:[n],inst:e});continue}let l=s.value;if(l===`__proto__`)continue;let u=t.valueType._zod.run({value:a[n],issues:[]},i);u instanceof Promise?o.push(u.then(e=>{e.issues.length&&r.issues.push(...g0(n,e.issues)),r.value[l]=e.value})):(u.issues.length&&r.issues.push(...g0(n,u.issues)),r.value[l]=u.value)}for(let e in a)if(!c.has(e)){if(t.mode===`loose`){if(e===`__proto__`)continue;r.value[e]=a[e]}else(l??=[]).push(e)}l&&l.length>0&&r.issues.push({code:`unrecognized_keys`,input:a,inst:e,keys:l,continue:!0})}else{r.value=n?n.alloc(e,r,{},i):{};let c;for(let n of Reflect.ownKeys(a)){if(n===`__proto__`||!Object.prototype.propertyIsEnumerable.call(a,n))continue;let l=t.keyType._zod.run({value:n,issues:[]},i);if(l instanceof Promise)throw Error(`Async schemas not supported in object keys currently`);if(typeof n==`string`&&o2.test(n)&&l.issues.length){let e=t.keyType._zod.run({value:Number(n),issues:[]},i);if(e instanceof Promise)throw Error(`Async schemas not supported in object keys currently`);e.issues.length===0&&(l=e)}if(l.issues.length){t.mode===`loose`?r.value[n]=a[n]:s?(c??=[]).push(n):r.issues.push({code:`invalid_key`,origin:`record`,issues:l.issues.map(e=>b0(e,i,mv())),input:n,path:[n],inst:e});continue}let u=l.value;if(u===`__proto__`)continue;let d=t.valueType._zod.run({value:a[n],issues:[]},i);d instanceof Promise?o.push(d.then(e=>{e.issues.length&&r.issues.push(...g0(n,e.issues)),r.value[u]=e.value})):(d.issues.length&&r.issues.push(...g0(n,d.issues)),r.value[u]=d.value)}c&&c.length>0&&r.issues.push({code:`unrecognized_keys`,input:a,inst:e,keys:c,continue:!0})}return o.length?Promise.all(o).then(()=>r):r}}),h6=X(`$ZodEnum`,(e,t)=>{r4.init(e,t);let n=p1(t.entries),r=new Set(n);e._zod.values=r,ov(e,`pattern`,e=>{let t=p1(e.def.entries).filter(e=>a0.has(typeof e));return RegExp(t.length?`^(${t.map(e=>o0(e.toString())).join(`|`)})$`:`^[^\\s\\S]$`)}),e._zod.parse=(t,i)=>{let a=t.value;return r.has(a)||t.issues.push({code:`invalid_value`,values:n,input:a,inst:e}),t}}),g6=X(`$ZodLiteral`,(e,t)=>{r4.init(e,t);let n=new Set(t.values);e._zod.values=n,ov(e,`pattern`,e=>{let t=e.def.values;return RegExp(t.length?`^(${t.map(e=>typeof e==`string`?o0(e):e?o0(e.toString()):String(e)).join(`|`)})$`:`^[^\\s\\S]$`)}),e._zod.parse=(r,i)=>{let a=r.value;return n.has(a)||r.issues.push({code:`invalid_value`,values:t.values,input:a,inst:e}),r}}),_6=X(`$ZodTransform`,(e,t)=>{r4.init(e,t),e._zod.optin=`optional`,pv.memoizer?.guard(e),e._zod.parse=(n,r)=>{if(r.direction===`backward`)throw new fv(e.constructor.name);let i=t.transform(n.value,n);if(r.async)return(i instanceof Promise?i:Promise.resolve(i)).then(e=>(n.value=e,n));if(i instanceof Promise)throw new dv;return n.value=i,n}});function v6(e,t){return e.value=t.issues.length?void 0:t.value,e}var y6=X(`$ZodOptional`,(e,t)=>{r4.init(e,t),ov(e,`optin`,e=>e.def.innerType._zod.optin===`defaulted`?`defaulted`:`optional`),e._zod.optout=`optional`,ov(e,`values`,e=>{let t=e.def.innerType._zod.values;return t?new Set([...t,void 0]):void 0}),ov(e,`pattern`,e=>{let t=e.def.innerType._zod.pattern;return t?RegExp(`^(${v1(t.source)})?$`):void 0}),e._zod.parse=(e,n)=>{if(e.value===void 0){if(t.innerType._zod.optin!==`defaulted`)return e;let r=t.innerType._zod.run({value:e.value,issues:[]},n);return r instanceof Promise?r.then(t=>v6(e,t)):v6(e,r)}return t.innerType._zod.run(e,n)}}),b6=X(`$ZodExactOptional`,(e,t)=>{y6.init(e,t),ov(e,`values`,e=>e.def.innerType._zod.values),ov(e,`pattern`,e=>e.def.innerType._zod.pattern),e._zod.parse=(e,n)=>t.innerType._zod.run(e,n)}),x6=X(`$ZodNullable`,(e,t)=>{r4.init(e,t),ov(e,`optin`,e=>e.def.innerType._zod.optin),ov(e,`optout`,e=>e.def.innerType._zod.optout),ov(e,`pattern`,e=>{let t=e.def.innerType._zod.pattern;return t?RegExp(`^(${v1(t.source)}|null)$`):void 0}),ov(e,`values`,e=>e.def.innerType._zod.values?new Set([...e.def.innerType._zod.values,null]):void 0),e._zod.parse=(e,n)=>e.value===null?e:t.innerType._zod.run(e,n)}),S6=X(`$ZodDefault`,(e,t)=>{r4.init(e,t),e._zod.optin=`defaulted`,ov(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);if(e.value===void 0)return e.value=t.defaultValue,e;let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(e=>C6(e,t)):C6(r,t)}});function C6(e,t){return e.value===void 0&&(e.value=t.defaultValue),e}var w6=X(`$ZodPrefault`,(e,t)=>{r4.init(e,t),e._zod.optin=`defaulted`,ov(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>(n.direction===`backward`||e.value===void 0&&(e.value=t.defaultValue),t.innerType._zod.run(e,n))}),T6=X(`$ZodNonOptional`,(e,t)=>{r4.init(e,t),ov(e,`values`,e=>{let t=e.def.innerType._zod.values;return t?new Set([...t].filter(e=>e!==void 0)):void 0}),e._zod.parse=(n,r)=>{let i=t.innerType._zod.run(n,r);return i instanceof Promise?i.then(t=>E6(t,e)):E6(i,e)}});function E6(e,t){return!e.issues.length&&e.value===void 0&&e.issues.push({code:`invalid_type`,expected:`nonoptional`,input:e.value,inst:t}),e}function eb(e,t,n,r){return t.issues.length?e.value=n.catchValue({...t,value:e.value,error:{issues:t.issues.map(e=>b0(e,r,mv()))},input:e.value}):(e.value=t.value,t.memo&&(e.memo=!0)),e}var tb=X(`$ZodCatch`,(e,t)=>{r4.init(e,t),ov(e,`optin`,e=>e.def.innerType._zod.optin===`defaulted`?`defaulted`:`optional`),ov(e,`optout`,e=>e.def.innerType._zod.optout),ov(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);let r=t.innerType._zod.run({value:e.value,issues:[]},n);return r instanceof Promise?r.then(r=>eb(e,r,t,n)):eb(e,r,t,n)}}),nb=X(`$ZodPipe`,(e,t)=>{r4.init(e,t),ov(e,`values`,e=>e.def.in._zod.values),ov(e,`optin`,e=>e.def.in._zod.optin),ov(e,`optout`,e=>e.def.out._zod.optout),ov(e,`propValues`,e=>e.def.in._zod.propValues),e._zod.parse=(e,n)=>{if(n.direction===`backward`){let r=t.out._zod.run(e,n);return r instanceof Promise?r.then(e=>rb(e,t.in,n)):rb(r,t.in,n)}let r=t.in._zod.run(e,n);return r instanceof Promise?r.then(e=>rb(e,t.out,n)):rb(r,t.out,n)}});function rb(e,t,n){return e.issues.some(e=>e.code!==`unrecognized_keys`)?(e.aborted=!0,e):t._zod.run({value:e.value,issues:e.issues},n)}var ib=X(`$ZodReadonly`,(e,t)=>{r4.init(e,t),ov(e,`propValues`,e=>e.def.innerType._zod.propValues),ov(e,`values`,e=>e.def.innerType._zod.values),ov(e,`optin`,e=>e.def.innerType?._zod?.optin),ov(e,`optout`,e=>e.def.innerType?._zod?.optout),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(ab):ab(r)}});function ab(e){return e.memo||(e.value=Object.freeze(e.value)),e}var ob=X(`$ZodCustom`,(e,t)=>{u2.init(e,t),r4.init(e,t),e._zod.parse=(e,t)=>e,e._zod.check=n=>{let r=n.value,i=t.fn(r);if(i instanceof Promise)return i.then(t=>sb(t,n,r,e));sb(i,n,r,e)}});function sb(e,t,n,r){if(!e){let e={code:`custom`,input:n,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(e.params=r._zod.def.params),t.issues.push(T0(e))}}var cb=class extends Error{constructor(){super(`Cannot parse a reference cycle that closes through a transform`),this.name=`ZodCyclicError`}},lb=`~memo`,ub=[];function db(e){return typeof e==`object`&&!!e}function fb(e){return e.map(e=>e.path?{...e,path:e.path.slice()}:{...e})}var pb=new WeakMap,mb=0,hb=1,gb=2;function _b(e,t,n){let r=pb.get(e);if(r!==void 0)return r?gb:mb;if(t.has(e))return gb;t.add(e);let i=mb,a=e=>{if(i!==gb&&e?._zod){let r=_b(e,t,n);r>i&&(i=r)}},o=(e,r)=>{let i=mb;for(let a of Reflect.ownKeys(e)){let o=Object.getOwnPropertyDescriptor(e,a);if(r&&!o.enumerable)continue;let s=o.get?hb:o.value?._zod?_b(o.value,t,n):mb;s>i&&(i=s)}return i},s=e=>{e>i&&(i=e)},c=e._zod.def;switch(c.type){case`object`:{let e=b1(c);s(e?o(e,!0):hb),a(c.catchall);break}case`array`:a(c.element);break;case`tuple`:for(let e of c.items)a(e);a(c.rest);break;case`record`:case`map`:a(c.keyType),a(c.valueType);break;case`set`:a(c.valueType);break;case`union`:for(let e of c.options)a(e);break;case`intersection`:a(c.left),a(c.right);break;case`optional`:case`nullable`:case`default`:case`prefault`:case`catch`:case`readonly`:case`nonoptional`:case`promise`:case`success`:a(c.innerType);break;case`pipe`:a(c.in),a(c.out);break;case`function`:a(c.input),a(c.output);break;case`lazy`:{let r=c._cachedInner??(n?e._zod.innerType:void 0);s(r?_b(r,t,!1):hb);break}case`template_literal`:case`string`:case`number`:case`int`:case`boolean`:case`bigint`:case`symbol`:case`undefined`:case`null`:case`void`:case`never`:case`any`:case`unknown`:case`date`:case`nan`:case`enum`:case`literal`:case`file`:case`transform`:case`custom`:break;default:for(let e in c){let t=Object.getOwnPropertyDescriptor(c,e);if(!t||t.get)continue;let n=t.value;if(n&&typeof n==`object`){if(n._zod)a(n);else if(Array.isArray(n))for(let e of n)a(e)}}}return t.delete(e),function(e,t){return t!==hb&&pb.set(e,t===gb),t}(e,i)}var vb,yb=[],bb={alloc(e,t,n){let r=vb;if(!r)return n;vb=void 0;let i={value:n,issues:null};return r.set(t.value,i),yb.push(i),n},guard(e){var t;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let t=e._zod.parse,n=(e,n)=>{if(n.direction!==`backward`&&function(e,t){let n=e[lb]?.backEdges;return n!==void 0&&db(t)&&n.has(t)}(n,e.value))throw new cb;return t(e,n)};e._zod.parse=n,e._zod.run===t&&(e._zod.run=n)})},attach(e){var t;let n,r=!1,i,a;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let t=e._zod.parse,o=(s,c)=>{if(n===void 0){let i=_b(e,new Set,!1);if(i===mb)return e._zod.parse=t,e._zod.run===o&&(e._zod.run=t),t(s,c);i===gb||r?n=!0:r=!0}let l=s.value;if(!db(l))return t(s,c);let u=c[lb],d;u||(u={buckets:new WeakMap,backEdges:void 0},c[lb]=u),i===c?d=a:(d=function(e,t){let n=e.buckets.get(t);return n||(n=new WeakMap,e.buckets.set(t,n)),n}(u,e),i=c,a=d);let f=d.get(l);if(f)return s.value=f.value,f.issues?f.issues.length&&s.issues.push(...fb(f.issues)):(s.memo=!0,u.backEdges??(u.backEdges=new WeakSet),u.backEdges.add(f.value)),s;vb=d;let p=yb.length,m=t(s,c);vb=void 0;let h=yb.length>p?yb.pop():void 0;return m instanceof Promise?m.then(e=>(h&&(h.issues=e.issues.length?fb(e.issues):ub),e)):(h&&(h.issues=m.issues.length?fb(m.issues):ub),m)};e._zod.parse=o,e._zod.run===t&&(e._zod.run=o)})}},xb=()=>{let e={string:{unit:`characters`,verb:`to have`},file:{unit:`bytes`,verb:`to have`},array:{unit:`items`,verb:`to have`},set:{unit:`items`,verb:`to have`},map:{unit:`entries`,verb:`to have`}};function t(t){return e[t]??null}let n={regex:`input`,email:`email address`,url:`URL`,emoji:`emoji`,uuid:`UUID`,uuidv4:`UUIDv4`,uuidv6:`UUIDv6`,nanoid:`nanoid`,guid:`GUID`,cuid:`cuid`,cuid2:`cuid2`,ulid:`ULID`,xid:`XID`,ksuid:`KSUID`,datetime:`ISO datetime`,date:`ISO date`,time:`ISO time`,duration:`ISO duration`,ipv4:`IPv4 address`,ipv6:`IPv6 address`,mac:`MAC address`,cidrv4:`IPv4 range`,cidrv6:`IPv6 range`,base64:`base64-encoded string`,base64url:`base64url-encoded string`,json_string:`JSON string`,e164:`E.164 number`,currency_code:`currency code`,credit_card:`credit card number`,iban:`IBAN`,jwt:`JWT`,template_literal:`input`},r={nan:`NaN`};function i(e,t){return e===`number`&&typeof t==`number`&&!Number.isFinite(t)?String(t):r[e]??e}return e=>{switch(e.code){case`invalid_type`:return`Invalid input: expected ${i(e.expected)}, received ${i(w0(e.input),e.input)}`;case`invalid_value`:return e.values.length===1?`Invalid input: expected ${c0(e.values[0])}`:`Invalid option: expected one of ${m1(e.values,`|`)}`;case`too_big`:{let n=e.exact?`exactly `:e.inclusive?`<=`:`<`,r=t(e.origin);return r?`Too big: expected ${e.origin??`value`} to have ${n}${e.maximum.toString()} ${r.unit??`elements`}`:`Too big: expected ${e.origin??`value`} to be ${n}${e.maximum.toString()}`}case`too_small`:{let n=e.exact?`exactly `:e.inclusive?`>=`:`>`,r=t(e.origin);return r?`Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}`:`Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`}case`invalid_format`:return e.format===`starts_with`?`Invalid string: must start with "${e.prefix}"`:e.format===`ends_with`?`Invalid string: must end with "${e.suffix}"`:e.format===`includes`?`Invalid string: must include "${e.includes}"`:e.format===`regex`?`Invalid string: must match pattern ${e.pattern}`:`Invalid ${n[e.format]??e.format}`;case`not_multiple_of`:return`Invalid number: must be a multiple of ${e.divisor}`;case`unrecognized_keys`:return`Unrecognized key${e.keys.length>1?`s`:``}: ${m1(e.keys,`, `)}`;case`invalid_key`:return`Invalid key in ${e.origin}`;case`invalid_union`:return e.options&&Array.isArray(e.options)&&e.options.length>0?`Invalid discriminator value. Expected ${e.options.map(e=>`'${e}'`).join(` | `)}`:e.inclusive===!1?`Invalid input: more than one option matched`:`Invalid input`;case`invalid_element`:return`Invalid value in ${e.origin}`;default:return`Invalid input`}}},Sb,Cb=class{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){let n=t[0];return this._map.set(e,n),n&&typeof n==`object`&&`id`in n&&this._idmap.set(n.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){let t=this._map.get(e);return t&&typeof t==`object`&&`id`in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){let t=e._zod.parent;if(t){let n={...this.get(t)??{}};delete n.id;let r={...n,...this._map.get(e)};return Object.keys(r).length?r:void 0}return this._map.get(e)}has(e){return this._map.has(e)}};(Sb=globalThis).__zod_globalRegistry??(Sb.__zod_globalRegistry=new Cb);var wb=globalThis.__zod_globalRegistry;function Tb(e){return e.checks&&=[...e.checks],e}function Eb(e,t){return new p2({check:`less_than`,...Y(t),value:e,inclusive:!1})}function e8(e,t){return new p2({check:`less_than`,...Y(t),value:e,inclusive:!0})}function t8(e,t){return new m2({check:`greater_than`,...Y(t),value:e,inclusive:!1})}function n8(e,t){return new m2({check:`greater_than`,...Y(t),value:e,inclusive:!0})}function r8(e,t){return new h2({check:`multiple_of`,...Y(t),value:e})}function i8(e,t){return new _2({check:`max_length`,...Y(t),maximum:e})}function a8(e,t){return new v2({check:`min_length`,...Y(t),minimum:e})}function o8(e,t){return new y2({check:`length_equals`,...Y(t),length:e})}function s8(e){return new e4({check:`overwrite`,tx:e})}function c8(e,...t){for(let n of t)for(let t of Reflect.ownKeys(n))Object.prototype.propertyIsEnumerable.call(n,t)&&y1(e,t,n[t]);return e}function l8(e){let t=e?.target??`draft-2020-12`;return t===`draft-4`&&(t=`draft-04`),t===`draft-7`&&(t=`draft-07`),{processors:e.processors??{},metadataRegistry:e?.metadata??wb,target:t,unrepresentable:e?.unrepresentable??`throw`,override:e?.override??(()=>{}),io:e?.io??`output`,counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??`ref`,reused:e?.reused??`inline`,intersections:[],deferred:[],external:e?.external??void 0}}function u8(e,t,n,r,i){let a=typeof t.unrepresentable==`function`?t.unrepresentable({zodSchema:e,path:r.path,message:i}):t.unrepresentable;if(a===`any`)return!1;if(a===void 0||a===`throw`)throw Error(i);return Object.assign(n,a),!0}function d8(e,t,n={path:[],schemaPath:[]}){var r;let i=e._zod.def,a=t.seen.get(e);if(a)return a.count++,n.schemaPath.includes(e)&&(a.cycle=n.path),a.schema;let o={schema:{},count:1,cycle:void 0,path:n.path};t.seen.set(e,o),t.sharedDefsExtractedFor=void 0,t.sharedEmitDoneFor=void 0;let s=e._zod.toJSONSchema?.();if(s)o.schema=s;else{let r={...n,schemaPath:[...n.schemaPath,e],path:n.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(t,o.schema,r);else{let n=o.schema,a=t.processors[i.type];if(!a)throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);a(e,t,n,r)}let a=e._zod.parent;a&&(o.ref||=a,d8(a,t,r),t.seen.get(a).isParent=!0)}let c=t.metadataRegistry.get(e);return c&&c8(o.schema,c),t.io===`input`&&x8(e)&&(delete o.schema.examples,delete o.schema.default),t.io===`input`&&`_prefault`in o.schema&&((r=o.schema).default??(r.default=o.schema._prefault)),delete o.schema._prefault,t.seen.get(e).schema}function f8(e){return e.replace(/~/g,`~0`).replace(/\//g,`~1`)}function p8(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);if(e.external&&e.sharedDefsExtractedFor===e.external)return;let r=new Map;for(let t of e.seen.entries()){let n=e.metadataRegistry.get(t[0])?.id;if(n){let e=r.get(n);if(e&&e!==t[0])throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(n,t[0])}}let i=t=>{let r=e.target===`draft-2020-12`?`$defs`:`definitions`;if(e.external){let n=e.external.registry.get(t[0])?.id,i=e.external.uri??(e=>e);if(n)return{ref:i(n)};let a=t[1].defId??t[1].schema.id??`schema${e.counter++}`;return t[1].defId=a,{defId:a,ref:`${i(`__shared`)}#/${r}/${f8(a)}`}}let i=`#/${r}/`;if(t[1]===n&&!t[1].schema.id)return{ref:`#`};let a=t[1].schema.id??`__schema${e.counter++}`;return{defId:a,ref:i+f8(a)}},a=e=>{if(e[1].schema.$ref)return;let t=e[1],{ref:n,defId:r}=i(e);t.def={...t.schema},r&&(t.defId=r);let a=t.schema;for(let e in a)delete a[e];a.$ref=n};if(e.cycles===`throw`)for(let t of e.seen.entries()){let e=t[1];if(e.cycle)throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(let n of e.seen.entries()){let r=n[1];if(t===n[0])a(n);else{if(e.external){let r=e.external.registry.get(n[0])?.id;if(t!==n[0]&&r){a(n);continue}}(e.metadataRegistry.get(n[0])?.id||r.cycle||r.count>1&&e.reused===`ref`)&&a(n)}}e.external&&(e.sharedDefsExtractedFor=e.external)}function m8(e){let t=e.anyOf;if(!Array.isArray(t)||t.length===0||e.type!==void 0)return;let n=[];for(let e of t){if(!e||typeof e!=`object`)return;m8(e);let t=Object.keys(e);if(t.length!==1||t[0]!==`type`)return;let r=e.type;for(let e of Array.isArray(r)?r:[r]){if(typeof e!=`string`)return;n.includes(e)||n.push(e)}}delete e.anyOf,e.type=n.length===1?n[0]:n}var h8=new Set([`type`,`properties`,`required`,`additionalProperties`]),g8=[`oneOf`,`anyOf`];function _8(e){let t=e.additionalProperties;return t===void 0||t===!1||typeof t!=`object`||!t?null:Object.keys(t).length?t:null}function v8(e){let t=[];for(let n of e){if(typeof n!=`object`||n.type!==`object`)return null;for(let e in n)if(!h8.has(e))return null;t.push(n)}let n={},r=new Set;for(let e of t){for(let r in e.properties){if(Object.prototype.hasOwnProperty.call(n,r))continue;let e=[];for(let n of t){let t=n.properties?.[r]??_8(n);t!=null&&(e.some(e=>JSON.stringify(e)===JSON.stringify(t))||e.push(t))}y1(n,r,e.length===1?e[0]:v8(e)??{allOf:e})}for(let t of e.required??[])r.add(t)}let i={type:`object`,properties:n};if(r.size&&(i.required=[...r]),t.every(e=>e.additionalProperties===!1))i.additionalProperties=!1;else{let e=[];for(let n of t){let t=_8(n);t&&!e.some(e=>JSON.stringify(e)===JSON.stringify(t))&&e.push(t)}e.length===1?i.additionalProperties=e[0]:e.length>1&&(i.additionalProperties={allOf:e})}return i}function y8(e){let t=e.allOf;if(!Array.isArray(t)||t.length<2)return;for(let t of h8)if(t in e)return;let n=t.filter(e=>g8.some(t=>Array.isArray(e[t]))),r=null;if(!n.length)r=v8(t);else{let e=n[0],i=g8.find(t=>Array.isArray(e[t]));if(Object.keys(e).length!==1)return;let a=t.filter(t=>t!==e),o=e[i].map(e=>v8([...a,e]));if(o.some(e=>!e))return;r={[i]:o}}r&&(delete e.allOf,c8(e,r))}function b8(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);let r=t=>{let n=e.seen.get(t);if(n.ref===null)return;let i=n.def??n.schema,a={...i},o=n.ref;if(n.ref=null,o){r(o);let n=e.seen.get(o),s=n.schema;if(s.$ref&&(e.target===`draft-07`||e.target===`draft-04`||e.target===`openapi-3.0`)?(i.allOf=i.allOf??[],i.allOf.push(s)):c8(i,s),c8(i,a),t._zod.parent===o)for(let e in i)e!==`$ref`&&e!==`allOf`&&(e in a||delete i[e]);if(s.$ref&&n.def)for(let e in i)e!==`$ref`&&e!==`allOf`&&e in n.def&&JSON.stringify(i[e])===JSON.stringify(n.def[e])&&delete i[e]}let s=t._zod.parent;if(s&&s!==o){r(s);let t=e.seen.get(s);if(t?.schema.$ref&&(i.$ref=t.schema.$ref,t.def))for(let e in i)e!==`$ref`&&e!==`allOf`&&e in t.def&&JSON.stringify(i[e])===JSON.stringify(t.def[e])&&delete i[e]}e.override({zodSchema:t,jsonSchema:i,path:n.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(let t of[...e.seen.entries()].reverse())r(t[0]);if(e.target!==`openapi-3.0`)for(let t of e.seen.entries())m8(t[1].def??t[1].schema);for(let t of e.deferred)t();if(e.intersections.length){let t=new Map;for(let n of e.seen.values())for(let e of[n.schema,n.def]){let n=e?.allOf;if(!Array.isArray(n))continue;let r=t.get(n);r?r.push(e):t.set(n,[e])}for(let n of e.intersections)for(let e of t.get(n)??[])y8(e)}}let i={};if(e.target===`draft-2020-12`?i.$schema=`https://json-schema.org/draft/2020-12/schema`:e.target===`draft-07`?i.$schema=`http://json-schema.org/draft-07/schema#`:e.target===`draft-04`?i.$schema=`http://json-schema.org/draft-04/schema#`:e.target,e.external?.uri){let n=e.external.registry.get(t)?.id;if(!n)throw Error("Schema is missing an `id` property");i.$id=e.external.uri(n)}c8(i,n.defId?n.schema:n.def??n.schema);let a=e.metadataRegistry.get(t)?.id;a!==void 0&&i.id===a&&delete i.id;let o=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(let t of e.seen.entries()){let e=t[1];e.def&&e.defId&&(e.def.id===e.defId&&delete e.def.id,y1(o,e.defId,e.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(o).length>0&&(e.target===`draft-2020-12`?i.$defs=o:i.definitions=o);try{let n=JSON.parse(JSON.stringify(i));return Object.defineProperty(n,"~standard",{value:{...t[`~standard`],jsonSchema:{input:C8(t,`input`,e.processors),output:C8(t,`output`,e.processors)}},enumerable:!1,writable:!1}),n}catch{throw Error(`Error converting schema to JSON.`)}}function x8(e,t){let n=t??{seen:new Set};if(n.seen.has(e))return!1;n.seen.add(e);let r=e._zod.def;if(r.type===`transform`)return!0;if(r.type===`array`)return x8(r.element,n);if(r.type===`set`)return x8(r.valueType,n);if(r.type===`lazy`)return x8(r.getter(),n);if(r.type===`promise`||r.type===`optional`||r.type===`nonoptional`||r.type===`nullable`||r.type===`readonly`||r.type==="default"||r.type===`prefault`||r.type===`catch`)return x8(r.innerType,n);if(r.type===`intersection`)return x8(r.left,n)||x8(r.right,n);if(r.type===`record`||r.type===`map`)return x8(r.keyType,n)||x8(r.valueType,n);if(r.type===`pipe`)return e._zod.traits.has(`$ZodCodec`)?!0:x8(r.in,n)||x8(r.out,n);if(r.type===`object`){for(let e in r.shape)if(x8(r.shape[e],n))return!0;return!1}if(r.type===`union`){for(let e of r.options)if(x8(e,n))return!0;return!1}if(r.type===`tuple`){for(let e of r.items)if(x8(e,n))return!0;return!!(r.rest&&x8(r.rest,n))}return!1}var S8=(e,t={})=>n=>{let r=l8({...n,processors:t});return d8(e,r),p8(r,e),b8(r,e)},C8=(e,t,n={})=>r=>{let{libraryOptions:i,target:a}=r??{},o=l8({...i??{},target:a,io:t,processors:n});return d8(e,o),p8(o,e),b8(o,e)},w8=(e,t,n)=>{(e[t]===void 0||n>e[t])&&(e[t]=n)},T8=(e,t,n)=>{(e[t]===void 0||n<e[t])&&(e[t]=n)},E8=(e,t)=>{w8(e,`minimum`,t),T8(e,`maximum`,t)},ex=(e,t)=>{e.multipleOf??=[],e.multipleOf.includes(t)||e.multipleOf.push(t)},tx=(e,t)=>{e.patterns??=new Set,e.patterns.add(t)},nx=(e,t)=>{e.mime=e.mime?e.mime.filter(e=>t.includes(e)):[...t]},rx=(e,t)=>{e.format=t,t.includes(`int`)&&(e.isInt=!0)},ix=(e,t)=>w8(e,`minimum`,t.minimum),ax=(e,t)=>T8(e,`maximum`,t.maximum),ox=e=>(t,n)=>{rx(t,n.format);let[r,i]=e[n.format];w8(t,`minimum`,r),T8(t,`maximum`,i)},sx={greater_than:(e,t)=>w8(e,t.inclusive?`minimum`:`exclusiveMinimum`,t.value),less_than:(e,t)=>T8(e,t.inclusive?`maximum`:`exclusiveMaximum`,t.value),multiple_of:(e,t)=>ex(e,t.value),number_format:ox(l0),bigint_format:ox(u0),min_length:ix,max_length:ax,length_equals:(e,t)=>E8(e,t.length),min_size:ix,max_size:ax,size_equals:(e,t)=>E8(e,t.size),string_format:(e,t)=>{rx(e,t.format),t.pattern&&tx(e,t.pattern),(t.format===`base64`||t.format===`base64url`)&&(e.contentEncoding=t.format),(t.local||t.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,t)=>nx(e,t.mime)};function cx(e){let t={},n=e._zod.def,r=e._zod.traits.has(`$ZodCheck`)?[e,...n.checks??[]]:n.checks??[];for(let e of r)sx[e._zod.def.check]?.(t,e._zod.def);let i=e._zod.bag;i.minimum!==void 0&&w8(t,`minimum`,i.minimum),i.exclusiveMinimum!==void 0&&w8(t,`exclusiveMinimum`,i.exclusiveMinimum),i.maximum!==void 0&&T8(t,`maximum`,i.maximum),i.exclusiveMaximum!==void 0&&T8(t,`exclusiveMaximum`,i.exclusiveMaximum),i.multipleOf!==void 0&&ex(t,i.multipleOf),i.format!==void 0&&(t.format??=i.format,i.format.includes(`int`)&&(t.isInt=!0)),i.mime&&nx(t,i.mime);for(let e of i.patterns??[])tx(t,e);return t}var lx={guid:`uuid`,url:`uri`,datetime:`date-time`,json_string:`json-string`,regex:``},ux=new Map([[u3,wy],[f3,Ty]]),dx=e=>ux.get(e)??e,fx=(e,t,n,r)=>{n.type=`string`;let{minimum:i,maximum:a,format:o,patterns:s,contentEncoding:c,laxFormat:l}=cx(e);if(typeof i==`number`&&(n.minLength=i),typeof a==`number`&&(n.maxLength=a),o&&(n.format=lx[o]??o,n.format===``&&delete n.format,o===`time`||l)&&delete n.format,c&&(n.contentEncoding=c),s&&s.size>0){let e=[...s].map(dx);e.length===1?n.pattern=e[0].source:e.length>1&&(n.allOf=[...e.map(e=>({...t.target===`draft-07`||t.target===`draft-04`||t.target===`openapi-3.0`?{type:`string`}:{},pattern:e.source}))])}},px=(e,t,n,r)=>{let{minimum:i,maximum:a,multipleOf:o,exclusiveMaximum:s,exclusiveMinimum:c,isInt:l}=cx(e);n.type=l?`integer`:`number`;let u=typeof c==`number`&&c>=(i??-1/0),d=typeof s==`number`&&s<=(a??1/0),f=t.target===`draft-04`||t.target===`openapi-3.0`;if(u?f?(n.minimum=c,n.exclusiveMinimum=!0):n.exclusiveMinimum=c:typeof i==`number`&&(n.minimum=i),d?f?(n.maximum=s,n.exclusiveMaximum=!0):n.exclusiveMaximum=s:typeof a==`number`&&(n.maximum=a),o){let i=new Set;for(let a of o)Number.isFinite(a)&&a!==0?i.add(Math.abs(a)):u8(e,t,n,r,`A multipleOf divisor of ${a} cannot be represented in JSON Schema`);let[a,...s]=i;a!==void 0&&(n.multipleOf=a),s.length&&(n.allOf=[...n.allOf??[],...s.map(e=>({multipleOf:e}))])}},mx=(e,t,n,r)=>{n.type=`boolean`},hx=(e,t,n,r)=>{n.not={}},gx=(e,t,n,r)=>{let i=p1(e._zod.def.entries);i.length===0?n.not={}:(i.every(e=>typeof e==`number`)&&(n.type=`number`),i.every(e=>typeof e==`string`)&&(n.type=`string`),n.enum=i)},_x=(e,t,n,r)=>{let i=e._zod.def;if(i.values.length===0){n.not={};return}let a=[];for(let o of i.values)if(o===void 0){if(u8(e,t,n,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof o==`bigint`){if(u8(e,t,n,r,`BigInt literals cannot be represented in JSON Schema`))return;a.push(Number(o))}else a.push(o);if(a.length!==0){if(a.length===1){let e=a[0];n.type=e===null?`null`:typeof e,t.target===`draft-04`||t.target===`openapi-3.0`?n.enum=[e]:n.const=e}else a.every(e=>typeof e==`number`)&&(n.type=`number`),a.every(e=>typeof e==`string`)&&(n.type=`string`),a.every(e=>typeof e==`boolean`)&&(n.type=`boolean`),a.every(e=>e===null)&&(n.type=`null`),n.enum=a}},vx=(e,t,n,r)=>{u8(e,t,n,r,`Custom types cannot be represented in JSON Schema`)},yx=(e,t,n,r)=>{u8(e,t,n,r,`Transforms cannot be represented in JSON Schema`)},bx=(e,t,n,r)=>{let i=n,a=e._zod.def,{minimum:o,maximum:s}=cx(e);typeof o==`number`&&(i.minItems=o),typeof s==`number`&&(i.maxItems=s),i.type=`array`,i.items=d8(a.element,t,{...r,path:[...r.path,`items`]})};function xx(e){let t=e._zod.def;return t.type===`pipe`&&t.in._zod.traits.has(`$ZodTransform`)?xx(t.out):t.type===`catch`?xx(t.innerType):e._zod.optin}var Sx=(e,t,n,r)=>{let i=e._zod.def,a=i.shape;if(Object.getOwnPropertySymbols(a).length&&u8(e,t,n,r,`Symbol keys cannot be represented in JSON Schema`))return;n.type=`object`,n.properties={};for(let e in a)y1(n.properties,e,d8(a[e],t,{...r,path:[...r.path,`properties`,e]}));let o=[];for(let e of Object.keys(a)){let n=i.shape[e];(t.io===`input`?xx(n)===void 0:n._zod.optout===void 0)&&o.push(e)}o.length>0&&(n.required=o),i.catchall?._zod.def.type===`never`?n.additionalProperties=!1:i.catchall?i.catchall&&(n.additionalProperties=d8(i.catchall,t,{...r,path:[...r.path,`additionalProperties`]})):t.io===`output`&&(n.additionalProperties=!1)},Cx=(e,t,n,r)=>{let i=e._zod.def,a=i.inclusive===!1,o=i.options.map((e,n)=>d8(e,t,{...r,path:[...r.path,a?`oneOf`:`anyOf`,n]}));a?n.oneOf=o:n.anyOf=o},wx=(e,t,n,r)=>{let i=e._zod.def,a=d8(i.left,t,{...r,path:[...r.path,`allOf`,0]}),o=d8(i.right,t,{...r,path:[...r.path,`allOf`,1]}),s=e=>`allOf`in e&&Object.keys(e).length===1,c=[...s(a)?a.allOf:[a],...s(o)?o.allOf:[o]];n.allOf=c,t.intersections.push(c)},Tx=(e,t,n,r)=>{let i=e._zod.def;n.type=`array`;let a=t.target===`draft-2020-12`?`prefixItems`:`items`,o=t.target===`draft-2020-12`||t.target===`openapi-3.0`?`items`:`additionalItems`,s=i.items.map((e,n)=>d8(e,t,{...r,path:[...r.path,a,n]})),c=i.rest?d8(i.rest,t,{...r,path:[...r.path,o,...t.target===`openapi-3.0`?[i.items.length]:[]]}):null,l=i.items.length;for(;l>0;){let e=i.items[l-1];if(!(t.io===`input`?xx(e)!==void 0:e._zod.optout===`optional`))break;l--}let u=i.items.length,d=!i.rest;t.target===`draft-2020-12`?(n.prefixItems=s,d?n.items=!1:c&&(n.items=c)):t.target===`openapi-3.0`?(n.items={anyOf:s},c&&n.items.anyOf.push(c)):(n.items=s,d?n.additionalItems=!1:c&&(n.additionalItems=c)),l>0&&(n.minItems=l),d&&(n.maxItems=u);let{minimum:f,maximum:p}=cx(e);typeof f==`number`&&(n.minItems=f),typeof p==`number`&&(n.maxItems=p)};function Ex(e,t,n){if(t.$ref){if(n.has(t))return t;n.add(t);let r=e.get(t)?.def;if(!r)return t;let i=Ex(e,r,n);return i===r?t:i}for(let r of[`anyOf`,`oneOf`]){let i=t[r];if(!Array.isArray(i))continue;let a=i.map(t=>Ex(e,t,n));a.some((e,t)=>e!==i[t])&&(t={...t,[r]:a})}let r=Array.isArray(t.type)?t.type:[t.type],i=!r.includes(`string`)&&r.some(e=>e===`number`||e===`integer`),a=t.enum??(t.const===void 0?void 0:[t.const]);if(!i&&!a?.some(e=>typeof e==`number`))return t;let{minimum:o,maximum:s,exclusiveMinimum:c,exclusiveMaximum:l,multipleOf:u,format:d,id:f,...p}=t;return p.enum?p.enum=p.enum.map(e=>typeof e==`number`?String(e):e):typeof p.const==`number`&&(p.const=String(p.const)),i&&(p.type=`string`,a||(p.pattern=(r.includes(`number`)?o2:a2).source)),p}var e5=new WeakMap,t5=(e,t,n,r)=>{let i=e._zod.def;n.type=`object`;let a=i.keyType,o=cx(a).patterns;if(i.mode===`loose`&&o&&o.size>0){let e=d8(i.valueType,t,{...r,path:[...r.path,`patternProperties`,`*`]});n.patternProperties={};for(let t of o)y1(n.patternProperties,dx(t).source,e)}else{if(t.target===`draft-07`||t.target===`draft-2020-12`){n.propertyNames=d8(i.keyType,t,{...r,path:[...r.path,`propertyNames`]});let a=e5.get(t);a||(a=[],e5.set(t,a),t.deferred.push(()=>function(e){let t=new Map;for(let n of e.seen.values())n.def&&!t.has(n.schema)&&t.set(n.schema,n);let n=new Map;for(let r of e5.get(e)??[]){let i=e.seen.get(r),a=(i?.def??i?.schema)?.propertyNames;if(!a||a===!0||n.has(a))continue;let o=Ex(t,a,new Set);o!==a&&n.set(a,o)}if(n.size)for(let t of e.seen.values())for(let e of[t.schema,t.def]){let t=e&&n.get(e.propertyNames);t&&(e.propertyNames=t)}}(t))),a.push(e)}n.additionalProperties=d8(i.valueType,t,{...r,path:[...r.path,`additionalProperties`]})}let s=a._zod.values,c=t.io===`input`&&xx(i.valueType)!==void 0;if(s&&!i.partial&&!c){let e=[...s].filter(e=>typeof e==`string`||typeof e==`number`);e.length>0&&(n.required=e.map(String))}},n5=(e,t,n,r)=>{let i=e._zod.def,a=d8(i.innerType,t,r),o=t.seen.get(e);t.target===`openapi-3.0`?(o.ref=i.innerType,n.nullable=!0):n.anyOf=[a,{type:`null`}]},r5=(e,t,n,r)=>{let i=e._zod.def;d8(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},i5=Symbol();function a5(e,t,n,r,i){let a=!1,o=JSON.stringify(e,(e,t)=>typeof t==`bigint`?(a=!0,null):t);return a?(u8(t,n,r,i,`BigInt defaults cannot be represented in JSON Schema`),i5):JSON.parse(o)}var o5=(e,t,n,r)=>{let i=e._zod.def;d8(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType;let o=a5(i.defaultValue,e,t,n,r);o!==i5&&(n.default=o)},s5=(e,t,n,r)=>{let i=e._zod.def;d8(i.innerType,t,r);let a=t.seen.get(e);if(a.ref=i.innerType,t.io!==`input`)return;let o=a5(i.defaultValue,e,t,n,r);o!==i5&&(n._prefault=o)},c5=(e,t,n,r)=>{let i=e._zod.def;d8(i.innerType,t,r);let a=t.seen.get(e),o;a.ref=i.innerType;try{o=i.catchValue(void 0)}catch{u8(e,t,n,r,`Dynamic catch values are not supported in JSON Schema`);return}n.default=o},l5=(e,t,n,r)=>{let i=e._zod.def,a=i.in._zod.traits.has(`$ZodTransform`),o=t.io===`input`?a?i.out:i.in:i.out;d8(o,t,r);let s=t.seen.get(e);s.ref=o},u5=(e,t,n,r)=>{let i=e._zod.def;d8(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType,n.readOnly=!0},d5=(e,t,n,r)=>{let i=e._zod.def;d8(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},f5=new WeakSet([Object.prototype,Error.prototype]);function p5(e,t,n){Object.defineProperty(e,t,{configurable:!0,enumerable:!1,get(){let e=n(this);return Object.defineProperty(this,t,{value:e,configurable:!0,writable:!0}),e},set(e){Object.defineProperty(this,t,{value:e,configurable:!0,writable:!0})}})}var m5=X(`ZodError`,(e,t)=>{vv.init(e,t),e.name=`ZodError`;let n=Object.getPrototypeOf(e);f5.has(n)||(f5.add(n),p5(n,`format`,e=>t=>xv(e,t)),p5(n,`flatten`,e=>t=>bv(e,t)),p5(n,`addIssue`,e=>t=>{e.issues.push(t),e.message=JSON.stringify(e.issues,h1,2)}),p5(n,`addIssues`,e=>t=>{e.issues.push(...t),e.message=JSON.stringify(e.issues,h1,2)}),Object.defineProperty(n,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},void 0,{Parent:Error}),h5=Cv(m5),g5=wv(m5),_5=Tv(m5),v5=ey(m5),y5=ay(m5),b5=oy(m5),x5=sy(m5),S5=cy(m5),C5=(e=>(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return Tv(e)(t,n,i)})(m5),w5=(e=>(t,n,r)=>Tv(e)(t,n,r))(m5),T5=(e=>async(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return ey(e)(t,n,i)})(m5),E5=(e=>async(t,n,r)=>ey(e)(t,n,r))(m5);function e7(){pv.memoizer||mv({memoizer:bb})}var t7=X(`ZodType`,(e,t)=>(pv.localeError||mv({localeError:xb()}),r4.init(e,t),e.def=t,e.type=t.type,e),{check(...e){let t=this.def;return this.clone(T1(t,{checks:[...t.checks??[],...e.map(e=>typeof e==`function`?{_zod:{check:e,def:{check:`custom`},onattach:[]}}:e)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,t){return s0(this,e,t)},brand(){return this},register(e,t){return e.add(this,t),this},refine(e,t){return this.check(pS(e,t))},superRefine(e,t){return this.check(function(e,t){let n=function(e,t){let n=new u2({check:`custom`,...Y(t)});return n._zod.check=e,n}(t=>(t.addIssue=e=>{typeof e==`string`?t.issues.push(T0(e,t.value,n._zod.def)):(e.fatal&&(e.continue=!1),e.code??=`custom`,`input`in e||(e.input=t.value),e.inst??=n,e.continue??=!n._zod.def.abort,t.issues.push(T0(e)))},e(t.value,t)),t);return n}(e,t))},overwrite(e){return this.check(s8(e))},optional(){return tS(this)},exactOptional(){return function(e){return new nS({type:`optional`,innerType:e})}(this)},nullable(){return iS(this)},nullish(){return tS(iS(this))},nonoptional(e){return function(e,t){return new sS({type:`nonoptional`,innerType:e,...Y(t)})}(this,e)},array(){return f9(this)},or(e){return function(e,t){return new m9({type:`union`,options:e,...Y(t)})}([this,e])},and(e){return function(e,t){return new _9({type:`intersection`,left:e,right:t})}(this,e)},transform(e){return uS(this,function(e){return new E9({type:`transform`,transform:e})}(e))},default(e){return function(e,t){return new aS({type:`default`,innerType:e,get defaultValue(){return typeof t==`function`?t():i0(t)}})}(this,e)},prefault(e){return function(e,t){return new oS({type:`prefault`,innerType:e,get defaultValue(){return typeof t==`function`?t():i0(t)}})}(this,e)},catch(e){return function(e,t){return new cS({type:`catch`,innerType:e,catchValue:typeof t==`function`?t:function(e){let t=()=>e;return t[sv]=!0,t}(t)})}(this,e)},pipe(e){return uS(this,e)},readonly(){return function(e){return new dS({type:`readonly`,innerType:e})}(this)},describe(e){let t=this.clone();return wb.add(t,{description:e}),t},meta(...e){if(e.length===0)return wb.get(this);let t=this.clone();return wb.add(t,e[0]),t},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...t){return t.length===0?e(this):e(this,...t)},get"~standard"(){return ev(this,`~standard`,{...o4(this),jsonSchema:{input:C8(this,`input`),output:C8(this,`output`)}})},set"~standard"(e){E0(this,`~standard`,e)},parse:function e(t,n){return h5(this,t,n,{callee:e})},parseAsync:async function e(t,n){return await g5(this,t,n,{callee:e})},safeParse(e,t){return _5(this,e,t)},async safeParseAsync(e,t){return v5(this,e,t)},get spa(){return this?.safeParseAsync},set spa(e){E0(this,`spa`,e)},validate(e,t){return ry(this,e,t)},validateAsync(e,t){return iy(this,e,t)},encode:function e(t,n){return y5(this,t,n,{callee:e})},decode:function e(t,n){return b5(this,t,n,{callee:e})},encodeAsync:async function e(t,n){return await x5(this,t,n,{callee:e})},decodeAsync:async function e(t,n){return await S5(this,t,n,{callee:e})},safeEncode(e,t){return C5(this,e,t)},safeDecode(e,t){return w5(this,e,t)},async safeEncodeAsync(e,t){return T5(this,e,t)},async safeDecodeAsync(e,t){return E5(this,e,t)},toJSONSchema(e){return S8(this,{})(e)},get description(){return wb.get(this)?.description},get _def(){return this._zod.def}}),n7=X(`_ZodString`,(e,t)=>{s4.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>fx(e,t,n,r)},tv({format:e=>cx(e).format??null,minLength:e=>cx(e).minimum??null,maxLength:e=>cx(e).maximum??null},{regex(...e){return this.check(function(e,t){return new x2({check:`string_format`,format:`regex`,...Y(t),pattern:e})}(...e))},includes(...e){return this.check(function(e,t){return new w2({check:`string_format`,format:`includes`,...Y(t),includes:e})}(...e))},startsWith(...e){return this.check(function(e,t){return new T2({check:`string_format`,format:`starts_with`,...Y(t),prefix:e})}(...e))},endsWith(...e){return this.check(function(e,t){return new E2({check:`string_format`,format:`ends_with`,...Y(t),suffix:e})}(...e))},min(...e){return this.check(a8(...e))},max(...e){return this.check(i8(...e))},length(...e){return this.check(o8(...e))},nonempty(...e){return this.check(a8(1,...e))},lowercase(e){return this.check(function(e){return new S2({check:`string_format`,format:`lowercase`,...Y(e)})}(e))},uppercase(e){return this.check(function(e){return new C2({check:`string_format`,format:`uppercase`,...Y(e)})}(e))},trim(){return this.check(s8(e=>e.trim()))},normalize(...e){return this.check(function(e){return s8(t=>t.normalize(e))}(...e))},toLowerCase(){return this.check(s8(e=>e.toLowerCase()))},toUpperCase(){return this.check(s8(e=>e.toUpperCase()))},slugify(){return this.check(s8(e=>e.toLowerCase().trim().replace(/[^\w\s-]/g,``).replace(/[\s_-]+/g,`-`).replace(/^-+|-+$/g,``)))}})),r7=X(`ZodString`,(e,t)=>{s4.init(e,t),n7.init(e,t)},{email(e){return this.check(function(e,t){return new e({type:`string`,format:`email`,check:`string_format`,abort:!1,...Y(t)})}(u7,e))},url(e){return this.check(function(e,t){return new e({type:`string`,format:`url`,check:`string_format`,abort:!1,...Y(t)})}(p7,e))},jwt(e){return this.check(function(e,t){return new e({type:`string`,format:`jwt`,check:`string_format`,abort:!1,...Y(t)})}(t9,e))},emoji(e){return this.check(function(e,t){return new e({type:`string`,format:`emoji`,check:`string_format`,abort:!1,...Y(t)})}(m7,e))},guid(e){return this.check(function(e,t){return new e({type:`string`,format:`guid`,check:`string_format`,abort:!1,...Y(t)})}(d7,e))},uuid(e){return this.check(function(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,...Y(t)})}(f7,e))},uuidv4(e){return this.check(function(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v4`,...Y(t)})}(f7,e))},uuidv6(e){return this.check(function(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v6`,...Y(t)})}(f7,e))},uuidv7(e){return this.check(function(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v7`,...Y(t)})}(f7,e))},nanoid(e){return this.check(function(e,t){return new e({type:`string`,format:`nanoid`,check:`string_format`,abort:!1,...Y(t)})}(h7,e))},cuid(e){return this.check(function(e,t){return new e({type:`string`,format:`cuid`,check:`string_format`,abort:!1,...Y(t)})}(g7,e))},cuid2(e){return this.check(function(e,t){return new e({type:`string`,format:`cuid2`,check:`string_format`,abort:!1,...Y(t)})}(_7,e))},ulid(e){return this.check(function(e,t){return new e({type:`string`,format:`ulid`,check:`string_format`,abort:!1,...Y(t)})}(v7,e))},base64(e){return this.check(function(e,t){return new e({type:`string`,format:`base64`,check:`string_format`,abort:!1,...Y(t)})}(T7,e))},base64url(e){return this.check(function(e,t){return new e({type:`string`,format:`base64url`,check:`string_format`,abort:!1,...Y(t)})}(E7,e))},xid(e){return this.check(function(e,t){return new e({type:`string`,format:`xid`,check:`string_format`,abort:!1,...Y(t)})}(y7,e))},ksuid(e){return this.check(function(e,t){return new e({type:`string`,format:`ksuid`,check:`string_format`,abort:!1,...Y(t)})}(b7,e))},ipv4(e){return this.check(function(e,t){return new e({type:`string`,format:`ipv4`,check:`string_format`,abort:!1,...Y(t)})}(x7,e))},ipv6(e){return this.check(function(e,t){return new e({type:`string`,format:`ipv6`,check:`string_format`,abort:!1,...Y(t)})}(S7,e))},cidrv4(e){return this.check(function(e,t){return new e({type:`string`,format:`cidrv4`,check:`string_format`,abort:!1,...Y(t)})}(C7,e))},cidrv6(e){return this.check(function(e,t){return new e({type:`string`,format:`cidrv6`,check:`string_format`,abort:!1,...Y(t)})}(w7,e))},e164(e){return this.check(function(e,t){return new e({type:`string`,format:`e164`,check:`string_format`,abort:!1,...Y(t)})}(e9,e))},datetime(e){return this.check(function(e,t){return new e({type:`string`,format:`datetime`,check:`string_format`,offset:!1,local:!1,precision:null,...Y(t)})}(o7,e))},date(e){return this.check(function(e,t){return new e({type:`string`,format:`date`,check:`string_format`,...Y(t)})}(s7,e))},time(e){return this.check(function(e,t){return new e({type:`string`,format:`time`,check:`string_format`,precision:null,...Y(t)})}(c7,e))},duration(e){return this.check(function(e,t){return new e({type:`string`,format:`duration`,check:`string_format`,...Y(t)})}(l7,e))}});function i7(e){return function(e,t){return new e(Tb({type:`string`,...Y(t)}))}(r7,e)}var a7=X(`ZodStringFormat`,(e,t)=>{c4.init(e,t),n7.init(e,t)}),o7=X(`ZodISODateTime`,(e,t)=>{E4.init(e,t),a7.init(e,t)}),s7=X(`ZodISODate`,(e,t)=>{e3.init(e,t),a7.init(e,t)}),c7=X(`ZodISOTime`,(e,t)=>{t3.init(e,t),a7.init(e,t)}),l7=X(`ZodISODuration`,(e,t)=>{n3.init(e,t),a7.init(e,t)}),u7=X(`ZodEmail`,(e,t)=>{d4.init(e,t),a7.init(e,t)}),d7=X(`ZodGUID`,(e,t)=>{l4.init(e,t),a7.init(e,t)}),f7=X(`ZodUUID`,(e,t)=>{u4.init(e,t),a7.init(e,t)}),p7=X(`ZodURL`,(e,t)=>{v4.init(e,t),a7.init(e,t)}),m7=X(`ZodEmoji`,(e,t)=>{y4.init(e,t),a7.init(e,t)}),h7=X(`ZodNanoID`,(e,t)=>{b4.init(e,t),a7.init(e,t)}),g7=X(`ZodCUID`,(e,t)=>{x4.init(e,t),a7.init(e,t)}),_7=X(`ZodCUID2`,(e,t)=>{S4.init(e,t),a7.init(e,t)}),v7=X(`ZodULID`,(e,t)=>{C4.init(e,t),a7.init(e,t)}),y7=X(`ZodXID`,(e,t)=>{w4.init(e,t),a7.init(e,t)}),b7=X(`ZodKSUID`,(e,t)=>{T4.init(e,t),a7.init(e,t)}),x7=X(`ZodIPv4`,(e,t)=>{r3.init(e,t),a7.init(e,t)}),S7=X(`ZodIPv6`,(e,t)=>{o3.init(e,t),a7.init(e,t)}),C7=X(`ZodCIDRv4`,(e,t)=>{s3.init(e,t),a7.init(e,t)}),w7=X(`ZodCIDRv6`,(e,t)=>{c3.init(e,t),a7.init(e,t)}),T7=X(`ZodBase64`,(e,t)=>{d3.init(e,t),a7.init(e,t)}),E7=X(`ZodBase64URL`,(e,t)=>{p3.init(e,t),a7.init(e,t)}),e9=X(`ZodE164`,(e,t)=>{m3.init(e,t),a7.init(e,t)}),t9=X(`ZodJWT`,(e,t)=>{g3.init(e,t),a7.init(e,t)}),n9=X(`ZodNumber`,(e,t)=>{_3.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>px(e,t,n,r),e.isFinite=!0},tv({minValue:e=>{let{minimum:t,exclusiveMinimum:n}=cx(e);return Math.max(t??-1/0,n??-1/0)},maxValue:e=>{let{maximum:t,exclusiveMaximum:n}=cx(e);return Math.min(t??1/0,n??1/0)},isInt:e=>{let{isInt:t,multipleOf:n}=cx(e);return!!t||!!n?.some(Number.isSafeInteger)},format:e=>cx(e).format??null},{gt(e,t){return this.check(t8(e,t))},gte(e,t){return this.check(n8(e,t))},min(e,t){return this.check(n8(e,t))},lt(e,t){return this.check(Eb(e,t))},lte(e,t){return this.check(e8(e,t))},max(e,t){return this.check(e8(e,t))},int(e){return this.check(a9(e))},safe(e){return this.check(a9(e))},positive(e){return this.check(t8(0,e))},nonnegative(e){return this.check(n8(0,e))},negative(e){return this.check(Eb(0,e))},nonpositive(e){return this.check(e8(0,e))},multipleOf(e,t){return this.check(r8(e,t))},step(e,t){return this.check(r8(e,t))},finite(){return this}}));function r9(e){return function(e,t){return new e(Tb({type:`number`,checks:[],...Y(t)}))}(n9,e)}var i9=X(`ZodNumberFormat`,(e,t)=>{v3.init(e,t),n9.init(e,t)});function a9(e){return function(e,t){return new e({type:`number`,check:`number_format`,abort:!1,format:`safeint`,...Y(t)})}(i9,e)}var o9=X(`ZodBoolean`,(e,t)=>{y3.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>mx(e,t,n,r)}),s9=X(`ZodUnknown`,(e,t)=>{b3.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(e,t,n)=>void 0});function c9(){return function(e){return new e({type:`unknown`})}(s9)}var l9=X(`ZodNever`,(e,t)=>{x3.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>hx(e,t,n,r)});function u9(e){return function(e,t){return new e({type:`never`,...Y(t)})}(l9,e)}var d9=X(`ZodArray`,(e,t)=>{e7(),w3.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>bx(e,t,n,r),e.element=t.element},{min(e,t){return this.check(a8(e,t))},nonempty(e){return this.check(a8(1,e))},max(e,t){return this.check(i8(e,t))},length(e,t){return this.check(o8(e,t))},unwrap(){return this.element}});function f9(e,t){return function(e,t,n){return new e({type:`array`,element:t,...Y(n)})}(d9,e,t)}var p9=X(`ZodObject`,(e,t)=>{e7(),r6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Sx(e,t,n,r),function(e,t,n,r){let i=function(e,t){let n=Object.getPrototypeOf(e);return t in n?void 0:n}(e,t);i&&Object.defineProperty(i,t,{configurable:!0,get(){let e={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,t,e),e.value=n(this),Object.defineProperty(this,t,e),e.value},set(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,enumerable:r,value:e})}})}(e,`shape`,e=>e._zod.def.shape,!1)},{keyof(){return C9(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(T1(this._zod.def,{catchall:e}))},passthrough(){return this.clone(T1(this._zod.def,{catchall:c9()}))},loose(){return this.clone(T1(this._zod.def,{catchall:c9()}))},strict(){return this.clone(T1(this._zod.def,{catchall:u9()}))},strip(){return this.clone(T1(this._zod.def,{catchall:void 0}))},extend(e){return function(e,t){if(!r0(t))throw Error(`Invalid input to extend: expected a plain object`);let n=e._zod.def.checks;if(n&&n.length>0){let n=x1(e);for(let e of Reflect.ownKeys(t))if(Object.getOwnPropertyDescriptor(n,e)!==void 0)throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return s0(e,T1(e._zod.def,{shape:f0(e,t)}))}(this,e)},safeExtend(e){return function(e,t){if(!r0(t))throw Error(`Invalid input to safeExtend: expected a plain object`);return s0(e,T1(e._zod.def,{shape:f0(e,t)}))}(this,e)},merge(e){return function(e,t){if(!t?._zod?.def)throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw Error(`.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`);let n={};return w1(n,e,Reflect.ownKeys(x1(e))),w1(n,t,Reflect.ownKeys(x1(t))),s0(e,T1(e._zod.def,{shape:n,get catchall(){return t._zod.def.catchall},checks:t._zod.def.checks??[]}))}(this,e)},pick(e){return function(e,t){let n=e._zod.def,r=n.checks;if(r&&r.length>0)throw Error(`.pick() cannot be used on object schemas containing refinements`);let i={};return w1(i,e,d0(e,t)),s0(e,T1(n,{shape:i,checks:[]}))}(this,e)},omit(e){return function(e,t){let n=e._zod.def,r=n.checks;if(r&&r.length>0)throw Error(`.omit() cannot be used on object schemas containing refinements`);let i=new Set(d0(e,t)),a={};return w1(a,e,Reflect.ownKeys(x1(e)).filter(e=>!i.has(e))),s0(e,T1(n,{shape:a,checks:[]}))}(this,e)},partial(...e){return p0(eS,this,e[0])},exactPartial(...e){return p0(nS,this,e[0],`exactPartial`)},required(...e){return function(e,t,n){let r=n?new Set(d0(t,n)):void 0,i={};return w1(i,t,Reflect.ownKeys(x1(t)),(t,n)=>r&&!r.has(n)?t:new e({type:`nonoptional`,innerType:t})),s0(t,T1(t._zod.def,{shape:i}))}(sS,this,e[0])}});function Z(e,t){return new p9({type:`object`,shape:e,catchall:u9(),...Y(t)})}var m9=X(`ZodUnion`,(e,t)=>{a6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Cx(e,t,n,r),e.options=t.options}),h9=X(`ZodDiscriminatedUnion`,(e,t)=>{m9.init(e,t),o6.init(e,t)});function g9(e,t,n){return new h9({type:`union`,options:t,discriminator:e,...Y(n)})}var _9=X(`ZodIntersection`,(e,t)=>{s6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>wx(e,t,n,r)}),v9=X(`ZodTuple`,(e,t)=>{e7(),u6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Tx(e,t,n,r)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){let e=this._zod.def;if(e.checks?.length)throw Error(`.partial() cannot be used on tuple schemas containing refinements`);return this.clone({...e,items:e.items.map(e=>new eS({type:`optional`,innerType:e}))})}});function y9(e,t,n){let r=t instanceof r4;return new v9({type:`tuple`,items:e,rest:r?t:null,...Y(r?n:t)})}var b9=X(`ZodRecord`,(e,t)=>{e7(),m6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>t5(e,t,n,r),e.keyType=t.keyType,e.valueType=t.valueType});function x9(e,t,n){return!t||!t._zod?new b9({type:`record`,keyType:i7(),valueType:e,...Y(t)}):new b9({type:`record`,keyType:e,valueType:t,...Y(n)})}var S9=X(`ZodEnum`,(e,t)=>{h6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>gx(e,t,n,r),e.enum=t.entries,e.options=[...e._zod.values];let n=new Set(Object.keys(t.entries));e.extract=(e,r)=>{let i={};for(let r of e)if(n.has(r))i[r]=t.entries[r];else throw Error(`Key ${r} not found in enum`);return new S9({...t,checks:[],...Y(r),entries:i})},e.exclude=(e,r)=>{let i={...t.entries};for(let t of e)if(n.has(t))delete i[t];else throw Error(`Key ${t} not found in enum`);return new S9({...t,checks:[],...Y(r),entries:i})}});function C9(e,t){return new S9({type:`enum`,entries:Array.isArray(e)?Object.fromEntries(e.map(e=>[e,e])):e,...Y(t)})}var w9=X(`ZodLiteral`,(e,t)=>{g6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>_x(e,t,n,r),e.values=new Set(t.values),Object.defineProperty(e,"value",{get(){if(t.values.length>1)throw Error("This schema contains multiple valid literal values. Use `.values` instead.");return t.values[0]}})});function T9(e,t){return new w9({type:`literal`,values:Array.isArray(e)?e:[e],...Y(t)})}var E9=X(`ZodTransform`,(e,t)=>{e7(),_6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>yx(e,t,n,r),e._zod.parse=(n,r)=>{if(r.direction===`backward`)throw new fv(e.constructor.name);n.addIssue=r=>{typeof r==`string`?n.issues.push(T0(r,n.value,t)):(r.fatal&&(r.continue=!1),r.code??=`custom`,`input`in r||(r.input=n.value),r.inst??=e,n.issues.push(T0(r)))};let i=t.transform(n.value,n);return i instanceof Promise?i.then(e=>(n.value=e,n)):(n.value=i,n)}}),eS=X(`ZodOptional`,(e,t)=>{y6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>d5(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function tS(e){return new eS({type:`optional`,innerType:e})}var nS=X(`ZodExactOptional`,(e,t)=>{b6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>d5(e,t,n,r),e.unwrap=()=>e._zod.def.innerType}),rS=X(`ZodNullable`,(e,t)=>{x6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>n5(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function iS(e){return new rS({type:`nullable`,innerType:e})}var aS=X(`ZodDefault`,(e,t)=>{S6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>o5(e,t,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap}),oS=X(`ZodPrefault`,(e,t)=>{w6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>s5(e,t,n,r),e.unwrap=()=>e._zod.def.innerType}),sS=X(`ZodNonOptional`,(e,t)=>{T6.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>r5(e,t,n,r),e.unwrap=()=>e._zod.def.innerType}),cS=X(`ZodCatch`,(e,t)=>{tb.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>c5(e,t,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap}),lS=X(`ZodPipe`,(e,t)=>{nb.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>l5(e,t,n,r),e.in=t.in,e.out=t.out});function uS(e,t){return new lS({type:`pipe`,in:e,out:t})}var dS=X(`ZodReadonly`,(e,t)=>{ib.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>u5(e,t,n,r),e.unwrap=()=>e._zod.def.innerType}),fS=X(`ZodCustom`,(e,t)=>{ob.init(e,t),t7.init(e,t),e._zod.processJSONSchema=(t,n,r)=>vx(e,t,n,r)});function pS(e,t={}){return function(e,t,n){return new e({type:`custom`,check:`custom`,fn:t,...Y(n)})}(fS,e,t)}var Q=i7().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),mS=i7().regex(/^#[0-9a-f]{6}$/),hS=r9().min(0).max(1),gS=y9([r9(),r9(),r9()]),_S=Z({farben:x9(Q,Z({farbe:mS,rauheit:hS,metall:hS,leuchten:r9().min(0).max(20),woelbung:hS.default(0)}))}),vS=Z({id:Q,voxel:r9().positive(),farben:x9(i7().length(1),Q),schichten:f9(f9(i7().min(1).max(96)).min(1).max(96)).min(1).max(96)}).superRefine((e,t)=>{let n=e.schichten[0].length,r=e.schichten[0][0].length;e.schichten.forEach((i,a)=>{i.length!==n&&t.addIssue({code:`custom`,message:`Schicht ${a} hat ${i.length} Zeilen, erwartet ${n}`}),i.forEach((n,i)=>{n.length!==r&&t.addIssue({code:`custom`,message:`Schicht ${a}, Zeile ${i} ist ${n.length} lang, erwartet ${r}`});for(let r of n)r!==`.`&&!(r in e.farben)&&t.addIssue({code:`custom`,message:`Schicht ${a}, Zeile ${i}: Zeichen "${r}" fehlt in farben`})})})}),yS=Z({id:Q,hintergrund:Q,kamera:Z({ort:gS,ziel:gS,bildwinkel:r9().min(5).max(90)}),modelle:f9(Z({modell:Q,ort:gS,drehung:r9().default(0),groesse:r9().positive().default(1)})),plaetze:f9(Z({ort:gS,drehung:r9().default(0),absprung:gS.optional()})).default([]),eingang:gS.optional(),spiegelflaechen:f9(Z({ort:gS,breite:r9().positive(),tiefe:r9().positive(),staerke:hS})).max(1)}).superRefine((e,t)=>{e.plaetze.forEach(({absprung:n},r)=>{e.eingang&&!n&&t.addIssue({code:`custom`,path:[`plaetze`,r,`absprung`],message:`fehlt, denn die Szene hat einen eingang`}),!e.eingang&&n&&t.addIssue({code:`custom`,path:[`eingang`],message:`fehlt, denn Platz ${r} hat einen absprung`})})}),bS=y9([r9(),r9()]),xS={breite:100,hoehe:88};function SS([e,t]){return Math.abs(e)<=xS.breite/2&&Math.abs(t)<=xS.hoehe/2}var $=r9().positive(),CS=Z({zutaten:f9(Z({id:Q,art:C9([`reis`,`fisch`,`gemuese`,`blatt`])})).min(1)}),wS=bS.optional(),TS={id:Q,aufbau:f9(Z({modell:Q,ort:bS,von:wS}))},ES=e=>e[0]?.ab===0&&e.every((t,n)=>n===0||t.ab>e[n-1].ab),eC=g9(`geste`,[Z({...TS,geste:T9(`ablegen`),gegenstand:Q,start:bS,ziel:bS,versatz:C9([`auflegen`,`anrichten`])}),Z({...TS,geste:T9(`linie`),grenzwert:C9([`schnitt`,`legen`]),linien:f9(Z({von:bS,bis:bS,messVon:bS,messBis:bS})).min(1)}),Z({...TS,geste:T9(`kreisen`),mitte:bS,breite:$,hoehe:$,runden:a9().positive(),stufen:f9(Z({ab:r9().min(0),modell:Q})).refine(ES,`ab muss bei 0 beginnen und steigen`),wird:Q,von:wS}),Z({...TS,geste:T9(`tippen`),markierungen:f9(bS).min(1),rueckt:Q.optional()}),Z({...TS,geste:T9(`ausstreichen`),feldVon:bS,feldBis:bS,spalten:a9().positive(),zeilen:a9().positive(),noetig:a9().positive()}),Z({...TS,geste:T9(`rollen`),weg:$,abschnitte:a9().positive()})]),tC=Z({modell:Q,fassungNach:Q.optional(),versatzNach:Q.optional()}),nC=Z({id:Q,zutaten:f9(Q).min(1),ergibt:Z({stuecke:a9().positive(),modell:Q,breite:$}),werkstuecke:x9(Q,f9(tC).min(1)).default({}),handgriffe:f9(eC).min(1)}).superRefine(({handgriffe:e,werkstuecke:t},n)=>{let r=(e,t)=>n.addIssue({code:`custom`,path:e,message:t}),i=t=>e.findIndex(e=>e.id===t),a=t=>e[i(t)]?.geste===`ablegen`,o=e=>[...e.aufbau.map(e=>e.modell),...e.geste===`ablegen`?[e.gegenstand]:[]];e.at(-1).geste!==`ablegen`&&r([`handgriffe`],`der letzte Handgriff muss ablegen sein`);for(let[e,n]of Object.entries(t))n.forEach(({fassungNach:t,versatzNach:n},o)=>{t&&i(t)<0&&r([`werkstuecke`,e,o,`fassungNach`],`Handgriff "${t}" fehlt`),n&&!a(n)&&r([`werkstuecke`,e,o,`versatzNach`],`"${n}" ist kein Handgriff ablegen`)});e.forEach((n,s)=>{i(n.id)!==s&&r([`handgriffe`,s,`id`],`"${n.id}" gibt es doppelt`),n.geste===`kreisen`&&(n.stufen.at(-1)?.ab??0)>=n.runden*360&&r([`handgriffe`,s,`stufen`],`die letzte Stufe beginnt erst, wenn der Handgriff schon fertig ist`);let c=e[s+1];n.geste===`kreisen`&&c&&!o(c).includes(n.wird)&&r([`handgriffe`,s,`wird`],`"${n.wird}" kommt im nächsten Handgriff "${c.id}" nicht vor`),n.geste===`tippen`&&n.rueckt&&(!a(n.rueckt)||i(n.rueckt)>=s)&&r([`handgriffe`,s,`rueckt`],`"${n.rueckt}" ist kein früherer Handgriff ablegen`);for(let e of o(n))t[e]?.some(({fassungNach:e,versatzNach:t})=>Math.max(...[e,t].map(e=>e?i(e):-1))>=s)&&r([`handgriffe`,s],`Werkstück "${e}" hängt an einem Handgriff, der noch nicht fertig ist`)})}),rC=C9([`sauber`,`ordentlich`,`eigenwillig`]),iC=Z({punkte:r9().min(0).max(100),vibrationMs:r9().min(0)}),aC=Z({sauber:r9().positive(),ordentlich:r9().positive()}).refine(e=>e.sauber<e.ordentlich,`sauber muss kleiner sein als ordentlich`),oC=Z({ordentlich:r9().min(0),eigenwillig:r9().min(0)}).refine(e=>e.ordentlich<=e.eigenwillig,`ordentlich darf nicht größer sein als eigenwillig`),sC=e=>new Set(e.map(e=>e.rezept)).size===e.length,cC=Z({noten:Z({sauber:iC,ordentlich:iC,eigenwillig:iC}),grenzwerte:Z({ablegen:aC,schnitt:aC,legen:aC,tippen:aC,kreisen:aC,ausstreichen:aC,rollen:aC}),gesten:Z({ablegenGreifradius:$,ablegenSchwebehoehe:$,ablegenZielradius:$,ablegenMindestweg:$,linieGreifabstand:$,kreisenHoechstabstand:$,kreisenToteZone:$,tippenRadius:$,ausstreichenFingerradius:$,ausstreichenRand:$,servierenWeg:$}),versatz:Z({auflegen:oC,anrichten:oC,jeTipp:r9().min(0).lt(1)}),ablauf:Z({uebergang:$,hilfeNach:$,bluetenAbstand:$,bluetenStehen:$,tellerGleitet:$,tellerHinaus:$}),bewegung:Z({aufnehmen:$,einrasten:$,absinken:$,federn:$,stufenwechsel:$,glanzstreifen:$,wackeln:$}),vorDemChef:Z({teller:Z({modell:Q,durchmesser:$,ruheplatz:bS}),knopf:Z({breite:$,hoehe:$}),knoepfe:f9(Z({rezept:Q,ort:bS})).min(1).refine(sC,`ein Knopf je Rezept`)}),ablage:Z({modell:Q,ort:bS,breite:$,hoehe:$,fangbereich:$,plaetze:f9(Z({rezept:Q,stuecke:f9(bS).min(1)})).min(1).refine(sC,`ein Platz je Rezept`)}),gaeste:Z({hocker:f9(Z({karte:bS})).min(1),arten:f9(Q).min(1),ersterGastNach:$,eingangAbstand:$,hereinkommen:$,hinsetzen:$,schritt:$,ersterNachbarNach:$,neuerGastNach:$,reaktion:$,essen:$,gehen:$}).refine(e=>function(e,t){let n=Math.round(e/t);return n>=1&&Math.abs(e/t-n)<1e-6}(e.hereinkommen,e.schritt),{path:[`schritt`],message:`hereinkommen muss aus ganzen Schritten bestehen, sonst endet der Weg mitten im Sprung`}),qualitaetsstufen:f9(Z({id:Q,ab:r9().min(0),blueten:a9().positive()})).refine(ES,`ab muss bei 0 beginnen und steigen`)}).superRefine(({vorDemChef:e,ablage:t},n)=>{e.knoepfe.forEach(({rezept:e},r)=>{t.plaetze.some(t=>t.rezept===e)||n.addIssue({code:`custom`,path:[`vorDemChef`,`knoepfe`,r],message:`"${e}" hat keinen Platz auf der Ablage`})})}),lC=x9(i7().regex(/^[a-z0-9-]+(\.[a-z0-9-]+)+$/),i7().min(1)),uC=r9(),dC=r9().min(0),fC=g9(`geste`,[Z({geste:T9(`ablegen`),ort:bS}),Z({geste:T9(`linie`),linien:f9(Z({von:uC,bis:uC,abstandssumme:uC}))}),Z({geste:T9(`kreisen`),winkel:uC,drehung:uC,abstandssumme:uC,strecke:uC}),Z({geste:T9(`tippen`),abstaende:f9(uC.nullable())}),Z({geste:T9(`ausstreichen`),bedeckt:f9(a9()),wegInnen:uC,wegAussen:uC}),Z({geste:T9(`rollen`),weg:uC,seitlich:uC})]),pC=Z({von:T9(`spieler`),note:rC,versatz:bS}),mC=Z({rezept:Q,handgriffe:f9(pC),zwischenstand:fC.nullable(),seit:dC}),hC=Z({rezept:Q,stuecke:a9().positive(),handgriffe:f9(pC).min(1),qualitaet:a9().min(0),stufe:Q,blueten:a9().min(0)}),gC=Z({art:C9([`uebergang`,`blueten`,`zumRuheplatz`,`tellerHinaus`]),seit:dC}),_C=g9(`zustand`,[Z({zustand:T9(`leer`),gastIn:uC.nullable()}),Z({zustand:T9(`wartet`),rezept:Q,gast:Q}),Z({zustand:T9(`bedient`),rezept:Q,gast:Q,qualitaet:a9(),blueten:a9().min(0),seit:uC})]),vC={uebergang:`durchgang`,blueten:`vorDemChef`,zumRuheplatz:`vorDemChef`,tellerHinaus:null};Z({version:T9(1),zufall:a9(),tellerzaehler:a9(),zuletztServiert:Q.nullable(),plaetze:f9(_C),durchgang:mC.nullable(),vorDemChef:hC.nullable(),ablauf:gC.nullable(),ablage:f9(Z({rezept:Q,qualitaet:a9().min(0)})),bekannteRezepte:f9(Q),kenntAblage:function(e){return function(e,t){return new e({type:`boolean`,...Y(t)})}(o9,e)}()}).superRefine(({durchgang:e,vorDemChef:t,ablauf:n},r)=>{if(e&&t&&r.addIssue({code:`custom`,path:[`durchgang`],message:`läuft, obwohl vor dem Chef noch etwas liegt`}),!n)return;let i=e?`durchgang`:t?`vorDemChef`:null;i!==vC[n.art]&&r.addIssue({code:`custom`,path:[`ablauf`],message:`"${n.art}" passt nicht zu ${i??`einem freien Platz`}`})});function yC({durchgang:e,vorDemChef:t,ablauf:n}){return n?n.art:e?`handgriff`:t?`bereit`:`frei`}var bC={farben:{nacht:{farbe:`#1d1512`,rauheit:1,metall:0,leuchten:0},"holz-nacht":{farbe:`#33211a`,rauheit:.8,metall:0,leuchten:0},"holz-dunkel":{farbe:`#5a3522`,rauheit:.45,metall:0,leuchten:0},"holz-hell":{farbe:`#b57a48`,rauheit:.55,metall:0,leuchten:0},lack:{farbe:`#2b1512`,rauheit:.16,metall:0,leuchten:0},"lack-rot":{farbe:`#8e3024`,rauheit:.2,metall:0,leuchten:0},reis:{farbe:`#f1ebdf`,rauheit:.55,metall:0,leuchten:0},"reis-schatten":{farbe:`#ddd2bd`,rauheit:.5,metall:0,leuchten:0},lachs:{farbe:`#f2784b`,rauheit:.18,metall:0,leuchten:0,woelbung:.035},"lachs-hell":{farbe:`#f9a27a`,rauheit:.18,metall:0,leuchten:0,woelbung:.035},"lachs-fett":{farbe:`#fcd3b8`,rauheit:.15,metall:0,leuchten:0,woelbung:.035},nori:{farbe:`#18291f`,rauheit:.3,metall:0,leuchten:0,woelbung:.02},"nori-glanz":{farbe:`#2f4a37`,rauheit:.2,metall:0,leuchten:0,woelbung:.02},"gurke-schale":{farbe:`#3f7a39`,rauheit:.25,metall:0,leuchten:0},gurke:{farbe:`#a9d078`,rauheit:.2,metall:0,leuchten:0,woelbung:.02},sojasauce:{farbe:`#2a1006`,rauheit:.03,metall:0,leuchten:0,woelbung:.08},"holz-hinoki":{farbe:`#d6a873`,rauheit:.6,metall:0,leuchten:0},bambus:{farbe:`#c6a45e`,rauheit:.4,metall:0,leuchten:0},stahl:{farbe:`#c3c9d0`,rauheit:.2,metall:1,leuchten:0},porzellan:{farbe:`#2f5d73`,rauheit:.18,metall:0,leuchten:0,woelbung:.012},"porzellan-hell":{farbe:`#5d8c9c`,rauheit:.18,metall:0,leuchten:0,woelbung:.012},"porzellan-rand":{farbe:`#e6d8bd`,rauheit:.14,metall:0,leuchten:0,woelbung:.012},"stoff-creme":{farbe:`#e6d8bd`,rauheit:.9,metall:0,leuchten:0,woelbung:0},"stoff-indigo":{farbe:`#2c3a60`,rauheit:.95,metall:0,leuchten:0},wange:{farbe:`#e8837a`,rauheit:.7,metall:0,leuchten:0},"gast-gruen":{farbe:`#65855f`,rauheit:.85,metall:0,leuchten:0},fell:{farbe:`#e39a4f`,rauheit:.85,metall:0,leuchten:0},"fell-dunkel":{farbe:`#a9622f`,rauheit:.85,metall:0,leuchten:0},laterne:{farbe:`#ffb04a`,rauheit:.8,metall:0,leuchten:1.15},"laterne-rippe":{farbe:`#f0761f`,rauheit:.8,metall:0,leuchten:.6}}},xC={noten:{sauber:{punkte:100,vibrationMs:20},ordentlich:{punkte:75,vibrationMs:0},eigenwillig:{punkte:50,vibrationMs:0}},grenzwerte:{ablegen:{sauber:4,ordentlich:9},schnitt:{sauber:4,ordentlich:9},legen:{sauber:5,ordentlich:10},tippen:{sauber:5,ordentlich:9},kreisen:{sauber:5,ordentlich:10},ausstreichen:{sauber:10,ordentlich:25},rollen:{sauber:15,ordentlich:25}},gesten:{ablegenGreifradius:14,ablegenSchwebehoehe:10,ablegenZielradius:20,ablegenMindestweg:5,linieGreifabstand:15,kreisenHoechstabstand:15,kreisenToteZone:3,tippenRadius:12,ausstreichenFingerradius:8,ausstreichenRand:3,servierenWeg:12},versatz:{auflegen:{ordentlich:2,eigenwillig:4},anrichten:{ordentlich:1,eigenwillig:2},jeTipp:.25},ablauf:{uebergang:.4,hilfeNach:4,bluetenAbstand:.3,bluetenStehen:1,tellerGleitet:.6,tellerHinaus:.4},bewegung:{aufnehmen:.1,einrasten:.1,absinken:.2,federn:.2,stufenwechsel:.15,glanzstreifen:.5,wackeln:.3},vorDemChef:{teller:{modell:`teller`,durchmesser:44,ruheplatz:[-14,-14]},knopf:{breite:40,hoehe:14},knoepfe:[{rezept:`lachs-nigiri`,ort:[-14,-5]}]},ablage:{modell:`ablage`,ort:[30,-12],breite:32,hoehe:30,fangbereich:20,plaetze:[{rezept:`lachs-nigiri`,stuecke:[[30,-4]]},{rezept:`gurken-maki`,stuecke:[[19.5,-14.5],[26.5,-14.5],[33.5,-14.5],[40.5,-14.5],[19.5,-21.5],[26.5,-21.5],[33.5,-21.5],[40.5,-21.5]]}]},gaeste:{hocker:[{karte:[-20,-10]},{karte:[20,-10]}],arten:[`gast-katze`,`gast-frosch`],ersterGastNach:.5,eingangAbstand:1,hereinkommen:2,hinsetzen:.5,schritt:.5,ersterNachbarNach:1,neuerGastNach:3,reaktion:1.5,essen:6,gehen:1},qualitaetsstufen:[{id:`hausgemacht`,ab:0,blueten:1},{id:`schoener-teller`,ab:70,blueten:2},{id:`prachtstueck`,ab:90,blueten:3}]},SC={"rezept.lachs-nigiri":`Lachs-Nigiri`,"rezept.gurken-maki":`Gurken-Maki`,"handgriff.fisch-schneiden":`Fisch schneiden`,"handgriff.reis-formen":`Reis formen`,"handgriff.fisch-auflegen":`Fisch auflegen`,"handgriff.andruecken":`Andrücken`,"handgriff.anrichten":`Anrichten`,"handgriff.noriblatt-legen":`Noriblatt legen`,"handgriff.reis-verteilen":`Reis verteilen`,"handgriff.gurke-legen":`Gurke legen`,"handgriff.rollen":`Rollen`,"handgriff.schneiden":`Schneiden`,"stufe.hausgemacht":`Hausgemacht`,"stufe.schoener-teller":`Schöner Teller`,"stufe.prachtstueck":`Prachtstück`,"knopf.lachs-nigiri":`Nigiri machen`},CC={zutaten:[{id:`reis`,art:`reis`},{id:`lachs`,art:`fisch`},{id:`noriblatt`,art:`blatt`},{id:`gurke`,art:`gemuese`}]},wC=Object.assign({"../../assets/modelle/ablage.json":n_,"../../assets/modelle/arbeitstheke.json":r_,"../../assets/modelle/beispiel-laterne.json":i_,"../../assets/modelle/beispiel-nigiri.json":a_,"../../assets/modelle/beispiel-teller.json":o_,"../../assets/modelle/beispiel-theke.json":s_,"../../assets/modelle/boden.json":c_,"../../assets/modelle/gast-frosch.json":l_,"../../assets/modelle/gast-katze.json":u_,"../../assets/modelle/gurken-maki.json":d_,"../../assets/modelle/hilfe-hand.json":f_,"../../assets/modelle/hocker.json":p_,"../../assets/modelle/lachs-nigiri.json":m_,"../../assets/modelle/lachsblock.json":h_,"../../assets/modelle/lachsscheibe.json":g_,"../../assets/modelle/laternen.json":__,"../../assets/modelle/messer.json":v_,"../../assets/modelle/noren-eingang.json":y_,"../../assets/modelle/noren.json":b_,"../../assets/modelle/reis-fast-fertig.json":x_,"../../assets/modelle/reis-halb-geformt.json":S_,"../../assets/modelle/reisballen-eigenwillig.json":C_,"../../assets/modelle/reisballen-ordentlich.json":w_,"../../assets/modelle/reisballen-sauber.json":T_,"../../assets/modelle/reishaeufchen.json":E_,"../../assets/modelle/rueckwand.json":e1,"../../assets/modelle/schneidebrett.json":t1,"../../assets/modelle/sojaschale.json":n1,"../../assets/modelle/staebchen.json":r1,"../../assets/modelle/teller.json":i1,"../../assets/modelle/theke.json":a1,"../../assets/modelle/tuer.json":o1}),TC=Object.assign({"../../assets/szenen/beispiel.json":s1,"../../assets/szenen/stil-referenz.json":c1,"../../assets/szenen/symbol.json":l1,"../../assets/szenen/theke.json":u1}),EC=Object.assign({"../../content/rezepte/gurken-maki.json":d1,"../../content/rezepte/lachs-nigiri.json":f1}),ew=_S.parse(bC),tw=lC.parse(SC),nw={rezepte:Object.values(EC).map(e=>nC.parse(e)),zutaten:CS.parse(CC),balancing:cC.parse(xC)};function rw(e){let t=wC[`../../assets/modelle/${e}.json`];if(t===void 0)throw Error(`Modell "${e}" fehlt in assets/modelle/`);return vS.parse(t)}function iw(e,t){let n=[];return e.forEach((r,i)=>{let a=e[i];if(!a)return;let o=i%t,s=1;for(;o+s<t&&e[i+s]===a;)s++;let c=1,l=n=>{for(let r=0;r<s;r++)if(e[i+n*t+r]!==a)return!1;return!0};for(;l(c);)c++;for(let n=0;n<c;n++)e.fill(null,i+n*t,i+n*t+s);n.push({farbname:a,u:o,v:(i-o)/t,breite:s,hoehe:c})}),n}function aw(e,t,n){let{schichten:r,voxel:i}=e,a=[r[0][0].length,r.length,r[0].length],o=([t,n,i])=>e.farben[r[n]?.[i]?.[t]??`.`]??null,s=new Map,c=e=>{let n=s.get(e);if(!n){let r=t.farben[e];if(!r)throw Error(`Farbe "${e}" fehlt in assets/palette.json`);let{farbe:i,rauheit:a,metall:o,leuchten:c,woelbung:l}=r;n={farbe:new K(i).toArray(),eigen:[a,o,c,l]},s.set(e,n)}return n},l=[],u=[],d=[],f=[],p=[];for(let e of[0,1,2]){let t=(e+1)%3,n=(e+2)%3;for(let r of[1,-1]){let s=[0,0,0];s[e]=r;for(let m=0;m<a[e];m++){let h=[],g=[0,0,0];for(g[n]=0;g[n]<a[n];g[n]++)for(g[t]=0;g[t]<a[t];g[t]++){g[e]=m+r;let t=o(g)!==null;g[e]=m,h.push(t?null:o(g))}for(let o of iw(h,a[t])){let{farbe:h,eigen:g}=c(o.farbname),_=l.length/3;for(let[c,p]of[[0,0],[1,0],[1,1],[0,1]]){let _=[0,0,0];_[e]=r>0?m+1:m,_[t]=o.u+c*o.breite,_[n]=o.v+p*o.hoehe,l.push((_[0]-a[0]/2)*i,_[1]*i,(_[2]-a[2]/2)*i),u.push(...s),d.push(...h),f.push(...g)}let[v,y]=r>0?[1,3]:[3,1];p.push(_,_+v,_+2,_,_+2,_+y)}}}}let m=new po;m.setAttribute(`position`,new Ta(l,3)),m.setAttribute(`normal`,new Ta(u,3)),m.setAttribute(`color`,new Ta(d,3)),m.setAttribute(`eigen`,new Ta(f,4)),m.setIndex(p);let h=new gs(m,n);return h.name=e.id,h.castShadow=!0,h.receiveShadow=!0,h}var ow=8;function sw({breite:e,hoehe:t}){return[e/2,t-ow/100*t-xS.hoehe/200*e]}function cw([e,t],n){let[r,i]=sw(n);return[r+e/100*n.breite,i-t/100*n.breite]}var lw=(e,t)=>{let n=new AbortController,r={signal:n.signal},i,a=({rahmen:e,px:t,py:n})=>function(e,t,n){let[r,i]=sw(n);return[(e-r)/n.breite*100,(i-t)/n.breite*100]}(t-e.left,n-e.top,{breite:e.width,hoehe:e.height}),o=(e,{clientX:n,clientY:r})=>{(n!==e.px||r!==e.py)&&(e.px=n,e.py=r,t({art:`ziehen`,ort:a(e)}))},s=e=>{i&&(i=void 0,t({art:e}))},c=()=>s(`abbrechen`);e.addEventListener(`pointerdown`,n=>{if(n.button!==0)return;if(i){if(!n.isPrimary||n.pointerType!==i.geraet)return;c()}let r={finger:n.pointerId,geraet:n.pointerType,rahmen:e.getBoundingClientRect(),px:n.clientX,py:n.clientY};SS(a(r))&&(e.setPointerCapture(n.pointerId),i=r,t({art:`aufsetzen`,ort:a(i)}))},r),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==i?.finger)return;let t=e.getCoalescedEvents?.()??[];for(let n of t.length>0?t:[e])o(i,n)},r),e.addEventListener(`pointerup`,e=>{e.pointerId===i?.finger&&(o(i,e),s(`absetzen`))},r);for(let t of[`pointercancel`,`lostpointercapture`])e.addEventListener(t,({pointerId:e})=>e===i?.finger&&c(),r);e.addEventListener(`webglcontextlost`,c,r);for(let e of[`blur`,`pagehide`,`resize`])window.addEventListener(e,c,r);return document.addEventListener(`visibilitychange`,()=>document.hidden&&c(),r),e.addEventListener(`contextmenu`,e=>e.preventDefault(),r),()=>n.abort()},uw=`tuer`,dw={halbeBreite:20,hoehe:56,schwarz:-8,hell:24,farbeAb:.35},fw=ew.farben.nacht,pw=ew.farben[`holz-hell`],mw=e=>e.toFixed(2),hw=class extends Sc{tuer={value:new ir};constructor(){super({name:`voxel`,vertexColors:!0})}onBeforeRender(e,t){let n=t.getObjectByName(uw);n?this.tuer.value.copy(n.matrixWorld):this.tuer.value.elements.fill(0)}onBeforeCompile(e){e.uniforms.tuer=this.tuer,e.uniforms.dunkelfarbe={value:new K(fw.farbe)},e.uniforms.umrissfarbe={value:new K(pw.farbe)},e.vertexShader=`attribute vec4 eigen;
varying vec4 vEigen;
uniform mat4 tuer;
varying float vHell;
centroid varying vec3 vZurTuer;
${e.vertexShader}`.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        vEigen = eigen;
        vec3 gewoelbt = objectNormal + vec3(position.x, 0.0, position.z) * eigen.w;
        objectNormal = normalize(gewoelbt);`).replace(`#include <normal_vertex>`,`#include <normal_vertex>
vNormal = transformedNormal * length(gewoelbt);`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vZurTuer = (modelMatrix * vec4(position, 1.0)).xyz - tuer[3].xyz;
        // Die Tür selbst bleibt, wie sie ist: An ihr richtet sich alles andere aus. Als Tür gilt nur, was genau
        // wie sie steht, also am selben Ort, gleich gedreht und gleich groß. Nah bei ihr zu stehen reicht nicht.
        vHell = tuer[3].w > 0.5 && modelMatrix != tuer
          ? smoothstep(${mw(dw.schwarz)}, ${mw(dw.hell)}, modelMatrix[3].z - tuer[3].z)
          : 1.0;`),e.fragmentShader=`varying vec4 vEigen;
uniform vec3 dunkelfarbe;
uniform vec3 umrissfarbe;
varying float vHell;
centroid varying vec3 vZurTuer;
${e.fragmentShader}`.replace(`#include <color_fragment>`,`#include <color_fragment>
        float dunkel = abs(vZurTuer.x) < ${mw(dw.halbeBreite-.1)}
          && vZurTuer.y > -1.0 && vZurTuer.y < ${mw(dw.hoehe-.1)} ? 1.0 - vHell : 0.0;
        float eigenfarbe = dunkel > 0.0 ? smoothstep(${mw(dw.farbeAb)}, 1.0, vHell) : 1.0;
        diffuseColor.rgb = mix(dunkelfarbe, mix(umrissfarbe, diffuseColor.rgb, eigenfarbe), 1.0 - dunkel);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(${mw(fw.rauheit)}, vEigen.x, eigenfarbe);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = mix(${mw(fw.metall)}, vEigen.y, eigenfarbe);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        if (dunkel > 0.0) normal = normalize(mix(viewMatrix[2].xyz, normal, eigenfarbe));`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * vEigen.z * eigenfarbe;`)}};function gw(){return new hw}var _w=class extends hi{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new dc;e.deleteAttribute(`uv`);let t=new Sc({side:1}),n=new Sc,r=new ou(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new gs(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new ec(e,n,6),o=new oi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new gs(e,vw(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new gs(e,vw(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new gs(e,vw(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new gs(e,vw(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new gs(e,vw(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new gs(e,vw(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function vw(e){return new Cc({color:0,emissive:0xffffff,emissiveIntensity:e})}var yw={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},bw=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},xw=new su(-1,1,1,-1,0,1),Sw=new class extends po{constructor(){super(),this.setAttribute(`position`,new Ta([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Ta([0,2,0,0,2,0],2))}},Cw=class{constructor(e){this._mesh=new gs(Sw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,xw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ww=class extends bw{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bc?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_c.clone(e.uniforms),this.material=new bc({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Cw(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Tw=class extends bw{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Ew=class extends bw{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},eT=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new tr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ww(yw),this.copyPass.material.blending=0,this.timer=new hu}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Tw!==void 0&&(r instanceof Tw?n=!0:r instanceof Ew&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},tT={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},nT=class extends bw{constructor(){super(),this.isOutputPass=!0,this.uniforms=_c.clone(tT.uniforms),this.material=new xc({name:tT.name,uniforms:this.uniforms,vertexShader:tT.vertexShader,fragmentShader:tT.fragmentShader}),this._fsQuad=new Cw(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},G.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},rT=class extends bw{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new K}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},iT={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},aT=class e extends bw{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tr(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new tr(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new tr(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=iT;this.highPassUniforms=_c.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bc({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_c.clone(yw.uniforms),this.blendMaterial=new bc({uniforms:this.copyUniforms,vertexShader:yw.vertexShader,fragmentShader:yw.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new To,this._fsQuad=new Cw(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new bc({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new bc({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};aT.BlurDirectionX=new H(1,0),aT.BlurDirectionY=new H(0,1);var oT={staerke:.28,radius:.55,schwelle:1.1},sT=class e extends gs{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new K(8355711):new K(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new _o,d=new U,f=new U,p=new U,m=new ir,h=new U(0,0,-1),_=new En,v=new U,y=new U,b=new En,x=new ir,S=new tr(a,o,{samples:l,type:g}),C=new bc({name:c.name===void 0?`unspecified`:c.name,uniforms:_c.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),v.subVectors(f,p),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),y.subVectors(f,h),y.reflect(d).negate(),y.add(f),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(i.projectionMatrix),x.multiply(i.matrixWorldInverse),x.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),_.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(b.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],b.z=-n.far,b.w=1):(b.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],b.z=-1,b.w=(1+a.elements[10])/a.elements[14]),_.multiplyScalar(2/_.dot(b)),a.elements[2]=_.x,a.elements[6]=_.y,i.isOrthographicCamera?(a.elements[10]=_.z-s,a.elements[14]=_.w-1):(a.elements[10]=_.z+1-s,a.elements[14]=_.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(S),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let g=n.viewport;g!==void 0&&e.state.viewport(g),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=()=>{super.dispose(),S.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};sT.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var cT=.05,lT={name:`Lackschicht`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},staerke:{value:1},tief:{value:0}},vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vSpiegel;
    varying vec3 vWelt;
    varying vec2 vLage;
    void main() {
      vSpiegel = textureMatrix * vec4(position, 1.0);
      vWelt = (modelMatrix * vec4(position, 1.0)).xyz;
      // Links nach rechts und hinten (0) nach vorn (1).
      vLage = vec2(uv.x, 1.0 - uv.y);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float staerke;
    uniform float tief;
    varying vec4 vSpiegel;
    varying vec3 vWelt;
    varying vec2 vLage;
    // Radius der Weichzeichnung im Spiegelbild, als Anteil der Bildbreite und -höhe.
    const vec2 WEICH = vec2(0.008, 0.0045);
    // Lichtbahn: so viele Proben aus dieser Verkleinerungsstufe des Spiegelbilds. Der Abstand ist genau
    // ein Bildpunkt dieser Stufe (16 von 1024 Zeilen), sonst wird die Bahn streifig.
    const int PROBEN = 14;
    const float STUFE = 4.0;
    const float SCHRITT = 16.0 / 1024.0;
    // Erst was heller ist als eine beleuchtete Fläche, wirft eine Bahn und einen Schimmer.
    const float HELL = 0.75;
    // Größte Helligkeit, die das Spiegelbild zeigt. Kappt einzelne grelle Glanzpunkte, Laternen bleiben darunter.
    const float HOECHSTENS = 1.0;
    const vec3 LAMPE = vec3(1.0, 0.48, 0.16);

    vec3 gekappt(vec3 farbe) {
      return farbe * min(1.0, HOECHSTENS / max(dot(farbe, vec3(0.2126, 0.7152, 0.0722)), 0.001));
    }

    /** Der Teil eines warmen Lichts über der Schwelle, im selben Farbton. Weißlicher Glanz zählt nicht. */
    vec3 ueber(vec3 farbe, float schwelle) {
      farbe = gekappt(farbe);
      float hell = max(farbe.r, max(farbe.g, farbe.b));
      float warm = smoothstep(0.55, 0.85, 1.0 - farbe.b / max(farbe.r, 0.001));
      return farbe * warm * (max(hell - schwelle, 0.0) / max(hell, 0.001));
    }

    float fleck(vec2 mitte, vec2 radius) {
      vec2 weg = (vLage - mitte) / radius;
      return exp(-dot(weg, weg));
    }

    void main() {
      vec2 ort = vSpiegel.xy / vSpiegel.w;
      vec2 weich = WEICH * mix(1.0, 0.8 + 1.6 * vLage.y, tief);
      // Vorn aus vorgeweichten Stufen lesen, sonst werden aus dem größeren Radius Doppelbilder.
      float stufe = tief * 2.0 * vLage.y;
      vec3 bild = textureLod(tDiffuse, ort, stufe).rgb * 2.0;
      for (int i = 0; i < 8; i++) {
        float winkel = float(i) * 0.7853982;
        float weite = mod(float(i), 2.0) < 0.5 ? 1.0 : 0.55;
        bild += textureLod(tDiffuse, ort + vec2(cos(winkel), sin(winkel)) * weich * weite, stufe).rgb;
      }
      bild /= 10.0;
      float steil = clamp(normalize(cameraPosition - vWelt).y, 0.0, 1.0);
      float anteil = staerke * mix(0.35, 1.0, pow(1.0 - steil, 3.0));

      if (tief > 0.5) {
        bild = gekappt(bild);
        // Unter der Holzleiste erst dunkel, damit dort nichts hart ansetzt, dann klar und nach vorn schwächer.
        anteil = staerke * mix(0.62, 0.36, smoothstep(0.15, 0.8, vLage.y)) * mix(0.45, 1.0, smoothstep(0.0, 0.14, vLage.y));
        // Was leuchtet, zieht der Lack zum Spieler hin in die Länge und lässt es schimmern.
        vec3 bahn = vec3(0.0);
        for (int i = 1; i <= PROBEN; i++) {
          float nah = 1.0 - float(i) / float(PROBEN + 1);
          bahn += ueber(textureLod(tDiffuse, ort + vec2(0.0, float(i) * SCHRITT), STUFE).rgb, HELL) * nah * nah;
        }
        vec3 glanz = bahn * 0.045;
        glanz += ueber(textureLod(tDiffuse, ort, STUFE + 0.3).rgb, 0.45) * 0.26;
        glanz += ueber(textureLod(tDiffuse, ort, STUFE + 1.5).rgb, 0.3) * 0.2;
        // Lampen über dem Platz des Kochs, nur als Widerschein und abseits der Mitte.
        glanz += LAMPE * 0.042 * fleck(vec2(0.07, 0.74), vec2(0.22, 0.16));
        glanz += LAMPE * 0.028 * fleck(vec2(0.93, 0.89), vec2(0.28, 0.11));
        // Ein schmaler Glanzstreifen quer über den freien Lack.
        float quer = (vLage.y - 0.8 + 0.16 * (vLage.x - 0.5)) / 0.035;
        glanz += LAMPE * 0.015 * exp(-quer * quer) * (1.0 - 0.6 * vLage.x);
        bild += glanz * staerke / max(anteil, 0.001);
      }
      gl_FragColor = vec4(bild, anteil);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`},uT=class extends sT{updateMatrixWorld(e){super.updateMatrixWorld(e),this.position.y<0&&(this.matrixWorld.elements[13]=cT)}};function dT(e,t,n){let r=new uT(new fc(e,t),{textureWidth:512,textureHeight:1024,clipBias:.003,multisample:4,shader:lT}),i=r.material;i.transparent=!0,i.depthWrite=!1,i.uniforms.staerke.value=n,r.rotation.x=-Math.PI/2;let a=r.onBeforeRender;return r.onBeforeRender=(...e)=>{let n=r.position.y<0;i.uniforms.tief.value=+!!n;let o=r.getRenderTarget();n&&!o.texture.generateMipmaps&&(o.texture.generateMipmaps=!0,o.texture.minFilter=c,o.dispose());let s=n?function(e,t,n){let r=[],i=new ra;return e.traverse(e=>{if(!(e instanceof gs)||e instanceof sT)return;let a=e.name.startsWith(`gast-`)?Math.min(12,n):n*Math.min(1,(t-i.setFromObject(e).max.z)/20);a<=0||(r.push([e,e.position.y]),e.position.y+=a)}),()=>{for(let[e,t]of r)e.position.y=t,e.updateMatrixWorld()}}(e[1],r.position.z-t/2,-2*r.position.y):void 0;a.apply(r,e),s?.()},r}var fT=`nacht`,pT={strich:.9,saum:.7},mT={strich:.6,saum:.75},hT={fuehrung:10,hand:20},gT=(e,t)=>e*1e6+t;function _T(e){let t=new Map;return(n,r)=>{let i=t.get(gT(n,r));return i===void 0&&t.set(gT(n,r),i=e(n,r)),i}}function vT(e,t,n,r,i,a){let o={strich:[...new K(ew.farben[`porzellan-rand`].farbe).toArray(),i.strich],saum:[...new K(ew.farben[fT].farbe).toArray(),i.saum]},s=[],c=[],l=[],u=Math.ceil(n/.5),d=Math.ceil(r/.5);for(let e=-d;e<d;e++){let n=Array.from({length:2*u},(n,r)=>t((r-u+.5)*.5,(e+.5)*.5));for(let t=-u;t<u;){let r=n[t+u],i=t+1;for(;i<u&&n[i+u]===r;)i++;if(r){let n=s.length/3,[a,u,d,f]=[t*.5,i*.5,e*.5,(e+1)*.5];s.push(a,0,d,a,0,f,u,0,f,u,0,d);for(let e=0;e<4;e++)c.push(...o[r]);l.push(n,n+1,n+2,n,n+2,n+3)}t=i}}let f=new po;f.setAttribute(`position`,new Ta(s,3)),f.setAttribute(`color`,new Ta(c,4)),f.setIndex(l);let p=new gs(f,new To({vertexColors:!0,transparent:!0,depthWrite:!1}));return p.name=e,p.renderOrder=a,p}function yT(e){let t=_T(e),n=[-.5,0,.5];return(e,r)=>t(e,r)?`strich`:n.some(i=>n.some(n=>t(e+i,r+n)))?`saum`:null}var bT={breite:8,hoehe:10,strich:1.25,kern:1.25};function xT({schichten:e,voxel:t}){let[n,r]=[e[0][0].length,e[0].length];return(i,a)=>{let o=Math.floor(i/t+n/2),s=Math.floor(a/t+r/2);return e.some(e=>(e[s]?.[o]??`.`)!==`.`)}}function ST({schichten:e,voxel:t}){let[n,r]=[e[0][0].length,e[0].length],[i,a,o]=[0,0,0];for(let s of e)s.forEach((e,s)=>{for(let c=0;c<n;c++)e[c]!==`.`&&(i=Math.min(i,(c-n/2)*t),a=Math.max(a,(c+1-n/2)*t),o=Math.max(o,Math.abs(s-r/2)*t,Math.abs(s+1-r/2)*t))});return{x:Math.max(-i,a),z:o,links:i,rechts:a}}function CT(e,t){let n=e.map(xT),r=e.map(ST),i=Math.max(...r.map(e=>e.rechts))-Math.min(...r.map(e=>e.links)),a=t===void 0?1:t/i,o=_T((e,t)=>n.some(n=>n(e/a,t/a))),s=Array.from({length:5},(e,t)=>t*.5-1),c=(e,t)=>!o(e,t)&&s.some(n=>s.some(r=>Math.hypot(n,r)<=1&&o(e+n,t+r))),l=e=>Math.max(...r.map(t=>t[e]))*a+1+1;return vT(`zielumriss`,yT(c),l(`x`),l(`z`),pT,hT.fuehrung)}var wT=e=>e*e*(3-2*e),TT=(e,t,n)=>e+(t-e)*n;function ET(e,t){let n=[e[0],(e[1]+t[1])/2,t[2]];return{ort:r=>{let i=i=>TT(TT(e[i],n[i],r),TT(n[i],t[i],r),r);return[i(0),i(1),i(2)]},drehung:r=>{let i=TT(n[0]-e[0],t[0]-n[0],r),a=TT(n[2]-e[2],t[2]-n[2],r),o=Math.hypot(i,a);return o>0?15*i/o:0}}}var eE=({ort:e,drehung:t})=>({sichtbar:!0,ort:e,drehung:t,streckung:1});function tE(e,t,n){let{eingang:r}=e;return e.plaetze.slice(0,t.hocker.length).map((e,i)=>n===void 0||!r?eE(e):function(e,t,n,r){if(r<0)return{sichtbar:!1,ort:e,drehung:0,streckung:1};let{absprung:i}=t;return!i||r>=n.hereinkommen+n.hinsetzen?eE(t):r<n.hereinkommen?function(e,t,n,r){let i=Math.round(n.hereinkommen/n.schritt),a=r/n.hereinkommen*i,o=a-Math.floor(a),{ort:s,drehung:c}=ET(e,t),l=function(e,t){let n=[0],r=e(0);for(let t=1;t<=64;t++){let i=e(t/64);n.push(n[t-1]+Math.hypot(i[0]-r[0],i[2]-r[2])),r=i}let i=t*n[64],a=n.findIndex((e,t)=>t>0&&e>=i),o=n[a]-n[a-1];return(a-1+(o>0?(i-n[a-1])/o:0))/64}(s,(Math.floor(a)+wT(o))/i),[u,d,f]=s(l);return{sichtbar:!0,ort:[u,d+4*Math.sin(Math.PI*o),f],drehung:c(l),streckung:1-.08*Math.cos(2*Math.PI*o)}}(e,i,n,r):function(e,t,n,r){if(r>=.6){let e=(r-.6)/.4;return{sichtbar:!0,ort:n.ort,drehung:n.drehung,streckung:1-.1*Math.sin(Math.PI*e)}}let i=r/.6,[a,o,s]=t,[c,l,u]=n.ort,d=l-o,f=Math.max(d,0)+12,p=2*(f+Math.sqrt(f*(f-d)));return{sichtbar:!0,ort:[TT(a,c,i),o+p*i-(p-d)*i*i,TT(s,u,i)],drehung:TT(ET(e,t).drehung(1),n.drehung,wT(i)),streckung:i<.5?1-.08*Math.cos(2*Math.PI*i):1+.08*Math.sin(Math.PI*i)**2}}(e,i,t,(r-n.hereinkommen)/n.hinsetzen)}(r,e,t,n-t.ersterGastNach-i*t.eingangAbstand))}var nE=.6;function rE(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}var iE=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],aE=(e,t)=>e*(50+nE*t),oE=`am-finger`,sE=(e,t,n=e)=>({name:e,ort:t,teile:[{id:e,modell:n,versatz:[0,0]}]}),cE=({rezepte:e},t)=>e.find(e=>e.id===t);function lE(e,t){let{durchgang:n}=e;if(!n)return null;let r=cE(t,n.rezept);return{rezept:r,handgriff:r.handgriffe[n.handgriffe.length]}}function uE(e,t,n=null,r=()=>!0){let{ablauf:i,vorDemChef:a}=t.balancing,{teller:o}=a,s=yC(e);if(s===`tellerHinaus`){let t=[aE(-1,o.durchmesser),o.ruheplatz[1]],n=iE(o.ruheplatz,t,rE(e.ablauf.seit/i.tellerHinaus));return[{...sE(o.modell,n),nachUhr:!0}]}let c=e.durchgang??e.vorDemChef;if(!c)return[];let l=cE(t,c.rezept),u=e=>l.handgriffe.findIndex(t=>t.id===e),d=(e,t)=>{let n=l.werkstuecke[e];return n?{name:e,ort:t,teile:n.map(({modell:e,fassungNach:t,versatzNach:n})=>({id:e,modell:t?`${e}-${c.handgriffe[u(t)].note}`:e,versatz:n?c.handgriffe[u(n)].versatz:[0,0]}))}:sE(e,t)};if(e.durchgang){let{handgriffe:t,zwischenstand:i}=e.durchgang,a=l.handgriffe[t.length],o=a.aufbau.map(({modell:e,ort:t,von:n})=>({...d(e,t),von:n}));if(a.geste===`kreisen`){let e=i?.geste===`kreisen`?i:{winkel:0,drehung:0},t=a.stufen.findLast(({ab:t,modell:n})=>t<=e.winkel&&r(n))??a.stufen[0],n={id:a.wird,modell:t.modell,versatz:[0,0],drehung:e.drehung};o.push({name:a.wird,ort:a.mitte,teile:[n],von:a.von})}if(a.geste===`ablegen`){let e=n?.was===`gegenstand`&&s===`handgriff`?n.ort:null,t=i?.geste===`ablegen`?i.ort:a.start,r=d(a.gegenstand,e??t);o.push({...r,von:void 0,...e&&{schwebt:!0}})}return o}let f=l.handgriffe.at(-1),p=s===`zumRuheplatz`?rE(e.ablauf.seit/i.tellerGleitet):+(s===`bereit`),[m,h]=iE(f.ziel,o.ruheplatz,p),[g,_]=c.handgriffe.at(-1).versatz,v=s===`zumRuheplatz`,y={...sE(o.modell,[m,h]),nachUhr:v},b={...d(f.gegenstand,[m+g,h+_]),nachUhr:v};if(s!==`bereit`)return[y,b];if(n?.was!==`fertiges`)return[y,{...b,teile:b.teile.map(e=>({...e,aus:oE}))}];let{modell:x,breite:S}=l.ergibt,C=[{id:oE,modell:x,versatz:[0,0],aus:b.teile[0].id}];return[y,{name:oE,ort:n.ort,teile:C,breite:S,schwebt:!0}]}var dE=new td;function fE(e,t,n){let[r,i]=cw(t,{breite:e.aspect,hoehe:1});e.updateMatrixWorld(),dE.setFromCamera(new H(2*r/e.aspect-1,1-2*i),e);let{origin:a,direction:o}=dE.ray;return dE.ray.at((n-a.y)/o.y,new U)}function pE(e,t){let n=(e.position.y-t)/e.position.y;return[n,1,n*(-e.position.dot(e.getWorldDirection(new U))/e.position.y)]}var mE=new td,hE=new U(0,-1,0);function gE(e,t){e.updateMatrixWorld(!0);let n=new ra().setFromObject(e),{x:r,z:i}=n.getCenter(new U);mE.set(new U(r,1e3,i),hE);let a=0;for(let e of t){let t=mE.intersectObject(e)[0];if(t){a=Math.max(a,t.point.y);continue}let{min:r,max:i}=new ra().setFromObject(e);r.x<n.max.x&&i.x>n.min.x&&r.z<n.max.z&&i.z>n.min.z&&(a=Math.max(a,i.y))}return a}function _E(e,t){let n=ln.degToRad(9)*Math.sin(2*Math.PI*t),r=e[0],i=r.position.clone();r.geometry.computeBoundingBox();let{min:a,max:o}=r.geometry.boundingBox,s=((o.x-a.x)*r.scale.x*Math.abs(Math.cos(r.rotation.y))+(o.z-a.z)*r.scale.z*Math.abs(Math.sin(r.rotation.y)))/2*Math.abs(Math.sin(n));for(let t of e)t.position.sub(i).applyAxisAngle(new U(0,0,1),n).add(i),t.position.y+=s,t.rotation.order=`ZYX`,t.rotation.z=n}function vE(e,t,n,{ort:r,breite:i,fuss:a}){e.position.set(0,0,0),e.scale.set(1,1,1),e.updateMatrixWorld(!0);let o=new ra().setFromObject(e),s=i===void 0?1:i/(o.max.x-o.min.x),c=o.max.y*s,l=n=>{let i=n+c,{x:a,z:o}=fE(t,r,i),[l,u,d]=pE(t,i);e.position.set(a,n,o),e.scale.set(l*s,u*s,d*s)},u=a??0;for(let t=0;a===void 0&&t<2;t++)l(u),u=gE(e,n);l(u),e.updateMatrixWorld(!0)}function yE(e,{balancing:t}){let{ablage:n,ablauf:r}=t,i=[aE(1,n.breite),n.ort[1]];switch(yC(e)){case`handgriff`:case`blueten`:return null;case`uebergang`:return e.durchgang.handgriffe.length>0?null:iE(n.ort,i,rE(e.ablauf.seit/r.uebergang));case`zumRuheplatz`:return iE(i,n.ort,rE(e.ablauf.seit/r.tellerGleitet));default:return n.ort}}var bE=({seit:e,dauer:t})=>e>0&&e<t?Math.sin(Math.PI*e/t):0,xE=(e,t,n)=>{let r=rE(n);return{ort:e.ort.clone().lerp(t.ort,r),groesse:e.groesse.clone().lerp(t.groesse,r),drehung:ln.lerp(e.drehung,t.drehung,r)}},SE=(e,t)=>({...e,ort:e.ort.clone().add(t)});function CE({rezepte:e,balancing:t}){return t.vorDemChef.knoepfe.map(({rezept:t})=>e.find(({id:e})=>e===t)).flatMap(e=>e.handgriffe.flatMap(t=>t.geste===`kreisen`?[{art:`ellipse`,breite:t.breite,hoehe:t.hoehe}]:t.geste===`tippen`?t.markierungen.map((e,t)=>({art:`markierung`,nummer:t})):t.geste===`ablegen`?(e.werkstuecke[t.gegenstand]??[{modell:t.gegenstand,fassungNach:void 0}]).reduce((e,{modell:t,fassungNach:n})=>e.flatMap(e=>(n?rC.options.map(e=>`${t}-${e}`):[t]).map(t=>[...e,t])),[[]]).map(e=>({art:`umriss`,modelle:e})):[]))}var wE=e=>e.art===`ellipse`?`ellipse ${e.breite} ${e.hoehe}`:e.art===`umriss`?`umriss ${e.modelle.join(` `)}`:`markierung ${e.nummer}`,TE={aufsetzen:.35,fahren:.9,ausblenden:.35,pause:.25},EE={hin:.35,druecken:.2,zurueck:.45,hub:5},eD=[`teilschritt`,`federt`,`ablageWippt`],tD={breite:20,hoehe:10,tiefe:20},nD={anzahl:5,kante:2,hell:1.6,weg:8,hoehe:6},rD={breite:.18,achse:[1,.45],hell:.7},iD=e=>new K(ew.farben[e].farbe);function aD({vorDemChef:e,ablauf:t},{balancing:n}){if(t?.art!==`blueten`||!e)return!1;let r=n.qualitaetsstufen.at(-1);return e.stufe===r.id&&t.seit>=e.blueten*n.ablauf.bluetenAbstand-1e-6}function oD(e,t,n){let r=(e.durchgang??e.vorDemChef)?.rezept,i=t.rezepte.find(e=>e.id===r),a=i?.handgriffe.find(e=>e.id===n);if(!i||!a)return null;if(a.geste===`kreisen`)return a.wird;let o=a.geste===`ablegen`?a.gegenstand:a.aufbau[0].modell;return i.werkstuecke[o]?.at(-1).modell??o}var sD={vertexShader:`
    varying vec3 vWelt;
    void main() {
      vWelt = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform vec3 farbe;
    uniform vec2 achse;
    uniform float mitte;
    uniform float halb;
    varying vec3 vWelt;
    void main() {
      float anteil = 1.0 - smoothstep(0.0, halb, abs(dot(vWelt.xz, achse) - mitte));
      if (anteil <= 0.0) discard;
      gl_FragColor = vec4(farbe * anteil, 1.0);
    }`},cD=e=>new ra().setFromObject(e).max.y;function lD({rezepte:e,balancing:t}){let{knoepfe:n,teller:r}=t.vorDemChef,i=new Map,a=e=>{let t=new Map;for(let n of e.flat())t.set(n,(t.get(n)??0)+1);for(let[e,n]of t)i.set(e,Math.max(n,i.get(e)??0))};for(let{rezept:t}of n){let n=e.find(e=>e.id===t),i=e=>n.werkstuecke[e]?.map(({modell:e,fassungNach:t})=>t?rC.options.map(t=>`${e}-${t}`):[e])??[[e]];for(let e of n.handgriffe)a([...e.aufbau.flatMap(({modell:e})=>i(e)),...e.geste===`kreisen`?[e.stufen.map(({modell:e})=>e)]:[],...e.geste===`ablegen`?i(e.gegenstand):[]]),e.geste===`ablegen`&&a([[r.modell],...i(e.gegenstand)]);a([[r.modell],[n.ergibt.modell]])}return i}function uD({balancing:e},t){return{version:1,zufall:t,tellerzaehler:0,zuletztServiert:null,plaetze:e.gaeste.hocker.map(()=>({zustand:`leer`,gastIn:null})),durchgang:null,vorDemChef:null,ablauf:null,ablage:[],bekannteRezepte:[],kenntAblage:!1}}function dD([e,t],{ort:n,breite:r,hoehe:i}){return Math.abs(e-n[0])<=r/2&&Math.abs(t-n[1])<=i/2}function fD({vorDemChef:e,ablage:t},{plaetze:n}){let{rezept:r,stuecke:i}=e,a=n.find(e=>e.rezept===r),o=t.filter(e=>e.rezept===r).length;return Math.min(i,a.stuecke.length-o)}function pD(e,{vorDemChef:t},{ablauf:n}){switch(e){case`uebergang`:return n.uebergang;case`blueten`:return t.blueten*n.bluetenAbstand+n.bluetenStehen;case`zumRuheplatz`:return n.tellerGleitet;case`tellerHinaus`:return n.tellerHinaus}}var mD={uebergang:null,blueten:{art:`zumRuheplatz`,seit:0},zumRuheplatz:null,tellerHinaus:null};function hD([e,t],[n,r]){return Math.hypot(n-e,r-t)}function gD(e,[t,n],[r,i]){let[a,o]=[r-t,i-n],s=a*a+o*o,c=s?Math.max(0,Math.min(1,((e[0]-t)*a+(e[1]-n)*o)/s)):0;return hD(e,[t+c*a,n+c*o])}function _D([e,t]){let[n,r]=[xS.breite/2,xS.hoehe/2];return[Math.max(-n,Math.min(n,e)),Math.max(-r,Math.min(r,t))]}function vD([e,t],n){let r=Math.hypot(e,t);return!r||!n?[0,0]:[e/r*n+0,t/r*n+0]}function yD(e,t,n){return hD(e,t)<=n}function bD([e,t],n){return[e,t+n]}function xD(e,t,{mitte:n,breite:r,hoehe:i},a){let o=hD(e,t);if(!o||!SS(e)||!SS(t)||gD(n,e,t)<a.kreisenToteZone)return null;let[s,c,l,u]=[e[0]-n[0],e[1]-n[1],t[0]-n[0],t[1]-n[1]],d=(e,t)=>{let n=Math.hypot(e,t),o=n/Math.hypot(e/(r/2),t/(i/2));return Math.min(Math.abs(n-o),a.kreisenHoechstabstand)};return{grad:Math.atan2(s*u-c*l,s*l+c*u)*180/Math.PI,strecke:o,abstand:(d(s,c)+d(l,u))/2}}function SD(e,t){return e<=t.sauber?`sauber`:e<=t.ordentlich?`ordentlich`:`eigenwillig`}var CD=(e,t,n)=>{let{rezepte:r,balancing:i}=e,{gesten:a,grenzwerte:o,versatz:s}=i,c=t??uD(e,n),l=null,u=null,d=null,f=e=>r.find(t=>t.id===e);function p(){let{durchgang:e}=c;if(yC(c)!==`handgriff`||!e)return null;let t=f(e.rezept);return{durchgang:e,rezept:t,handgriff:t.handgriffe[e.handgriffe.length]}}function m(e){c={...c,durchgang:{...c.durchgang,zwischenstand:e}}}function h(e,t,n=[0,0]){let{durchgang:r,rezept:a,handgriff:o}=p(),s=[...r.handgriffe,{von:`spieler`,note:t,versatz:n}],l=[{art:`handgriffFertig`,handgriff:o.id,note:t,abweichung:e,dauer:r.seit}];if(u=null,d=null,s.length<a.handgriffe.length)return c={...c,durchgang:{...r,handgriffe:s,zwischenstand:null,seit:0},ablauf:{art:`uebergang`,seit:0}},l;let f=function(e,t,n){let r=t.map(({note:e})=>n.noten[e].punkte);return{rezept:e.id,stuecke:e.ergibt.stuecke,handgriffe:t,...function(e,t){let n=Math.round(e.reduce((e,t)=>e+t,0)/e.length),r=t.findLast(({ab:e})=>e<=n);return{qualitaet:n,stufe:r.id,blueten:r.blueten}}(r,n.qualitaetsstufen)}}(a,s,i),{qualitaet:m,stufe:h,blueten:g}=f,_=c.bekannteRezepte;return c={...c,durchgang:null,vorDemChef:f,ablauf:{art:`blueten`,seit:0},bekannteRezepte:_.includes(a.id)?_:[..._,a.id]},[...l,{art:`durchgangFertig`,rezept:a.id,qualitaet:m,stufe:h,blueten:g}]}function g(e,t){let n=c.durchgang.zwischenstand,r=n?.geste===`tippen`?n.abstaende:e.markierungen.map(()=>null),i=function(e,t,n,r){let i=t.map((t,r)=>({nummer:r,abstand:hD(e,t),offen:(n[r]??null)===null,x:t[0]})).filter(e=>e.abstand<=r).sort((e,t)=>e.abstand-t.abstand||Number(t.offen)-Number(e.offen)||e.x-t.x)[0];return i?{nummer:i.nummer,abstand:i.abstand,offen:i.offen}:null}(t,e.markierungen,r,a.tippenRadius);if(!i)return[];if(!i.offen)return[{art:`federt`,nummer:i.nummer}];let l=r.map((e,t)=>t===i.nummer?i.abstand:e);m({geste:`tippen`,abstaende:l});let u=l.filter(e=>e!==null);e.rueckt&&function(e,t){let{durchgang:n,rezept:r}=p(),i=r.handgriffe.findIndex(t=>t.id===e),a=r.handgriffe[i],o=n.handgriffe.map((e,n)=>{if(n!==i||e.note===`sauber`)return e;let r=s[a.versatz][e.note]*Math.max(0,1-t*s.jeTipp);return{...e,versatz:vD(e.versatz,r)}});c={...c,durchgang:{...n,handgriffe:o}}}(e.rueckt,u.length);let d={art:`teilschritt`,nummer:i.nummer};if(u.length<l.length)return[d];let f=u.reduce((e,t)=>e+t,0)/u.length;return[d,...h(f,SD(f,o.tippen))]}function _(){l=null,u=null,d=null}function v(e){_(),l=e;let t=p();if(!t)return function(e){let t=yC(c),{teller:n}=i.vorDemChef;if(t===`bereit`&&yD(e,n.ruheplatz,n.durchmesser/2)){let t=fD(c,i.ablage);return u={geste:`fertiges`,aufsetzOrt:e},d={was:`fertiges`,ort:bD(e,a.ablegenSchwebehoehe),ziel:t?{art:`ablage`,stuecke:t}:null},[]}let r=t===`frei`||t===`bereit`||t===`tellerHinaus`,[o]=c.ablage;return!r||!o||!dD(e,i.ablage)?[]:[{art:`ablageWippt`,rezept:o.rezept}]}(e);let{durchgang:n,handgriff:r}=t;switch(r.geste){case`kreisen`:return u={geste:`kreisen`,zuletzt:e},[];case`ablegen`:return yD(e,n.zwischenstand?.geste===`ablegen`?n.zwischenstand.ort:r.start,a.ablegenGreifradius)&&(u={geste:`ablegen`,aufsetzOrt:e},d={was:`gegenstand`,ort:bD(e,a.ablegenSchwebehoehe)}),[];case`tippen`:return g(r,e);default:return[]}}function y(e){if(!l)return[];if(l=e,u?.geste===`kreisen`){let t=u.zuletzt;return u={geste:`kreisen`,zuletzt:e},function(e,t,n){let r=xD(t,n,e,a);if(!r)return[];let i=c.durchgang.zwischenstand,s=i?.geste===`kreisen`?i:{winkel:0,drehung:0,abstandssumme:0,strecke:0},l=e.runden*360,u=s.winkel+Math.abs(r.grad),d=s.abstandssumme+r.abstand*r.strecke,f=s.strecke+r.strecke;if(u>=l-1e-6){let e=d/f;return h(e,SD(e,o.kreisen))}return m({geste:`kreisen`,winkel:u,drehung:s.drehung+r.grad,abstandssumme:d,strecke:f}),[]}(p().handgriff,t,e)}return d&&={...d,ort:bD(e,a.ablegenSchwebehoehe)},[]}function b(){let e=u&&u.geste!==`kreisen`?u:null,t=e?function(e,t,n){return hD(e,t)<n.ablegenMindestweg?null:bD(t,n.ablegenSchwebehoehe)}(e.aufsetzOrt,l,a):null;return _(),t?e.geste===`fertiges`?function(e){let{ablage:t}=i;if(hD(t.ort,e)>t.fangbereich)return[];let{rezept:n}=c.vorDemChef,r=fD(c,t);return r?(c=function(e,t){let n=e.vorDemChef,{rezept:r,qualitaet:i}=n,a=n.stuecke-t;return{...e,ablage:[...e.ablage,...Array.from({length:t},()=>({rezept:r,qualitaet:i}))],kenntAblage:!0,vorDemChef:a?{...n,stuecke:a}:null,ablauf:a?null:{art:`tellerHinaus`,seit:0}}}(c,r),[{art:`abgelegt`,rezept:n,stuecke:r}]):[{art:`ablageWippt`,rezept:n}]}(t):function(e,t){let n=hD(e.ziel,t);if(n>a.ablegenZielradius)return m({geste:`ablegen`,ort:_D(t)}),[];let r=SD(n,o.ablegen);return h(n,r,vD([t[0]-e.ziel[0],t[1]-e.ziel[1]],r===`sauber`?0:s[e.versatz][r]))}(p().handgriff,t):[]}function x(e){let t=i.vorDemChef.knoepfe.some(t=>t.rezept===e);return yC(c)!==`frei`||!t||!f(e)?[]:(c={...c,durchgang:{rezept:e,handgriffe:[],zwischenstand:null,seit:0},ablauf:{art:`uebergang`,seit:0}},[{art:`durchgangBegonnen`,rezept:e}])}return{get stand(){return c},get finger(){return l},get gezogen(){return d},eingabe(e){switch(e.art){case`aufsetzen`:return v(e.ort);case`ziehen`:return y(e.ort);case`absetzen`:return b();case`abbrechen`:return _(),[];case`durchgangBeginnen`:return x(e.rezept)}},vergehen(e){return c=function(e,t,n){let r=t,i=e;for(;i.ablauf;){let{art:e}=i.ablauf,t=i.ablauf.seit+r,a=pD(e,i,n);if(t<a-1e-6)return{...i,ablauf:{art:e,seit:t}};r=Math.max(0,t-a),i={...i,ablauf:mD[e]}}let{durchgang:a}=i;return a?{...i,durchgang:{...a,seit:a.seit+r}}:i}(c,e,i),[]}}},wD=.06;function TD(e,t,n){let[r,i]=cw([e,t],n);return{links:r,oben:Math.max(i,wD*n.hoehe)}}var ED=1e-6,eO=.49,tO={oben:12,unten:8},nO={abstand:8,name:32,bluete:8},rO=[`...#.#...`,`...###...`,`##.###.##`,`####o####`,`###ooo###`,`.###o###.`,`..##.##..`,`.###.###.`,`.##...##.`];function iO(){let e=(e,t)=>{let n=document.createElementNS(`http://www.w3.org/2000/svg`,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,String(r));return n},t=e(`svg`,{class:`bluete`,viewBox:`0 0 ${rO[0].length} ${rO.length}`,"shape-rendering":`crispEdges`});return rO.forEach((n,r)=>[...n].forEach((n,i)=>{n!==`.`&&t.append(e(`rect`,{x:i,y:r,width:1,height:1,class:n===`o`?`mitte`:`blatt`}))})),t}var aO=8,oO=[`nacht`,`holz-dunkel`,`porzellan-rand`,`laterne`,`laterne-rippe`],sO=(e,t)=>{for(let t of oO){let n=ew.farben[t];if(!n)throw Error(`Farbe "${t}" fehlt in assets/palette.json`);e.style.setProperty(`--farbe-${t}`,n.farbe)}let n=function(e,t){let{knopf:n,knoepfe:r}=nw.balancing.vorDemChef,i=r.map(({rezept:n,ort:r})=>{let i=tw[`knopf.${n}`];if(!i)throw Error(`Text "knopf.${n}" fehlt in content/texte/de.json`);let a=document.createElement(`button`);a.type=`button`,a.className=`knopf`,a.textContent=i,a.hidden=!0;let o=()=>{a.hidden||(a.hidden=!0,t({art:`durchgangBeginnen`,rezept:n}))},s=null;return a.addEventListener(`pointerdown`,e=>{e.button===0&&(s={nummer:e.pointerId,x:e.clientX,y:e.clientY},a.setPointerCapture(e.pointerId))}),a.addEventListener(`pointercancel`,()=>s=null),a.addEventListener(`pointerup`,e=>{if(e.pointerId!==s?.nummer)return;let{x:t,y:n}=s;s=null;let r=Math.hypot(e.clientX-t,e.clientY-n)<=aO,i=a.getBoundingClientRect();(r||e.clientX>=i.left&&e.clientX<=i.right&&e.clientY>=i.top&&e.clientY<=i.bottom)&&o()}),a.addEventListener(`click`,e=>e.detail===0&&o()),a.addEventListener(`contextmenu`,e=>e.preventDefault()),e.append(a),{knopf:a,ort:r}});return(e,t)=>{let r=yC(e)===`frei`,a=t.breite/100;for(let{knopf:e,ort:o}of i){let[i,s]=o,c=TD(i-n.breite/2,s+n.hoehe/2,t);e.hidden=!r,e.style.left=`${c.links}px`,e.style.top=`${c.oben}px`,e.style.width=`${n.breite*a}px`,e.style.height=`${n.hoehe*a}px`}}}(e,t),r=function(e){let t=nw.balancing.qualitaetsstufen,n=new Map(t.map(({id:e})=>{let t=tw[`stufe.${e}`];if(!t)throw Error(`Text "stufe.${e}" fehlt in content/texte/de.json`);return[e,t]})),r=document.createElement(`div`);r.className=`blueten`,r.hidden=!0;let i=document.createElement(`div`);i.className=`blueten-reihe`;let a=Array.from({length:Math.max(...t.map(e=>e.blueten))},iO);i.append(...a);let o=document.createElement(`div`);return o.className=`stufenname`,r.append(i,o),e.append(r),(e,t)=>{let i=function(e){let{ablauf:t,vorDemChef:n}=e;if(!t||!n)return null;let{bluetenAbstand:r,tellerGleitet:i}=nw.balancing.ablauf;switch(yC(e)){case`blueten`:{let e=Math.min(n.blueten,Math.floor((t.seit+ED)/r));return e>0?{sichtbar:e,deckkraft:1}:null}case`zumRuheplatz`:return{sichtbar:n.blueten,deckkraft:Math.max(0,1-t.seit/i)};default:return null}}(e);r.hidden=!i;let s=e.vorDemChef;if(!i||!s)return;let c=nw.rezepte.find(e=>e.id===s.rezept)?.handgriffe.at(-1);if(!c||!(`ziel`in c))throw Error(`Rezept "${s.rezept}" endet nicht mit dem Anrichten`);let[l,u]=c.ziel,d=t.breite/100,f=nO.bluete*d+nO.abstand+nO.name,p=eO*t.hoehe,m=TD(l,u+tO.oben,t),h=p+f<=m.oben?p:Math.max(p,TD(l,u-tO.unten,t).oben);r.style.left=`${m.links}px`,r.style.top=`${h}px`,r.style.setProperty(`--pb`,`${d}px`),r.style.opacity=String(i.deckkraft),a.forEach((e,t)=>{e.style.display=t<s.blueten?``:`none`,e.style.visibility=t<i.sichtbar?``:`hidden`}),o.textContent=n.get(s.stufe)??``}}(e);return{aktualisiere({stand:t}){let i={breite:e.clientWidth,hoehe:e.clientHeight};n(t,i),r(t,i)}}},cO=document.querySelector(`#bild`),lO=document.querySelector(`#oberflaeche`),uO=function(e,t){let n=function(e){let t=TC[`../../assets/szenen/${e}.json`];if(t===void 0)throw Error(`Szene "${e}" fehlt in assets/szenen/`);return yS.parse(t)}(t),r=ew.farben[n.hintergrund];if(!r)throw Error(`Farbe "${n.hintergrund}" fehlt in assets/palette.json`);let i=function(e,t){let n=new t_({canvas:e,antialias:!1,powerPreference:`high-performance`});n.toneMapping=7,n.shadowMap.enabled=!0,n.shadowMap.type=1,n.info.autoReset=!1;let r=new hi;r.background=new K(t);let i=()=>{let e=new cf(n),t=new _w;r.environment=e.fromScene(t,.04).texture,t.dispose(),e.dispose()};i(),r.environmentIntensity=.45,e.addEventListener(`webglcontextrestored`,i);let a=new lu(`#ffe2bd`,2.2);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.normalBias=.5;let o=new lu(`#ff9d5c`,.5);r.add(a,a.target,o,o.target,new uu(`#ffd9b0`,.25));let s=new iu,c=new eT(n,new tr(1,1,{type:g,samples:4}));return c.addPass(new rT(r,s)),c.addPass(new aT(new H(1,1),oT.staerke,oT.radius,oT.schwelle)),c.addPass(new nT),{szene:r,kamera:s,setzeGroesse(e,t,r){let i=Math.min(r,2);n.setPixelRatio(i),n.setSize(e,t,!1),c.setPixelRatio(i),c.setSize(e,t),s.aspect=e/t,s.updateProjectionMatrix()},beleuchte(e,t){a.target.position.copy(e),a.position.set(e.x-t,e.y+2*t,e.z+t),o.target.position.copy(e),o.position.set(e.x+.3*t,e.y+t,e.z-t);let{camera:n}=a.shadow;n.left=n.bottom=-t*1.2,n.right=n.top=t*1.2,n.near=t*.2,n.far=t*5,n.updateProjectionMatrix()},zeichne(){n.info.reset(),c.render()},messwerte:()=>({zeichenaufrufe:n.info.render.calls,dreiecke:n.info.render.triangles})}}(e,r.farbe),a=gw(),o=function(e,t,n,r){let i=new si;i.name=e.id;for(let a of e.modelle){let e=aw(t(a.modell),n,r);e.position.set(...a.ort),e.rotation.y=ln.degToRad(a.drehung),e.scale.setScalar(a.groesse),i.add(e)}return i}(n,rw,ew,a),s=function(e,t,n){let r=tE(e,t).map((e,r)=>aw(rw(t.arten[r%t.arten.length]),ew,n)),i=n=>{tE(e,t,n).forEach(({sichtbar:e,ort:t,drehung:n,streckung:i},a)=>{let o=r[a];o.visible=e,o.position.set(...t),o.rotation.y=ln.degToRad(n);let s=1-(i-1)/2;o.scale.set(s,i,s)})};return i(),{netze:r,zeige:i}}(n,nw.balancing.gaeste,a);for(let e of s.netze)o.add(e);i.szene.add(o);for(let e of n.spiegelflaechen){let t=dT(e.breite,e.tiefe,e.staerke);t.position.set(...e.ort),i.szene.add(t)}i.kamera.position.set(...n.kamera.ort),i.kamera.fov=n.kamera.bildwinkel,i.kamera.near=1,i.kamera.far=2e3,i.kamera.lookAt(new U(...n.kamera.ziel));let c=new ra().setFromObject(o).getBoundingSphere(new no);return i.beleuchte(c.center,c.radius),Object.assign(i,{zeigeAuftritt:s.zeige})}(cO,`theke`),dO=()=>uO.setzeGroesse(window.innerWidth,window.innerHeight,window.devicePixelRatio);window.addEventListener(`resize`,dO),dO(),function(e,t){let n=document.createElement(`div`);n.className=`version`,n.textContent=`v${t}`,e.append(n)}(lO,`0.3.0`);var fO=CD(nw,null,Date.now()),pO=[],mO=e=>void pO.push(...fO.eingabe(e));lw(cO,mO);var hO=[function(e,t=rw){let n=new si;n.name=`arbeitsplatz`,e.szene.add(n);let{teller:r}=nw.balancing.vorDemChef,i=gw(),a=function(e,t,n){let r=new Map,i=new Map;function a(t){let n=r.get(t);if(n===void 0){try{n=e(t)}catch(e){console.warn(`Modell "${t}" fehlt: ${e.message}`),n=null}r.set(t,n)}return n}let o=e=>a(e)??function(e){let{breite:t,tiefe:r}=n[e]??tD,i=Array.from({length:r},()=>`p`.repeat(t));return{id:e,voxel:1,farben:{p:`stoff-creme`},schichten:Array.from({length:tD.hoehe},()=>i)}}(e);return{bauplan:o,vorhanden:e=>a(e)!==null,netz(e){let n=i.get(e);return n||i.set(e,n=aw(o(e),ew,t)),n.clone()}}}(t,i,{[r.modell]:{breite:r.durchmesser,tiefe:r.durchmesser}}),o=new Map([...lD(nw)].map(([e,t])=>[e,Array.from({length:t},()=>a.netz(e))])),s=function(e,t,n,r){let{ablage:i,vorDemChef:a,bewegung:o}=n.balancing,s=new si;s.name=`ablage`,e.add(s);let c=r.netz(i.modell);c.updateMatrixWorld(!0);function l([e,t]){let n=new U(e-i.ort[0],0,i.ort[1]-t),r=new td(new U(n.x,1e3,n.z),new U(0,-1,0));return n.setY(r.intersectObject(c)[0]?.point.y??0)}let u=new Map;function d(e,t){let a=`${e} ${t}`,o=u.get(a);if(o!==void 0)return o;let s=n.rezepte.find(t=>t.id===e),c=i.plaetze.find(t=>t.rezept===e)?.stuecke[t];if(o=null,s&&c){let{modell:e,breite:t}=s.ergibt,n=r.netz(e),{min:i,max:a}=new ra().setFromObject(n),u=l(c),d=CT([r.bauplan(e)],t);d.position.copy(u).y+=.2,o={netz:n,ort:u,faktor:t/(a.x-i.x),umriss:d}}return u.set(a,o),o}for(let{rezept:e}of a.knoepfe)(i.plaetze.find(t=>t.rezept===e)?.stuecke??[]).forEach((t,n)=>d(e,n));let f=null;return{gruppe:s,wippe(e,t,n){f&&(f.seit+=t);for(let t of e)t.art===`ablageWippt`&&(f={rezept:t.rezept,seit:0});if(f){if(f.seit>=o.federn-1e-6)f=null;else for(let{rezept:e,netz:t}of n)e===f.rezept&&_E([t],f.seit/o.federn)}},stelle(e,r){s.clear();let i=yE(e,n);if(!i)return[];s.add(c),vE(s,t,[],{ort:i});let a=new Map,o=e.ablage.flatMap(({rezept:e},t)=>{let n=a.get(e)??0;a.set(e,n+1);let r=d(e,n);if(!r)return[];let{netz:i}=r;return i.position.copy(r.ort),i.scale.setScalar(r.faktor),i.rotation.set(0,0,0),s.add(i),[{id:`ablage-${t}`,aus:oE,rezept:e,netz:i,gruppe:s}]}),l=e.vorDemChef?.rezept;if(r?.was===`fertiges`&&r.ziel&&l)for(let e=0;e<r.ziel.stuecke;e++){let t=d(l,(a.get(l)??0)+e);t&&s.add(t.umriss)}return o}}}(e.szene,e.kamera,nw,a),c=function(e,t,n,r){let i=new si;i.name=`hinweise`,e.add(i);let a=new Map;function o(e){let t=a.get(wE(e));return t||a.set(wE(e),t=new si().add(e.art===`ellipse`?function(e,t){let n=function(e,t){let n=[{x:e,z:0,weg:0}];for(let r=1;r<=720;r++){let i=2*Math.PI*r/720,[a,o]=[e*Math.cos(i),t*Math.sin(i)],s=n[r-1];n.push({x:a,z:o,weg:s.weg+Math.hypot(a-s.x,o-s.z)})}return n}(e/2,t/2),r=n.at(-1).weg;return vT(`fuehrungsellipse`,yT(function(e,t){let n=new Set,r=e=>{let n=Math.floor((e-t)/.5)-1,r=Math.ceil((e+t)/.5);return Array.from({length:r-n+1},(e,t)=>(n+t+.5)*.5)};for(let i of e)for(let e of r(i.x))for(let a of r(i.z))Math.hypot(e-i.x,a-i.z)<=t&&n.add(gT(e,a));return(e,t)=>n.has(gT(e,t))}(n.filter(({weg:e})=>(e/r*20+.21)%1<.42),.75)),e/2+1.5,t/2+1.5,pT,hT.fuehrung)}(e.breite,e.hoehe):e.art===`umriss`?CT(e.modelle.map(r)):function(){let e=(e,t,n,r)=>(e/n)**2+(t/r)**2<=1,[t,n]=[bT.breite/2,bT.hoehe/2];return vT(`markierung`,yT((r,i)=>e(r,i,t,n)&&!e(r,i,t-bT.strich,n-bT.strich)||Math.hypot(r,i)<=bT.kern),t+1,n+1,pT,hT.fuehrung)}())),t}return CE(n).forEach(o),(e,n)=>{i.clear();for(let r of e){let e=o(r),a=n+.2,{x:s,z:c}=fE(t,r.ort,a);e.position.set(s,a,c),e.scale.set(...pE(t,a)),i.add(e)}}}(e.szene,e.kamera,nw,a.bauplan),l=function(e){let{bewegung:t,ablauf:n,vorDemChef:r}=e.balancing,i=new Map,a=new Map,o=new Map,s=new Map,c=null,l=null,u=null;function d(e){return(e.durchgang??e.vorDemChef)?.handgriffe.at(-1)?.note===`sauber`?t.einrasten:t.absinken}return{bereiteVor(e,n){for(let e of i.values())e.art===`bild`&&(e.seit+=n);for(let e of a.values())e.seit+=n;u&&(u.seit+=n);let r=e.flatMap(e=>e.teile),o=r.find(e=>e.drehung!==void 0),c=r.find(e=>e.id===l?.id);l&&c&&c.modell!==l.modell&&(u={id:c.id,alt:l.modell,seit:0,dauer:t.stufenwechsel}),l=o?{id:o.id,modell:o.modell}:null,u&&u.seit>=u.dauer&&(u=null);for(let e of r)e.id===u?.id&&u.seit<u.dauer/2&&(e.modell=u.alt),e.drehung??=Math.round((s.get(e.id)??0)/180)*180},bewege(l,f,p,m,h,g,_){let v=yC(l),y={schritt:l.durchgang?.handgriffe.length??(l.vorDemChef?`fertig`:null),gezogen:f!==null},b=(e,t,n)=>({ort:e.position.clone().multiply(t.scale).add(t.position),groesse:e.scale.clone().multiply(t.scale),drehung:n}),x=m.map((e,t)=>{let n=h[t],r=e.teile.map((e,t)=>{let r=n.children[t];return{id:e.id,aus:e.aus,netz:r,gruppe:n,pose:b(r,n,e.drehung)}});return r.map(t=>({...t,unten:r[0].pose.ort,nachUhr:e.nachUhr}))}),S=g.map(({id:e,aus:t,netz:n,gruppe:r})=>{let i=b(n,r,0);return{id:e,aus:t,netz:n,gruppe:r,pose:i,unten:i.ort,nachUhr:!1}}),C=[...x.flat(),...S],w=({id:e,aus:t,pose:n,unten:r})=>{let i=o.get(e);if(i)return i;let a=t===void 0?void 0:o.get(t);if(!a)return;let s=n.ort.clone().sub(r).multiply(a.groesse).divide(n.groesse);return{ort:a.ort.clone().add(s),groesse:a.groesse,drehung:n.drehung}},T=p.some(({art:e})=>e===`teilschritt`||e===`federt`)?function(e,t){let n=lE(e,t);if(!n)return null;let{rezept:r,handgriff:i}=n,a=r.handgriffe[e.durchgang.handgriffe.length-1],o=i.geste===`tippen`?i:a?.geste===`tippen`?a:null;if(!o)return null;let s=o.aufbau[0].modell;return r.werkstuecke[s]?.at(-1).modell??s}(l,e):null;T&&a.set(T,{seit:0,dauer:t.federn});let E=e=>{for(let t of C){let n=t.nachUhr?void 0:w(t);n?i.set(t.id,{art:`bild`,von:n,dauer:e,seit:0}):i.delete(t.id)}};if(c){let n=y.schritt!==c.schritt;if(n&&v===`uebergang`){let{rezept:t}=lE(l,e),n=t.handgriffe[l.durchgang.handgriffe.length-1]?.geste===`ablegen`?d(l):0;i.clear(),x.forEach((e,t)=>{let{ort:r,von:a}=m[t],s=h[t],c=new ra().setFromObject(s),l=r[0]<=0?-1:1,u=fE(_,a??[aE(l,c.max.x-c.min.x),r[1]],c.max.y).sub(fE(_,r,c.max.y)),d=e.map(({id:e,pose:t})=>o.get(e)??SE(t,u)),f=d[0].ort.clone().sub(e[0].pose.ort);e.forEach(({id:e,pose:t},r)=>{let a=n?SE(t,f):null;i.set(e,{art:`uebergang`,von:d[r],zwischen:a,einrasten:n})})})}else if(c.gezogen&&!y.gezogen){let e=n?d(l):t.absinken;E(e),v===`blueten`&&a.set(r.teller.modell,{seit:-e,dauer:t.federn})}else y.gezogen&&!c.gezogen?E(t.aufnehmen):n?i.clear():T&&E(t.federn)}c=y;let D=new Map;for(let{id:e,netz:t,gruppe:r,pose:o}of C){let c=i.get(e),d=o;if(c?.art===`bild`&&c.seit<c.dauer)d=xE(c.von,o,c.seit/c.dauer);else if(c?.art===`uebergang`&&l.ablauf?.art===`uebergang`){let{seit:e}=l.ablauf,t=c.zwischen?c.einrasten:0;d=e<t?xE(c.von,c.zwischen,e/t):xE(c.zwischen??c.von,o,(e-t)/(n.uebergang-t))}else i.delete(e);d!==o&&(t.position.copy(d.ort).sub(r.position).divide(r.scale),t.scale.copy(d.groesse).divide(r.scale)),t.rotation.y=ln.degToRad(d.drehung),D.set(e,d),s.set(e,d.drehung);let f=a.get(e),p=f?.1*bE(f):0;f&&f.seit>=f.dauer&&a.delete(e);let m=e===u?.id?.1*bE(u):0,h=(1+p/2)*(1-m);t.scale.multiply(new U(h,1-p,h))}o=D}}}(nw),u=nw.rezepte.flatMap(e=>Object.values(e.werkstuecke).map(e=>e.length)),d=function(e,t,n,r){let{bewegung:i}=t.balancing,a=new si;a.name=`rueckmeldung`,e.add(a);let o=n.clone();o.emissive=iD(`laterne`),o.emissiveIntensity=.28;let s=new bc({...sD,uniforms:{farbe:{value:iD(`porzellan-rand`).multiplyScalar(rD.hell)},achse:{value:new H(...rD.achse).normalize()},mitte:{value:0},halb:{value:1}},blending:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),c=Array.from({length:r},()=>{let e=new gs(new po,s);return e.name=`glanzstreifen`,e.matrixAutoUpdate=!1,e}),l=new dc(nD.kante,nD.kante,nD.kante),u=new To({color:iD(`porzellan-rand`).multiplyScalar(nD.hell)}),d=Array.from({length:nD.anzahl},()=>{let e=new gs(l,u);return e.name=`funke`,e}),f=null,p=e=>e===`eigenwillig`?i.wackeln:i.glanzstreifen;return(e,r,i,l,u)=>{f&&(f.seit+=i);for(let n of r)if(n.art===`handgriffFertig`){let r=oD(e,t,n.handgriff);f=r===null?null:{teil:r,note:n.note,seit:0}}f&&f.seit>=p(f.note)-1e-6&&(f=null);let m=t.balancing.vorDemChef.teller.modell,h=aD(e,t);if(l.forEach(({name:e},t)=>{if(e===m)for(let e of u[t].children)e.material=h?o:n}),a.clear(),!f)return;let{teil:g,note:_,seit:v}=f,y=l.findIndex(e=>e.teile.some(({id:e})=>e===g));if(y<0)return;let b=u[y].children,x=v/p(_);_===`eigenwillig`?_E(b,x):_===`sauber`?function(e,t){let n=s.uniforms.achse.value,r=new ra;for(let t of e)r.expandByObject(t);let i=[r.min.x,r.max.x].flatMap(e=>[r.min.z,r.max.z].map(t=>e*n.x+t*n.y)),[o,l]=[Math.min(...i),Math.max(...i)],u=(l-o)*rD.breite;s.uniforms.halb.value=u,s.uniforms.mitte.value=o-u+(l-o+2*u)*t,e.forEach((e,t)=>{let n=c[t];n&&(e.updateWorldMatrix(!0,!1),n.geometry=e.geometry,n.matrix.copy(e.matrixWorld),n.matrixWorldNeedsUpdate=!0,a.add(n))})}(b,x):function(e,t){let n=new ra;for(let t of e)n.expandByObject(t);let r=n.getCenter(new U),i=n.getSize(new U),o=1-(1-t)**2;d.forEach((e,s)=>{let c=2*Math.PI*s/d.length-Math.PI/2;e.position.set(r.x+Math.cos(c)*(i.x/2+nD.weg*o),n.max.y+nD.hoehe*o,r.z+Math.sin(c)*(i.z/2+nD.weg*o)),e.scale.setScalar(1-t*t),a.add(e)})}(b,x)}}(e.szene,nw,i,Math.max(1,...u)),f=function(e,t,n){let{hilfeNach:r}=n.balancing.ablauf,i=new si;i.name=`hilfe`,e.add(i);let a=function(){let{schichten:e,farben:t,voxel:n}=rw(`hilfe-hand`),r=e[0],[i,a]=[r[0].length,r.length],o=[...r[0]].flatMap((e,t)=>e===`.`?[]:[t]),s=(o[0]+o.at(-1)+1)/2*n,c=vT(`hilfe-hand`,(e,i)=>{let a=r[Math.floor((i+2)/n)]?.[Math.floor((e+s)/n)];return!a||a===`.`?null:t[a]===fT?`saum`:`strich`},i*n,a*n,mT,hT.hand);return c.material.depthTest=!1,c}(),o=new si().add(a),s=null,c=0,l=!1,u=!1,d=null;return(e,n,f,p,m)=>{i.clear();let h=f.some(({art:e})=>eD.includes(e));if((e?.anlass??null)===s?n||h?(l||=h||!u,c=0):(u=!1,c+=p):(s=e?.anlass??null,c=0,l=h,u=n!==null,d=null),!e||n||!(e.sofort&&!l||c>=r-1e-6)){d=null;return}d=d===null?0:d+p;let{ort:g,deckung:_}=function(e,t){if(e.art===`kreisen`){let n=2*Math.PI*t/2-Math.PI/2,{mitte:r,breite:i,hoehe:a}=e;return{ort:[r[0]+i/2*Math.cos(n),r[1]+a/2*Math.sin(n)],deckung:Math.min(1,t/.2)}}if(e.art===`ziehen`){let{aufsetzen:n,fahren:r,ausblenden:i,pause:a}=TE,o=t%(n+r+i+a),s=iE(e.von,e.nach,rE((o-n)/r)),c=(o-n-r)/i;return{ort:s,deckung:Math.max(0,Math.min(1,o/.2,1-c))}}let{hin:n,druecken:r,zurueck:i,hub:a}=EE,o=n+r+i,s=t%o,[c,l]=e.orte[Math.floor(t/o)%e.orte.length];return{ort:[c,l-a*(1-(s<n+r?rE(s/n):1-rE((s-n-r)/i)))],deckung:Math.min(1,t/.2)}}(e.geste,d),v=m+.2,{x:y,z:b}=fE(t,g,v);o.position.set(y,v,b),o.scale.set(...pE(t,v)),a.material.opacity=_,i.add(o)}}(e.szene,e.kamera,nw),p=[];return{aktualisiere({stand:t,finger:r,gezogen:i},u,m){let h=uE(t,nw,i,a.vorhanden);l.bereiteVor(h,m);let g=function(e,t,n){if(yC(e)!==`handgriff`)return null;let{handgriff:r}=lE(e,t),i=n.length-1,{ort:a,teile:o}=n[i];switch(r.geste){case`kreisen`:{let{mitte:e,breite:t,hoehe:n}=r;return{stueck:i,dort:a,bilder:[{art:`ellipse`,ort:e,breite:t,hoehe:n}]}}case`ablegen`:{let{ziel:e}=r;return{stueck:i,dort:e,bilder:[{art:`umriss`,ort:e,modelle:o.map(e=>e.modell)}]}}case`tippen`:{let{zwischenstand:t}=e.durchgang,n=t?.geste===`tippen`?t.abstaende:[];return{stueck:i,dort:a,bilder:r.markierungen.flatMap((e,t)=>(n[t]??null)===null?[{art:`markierung`,ort:e,nummer:t}]:[])}}default:return null}}(t,nw,h),_=0,v=s.stelle(t,i),y=new Map,b=e=>{let t=y.get(e)??0;y.set(e,t+1);let n=o.get(e);return n||o.set(e,n=[]),n[t]??=a.netz(e)};n.clear();let x=h.map(({name:t,ort:r,teile:i,schwebt:a,breite:o},c)=>{let l=(p[c]??=new si).clear();l.name=t,l.add(...i.map(e=>b(e.modell)));for(let e of l.children)e.scale.set(1,1,1),e.rotation.set(0,0,0);(function(e,t){e.position.set(0,0,0),e.scale.set(1,1,1),e.updateMatrixWorld(!0),e.children.forEach((n,r)=>{let[i,a]=t[r];n.position.set(i,0,-a),n.position.y=gE(n,e.children.slice(0,r)),n.updateMatrixWorld(!0)})})(l,i.map(e=>e.versatz)),g?.stueck===c&&(vE(l,e.kamera,n.children,{ort:g.dort}),_=cD(l));let u=[s.gruppe,...n.children],d=a?Math.max(0,...u.map(cD))+2:void 0;return vE(l,e.kamera,n.children,{ort:r,fuss:d,...o!==void 0&&{breite:o}}),n.add(l),l});l.bewege(t,i,u,h,x,v,e.kamera),s.wippe(u,m,v),c(g?.bilder??[],_),d(t,u,m,h,x);let S=function(e,t,n){let{gesten:r,vorDemChef:i,ablage:a}=t.balancing;switch(yC(e)){case`frei`:{let t=i.knoepfe[0];return e.bekannteRezepte.length>0?null:{anlass:`frei`,sofort:!0,stueck:null,geste:{art:`tippen`,orte:[[t.ort[0],t.ort[1]-i.knopf.hoehe/2]]}}}case`bereit`:{let{rezept:t}=e.vorDemChef,i=a.plaetze.find(e=>e.rezept===t),o=e.ablage.filter(e=>e.rezept===t).length;if(!i||o>=i.stuecke.length)return null;let s=[a.ort[0],a.ort[1]-r.ablegenSchwebehoehe],c={art:`ziehen`,von:n.at(-1).ort,nach:s};return{anlass:`bereit`,sofort:!e.kenntAblage,stueck:n.length-1,geste:c}}case`handgriff`:{let{rezept:i,handgriff:a}=lE(e,t),o=`${i.id} ${a.id}`,s=!e.bekannteRezepte.includes(i.id),c=n.length-1,l=e=>({anlass:o,sofort:s,stueck:c,geste:e});if(a.geste===`kreisen`){let{mitte:e,breite:t,hoehe:n}=a;return l({art:`kreisen`,mitte:e,breite:t,hoehe:n})}if(a.geste===`ablegen`){let[e,t]=a.ziel;return l({art:`ziehen`,von:n[c].ort,nach:[e,t-r.ablegenSchwebehoehe]})}if(a.geste===`tippen`){let{zwischenstand:t}=e.durchgang,n=t?.geste===`tippen`?t.abstaende:[],r=a.markierungen.filter((e,t)=>(n[t]??null)===null);return r.length>0?l({art:`tippen`,orte:r}):null}return null}default:return null}}(t,nw,h),C=S?.stueck??null,w=C===null?0:g?.stueck===C?_:cD(x[C]);f(S,r,u,m,w)}}}(uO),sO(lO,mO)],gO=0;(function(e){let t=performance.now(),n=requestAnimationFrame(function r(i){let a=Math.min(Math.max((i-t)/1e3,0),.1);t=i,e(a),n=requestAnimationFrame(r)});return()=>cancelAnimationFrame(n)})(e=>{pO.push(...fO.vergehen(e));let t=pO.splice(0);for(let n of hO)n.aktualisiere(fO,t,e);gO+=e,uO.zeigeAuftritt(gO),uO.zeichne()});