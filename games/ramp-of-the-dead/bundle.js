(()=>{var Cg=0,Xd=1,Pg=2;var ua=1,Ig=2,wo=3,Xi=0,hi=1,rn=2,fa=0,To=1,xn=2,Kd=3,jd=4,fu=5;var da=100,Lg=101,Dg=102,Ng=103,zg=104,kg=200,du=201,Fg=202,Ug=203,Yd=204,Zl=205,Og=206,Bg=207,Gg=208,Hg=209,Vg=210,Wg=211,qg=212,Xg=213,Kg=214,Nh=0,zh=1,kh=2,io=3,Fh=4,Uh=5,Oh=6,Bh=7,Jd=0,jg=1,Yg=2,As=0,Zd=1,$d=2,Qd=3,$l=4,ep=5,tp=6,np=7,Nd="attached",Jg="detached",ip=300,sr=301,Pr=302,Ql=303,ec=304,Gn=1e3,Gi=1001,so=1002,en=1003,Ao=1004;var tc=1005;var Dn=1006,pu=1007;var Es=1008;var vi=1009,sp=1010,rp=1011,Eo=1012,mu=1013,ls=1014,Jn=1015,zn=1016,gu=1017,xu=1018,pa=1020,ap=35902,op=35899,lp=1021,cp=1022,Ki=1023,_s=1026,Rs=1027,bu=1028,yu=1029,Ir=1030,vu=1031;var _u=1033,nc=33776,ic=33777,sc=33778,rc=33779,Mu=35840,Su=35841,wu=35842,Tu=35843,Au=36196,Eu=37492,Ru=37496,Cu=37488,Pu=37489,ac=37490,Iu=37491,Lu=37808,Du=37809,Nu=37810,zu=37811,ku=37812,Fu=37813,Uu=37814,Ou=37815,Bu=37816,Gu=37817,Hu=37818,Vu=37819,Wu=37820,qu=37821,Xu=36492,Ku=36494,ju=36495,Yu=36283,Ju=36284,oc=36285,Zu=36286;var na=2300,ia=2301,Lh=2302,zd=2303,kd=2400,Fd=2401,Ud=2402,Zg=2500;var hp=0,lc=1,Ro=2,$g=3200;var $u=0,Qg=1,rr="",Qt="srgb",oi="srgb-linear",El="linear",Gt="srgb";var Dh=7680;var ex=519,tx=512,nx=513,ix=514,up=515,sx=516,rx=517,fp=518,dp=519,pp=35044;var mp="300 es",Hi=2e3,ro=2001;function Gy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Hy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hy.Float16Array=Float16Array);function Vy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ax(){let n=ao("canvas");return n.style.display="block",n}var z0={},oo=null;function Rl(...n){let e="THREE."+n.shift();oo?oo("log",e,...n):console.log(e,...n)}function ox(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=ox(n);let e="THREE."+n.shift();if(oo)oo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=ox(n);let e="THREE."+n.shift();if(oo)oo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vi(...n){let e=n.join(" ");e in z0||(z0[e]=!0,We(...n))}function lx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var cx={[Nh]:Nh,[kh]:Oh,[Fh]:Fh,[io]:Uh,[zh]:zh,[Oh]:kh,[Bh]:Bh,[Uh]:io},Ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],k0=1234567,Sl=Math.PI/180,sa=180/Math.PI;function Cs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function gp(n,e){return(n%e+e)%e}function Wy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function qy(n,e,t){return n!==e?(t-n)/(e-n):0}function wl(n,e,t){return(1-t)*n+t*e}function Xy(n,e,t,i){return wl(n,e,1-Math.exp(-t*i))}function Ky(n,e=1){return e-Math.abs(gp(n,e*2)-e)}function jy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Yy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Jy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zy(n,e){return n+Math.random()*(e-n)}function $y(n){return n*(.5-Math.random())}function Qy(n){n!==void 0&&(k0=n);let e=k0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function e1(n){return n*Sl}function t1(n){return n*sa}function n1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function i1(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function cc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function s1(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),f=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*f,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function bp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ef={DEG2RAD:Sl,RAD2DEG:sa,generateUUID:Cs,clamp:xt,euclideanModulo:gp,mapLinear:Wy,inverseLerp:qy,lerp:wl,damp:Xy,pingpong:Ky,smoothstep:jy,smootherstep:Yy,randInt:Jy,randFloat:Zy,randFloatSpread:$y,seededRandom:Qy,degToRad:e1,radToDeg:t1,isPowerOfTwo:n1,ceilPowerOfTwo:i1,floorPowerOfTwo:cc,setQuaternionFromProperEuler:s1,normalize:bp,denormalize:xp},wp=class wp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wp.prototype.isVector2=!0;var de=wp,mn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(f!==y||l!==d||c!==p||u!==m){let g=l*d+c*p+u*m+f*y;g<0&&(d=-d,p=-p,m=-m,y=-y,g=-g);let x=1-o;if(g<.9995){let v=Math.acos(g),A=Math.sin(v);x=Math.sin(x*v)/A,o=Math.sin(o*v)/A,l=l*x+d*o,c=c*x+p*o,u=u*x+m*o,f=f*x+y*o}else{l=l*x+d*o,c=c*x+p*o,u=u*x+m*o,f=f*x+y*o;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+u*f+l*p-c*d,e[t+1]=l*m+u*d+c*f-o*p,e[t+2]=c*m+u*p+o*d-l*f,e[t+3]=u*m-o*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*p*m,this._y=c*p*f-d*u*m,this._z=c*u*m+d*p*f,this._w=c*u*f-d*p*m;break;case"YXZ":this._x=d*u*f+c*p*m,this._y=c*p*f-d*u*m,this._z=c*u*m-d*p*f,this._w=c*u*f+d*p*m;break;case"ZXY":this._x=d*u*f-c*p*m,this._y=c*p*f+d*u*m,this._z=c*u*m+d*p*f,this._w=c*u*f-d*p*m;break;case"ZYX":this._x=d*u*f-c*p*m,this._y=c*p*f+d*u*m,this._z=c*u*m-d*p*f,this._w=c*u*f+d*p*m;break;case"YZX":this._x=d*u*f+c*p*m,this._y=c*p*f+d*u*m,this._z=c*u*m-d*p*f,this._w=c*u*f-d*p*m;break;case"XZY":this._x=d*u*f-c*p*m,this._y=c*p*f-d*u*m,this._z=c*u*m+d*p*f,this._w=c*u*f+d*p*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tp=class Tp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(F0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(F0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sd.copy(this).projectOnVector(e),this.sub(sd)}reflect(e){return this.sub(sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tp.prototype.isVector3=!0;var D=Tp,sd=new D,F0=new mn,Ap=class Ap{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],p=i[5],m=i[8],y=s[0],g=s[3],x=s[6],v=s[1],A=s[4],_=s[7],R=s[2],T=s[5],b=s[8];return r[0]=a*y+o*v+l*R,r[3]=a*g+o*A+l*T,r[6]=a*x+o*_+l*b,r[1]=c*y+u*v+f*R,r[4]=c*g+u*A+f*T,r[7]=c*x+u*_+f*b,r[2]=d*y+p*v+m*R,r[5]=d*g+p*A+m*T,r[8]=d*x+p*_+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*r,p=c*r-a*l,m=t*f+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*c-u*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rd.makeScale(e,t)),this}rotate(e){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rd.makeRotation(-e)),this}translate(e,t){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ap.prototype.isMatrix3=!0;var at=Ap,rd=new at,U0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),O0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r1(){let n={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Gt&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(s.r=no(s.r),s.g=no(s.g),s.b=no(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rr?El:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[oi]:{primaries:e,whitePoint:i,transfer:El,toXYZ:U0,fromXYZ:O0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:Gt,toXYZ:U0,fromXYZ:O0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var wt=r1();function js(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function no(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ua,Gh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ua===void 0&&(Ua=ao("canvas")),Ua.width=e.width,Ua.height=e.height;let s=Ua.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ua}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ao("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=js(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(js(t[i]/255)*255):t[i]=js(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a1=0,lo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ad(s[a].image)):r.push(ad(s[a]))}else r=ad(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ad(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var o1=0,od=new D,Nn=class n extends Ms{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=Dn,a=Es,o=Ki,l=vi,c=n.DEFAULT_ANISOTROPY,u=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Cs(),this.name="",this.source=new lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(od).x}get height(){return this.source.getSize(od).y}get depth(){return this.source.getSize(od).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ip)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=ip;Nn.DEFAULT_ANISOTROPY=1;var Ep=class Ep{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,_=(p+1)/2,R=(x+1)/2,T=(u+d)/4,b=(f+y)/4,S=(m+g)/4;return A>_&&A>R?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=b/i):_>R?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=b/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-y)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ep.prototype.isVector4=!0;var Dt=Ep,Hh=class extends Ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Hh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Cl=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vh=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var uu=class uu{constructor(e,t,i,s,r,a,o,l,c,u,f,d,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,f,d,p,m,y,g)}set(e,t,i,s,r,a,o,l,c,u,f,d,p,m,y,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=d,x[3]=p,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Oa.setFromMatrixColumn(e,0).length(),r=1/Oa.setFromMatrixColumn(e,1).length(),a=1/Oa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*f,m=o*u,y=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,p=l*f,m=c*u,y=c*f;t[0]=d+y*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,p=l*f,m=c*u,y=c*f;t[0]=d-y*o,t[4]=-a*f,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,p=a*f,m=o*u,y=o*f;t[0]=l*u,t[4]=m*c-p,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=y-d*f,t[8]=m*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+m,t[10]=d-y*f}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+y,t[5]=a*u,t[9]=p*f-m,t[2]=m*f-p,t[6]=o*u,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(l1,e,c1)}lookAt(e,t,i){let s=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Mr.crossVectors(i,Ri),Mr.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Mr.crossVectors(i,Ri)),Mr.normalize(),Qc.crossVectors(Ri,Mr),s[0]=Mr.x,s[4]=Qc.x,s[8]=Ri.x,s[1]=Mr.y,s[5]=Qc.y,s[9]=Ri.y,s[2]=Mr.z,s[6]=Qc.z,s[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],p=i[13],m=i[2],y=i[6],g=i[10],x=i[14],v=i[3],A=i[7],_=i[11],R=i[15],T=s[0],b=s[4],S=s[8],F=s[12],C=s[1],L=s[5],k=s[9],I=s[13],E=s[2],N=s[6],G=s[10],H=s[14],X=s[3],j=s[7],J=s[11],ce=s[15];return r[0]=a*T+o*C+l*E+c*X,r[4]=a*b+o*L+l*N+c*j,r[8]=a*S+o*k+l*G+c*J,r[12]=a*F+o*I+l*H+c*ce,r[1]=u*T+f*C+d*E+p*X,r[5]=u*b+f*L+d*N+p*j,r[9]=u*S+f*k+d*G+p*J,r[13]=u*F+f*I+d*H+p*ce,r[2]=m*T+y*C+g*E+x*X,r[6]=m*b+y*L+g*N+x*j,r[10]=m*S+y*k+g*G+x*J,r[14]=m*F+y*I+g*H+x*ce,r[3]=v*T+A*C+_*E+R*X,r[7]=v*b+A*L+_*N+R*j,r[11]=v*S+A*k+_*G+R*J,r[15]=v*F+A*I+_*H+R*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],m=e[3],y=e[7],g=e[11],x=e[15],v=l*p-c*d,A=o*p-c*f,_=o*d-l*f,R=a*p-c*u,T=a*d-l*u,b=a*f-o*u;return t*(y*v-g*A+x*_)-i*(m*v-g*R+x*T)+s*(m*A-y*R+x*b)-r*(m*_-y*T+g*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],m=e[12],y=e[13],g=e[14],x=e[15],v=t*o-i*a,A=t*l-s*a,_=t*c-r*a,R=i*l-s*o,T=i*c-r*o,b=s*c-r*l,S=u*y-f*m,F=u*g-d*m,C=u*x-p*m,L=f*g-d*y,k=f*x-p*y,I=d*x-p*g,E=v*I-A*k+_*L+R*C-T*F+b*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/E;return e[0]=(o*I-l*k+c*L)*N,e[1]=(s*k-i*I-r*L)*N,e[2]=(y*b-g*T+x*R)*N,e[3]=(d*T-f*b-p*R)*N,e[4]=(l*C-a*I-c*F)*N,e[5]=(t*I-s*C+r*F)*N,e[6]=(g*_-m*b-x*A)*N,e[7]=(u*b-d*_+p*A)*N,e[8]=(a*k-o*C+c*S)*N,e[9]=(i*C-t*k-r*S)*N,e[10]=(m*T-y*_+x*v)*N,e[11]=(f*_-u*T-p*v)*N,e[12]=(o*F-a*L-l*S)*N,e[13]=(t*L-i*F+s*S)*N,e[14]=(y*A-m*R-g*v)*N,e[15]=(u*R-f*A+d*v)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,d=r*c,p=r*u,m=r*f,y=a*u,g=a*f,x=o*f,v=l*c,A=l*u,_=l*f,R=i.x,T=i.y,b=i.z;return s[0]=(1-(y+x))*R,s[1]=(p+_)*R,s[2]=(m-A)*R,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(d+x))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+A)*b,s[9]=(g-v)*b,s[10]=(1-(d+y))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Oa.set(s[0],s[1],s[2]).length(),o=Oa.set(s[4],s[5],s[6]).length(),l=Oa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ns.copy(this);let c=1/a,u=1/o,f=1/l;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=u,ns.elements[5]*=u,ns.elements[6]*=u,ns.elements[8]*=f,ns.elements[9]*=f,ns.elements[10]*=f,t.setFromRotationMatrix(ns),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Hi,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Hi)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ro)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Hi,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Hi)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===ro)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};uu.prototype.isMatrix4=!0;var Ge=uu,Oa=new D,ns=new Ge,l1=new D(0,0,0),c1=new D(1,1,1),Mr=new D,Qc=new D,Ri=new D,B0=new Ge,G0=new mn,Yn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return B0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(B0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return G0.setFromEuler(this),this.setFromQuaternion(G0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Pl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},h1=0,H0=new D,Ba=new mn,Hs=new Ge,eh=new D,hl=new D,u1=new D,f1=new mn,V0=new D(1,0,0),W0=new D(0,1,0),q0=new D(0,0,1),X0={type:"added"},d1={type:"removed"},Ga={type:"childadded",child:null},ld={type:"childremoved",child:null},cd=!0,hd=!0,gn=class n extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Yn,i=new mn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new at}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=cd,this.matrixWorldAutoUpdate=hd,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ba.setFromAxisAngle(e,t),this.quaternion.multiply(Ba),this}rotateOnWorldAxis(e,t){return Ba.setFromAxisAngle(e,t),this.quaternion.premultiply(Ba),this}rotateX(e){return this.rotateOnAxis(V0,e)}rotateY(e){return this.rotateOnAxis(W0,e)}rotateZ(e){return this.rotateOnAxis(q0,e)}translateOnAxis(e,t){return H0.copy(e).applyQuaternion(this.quaternion),this.position.add(H0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(V0,e)}translateY(e){return this.translateOnAxis(W0,e)}translateZ(e){return this.translateOnAxis(q0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?eh.copy(e):eh.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),hl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hs.lookAt(hl,eh,this.up):Hs.lookAt(eh,hl,this.up),this.quaternion.setFromRotationMatrix(Hs),s&&(Hs.extractRotation(s.matrixWorld),Ba.setFromRotationMatrix(Hs),this.quaternion.premultiply(Ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(X0),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(d1),ld.child=e,this.dispatchEvent(ld),ld.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(X0),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,e,u1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,f1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hd=e}};gn.DEFAULT_UP=new D(0,1,0);var hn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},p1={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},hx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function ud(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=gp(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ud(a,r,e+1/3),this.g=ud(a,r,e),this.b=ud(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=hx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return wt.workingToColorSpace(jn.copy(this),e),Math.round(xt(jn.r*255,0,255))*65536+Math.round(xt(jn.g*255,0,255))*256+Math.round(xt(jn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(jn.copy(this),t);let i=jn.r,s=jn.g,r=jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=Qt){wt.workingToColorSpace(jn.copy(this),e);let t=jn.r,i=jn.g,s=jn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Zr),is.s===0&&(is.h=Zr.h),Zr.s===0&&(Zr.h=is.h);let i=wl(is.h,Zr.h,t),s=wl(is.s,Zr.s,t),r=wl(is.l,Zr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new pe;pe.NAMES=hx;var Il=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ho=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ss=new D,Vs=new D,fd=new D,Ws=new D,Ha=new D,Va=new D,K0=new D,dd=new D,pd=new D,md=new D,gd=new Dt,xd=new Dt,bd=new Dt,uo=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ss.subVectors(e,t),s.cross(ss);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ss.subVectors(s,t),Vs.subVectors(i,t),fd.subVectors(e,t);let a=ss.dot(ss),o=ss.dot(Vs),l=ss.dot(fd),c=Vs.dot(Vs),u=Vs.dot(fd),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ws)===null?!1:Ws.x>=0&&Ws.y>=0&&Ws.x+Ws.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ws.x),l.addScaledVector(a,Ws.y),l.addScaledVector(o,Ws.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return gd.setScalar(0),xd.setScalar(0),bd.setScalar(0),gd.fromBufferAttribute(e,t),xd.fromBufferAttribute(e,i),bd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gd,r.x),a.addScaledVector(xd,r.y),a.addScaledVector(bd,r.z),a}static isFrontFacing(e,t,i,s){return ss.subVectors(i,t),Vs.subVectors(e,t),ss.cross(Vs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ss.subVectors(this.c,this.b),Vs.subVectors(this.a,this.b),ss.cross(Vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ha.subVectors(s,i),Va.subVectors(r,i),dd.subVectors(e,i);let l=Ha.dot(dd),c=Va.dot(dd);if(l<=0&&c<=0)return t.copy(i);pd.subVectors(e,s);let u=Ha.dot(pd),f=Va.dot(pd);if(u>=0&&f<=u)return t.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ha,a);md.subVectors(e,r);let p=Ha.dot(md),m=Va.dot(md);if(m>=0&&p<=m)return t.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Va,o);let g=u*m-p*f;if(g<=0&&f-u>=0&&p-m>=0)return K0.subVectors(r,s),o=(f-u)/(f-u+(p-m)),t.copy(s).addScaledVector(K0,o);let x=1/(g+y+d);return a=y*x,o=d*x,t.copy(i).addScaledVector(Ha,a).addScaledVector(Va,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(rs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(rs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=rs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rs):rs.fromBufferAttribute(r,a),rs.applyMatrix4(e.matrixWorld),this.expandByPoint(rs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),th.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),th.copy(i.boundingBox)),th.applyMatrix4(e.matrixWorld),this.union(th)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,rs),rs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ul),nh.subVectors(this.max,ul),Wa.subVectors(e.a,ul),qa.subVectors(e.b,ul),Xa.subVectors(e.c,ul),!yd(m1,Wa,qa,Xa,nh)))return!1;Sr.subVectors(qa,Wa),wr.subVectors(Xa,qa),$r.subVectors(Wa,Xa);let t=[0,-Sr.z,Sr.y,0,-wr.z,wr.y,0,-$r.z,$r.y,Sr.z,0,-Sr.x,wr.z,0,-wr.x,$r.z,0,-$r.x,-Sr.y,Sr.x,0,-wr.y,wr.x,0,-$r.y,$r.x,0];return yd(t,Wa,qa,Xa,nh)?(ih.crossVectors(Sr,wr),t=[ih.x,ih.y,ih.z],yd(t,Wa,qa,Xa,nh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qs=[new D,new D,new D,new D,new D,new D,new D,new D],rs=new D,th=new Pi,Wa=new D,qa=new D,Xa=new D,Sr=new D,wr=new D,$r=new D,ul=new D,nh=new D,ih=new D,Qr=new D,m1=[1,0,0,0,1,0,0,0,1];function yd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qr.fromArray(n,r);let o=s.x*Math.abs(Qr.x)+s.y*Math.abs(Qr.y)+s.z*Math.abs(Qr.z),l=e.dot(Qr),c=t.dot(Qr),u=i.dot(Qr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var En=new D,sh=new de,g1=0,Yt=class extends Ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pp,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=e!==void 0?Qu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sh.fromBufferAttribute(this,t),sh.applyMatrix3(e),this.setXY(t,sh.x,sh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bp(e,this.array)}};var fo=class extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var po=class extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Jt=class extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},x1=new Pi,fl=new D,vd=new D,xi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):x1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fl.subVectors(e,this.center);let t=fl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fl.copy(e.center).add(vd)),this.expandByPoint(fl.copy(e.center).sub(vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},b1=0,Bi=new Ge,_d=new gn,Ka=new D,Ci=new Pi,dl=new Pi,bs=new D,rh=new D,ah=new D,tn=class n extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gy(e)?po:fo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,t,i){return Bi.makeTranslation(e,t,i),this.applyMatrix4(Bi),this}scale(e,t,i){return Bi.makeScale(e,t,i),this.applyMatrix4(Bi),this}lookAt(e){return _d.lookAt(e),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ka).negate(),this.translate(Ka.x,Ka.y,Ka.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(rh.addVectors(this.boundingBox.min,Ci.min),ah.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(rh),this.boundingBox.expandByPoint(ah)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];dl.setFromBufferAttribute(o),this.morphTargetsRelative?(rh.addVectors(Ci.min,dl.min),ah.addVectors(Ci.max,dl.max),Ci.expandByPoint(rh),Ci.expandByPoint(ah)):(Ci.expandByPoint(dl.min),Ci.expandByPoint(dl.max))}Ci.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)bs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(bs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)bs.fromBufferAttribute(o,c),l&&(Ka.fromBufferAttribute(e,c),bs.add(Ka)),s=Math.max(s,i.distanceToSquared(bs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new D,l[F]=new D;let u=new D,f=new D,d=new D,p=new de,m=new de,y=new de,g=new D,x=new D;function v(F,C,L){c[F]=c[C]=c[L]=1,u.fromBufferAttribute(i,F),f.fromBufferAttribute(i,C),d.fromBufferAttribute(i,L),p.fromBufferAttribute(r,F),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,L),f.sub(u),d.sub(u),m.sub(p),y.sub(p);let k=1/(m.x*y.y-y.x*m.y);isFinite(k)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(k),x.copy(d).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(k),o[F].add(g),o[C].add(g),o[L].add(g),l[F].add(x),l[C].add(x),l[L].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let F=0,C=A.length;F<C;++F){let L=A[F],k=L.start,I=L.count;for(let E=k,N=Math.min(e.count,k+I);E<N;E+=3)v(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let _=new D,R=new D,T=new D,b=new D;function S(F){T.fromBufferAttribute(s,F),b.copy(T);let C=o[F];_.copy(C),_.sub(T.multiplyScalar(T.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(b.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(b,_).normalize()),R.crossVectors(b,C);let k=R.dot(l[F])<0?-1:1;a.setXYZW(F,_.x,_.y,_.z,k)}for(let F=0,C=i.count;F<C;++F)c[F]&&S(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,f=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bs.fromBufferAttribute(e,t),bs.normalize(),e.setXYZ(t,bs.x,bs.y,bs.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),p=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let x=0;x<u;x++)d[m++]=c[p++]}return new Yt(d,u,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ra=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pp,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=j0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=j0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function j0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Cs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ai=new D,Er=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Qu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix4(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyNormalMatrix(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.transformDirection(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Rl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Rl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bp(e,this.data.array)}},Md=new D,y1=new D,v1=new at,as=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Md.subVectors(i,t).cross(y1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Md),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||v1.getNormalMatrix(e),s=this.coplanarPoint(Md).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_1=0,li=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=To,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yd,this.blendDst=Zl,this.blendEquation=da,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ex,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dh,this.stencilZFail=Dh,this.stencilZPass=Dh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new as().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mo=class extends li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ja,pl=new D,Ya=new D,Ja=new D,Za=new de,ml=new de,ux=new Ge,oh=new D,gl=new D,lh=new D,Y0=new de,Sd=new de,J0=new de,Ll=class extends gn{constructor(e=new mo){if(super(),this.isSprite=!0,this.type="Sprite",ja===void 0){ja=new tn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ra(t,5);ja.setIndex([0,1,2,0,2,3]),ja.setAttribute("position",new Er(i,3,0,!1)),ja.setAttribute("uv",new Er(i,2,3,!1))}this.geometry=ja,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ya.setFromMatrixScale(this.matrixWorld),ux.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ja.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ya.multiplyScalar(-Ja.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ch(oh.set(-.5,-.5,0),Ja,a,Ya,s,r),ch(gl.set(.5,-.5,0),Ja,a,Ya,s,r),ch(lh.set(.5,.5,0),Ja,a,Ya,s,r),Y0.set(0,0),Sd.set(1,0),J0.set(1,1);let o=e.ray.intersectTriangle(oh,gl,lh,!1,pl);if(o===null&&(ch(gl.set(-.5,.5,0),Ja,a,Ya,s,r),Sd.set(0,1),o=e.ray.intersectTriangle(oh,lh,gl,!1,pl),o===null))return;let l=e.ray.origin.distanceTo(pl);l<e.near||l>e.far||t.push({distance:l,point:pl.clone(),uv:uo.getInterpolation(pl,oh,gl,lh,Y0,Sd,J0,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ch(n,e,t,i,s,r){Za.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ml.x=r*Za.x-s*Za.y,ml.y=s*Za.x+r*Za.y):ml.copy(Za),n.copy(e),n.x+=ml.x,n.y+=ml.y,n.applyMatrix4(ux)}var Xs=new D,wd=new D,hh=new D,uh=new D,aa=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xs.copy(this.origin).addScaledVector(this.direction,t),Xs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wd.copy(e).add(t).multiplyScalar(.5),hh.copy(t).sub(e).normalize(),uh.copy(this.origin).sub(wd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(hh),o=uh.dot(this.direction),l=-uh.dot(hh),c=uh.lengthSq(),u=Math.abs(1-a*a),f,d,p,m;if(u>0)if(f=a*l-o,d=a*o-l,m=r*u,f>=0)if(d>=-m)if(d<=m){let y=1/u;f*=y,d*=y,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wd).addScaledVector(hh,d),p}intersectSphere(e,t){if(e.radius<0)return null;Xs.subVectors(e.center,this.origin);let i=Xs.dot(this.direction),s=Xs.dot(Xs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,d=e.y-a.y,p=e.z-a.z,m=t.x-a.x,y=t.y-a.y,g=t.z-a.z,x=i.x-a.x,v=i.y-a.y,A=i.z-a.z,_=Math.abs(l),R=Math.abs(c),T=Math.abs(u),b,S,F,C,L,k,I,E,N,G,H,X;if(_>=R&&_>=T?(F=l,k=f,N=m,X=x,l>=0?(b=c,S=u,C=d,L=p,I=y,E=g,G=v,H=A):(b=u,S=c,C=p,L=d,I=g,E=y,G=A,H=v)):R>=T?(F=c,k=d,N=y,X=v,c>=0?(b=u,S=l,C=p,L=f,I=g,E=m,G=A,H=x):(b=l,S=u,C=f,L=p,I=m,E=g,G=x,H=A)):(F=u,k=p,N=g,X=A,u>=0?(b=l,S=c,C=f,L=d,I=m,E=y,G=x,H=v):(b=c,S=l,C=d,L=f,I=y,E=m,G=v,H=x)),F===0)return null;let j=b/F,J=S/F,ce=1/F,fe=C-j*k,ht=L-J*k,te=I-j*N,Ae=E-J*N,Ne=G-j*X,Xe=H-J*X,Me=Ne*Ae-Xe*te,Je=fe*Xe-ht*Ne,dn=te*ht-Ae*fe;if(s){if(Me<0||Je<0||dn<0)return null}else if((Me<0||Je<0||dn<0)&&(Me>0||Je>0||dn>0))return null;let je=Me+Je+dn;if(je===0)return null;let It=ce*(Me*k+Je*N+dn*X);return(je>0?It<0:It>0)?null:this.at(It/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Jd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Z0=new Ge,ea=new aa,fh=new xi,$0=new D,dh=new D,ph=new D,mh=new D,Q0=new D,eg=new D,tg=new D,gh=new de,xh=new de,bh=new de,Td=new Dt,yh=new Dt,ng=new D,vh=new D,bt=class extends gn{constructor(e=new tn,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){yh.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Td.fromBufferAttribute(a[c],t),o?yh.addScaledVector(Td,f):yh.addScaledVector(Td.sub(i),f))}i.add(yh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fh.copy(i.boundingSphere),fh.applyMatrix4(r),ea.copy(e.ray).recast(e.near),!(fh.containsPoint(ea.origin)===!1&&(ea.intersectSphere(fh,$0)===null||ea.origin.distanceToSquared($0)>(e.far-e.near)**2))&&(Z0.copy(r).invert(),ea.copy(e.ray).applyMatrix4(Z0),!(i.boundingBox!==null&&ea.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ea)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=a[g.materialIndex],v=Math.max(g.start,p.start),A=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,R=A;_<R;_+=3){let T=o.getX(_),b=o.getX(_+1),S=o.getX(_+2);s=_h(this,x,e,i,c,u,f,T,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let v=o.getX(g),A=o.getX(g+1),_=o.getX(g+2);s=_h(this,a,e,i,c,u,f,v,A,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=a[g.materialIndex],v=Math.max(g.start,p.start),A=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,R=A;_<R;_+=3){let T=_,b=_+1,S=_+2;s=_h(this,x,e,i,c,u,f,T,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let v=g,A=g+1,_=g+2;s=_h(this,a,e,i,c,u,f,v,A,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function M1(n,e,t,i,s,r,a,o){let l;if(e.side===hi?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Xi,o),l===null)return null;vh.copy(o),vh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(vh);return c<t.near||c>t.far?null:{distance:c,point:vh.clone(),object:n}}function _h(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,dh),n.getVertexAttribute("position",l,ph),n.getVertexAttribute("position",c,mh);let u=M1(n,e,t,i,dh,ph,mh,ng);if(u){let f=new D;uo.getBarycoord(ng,dh,ph,mh,f),s&&(n.getVertexAttribute("uv",o,gh),n.getVertexAttribute("uv",l,xh),n.getVertexAttribute("uv",c,bh),u.uv=new de().addScaledVector(gh,f.x).addScaledVector(xh,f.y).addScaledVector(bh,f.z)),r&&(n.getVertexAttribute("uv1",o,gh),n.getVertexAttribute("uv1",l,xh),n.getVertexAttribute("uv1",c,bh),u.uv1=new de().addScaledVector(gh,f.x).addScaledVector(xh,f.y).addScaledVector(bh,f.z)),a&&(n.getVertexAttribute("normal",o,Q0),n.getVertexAttribute("normal",l,eg),n.getVertexAttribute("normal",c,tg),u.normal=new D().addScaledVector(Q0,f.x).addScaledVector(eg,f.y).addScaledVector(tg,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};uo.getNormal(dh,ph,mh,d.normal),u.face=d,u.barycoord=f}return u}var xl=new Dt,ig=new Dt,sg=new Dt,rg=new Dt,bl=new Dt,Mh=new D,Ad=new xi,ag=new Ge,Ed=new aa,Dl=class extends bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nd,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mh),this.boundingBox.expandByPoint(Mh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mh),this.boundingSphere.expandByPoint(Mh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ad.copy(this.boundingSphere),Ad.applyMatrix4(s),e.ray.intersectsSphere(Ad)!==!1&&(ag.copy(s).invert(),Ed.copy(e.ray).applyMatrix4(ag),!(this.boundingBox!==null&&Ed.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ed)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(bl.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,bl),i.x=bl.x,i.y=bl.y,i.z=bl.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jg?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;ig.fromBufferAttribute(s.attributes.skinIndex,e),sg.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(xl.copy(t),t.set(0,0,0,0)):(xl.set(t.x,t.y,t.z,1),t.set(0,0,0)),xl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=sg.getComponent(r);if(a!==0){let o=ig.getComponent(r);rg.copy(xl).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(rg,a)}}return t.isVector4&&(t.w=xl.w),t.applyMatrix4(this.bindMatrixInverse)}},go=class extends gn{constructor(){super(),this.isBone=!0,this.type="Bone"}},xo=class extends Nn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=en,u=en,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},og=new Ge,S1=new Ge,Nl=class n{constructor(e=[],t=[]){this.uuid=Cs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ge;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:S1;og.multiplyMatrices(o,t[r]),og.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new xo(t,e,e,Ki,Jn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new go),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Ii=class extends Yt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$a=new Ge,lg=new Ge,Sh=[],cg=new Pi,w1=new Ge,yl=new bt,vl=new xi,Ss=class extends bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,w1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$a),cg.copy(e.boundingBox).applyMatrix4($a),this.boundingBox.union(cg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$a),vl.copy(e.boundingSphere).applyMatrix4($a),this.boundingSphere.union(vl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(i),e.ray.intersectsSphere(vl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$a),lg.multiplyMatrices(i,$a),yl.matrixWorld=lg,yl.raycast(e,Sh);for(let a=0,o=Sh.length;a<o;a++){let l=Sh[a];l.instanceId=r,l.object=this,t.push(l)}Sh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xo(new Float32Array(s*this.count),s,this.count,bu,Jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ta=new xi,T1=new de(.5,.5),wh=new D,Rr=class{constructor(e=new as,t=new as,i=new as,s=new as,r=new as,a=new as){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],p=r[7],m=r[8],y=r[9],g=r[10],x=r[11],v=r[12],A=r[13],_=r[14],R=r[15];if(s[0].setComponents(c-a,p-u,x-m,R-v).normalize(),s[1].setComponents(c+a,p+u,x+m,R+v).normalize(),s[2].setComponents(c+o,p+f,x+y,R+A).normalize(),s[3].setComponents(c-o,p-f,x-y,R-A).normalize(),i)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,p-d,x-g,R-_).normalize();else if(s[4].setComponents(c-l,p-d,x-g,R-_).normalize(),t===Hi)s[5].setComponents(c+l,p+d,x+g,R+_).normalize();else if(t===ro)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ta.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ta.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ta)}intersectsSprite(e){ta.center.set(0,0,0);let t=T1.distanceTo(e.center);return ta.radius=.7071067811865476+t,ta.applyMatrix4(e.matrixWorld),this.intersectsSphere(ta)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(wh.x=s.normal.x>0?e.max.x:e.min.x,wh.y=s.normal.y>0?e.max.y:e.min.y,wh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hg=new Ge,Wh=class n{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Rr),i[s].setFromProjectionMatrix(hg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Rr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var bo=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qh=new D,Xh=new D,ug=new Ge,_l=new aa,Th=new xi,Rd=new D,fg=new D,oa=class extends gn{constructor(e=new tn,t=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)qh.fromBufferAttribute(t,s-1),Xh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=qh.distanceTo(Xh);e.setAttribute("lineDistance",new Jt(i,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Th.copy(i.boundingSphere),Th.applyMatrix4(s),Th.radius+=r,e.ray.intersectsSphere(Th)===!1)return;ug.copy(s).invert(),_l.copy(e.ray).applyMatrix4(ug);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=p,g=m-1;y<g;y+=c){let x=u.getX(y),v=u.getX(y+1),A=Ah(this,e,_l,l,x,v,y);A&&t.push(A)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(p),x=Ah(this,e,_l,l,y,g,m-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let y=p,g=m-1;y<g;y+=c){let x=Ah(this,e,_l,l,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=Ah(this,e,_l,l,m-1,p,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ah(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(qh.fromBufferAttribute(o,s),Xh.fromBufferAttribute(o,r),t.distanceSqToSegment(qh,Xh,Rd,fg)>i)return;Rd.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Rd);if(!(c<e.near||c>e.far))return{distance:c,point:fg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var dg=new D,pg=new D,zl=class extends oa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)dg.fromBufferAttribute(t,s),pg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+dg.distanceTo(pg);e.setAttribute("lineDistance",new Jt(i,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},kl=class extends oa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},yo=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mg=new Ge,Od=new aa,Eh=new xi,Rh=new D,Ys=class extends gn{constructor(e=new tn,t=new yo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eh.copy(i.boundingSphere),Eh.applyMatrix4(s),Eh.radius+=r,e.ray.intersectsSphere(Eh)===!1)return;mg.copy(s).invert(),Od.copy(e.ray).applyMatrix4(mg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,y=p;m<y;m++){let g=c.getX(m);Rh.fromBufferAttribute(f,g),gg(Rh,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=d,y=p;m<y;m++)Rh.fromBufferAttribute(f,m),gg(Rh,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gg(n,e,t,i,s,r,a){let o=Od.distanceSqToPoint(n);if(o<t){let l=new D;Od.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Fl=class extends Nn{constructor(e=[],t=sr,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},os=class extends Nn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Js=class extends Nn{constructor(e,t,i=ls,s,r,a,o=en,l=en,c,u=_s,f=1){if(u!==_s&&u!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ul=class extends Js{constructor(e,t=ls,i=sr,s,r,a=en,o=en,l,c=_s){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ol=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ot=class n extends tn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(f,2));function m(y,g,x,v,A,_,R,T,b,S,F){let C=_/b,L=R/S,k=_/2,I=R/2,E=T/2,N=b+1,G=S+1,H=0,X=0,j=new D;for(let J=0;J<G;J++){let ce=J*L-I;for(let fe=0;fe<N;fe++){let ht=fe*C-k;j[y]=ht*v,j[g]=ce*A,j[x]=E,c.push(j.x,j.y,j.z),j[y]=0,j[g]=0,j[x]=T>0?1:-1,u.push(j.x,j.y,j.z),f.push(fe/b),f.push(1-J/S),H+=1}}for(let J=0;J<S;J++)for(let ce=0;ce<b;ce++){let fe=d+ce+N*J,ht=d+ce+N*(J+1),te=d+(ce+1)+N*(J+1),Ae=d+(ce+1)+N*J;l.push(fe,ht,Ae),l.push(ht,te,Ae),X+=6}o.addGroup(p,X,F),p+=X,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wi=class n extends tn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],m=0,y=[],g=i/2,x=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(p,2));function v(){let _=new D,R=new D,T=0,b=(t-e)/i;for(let S=0;S<=r;S++){let F=[],C=S/r,L=C*(t-e)+e;for(let k=0;k<=s;k++){let I=k/s,E=I*l+o,N=Math.sin(E),G=Math.cos(E);R.x=L*N,R.y=-C*i+g,R.z=L*G,f.push(R.x,R.y,R.z),_.set(N,b,G).normalize(),d.push(_.x,_.y,_.z),p.push(I,1-C),F.push(m++)}y.push(F)}for(let S=0;S<s;S++)for(let F=0;F<r;F++){let C=y[F][S],L=y[F+1][S],k=y[F+1][S+1],I=y[F][S+1];(e>0||F!==0)&&(u.push(C,L,I),T+=3),(t>0||F!==r-1)&&(u.push(L,k,I),T+=3)}c.addGroup(x,T,0),x+=T}function A(_){let R=m,T=new de,b=new D,S=0,F=_===!0?e:t,C=_===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,g*C,0),d.push(0,C,0),p.push(.5,.5),m++;let L=m;for(let k=0;k<=s;k++){let E=k/s*l+o,N=Math.cos(E),G=Math.sin(E);b.x=F*G,b.y=g*C,b.z=F*N,f.push(b.x,b.y,b.z),d.push(0,C,0),T.x=N*.5+.5,T.y=G*.5*C+.5,p.push(T.x,T.y),m++}for(let k=0;k<s;k++){let I=R+k,E=L+k;_===!0?u.push(E,E+1,I):u.push(E+1,E,I),S+=3}c.addGroup(x,S,_===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new Ge;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(xt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(xt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Bl=class extends qi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kh=class extends Bl{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yp(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,p*=u,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var xg=new D,bg=new D,Cd=new yp,Pd=new yp,Id=new yp,vo=class extends qi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(bg.subVectors(s[0],s[1]).add(s[0]),c=bg);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(xg.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=xg),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Cd.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,y,g),Pd.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,y,g),Id.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Cd.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Pd.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Id.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(Cd.calc(l),Pd.calc(l),Id.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yg(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function A1(n,e){let t=1-n;return t*t*e}function E1(n,e){return 2*(1-n)*n*e}function R1(n,e){return n*n*e}function Tl(n,e,t,i){return A1(n,e)+E1(n,t)+R1(n,i)}function C1(n,e){let t=1-n;return t*t*t*e}function P1(n,e){let t=1-n;return 3*t*t*n*e}function I1(n,e){return 3*(1-n)*n*n*e}function L1(n,e){return n*n*n*e}function Al(n,e,t,i,s){return C1(n,e)+P1(n,t)+I1(n,i)+L1(n,s)}var jh=class extends qi{constructor(e=new de,t=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Al(e,s.x,r.x,a.x,o.x),Al(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yh=class extends qi{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Al(e,s.x,r.x,a.x,o.x),Al(e,s.y,r.y,a.y,o.y),Al(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jh=class extends qi{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zh=class extends qi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$h=class extends qi{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Tl(e,s.x,r.x,a.x),Tl(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends qi{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Tl(e,s.x,r.x,a.x),Tl(e,s.y,r.y,a.y),Tl(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qh=class extends qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(yg(o,l.x,c.x,u.x,f.x),yg(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},D1=Object.freeze({__proto__:null,ArcCurve:Kh,CatmullRomCurve3:vo,CubicBezierCurve:jh,CubicBezierCurve3:Yh,EllipseCurve:Bl,LineCurve:Jh,LineCurve3:Zh,QuadraticBezierCurve:$h,QuadraticBezierCurve3:Gl,SplineCurve:Qh});var dt=class n extends tn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=e/o,d=t/l,p=[],m=[],y=[],g=[];for(let x=0;x<u;x++){let v=x*d-a;for(let A=0;A<c;A++){let _=A*f-r;m.push(_,-v,0),y.push(0,0,1),g.push(A/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let A=v+c*x,_=v+c*(x+1),R=v+1+c*(x+1),T=v+1+c*x;p.push(A,_,T),p.push(_,R,T)}this.setIndex(p),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(y,3)),this.setAttribute("uv",new Jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hl=class n extends tn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=new D,p=new D,m=new D;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let x=0;x<=s;x++){let v=x/s*r;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(p,d).normalize(),u.push(m.x,m.y,m.z),f.push(x/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,A=(s+1)*(y-1)+g,_=(s+1)*y+g;l.push(x,v,_),l.push(v,A,_)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Vl=class n extends tn{constructor(e=new Gl(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new de,u=new D,f=[],d=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(p,2));function y(){for(let A=0;A<t;A++)g(A);g(r===!1?t:0),v(),x()}function g(A){u=e.getPointAt(A/t,u);let _=a.normals[A],R=a.binormals[A];for(let T=0;T<=s;T++){let b=T/s*Math.PI*2,S=Math.sin(b),F=-Math.cos(b);l.x=F*_.x+S*R.x,l.y=F*_.y+S*R.y,l.z=F*_.z+S*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,f.push(o.x,o.y,o.z)}}function x(){for(let A=1;A<=t;A++)for(let _=1;_<=s;_++){let R=(s+1)*(A-1)+(_-1),T=(s+1)*A+(_-1),b=(s+1)*A+_,S=(s+1)*(A-1)+_;m.push(R,T,S),m.push(T,b,S)}}function v(){for(let A=0;A<=t;A++)for(let _=0;_<=s;_++)c.x=A/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new D1[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ma(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(vg(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(vg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Zn(n){let e={};for(let t=0;t<n.length;t++){let i=ma(n[t]);for(let s in i)e[s]=i[s]}return e}function vg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function N1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var hc={clone:ma,merge:Zn},z1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z1,this.fragmentShader=k1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ma(e.uniforms),this.uniformsGroups=N1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new de().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new at().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},eu=class extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bi=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$u,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ci=class extends bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var tu=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$g,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nu=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ml(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function F1(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function _g(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function U1(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var ws=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},iu=class extends ws{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kd,endingEnd:kd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fd:r=e,o=2*t-i;break;case Ud:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fd:a=e,l=2*i-t;break;case Ud:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),y=m*m,g=y*m,x=-d*g+2*d*y-d*m,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,A=(-1-p)*g+(1.5+p)*y+.5*m,_=p*g-p*y;for(let R=0;R!==o;++R)r[R]=x*a[u+R]+v*a[c+R]+A*a[l+R]+_*a[f+R];return r}},su=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},ru=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},au=class extends ws{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-t)/(s-t),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let d=o*2,p=e-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],x=p*d+m*2,v=f[x],A=f[x+1],_=e*d+m*2,R=u[_],T=u[_+1],b=B1(i,t,v,R,s);r[m]=fx(b,y,A,T,g)}return r}};function fx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function O1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function B1(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=fx(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=O1(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ml(e.settings)&&(i.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new au(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case ia:t=this.InterpolantFactoryMethodLinear;break;case Lh:t=this.InterpolantFactoryMethodSmooth;break;case zd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return Lh;case this.InterpolantFactoryMethodBezier:return zd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ml(this.settings)&&(Mg(this.settings.inTangents,e),Mg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ml(this.settings)&&(Sg(this.settings.inTangents,e),Sg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Vy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lh,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,d=f-i,p=f+i;for(let m=0;m!==i;++m){let y=t[f+m];if(y!==t[d+m]||y!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ml(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Sg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=ia;var Zs=class extends yi{constructor(e,t,i){super(e,t,i)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=na;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};Wl.prototype.ValueTypeName="color";var $s=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};$s.prototype.ValueTypeName="number";var ou=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qs=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends yi{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=na;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};Cr.prototype.ValueTypeName="vector";var ql=class{constructor(e="",t=-1,i=[],s=Zg){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Cs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(H1(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(yi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=F1(l);l=_g(l,1,u),c=_g(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new $s(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let f=u[1],d=s[f];d||(s[f]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function G1(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $s;case"vector":case"vector2":case"vector3":case"vector4":return Cr;case"color":return Wl;case"quaternion":return Qs;case"bool":case"boolean":return Zs;case"string":return er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function H1(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=G1(n.type);if(n.times===void 0){let i=[],s=[];U1(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Ml(n.settings)&&(t.settings={inTangents:Ar(n.settings.inTangents,Float32Array),outTangents:Ar(n.settings.outTangents,Float32Array)}),t}var vs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(wg(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!wg(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function wg(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var lu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dx=new lu,Ts=class{constructor(e){this.manager=e!==void 0?e:dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks={},Bd=class extends Error{constructor(e,t){super(e),this.response=t}},_o=class extends Ts{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=vs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ks[e]!==void 0){Ks[e].push({onLoad:t,onProgress:i,onError:s});return}Ks[e]=[],Ks[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ks[e],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0,y=0,g=new ReadableStream({start(x){v();function v(){f.read().then(({done:A,value:_})=>{if(A)x.close();else{y+=_.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:p});for(let T=0,b=u.length;T<b;T++){let S=u[T];S.onProgress&&S.onProgress(R)}x.enqueue(_),v()}},A=>{x.error(A)})}}});return new Response(g)}else throw new Bd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{vs.add(`file:${e}`,c);let u=Ks[e];delete Ks[e];for(let f=0,d=u.length;f<d;f++){let p=u[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Ks[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ks[e];for(let f=0,d=u.length;f<d;f++){let p=u[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qa=new WeakMap,cu=class extends Ts{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Qa.get(a);f===void 0&&(f=[],Qa.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=ao("img");function l(){u(),t&&t(this);let f=Qa.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}Qa.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),vs.remove(`image:${e}`);let d=Qa.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(f)}Qa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vs.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var la=class extends Ts{constructor(e){super(e)}load(e,t,i,s){let r=new Nn,a=new cu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ca=class extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xl=class extends ca{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ld=new Ge,Tg=new D,Ag=new D,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tg),Ag.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ag),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ld,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ro||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ch=new D,Ph=new mn,ys=new D,Kl=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ch,Ph,ys),ys.x===1&&ys.y===1&&ys.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ch,Ph,ys.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ch,Ph,ys),ys.x===1&&ys.y===1&&ys.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ch,Ph,ys.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Tr=new D,Eg=new de,Rg=new de,pn=class extends Kl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,Eg,Rg),t.subVectors(Rg,Eg)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gd=class extends Mo{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=sa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ha=class extends ca{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Gd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Hd=class extends Mo{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},jl=class extends ca{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Hd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},tr=class extends Kl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vd=class extends Mo{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Vd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ir=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Yl=class extends tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Dd=new WeakMap,Jl=class extends Ts{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vs.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Dd.has(a)===!0?(s&&s(Dd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return vs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Dd.set(l,c),vs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});vs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var eo=-90,to=1,So=class extends gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(eo,to,e,t);s.layers=this.layers,this.add(s);let r=new pn(eo,to,e,t);r.layers=this.layers,this.add(r);let a=new pn(eo,to,e,t);a.layers=this.layers,this.add(a);let o=new pn(eo,to,e,t);o.layers=this.layers,this.add(o);let l=new pn(eo,to,e,t);l.layers=this.layers,this.add(l);let c=new pn(eo,to,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},hu=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _p="\\[\\]\\.:\\/",V1=new RegExp("["+_p+"]","g"),Mp="[^"+_p+"]",W1="[^"+_p.replace("\\.","")+"]",q1=/((?:WC+[\/:])*)/.source.replace("WC",Mp),X1=/(WCOD+)?/.source.replace("WCOD",W1),K1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mp),j1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mp),Y1=new RegExp("^"+q1+X1+K1+j1+"$"),J1=["material","materials","bones","map"],Ih=["__proto__","constructor","prototype"],Wd=class{constructor(e,t,i){let s=i||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(V1,"")}static parseTrackName(e){let t=Y1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);J1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ih.includes(i)||Ih.includes(t.objectIndex)||Ih.includes(s)||Ih.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Wd;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rA=new Float32Array(1);var Rp=class Rp{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Rp.prototype.isMatrix2=!0;var qd=Rp;function Sp(n,e,t,i){let s=Z1(i);switch(t){case lp:return n*e;case bu:return n*e/s.components*s.byteLength;case yu:return n*e/s.components*s.byteLength;case Ir:return n*e*2/s.components*s.byteLength;case vu:return n*e*2/s.components*s.byteLength;case cp:return n*e*3/s.components*s.byteLength;case Ki:return n*e*4/s.components*s.byteLength;case _u:return n*e*4/s.components*s.byteLength;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Su:case Tu:return Math.max(n,16)*Math.max(e,8)/4;case Mu:case wu:return Math.max(n,8)*Math.max(e,8)/2;case Au:case Eu:case Cu:case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ru:case ac:case Iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Du:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ku:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Vu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xu:case Ku:case ju:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yu:case Ju:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oc:case Zu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z1(n){switch(n){case vi:case sp:return{byteLength:1,components:1};case Eo:case rp:case zn:return{byteLength:2,components:1};case gu:case xu:return{byteLength:2,components:4};case ls:case mu:case Jn:return{byteLength:4,components:1};case ap:case op:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zx(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Q1(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,d=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let f=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,f);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let y=d[p],g=d[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,y=d.length;m<y;m++){let g=d[m];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tv=`#ifdef USE_ALPHAHASH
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
#endif`,nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,av=`#ifdef USE_AOMAP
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
#endif`,ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lv=`#ifdef USE_BATCHING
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
#endif`,cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dv=`#ifdef USE_IRIDESCENCE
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
#endif`,pv=`#ifdef USE_BUMPMAP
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sv=`#define PI 3.141592653589793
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
} // validated`,wv=`vec3 transformedNormal = objectNormal;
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
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bv=`#ifdef USE_GRADIENTMAP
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
}`,Gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qv=`#ifdef USE_ANISOTROPY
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
#endif`,Xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jv=`PhysicalMaterial material;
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
#endif`,Zv=`uniform sampler2D dfgLUT;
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
}`,$v=`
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
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c_=`#if defined( USE_POINTS_UV )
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
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d_=`#if defined( USE_MORPHCOLORS )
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
#endif`,p_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M_=`#ifdef USE_NORMALMAP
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
#endif`,S_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U_=`float getShadowMask() {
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
}`,O_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,G_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eM=`uniform sampler2D t2D;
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
}`,tM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nM=`uniform float backgroundBlurriness;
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
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`#include <common>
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
}`,aM=`#if DEPTH_PACKING == 3200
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
}`,oM=`#define DISTANCE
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
}`,lM=`#define DISTANCE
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
}`,cM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uM=`uniform float scale;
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
}`,fM=`uniform vec3 diffuse;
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
}`,dM=`#include <common>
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#define LAMBERT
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
}`,gM=`#define LAMBERT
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
}`,xM=`#define MATCAP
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
}`,bM=`#define MATCAP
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
}`,yM=`#define NORMAL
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
}`,vM=`#define NORMAL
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
}`,_M=`#define PHONG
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
}`,MM=`#define PHONG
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
}`,SM=`#define STANDARD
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
}`,wM=`#define STANDARD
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
}`,TM=`#define TOON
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
}`,AM=`#define TOON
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
}`,EM=`uniform float size;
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
}`,RM=`uniform vec3 diffuse;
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
}`,CM=`#include <common>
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
}`,PM=`uniform vec3 color;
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
}`,IM=`uniform float rotation;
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
}`,LM=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:ev,alphahash_pars_fragment:tv,alphamap_fragment:nv,alphamap_pars_fragment:iv,alphatest_fragment:sv,alphatest_pars_fragment:rv,aomap_fragment:av,aomap_pars_fragment:ov,batching_pars_vertex:lv,batching_vertex:cv,begin_vertex:hv,beginnormal_vertex:uv,bsdfs:fv,iridescence_fragment:dv,bumpmap_pars_fragment:pv,clipping_planes_fragment:mv,clipping_planes_pars_fragment:gv,clipping_planes_pars_vertex:xv,clipping_planes_vertex:bv,color_fragment:yv,color_pars_fragment:vv,color_pars_vertex:_v,color_vertex:Mv,common:Sv,defaultnormal_vertex:wv,displacementmap_pars_vertex:Tv,displacementmap_vertex:Av,emissivemap_fragment:Ev,emissivemap_pars_fragment:Rv,colorspace_fragment:Cv,colorspace_pars_fragment:Pv,envmap_fragment:Iv,envmap_common_pars_fragment:Lv,envmap_pars_fragment:Dv,envmap_pars_vertex:Nv,envmap_physical_pars_fragment:qv,envmap_vertex:zv,fog_vertex:kv,fog_pars_vertex:Fv,fog_fragment:Uv,fog_pars_fragment:Ov,gradientmap_pars_fragment:Bv,lightmap_pars_fragment:Gv,lights_lambert_fragment:Hv,lights_lambert_pars_fragment:Vv,lights_pars_begin:Wv,lights_toon_fragment:Xv,lights_toon_pars_fragment:Kv,lights_phong_fragment:jv,lights_phong_pars_fragment:Yv,lights_physical_fragment:Jv,lights_physical_pars_fragment:Zv,lights_fragment_begin:$v,lights_fragment_maps:Qv,lights_fragment_end:e_,lightprobes_pars_fragment:t_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:a_,map_pars_fragment:o_,map_particle_fragment:l_,map_particle_pars_fragment:c_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:u_,morphinstance_vertex:f_,morphcolor_vertex:d_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:x_,normal_fragment_maps:b_,normal_pars_fragment:y_,normal_pars_vertex:v_,normal_vertex:__,normalmap_pars_fragment:M_,clearcoat_normal_fragment_begin:S_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:A_,opaque_fragment:E_,packing:R_,premultiplied_alpha_fragment:C_,project_vertex:P_,dithering_fragment:I_,dithering_pars_fragment:L_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:N_,shadowmap_pars_fragment:z_,shadowmap_pars_vertex:k_,shadowmap_vertex:F_,shadowmask_pars_fragment:U_,skinbase_vertex:O_,skinning_pars_vertex:B_,skinning_vertex:G_,skinnormal_vertex:H_,specularmap_fragment:V_,specularmap_pars_fragment:W_,tonemapping_fragment:q_,tonemapping_pars_fragment:X_,transmission_fragment:K_,transmission_pars_fragment:j_,uv_pars_fragment:Y_,uv_pars_vertex:J_,uv_vertex:Z_,worldpos_vertex:$_,background_vert:Q_,background_frag:eM,backgroundCube_vert:tM,backgroundCube_frag:nM,cube_vert:iM,cube_frag:sM,depth_vert:rM,depth_frag:aM,distance_vert:oM,distance_frag:lM,equirect_vert:cM,equirect_frag:hM,linedashed_vert:uM,linedashed_frag:fM,meshbasic_vert:dM,meshbasic_frag:pM,meshlambert_vert:mM,meshlambert_frag:gM,meshmatcap_vert:xM,meshmatcap_frag:bM,meshnormal_vert:yM,meshnormal_frag:vM,meshphong_vert:_M,meshphong_frag:MM,meshphysical_vert:SM,meshphysical_frag:wM,meshtoon_vert:TM,meshtoon_frag:AM,points_vert:EM,points_frag:RM,shadow_vert:CM,shadow_frag:PM,sprite_vert:IM,sprite_frag:LM},dc=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ot(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:ma(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:fa});r.uniforms.tEquirect.value=t;let a=new bt(s,r),o=t.minFilter;return t.minFilter===Es&&(t.minFilter=Dn),new So(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},sf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new So(1,10,null),this._boxMesh=new bt(new Ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===sr||e.mapping===Pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=mx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=px(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=px(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rf(n,e,t){return new dc(n,{minFilter:Es,generateMipmaps:e,type:zn,colorSpace:oi,depthBuffer:t})}function Io(n,e,t){return new yt({name:n,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:hi,blending:fa,depthTest:!1,depthWrite:!1})}function px(n){return Io(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mx(n){return Io(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var DM=256,gx=256,NM=512,Ip=class{constructor(e){this._cubeMapGenerator=new sf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(cc(6/r),16),DM),o=Math.min(2*a,gx),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=rf(a,!1,!1),i.texture.minFilter=Dn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=zM());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===sr||e.mapping===Pr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cc(s),gx),NM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function zM(){return Io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Is={basic:{uniforms:Zn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Zn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Zn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Zn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Zn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new pe(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Zn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Zn([Ce.points,Ce.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Zn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Zn([Ce.common,Ce.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Zn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Zn([Ce.sprite,Ce.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Zn([Ce.common,Ce.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Zn([Ce.lights,Ce.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Is.physical={uniforms:Zn([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var tf={r:0,b:0,g:0},kM=new Ge,kx=new at;kx.set(-1,0,0,0,1,0,0,0,1);function FM(n,e,t,i,s,r){let a=new pe(0),o=s===!0?0:1,l,c,u=null,f=0,d=null,p=new WeakMap,m=null;function y(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let b=T.mapping;(b===sr||b===Pr||b===Ql||b===ec)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(R):T=e.get(T)}return T}function g(R){let T=R.background,b=p.get(R);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},p.set(R,b));let S=R.backgroundBlurriness;if(b.texture!==T||b.version!==T.pmremVersion||b.blurriness!==S){let F=T.image;if(!(F&&(T.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;m===null&&(m=new Ip(n)),b.renderTarget=m.fromTexture(T,S,b.renderTarget),b.texture!==T&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),T.addEventListener("dispose",b.onTextureDispose),b.texture=T),b.version=T.pmremVersion,b.blurriness=S}return b.renderTarget.texture}function x(R){let T=!1,b=y(R);b===null?A(a,o):b&&b.isColor&&(A(b,1),T=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(R,T){let b=y(T);b&&b.isCubeTexture?(c===void 0&&(c=new bt(new Ot(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:ma(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,F,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kM.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kx),c.material.toneMapped=wt.getTransfer(b.colorSpace)!==Gt,(u!==b||f!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new bt(new dt(2,2),new yt({name:"BackgroundMaterial",uniforms:ma(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=wt.getTransfer(b.colorSpace)!==Gt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,T){R.getRGB(tf,vp(n)),t.buffers.color.setClear(tf.r,tf.g,tf.b,T,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:x,addToRenderList:v,dispose:_}}function UM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(L,k,I,E,N){let G=!1,H=f(L,E,I,k);r!==H&&(r=H,c(r.object)),G=p(L,E,I,N),G&&m(L,E,I,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(L,k,I,E),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function f(L,k,I,E){let N=E.wireframe===!0,G=i[k.id];G===void 0&&(G={},i[k.id]=G);let H=L.isInstancedMesh===!0?L.id:0,X=G[H];X===void 0&&(X={},G[H]=X);let j=X[I.id];j===void 0&&(j={},X[I.id]=j);let J=j[N];return J===void 0&&(J=d(l()),j[N]=J),J}function d(L){let k=[],I=[],E=[];for(let N=0;N<t;N++)k[N]=0,I[N]=0,E[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:I,attributeDivisors:E,object:L,attributes:{},index:null}}function p(L,k,I,E){let N=r.attributes,G=k.attributes,H=0,X=I.getAttributes();for(let j in X)if(X[j].location>=0){let ce=N[j],fe=G[j];if(fe===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(fe=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(fe=L.instanceColor)),ce===void 0||ce.attribute!==fe||fe&&ce.data!==fe.data)return!0;H++}return r.attributesNum!==H||r.index!==E}function m(L,k,I,E){let N={},G=k.attributes,H=0,X=I.getAttributes();for(let j in X)if(X[j].location>=0){let ce=G[j];ce===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor));let fe={};fe.attribute=ce,ce&&ce.data&&(fe.data=ce.data),N[j]=fe,H++}r.attributes=N,r.attributesNum=H,r.index=E}function y(){let L=r.newAttributes;for(let k=0,I=L.length;k<I;k++)L[k]=0}function g(L){x(L,0)}function x(L,k){let I=r.newAttributes,E=r.enabledAttributes,N=r.attributeDivisors;I[L]=1,E[L]===0&&(n.enableVertexAttribArray(L),E[L]=1),N[L]!==k&&(n.vertexAttribDivisor(L,k),N[L]=k)}function v(){let L=r.newAttributes,k=r.enabledAttributes;for(let I=0,E=k.length;I<E;I++)k[I]!==L[I]&&(n.disableVertexAttribArray(I),k[I]=0)}function A(L,k,I,E,N,G,H){H===!0?n.vertexAttribIPointer(L,k,I,N,G):n.vertexAttribPointer(L,k,I,E,N,G)}function _(L,k,I,E){y();let N=E.attributes,G=I.getAttributes(),H=k.defaultAttributeValues;for(let X in G){let j=G[X];if(j.location>=0){let J=N[X];if(J===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let ce=J.normalized,fe=J.itemSize,ht=e.get(J);if(ht===void 0)continue;let te=ht.buffer,Ae=ht.type,Ne=ht.bytesPerElement,Xe=Ae===n.INT||Ae===n.UNSIGNED_INT||J.gpuType===mu;if(J.isInterleavedBufferAttribute){let Me=J.data,Je=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,dn=J.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let je=0;je<j.locationSize;je++)x(j.location+je,Me.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let je=0;je<j.locationSize;je++)g(j.location+je);n.bindBuffer(n.ARRAY_BUFFER,te);for(let je=0;je<j.locationSize;je++)A(j.location+je,fe/j.locationSize,Ae,ce,Je*Ne,(dn+fe/j.locationSize*je)*Ne,Xe)}else{if(J.isInstancedBufferAttribute){for(let Me=0;Me<j.locationSize;Me++)x(j.location+Me,J.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Me=0;Me<j.locationSize;Me++)g(j.location+Me);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Me=0;Me<j.locationSize;Me++)A(j.location+Me,fe/j.locationSize,Ae,ce,fe*Ne,fe/j.locationSize*Me*Ne,Xe)}}else if(H!==void 0){let ce=H[X];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(j.location,ce);break;case 3:n.vertexAttrib3fv(j.location,ce);break;case 4:n.vertexAttrib4fv(j.location,ce);break;default:n.vertexAttrib1fv(j.location,ce)}}}}v()}function R(){F();for(let L in i){let k=i[L];for(let I in k){let E=k[I];for(let N in E){let G=E[N];for(let H in G)u(G[H].object),delete G[H];delete E[N]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let I in k){let E=k[I];for(let N in E){let G=E[N];for(let H in G)u(G[H].object),delete G[H];delete E[N]}}delete i[L.id]}function b(L){for(let k in i){let I=i[k];for(let E in I){let N=I[E];if(N[L.id]===void 0)continue;let G=N[L.id];for(let H in G)u(G[H].object),delete G[H];delete N[L.id]}}}function S(L){for(let k in i){let I=i[k],E=L.isInstancedMesh===!0?L.id:0,N=I[E];if(N!==void 0){for(let G in N){let H=N[G];for(let X in H)u(H[X].object),delete H[X];delete N[G]}delete I[E],Object.keys(I).length===0&&delete i[k]}}}function F(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function OM(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function BM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Ki&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==vi&&b!==Jn&&!S&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:_,maxSamples:R,samples:T}}function GM(n){let e=this,t=null,i=0,s=!1,r=!1,a=new as,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||s;return s=d,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let v=r?0:i,A=v*4,_=x.clippingState||null;l.value=_,_=u(m,d,A,p);for(let R=0;R!==A;++R)_[R]=t[R];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=p+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let A=0,_=p;A!==y;++A,_+=4)a.copy(f[A]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var xx=256,HM=3,VM=20,Fx=256,Ux=16,WM=3,qM=new D,XM=new pe,Po=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=qM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(XM));let g=new So(i,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xx,cc(e))}_fromTexture(e,t){e.mapping===sr||e.mapping===Pr?this._setSize(e.image.length===0?xx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=rf(e,!1,!1),i=Math.log2(e)-HM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=KM(),this._integrationMaterial=jM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ux);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-WM)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Fx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=YM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function KM(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fx}u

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
	`)}function jM(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ux}},`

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
	`)}function YM(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${VM}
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
	`)}function JM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ql||p===ec)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new dc(m.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Ql||p===ec,y=p===sr||p===Pr;if(m||y){let g=t.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Po(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Po(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,p){return p===Ql?d.mapping=sr:p===ec&&(d.mapping=Pr),d}function l(d){let p=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function ZM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vi("WebGLRenderer: "+i+" extension not supported."),s}}}function $M(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)e.update(y[g],n.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,A=g.count>=65535?po:fo,_=new A(Math.ceil(v/3)*6,1),R=_.array;if(y!==null){let b=y.array;x=y.version;for(let S=0,F=0;S<v;S+=3){let C=b[S+0],L=b[S+1],k=b[S+2];R[F++]=C,R[F++]=L,R[F++]=L,R[F++]=k,R[F++]=k,R[F++]=C}}else{x=g.version;for(let b=0,S=0;b<v;b+=3){let F=b+0,C=b+1,L=b+2;R[S++]=F,R[S++]=C,R[S++]=C,R[S++]=L,R[S++]=L,R[S++]=F}}_.version=x;let T=r.get(m);T&&e.remove(T),r.set(m,_)}function d(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function QM(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*a,p),t.update(d,i,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let y=0;for(let g=0;g<p;g++)y+=d[g];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function eS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tS(n,e,t){let i=new WeakMap,s=new Dt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==f){let F=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;p===!0&&(A=1),m===!0&&(A=2),y===!0&&(A=3);let _=o.attributes.position.count*A,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*R*4*f),b=new Cl(T,_,R,f);b.type=Jn,b.needsUpdate=!0;let S=A*4;for(let C=0;C<f;C++){let L=g[C],k=x[C],I=v[C],E=_*R*4*C;for(let N=0;N<L.count;N++){let G=N*S;p===!0&&(s.fromBufferAttribute(L,N),T[E+G+0]=s.x,T[E+G+1]=s.y,T[E+G+2]=s.z,T[E+G+3]=0),m===!0&&(s.fromBufferAttribute(k,N),T[E+G+4]=s.x,T[E+G+5]=s.y,T[E+G+6]=s.z,T[E+G+7]=0),y===!0&&(s.fromBufferAttribute(I,N),T[E+G+8]=s.x,T[E+G+9]=s.y,T[E+G+10]=s.z,T[E+G+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:b,size:new de(_,R)},i.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function nS(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var iS={[Zd]:"LINEAR_TONE_MAPPING",[$d]:"REINHARD_TONE_MAPPING",[Qd]:"CINEON_TONE_MAPPING",[$l]:"ACES_FILMIC_TONE_MAPPING",[tp]:"AGX_TONE_MAPPING",[np]:"NEUTRAL_TONE_MAPPING",[ep]:"CUSTOM_TONE_MAPPING"};function sS(n,e,t,i,s,r){let a=new Sn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new tn;u.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let f=new eu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new bt(u,f),p=new tr(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,v=null,A=[],_=!1,R=performance.now();this.setSize=function(T,b){a.setSize(T,b),o!==null&&o.setSize(T,b),l!==null&&l.setSize(T,b);for(let S=0;S<A.length;S++){let F=A[S];F.setSize&&F.setSize(T,b)}},this.setEffects=function(T){A=T,_=A.length>0&&A[0].isRenderPass===!0;let b=a.width,S=a.height;A.length>0&&o===null&&(o=new Sn(b,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(b,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&A.some(C=>C.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new Js(b,S),r===!0&&(c.format=Rs,c.type=pa)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let C=0;C<A.length;C++){let L=A[C];L.setSize&&L.setSize(b,S),F&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,b){if(g||T.toneMapping===As&&A.length===0)return!1;if(v=b,b!==null){let S=b.width,F=b.height;(a.width!==S||a.height!==F)&&this.setSize(S,F)}return _===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=As,!0},this.hasRenderPass=function(){return _},this.end=function(T){T.toneMapping=x,g=!0;let b=performance.now(),S=(b-R)/1e3;R=b;let F=a,C=o;for(let L=0;L<A.length;L++){let k=A[L];k.enabled!==!1&&(k.render(T,C,F,S),k.needsSwap!==!1&&(F=C,C=C===o?l:o))}if(m!==T.outputColorSpace||y!==T.toneMapping){m=T.outputColorSpace,y=T.toneMapping,f.defines={},wt.getTransfer(m)===Gt&&(f.defines.SRGB_TRANSFER="");let L=iS[y];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=F.texture,T.setRenderTarget(v),T.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Ox=new Nn,Bx=new Js(1,1),Gx=new Ul(1),Hx=new Cl,Vx=new Vh,Wx=new Fl,bx=[],yx=[],vx=new Float32Array(16),_x=new Float32Array(9),Mx=new Float32Array(4);function Lo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bx[s];if(r===void 0&&(r=new Float32Array(s),bx[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function kn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function of(n,e){let t=yx[e];t===void 0&&(t=new Int32Array(e),yx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function aS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2fv(this.addr,e),Fn(t,e)}}function oS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kn(t,e))return;n.uniform3fv(this.addr,e),Fn(t,e)}}function lS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4fv(this.addr,e),Fn(t,e)}}function cS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(kn(t,i))return;Mx.set(i),n.uniformMatrix2fv(this.addr,!1,Mx),Fn(t,i)}}function hS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(kn(t,i))return;_x.set(i),n.uniformMatrix3fv(this.addr,!1,_x),Fn(t,i)}}function uS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(kn(t,i))return;vx.set(i),n.uniformMatrix4fv(this.addr,!1,vx),Fn(t,i)}}function fS(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function dS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2iv(this.addr,e),Fn(t,e)}}function pS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;n.uniform3iv(this.addr,e),Fn(t,e)}}function mS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4iv(this.addr,e),Fn(t,e)}}function gS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function xS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2uiv(this.addr,e),Fn(t,e)}}function bS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;n.uniform3uiv(this.addr,e),Fn(t,e)}}function yS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4uiv(this.addr,e),Fn(t,e)}}function lf(n){return n.version===0&&(n.compareFunction=dp,n.needsUpdate=!0),n}function vS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=lf(Bx):r=Ox,t.setTexture2D(e||r,s)}function _S(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vx,s)}function MS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=lf(Gx):r=Wx,t.setTextureCube(e||r,s)}function SS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Hx,s)}function wS(n){switch(n){case 5126:return rS;case 35664:return aS;case 35665:return oS;case 35666:return lS;case 35674:return cS;case 35675:return hS;case 35676:return uS;case 5124:case 35670:return fS;case 35667:case 35671:return dS;case 35668:case 35672:return pS;case 35669:case 35673:return mS;case 5125:return gS;case 36294:return xS;case 36295:return bS;case 36296:return yS;case 35678:case 36198:case 36298:case 36306:case 35682:return vS;case 35679:case 36299:case 36307:return _S;case 35680:case 36300:case 36308:case 36293:return MS;case 36289:case 36303:case 36311:case 36292:return SS}}function TS(n,e){n.uniform1fv(this.addr,e)}function AS(n,e){let t=Lo(e,this.size,2);n.uniform2fv(this.addr,t)}function ES(n,e){let t=Lo(e,this.size,3);n.uniform3fv(this.addr,t)}function RS(n,e){let t=Lo(e,this.size,4);n.uniform4fv(this.addr,t)}function CS(n,e){let t=Lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function PS(n,e){let t=Lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function IS(n,e){let t=Lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function LS(n,e){n.uniform1iv(this.addr,e)}function DS(n,e){n.uniform2iv(this.addr,e)}function NS(n,e){n.uniform3iv(this.addr,e)}function zS(n,e){n.uniform4iv(this.addr,e)}function kS(n,e){n.uniform1uiv(this.addr,e)}function FS(n,e){n.uniform2uiv(this.addr,e)}function US(n,e){n.uniform3uiv(this.addr,e)}function OS(n,e){n.uniform4uiv(this.addr,e)}function BS(n,e,t){let i=this.cache,s=e.length,r=of(t,s);kn(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=lf(Bx):a=Ox;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function GS(n,e,t){let i=this.cache,s=e.length,r=of(t,s);kn(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vx,r[a])}function HS(n,e,t){let i=this.cache,s=e.length,r=of(t,s);kn(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=lf(Gx):a=Wx;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function VS(n,e,t){let i=this.cache,s=e.length,r=of(t,s);kn(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hx,r[a])}function WS(n){switch(n){case 5126:return TS;case 35664:return AS;case 35665:return ES;case 35666:return RS;case 35674:return CS;case 35675:return PS;case 35676:return IS;case 5124:case 35670:return LS;case 35667:case 35671:return DS;case 35668:case 35672:return NS;case 35669:case 35673:return zS;case 5125:return kS;case 36294:return FS;case 36295:return US;case 36296:return OS;case 35678:case 36198:case 36298:case 36306:case 35682:return BS;case 35679:case 36299:case 36307:return GS;case 35680:case 36300:case 36308:case 36293:return HS;case 36289:case 36303:case 36311:case 36292:return VS}}var Lp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wS(t.type)}},Dp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WS(t.type)}},Np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Cp=/(\w+)(\])?(\[|\.)?/g;function Sx(n,e){n.seq.push(e),n.map[e.id]=e}function qS(n,e,t){let i=n.name,s=i.length;for(Cp.lastIndex=0;;){let r=Cp.exec(i),a=Cp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sx(t,c===void 0?new Lp(o,n,e):new Dp(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Np(o),Sx(t,f)),t=f}}}var Co=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);qS(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function wx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var XS=37297,KS=0;function jS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Tx=new at;function YS(n){wt._getMatrix(Tx,wt.workingColorSpace,n);let e=`mat3( ${Tx.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case El:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ax(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+jS(n.getShaderSource(e),o)}else return r}function JS(n,e){let t=YS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ZS={[Zd]:"Linear",[$d]:"Reinhard",[Qd]:"Cineon",[$l]:"ACESFilmic",[tp]:"AgX",[np]:"Neutral",[ep]:"Custom"};function $S(n,e){let t=ZS[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nf=new D;function QS(){wt.getLuminanceCoefficients(nf);let n=nf.x.toFixed(4),e=nf.y.toFixed(4),t=nf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fc).join(`
`)}function t2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function n2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function fc(n){return n!==""}function Ex(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i2=/^[ \t]*#include +<([\w\d./]+)>/gm;function zp(n){return n.replace(i2,s2)}function s2(n,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zp(t)}var r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cx(n){return n.replace(r2,a2)}function a2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Px(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var o2={[ua]:"SHADOWMAP_TYPE_PCF",[wo]:"SHADOWMAP_TYPE_VSM"};function l2(n){return o2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c2={[Pr]:"ENVMAP_MODE_REFRACTION"};function h2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":c2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u2={[Jd]:"ENVMAP_BLENDING_MULTIPLY",[jg]:"ENVMAP_BLENDING_MIX",[Yg]:"ENVMAP_BLENDING_ADD"};function f2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":u2[n.combine]||"ENVMAP_BLENDING_NONE"}function d2(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=l2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=h2(t),f=f2(t),d=e2(t),p=t2(r),m=s.createProgram(),y,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fc).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fc).join(`
`),g.length>0&&(g+=`
`)):(y=[Px(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fc).join(`
`),g=[Px(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==As?"#define TONE_MAPPING":"",t.toneMapping!==As?vt.tonemapping_pars_fragment:"",t.toneMapping!==As?$S("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,JS("linearToOutputTexel",t.outputColorSpace),QS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fc).join(`
`)),a=zp(a),a=Ex(a,t),a=Rx(a,t),o=zp(o),o=Ex(o,t),o=Rx(o,t),a=Cx(a),o=Cx(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===mp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+y+a,A=x+g+o,_=wx(s,s.VERTEX_SHADER,v),R=wx(s,s.FRAGMENT_SHADER,A);s.attachShader(m,_),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(R)||"",E=L.trim(),N=k.trim(),G=I.trim(),H=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,R);else{let j=Ax(s,_,"vertex"),J=Ax(s,R,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+j+`
`+J)}else E!==""?We("WebGLProgram: Program Info Log:",E):(N===""||G==="")&&(X=!1);X&&(C.diagnostics={runnable:H,programLog:E,vertexShader:{log:N,prefix:y},fragmentShader:{log:G,prefix:g}})}s.deleteShader(_),s.deleteShader(R),b=new Co(s,m),S=n2(s,m)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,XS)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=KS++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=R,this}var p2=0,kp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fp(e),t.set(e,i)),i}},Fp=class{constructor(e){this.id=p2++,this.code=e,this.usedTimes=0}};function m2(n){return n===Ir||n===ac||n===oc}function g2(n,e,t,i,s,r){let a=new Pl,o=new kp,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,F,C,L,k){let I=C.fog,E=L.geometry,N=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,H=e.get(b.envMap||N,G),X=d[b.type],j=i.precision;b.precision!==null&&(j=i.getMaxPrecision(b.precision),j!==b.precision&&We("WebGLProgram.getParameters:",b.precision,"not supported, using",j,"instead."));let J=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,ce=J!==void 0?J.length:0,fe=0;E.morphAttributes.position!==void 0&&(fe=1),E.morphAttributes.normal!==void 0&&(fe=2),E.morphAttributes.color!==void 0&&(fe=3);let ht,te,Ae,Ne;if(X){let Re=Is[X];ht=Re.vertexShader,te=Re.fragmentShader}else{ht=b.vertexShader,te=b.fragmentShader;let Re=o.getVertexShaderStage(b),gt=o.getFragmentShaderStage(b);o.update(b,Re,gt),Ae=Re.id,Ne=gt.id}let Xe=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Je=L.isInstancedMesh===!0,dn=L.isBatchedMesh===!0,je=!!b.map,It=!!b.matcap,qt=!!H,St=qt&&H.isPMREMTexture===!0,V=!!b.aoMap,Z=!!b.lightMap,ue=!!b.bumpMap&&b.wireframe===!1,we=!!b.normalMap,ze=!!b.displacementMap,Le=!!b.emissiveMap,mt=!!b.metalnessMap,et=!!b.roughnessMap,Bt=b.anisotropy>0,B=b.clearcoat>0,si=b.diffuseRoughness>0,ln=b.dispersion>0,cn=b.retroreflectivity>0,be=b.iridescence>0,In=b.sheen>0,$e=b.transmission>0,ot=Bt&&!!b.anisotropyMap,P=B&&!!b.clearcoatMap,M=B&&!!b.clearcoatNormalMap,W=B&&!!b.clearcoatRoughnessMap,re=si&&!!b.diffuseRoughnessMap,ne=be&&!!b.iridescenceMap,me=be&&!!b.iridescenceThicknessMap,ye=In&&!!b.sheenColorMap,Q=In&&!!b.sheenRoughnessMap,ee=!!b.specularMap,xe=!!b.specularColorMap,ke=!!b.specularIntensityMap,z=$e&&!!b.transmissionMap,$=$e&&!!b.thicknessMap,ae=!!b.gradientMap,he=!!b.alphaMap,Te=b.alphaTest>0,Ee=!!b.alphaHash,Qe=!!b.extensions,oe=As;b.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(oe=n.toneMapping);let ft=St?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ve={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:ht,fragmentShader:te,defines:b.defines,customVertexShaderID:Ae,customFragmentShaderID:Ne,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:j,batching:dn,batchingColor:dn&&L._colorsTexture!==null,instancing:Je,instancingColor:Je&&L.instanceColor!==null,instancingMorph:Je&&L.morphTexture!==null,outputColorSpace:Xe===null?n.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:je,matcap:It,envMap:qt,envMapMode:qt&&H.mapping,envMapPMREM:St,envMapMaxLod:St?ft.length-1:null,envMapSize:St?ft[0].width:null,aoMap:V,lightMap:Z,bumpMap:ue,normalMap:we,displacementMap:ze,emissiveMap:Le,normalMapObjectSpace:we&&b.normalMapType===Qg,normalMapTangentSpace:we&&b.normalMapType===$u,packedNormalMap:we&&b.normalMapType===$u&&m2(b.normalMap.format),metalnessMap:mt,roughnessMap:et,anisotropy:Bt,anisotropyMap:ot,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:si,diffuseRoughnessMap:re,dispersion:ln,retroreflection:cn,iridescence:be,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:In,sheenColorMap:ye,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:xe,specularIntensityMap:ke,transmission:$e,transmissionMap:z,thicknessMap:$,gradientMap:ae,opaque:b.transparent===!1&&b.blending===To&&b.alphaToCoverage===!1,alphaMap:he,alphaTest:Te,alphaHash:Ee,combine:b.combine,mapUv:je&&p(b.map.channel),aoMapUv:V&&p(b.aoMap.channel),lightMapUv:Z&&p(b.lightMap.channel),bumpMapUv:ue&&p(b.bumpMap.channel),normalMapUv:we&&p(b.normalMap.channel),displacementMapUv:ze&&p(b.displacementMap.channel),emissiveMapUv:Le&&p(b.emissiveMap.channel),metalnessMapUv:mt&&p(b.metalnessMap.channel),roughnessMapUv:et&&p(b.roughnessMap.channel),anisotropyMapUv:ot&&p(b.anisotropyMap.channel),clearcoatMapUv:P&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(b.sheenRoughnessMap.channel),specularMapUv:ee&&p(b.specularMap.channel),specularColorMapUv:xe&&p(b.specularColorMap.channel),specularIntensityMapUv:ke&&p(b.specularIntensityMap.channel),transmissionMapUv:z&&p(b.transmissionMap.channel),thicknessMapUv:$&&p(b.thicknessMap.channel),alphaMapUv:he&&p(b.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(we||Bt),vertexNormals:!!E.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!E.attributes.uv&&(je||he),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||E.attributes.normal===void 0&&we===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:fe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:je&&b.map.isVideoTexture===!0&&wt.getTransfer(b.map.colorSpace)===Gt,decodeVideoTextureEmissive:Le&&b.emissiveMap.isVideoTexture===!0&&wt.getTransfer(b.emissiveMap.colorSpace)===Gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===rn,flipSided:b.side===hi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Qe&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&b.extensions.multiDraw===!0||dn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function y(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let F in b.defines)S.push(F),S.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(g(S,b),x(S,b)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function x(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let S=d[b.type],F;if(S){let C=Is[S];F=hc.clone(C.uniforms)}else F=b.uniforms;return F}function A(b,S){let F=u.get(S);return F!==void 0?++F.usedTimes:(F=new d2(n,S,b,s),c.push(F),u.set(S,F)),F}function _(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function R(b){o.remove(b)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:_,releaseShaderCache:R,programs:c,dispose:T}}function x2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function b2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ix(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,y,g,x){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},n[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=m,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=g,v.group=x),e++,v}function l(d,p,m,y,g,x,v){v.reversedDepth===!0&&(g=-g);let A=o(d,p,m,y,g,x);m.transmission>0?i.push(A):m.transparent===!0?s.push(A):t.push(A)}function c(d,p,m,y,g,x){let v=o(d,p,m,y,g,x);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,p){t.length>1&&t.sort(d||b2),i.length>1&&i.sort(p||Ix),s.length>1&&s.sort(p||Ix)}function f(){for(let d=e,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function y2(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Lx,n.set(i,[a])):s>=r.length?(a=new Lx,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function v2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new pe};break;case"SpotLight":t={position:new D,direction:new D,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function _2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var M2=0;function S2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function w2(n){let e=new v2,t=_2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ge,a=new Ge;function o(c){let u=0,f=0,d=0,p=0,m=0,y=0,g=0,x=0,v=0,A=0,_=0,R=0,T=0,b=0,S=0,F=0;c.sort(S2);for(let L=0,k=c.length;L<k;L++){let I=c[L],E=I.color,N=I.intensity,G=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ir?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=E.r*N,f+=E.g*N,d+=E.b*N;else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[m]=J,i.sunShadowMap[m]=H;let ce=j.getViewportCount();for(let fe=0;fe<ce;fe++)i.sunShadowMatrix[y+fe]=j.getMatrix(fe),i.sunShadowCascade[y+fe]=j._cascadeData[fe];y+=ce,m++}i.sun[p]=X,p++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,i.directionalShadow[g]=J,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=I.shadow.matrix,R++}i.directional[g]=X,g++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(E).multiplyScalar(N),X.distance=G,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[v]=X;let j=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,j.updateMatrices(I),I.castShadow&&F++),i.spotLightMatrix[v]=j.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=H,b++}v++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(E).multiplyScalar(N),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[A]=X,A++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let j=I.shadow,J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,J.shadowCameraNear=j.camera.near,J.shadowCameraFar=j.camera.far,i.pointShadow[x]=J,i.pointShadowMap[x]=H,i.pointShadowMatrix[x]=I.shadow.matrix,T++}i.point[x]=X,x++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(N),X.groundColor.copy(I.groundColor).multiplyScalar(N),i.hemi[_]=X,_++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let C=i.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==x||C.spotLength!==v||C.rectAreaLength!==A||C.hemiLength!==_||C.numSunShadows!==m||C.numDirectionalShadows!==R||C.numPointShadows!==T||C.numSpotShadows!==b||C.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=A,i.point.length=x,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-F,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=F,C.sunLength=p,C.directionalLength=g,C.pointLength=x,C.spotLength=v,C.rectAreaLength=A,C.hemiLength=_,C.numSunShadows=m,C.numDirectionalShadows=R,C.numPointShadows=T,C.numSpotShadows=b,C.numSpotMaps=S,i.version=M2++)}function l(c,u){let f=0,d=0,p=0,m=0,y=0,g=0,x=u.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let _=c[v];if(_.isSunLight){let R=i.sun[f];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(x),f++}else if(_.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),d++}else if(_.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let R=i.rectArea[y];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(_.width*.5,0,0),R.halfHeight.set(0,_.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(x),p++}else if(_.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function Dx(n){let e=new w2(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function T2(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Dx(n),e.set(s,[o])):r>=a.length?(o=new Dx(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var A2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E2=`uniform sampler2D shadow_pass;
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
}`,R2=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],C2=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Nx=new Ge,uc=new D,Pp=new D;function P2(n,e,t){let i=new Rr,s=new de,r=new de,a=new Dt,o=new tu,l=new nu,c={},u=t.maxTextureSize,f={[Xi]:hi,[hi]:Xi,[rn]:rn},d=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:A2,fragmentShader:E2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new tn;m.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new bt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let x=this.type;this.render=function(T,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Ig&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ua);let F=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(fa),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let I=x!==this.type;I&&b.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(N=>N.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,N=T.length;E<N;E++){let G=T[E],H=G.shadow;if(H===void 0){We("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let X=H.getFrameExtents();s.multiply(X),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,H.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=j,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===wo){if(G.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Sn(s.x,s.y,{format:Ir,type:zn,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new Js(s.x,s.y,Jn),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=_s,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=en,H.map.depthTexture.magFilter=en}else G.isPointLight?(H.map=new dc(s.x),H.map.depthTexture=new Ul(s.x,ls)):(H.map=new Sn(s.x,s.y),H.map.depthTexture=new Js(s.x,s.y,ls)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=_s,this.type===ua?(H.map.depthTexture.compareFunction=j?fp:up,H.map.depthTexture.minFilter=Dn,H.map.depthTexture.magFilter=Dn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=en,H.map.depthTexture.magFilter=en);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let J=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,S);let ce=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let fe=0;fe<J;fe++){let ht=H.getCamera(fe);if(G.isPointLight){let te=H.camera,Ae=H.matrix,Ne=G.distance||te.far;Ne!==te.far&&(te.far=Ne,te.updateProjectionMatrix()),uc.setFromMatrixPosition(G.matrixWorld),te.position.copy(uc),Pp.copy(te.position),Pp.add(R2[fe]),te.up.copy(C2[fe]),te.lookAt(Pp),te.updateMatrixWorld(),Ae.makeTranslation(-uc.x,-uc.y,-uc.z),Nx.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Nx,te.coordinateSystem,te.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,fe),n.clear();else{fe===0&&(n.setRenderTarget(H.map),n.clear());let te=H.getViewport(fe);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),k.viewport(a)}i=H.getFrustum(fe),_(b,S,ht,G,ce,this.type)}H.isPointLightShadow!==!0&&this.type===wo&&v(H,S),H.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(F,C,L)};function v(T,b){let S=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Sn(s.x,s.y,{format:Ir,type:zn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(b,null,S,d,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(b,null,S,p,y,null)}function A(T,b,S,F){let C=null,L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let k=C.uuid,I=b.uuid,E=c[k];E===void 0&&(E={},c[k]=E);let N=E[I];N===void 0&&(N=C.clone(),E[I]=N,b.addEventListener("dispose",R)),C=N}if(C.visible=b.visible,C.wireframe=b.wireframe,F===wo?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:f[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=n.properties.get(C);k.light=S}return C}function _(T,b,S,F,C,L){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===wo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let E=e.update(T),N=T.material;if(Array.isArray(N)){let G=E.groups;for(let H=0,X=G.length;H<X;H++){let j=G[H],J=N[j.materialIndex];if(J&&J.visible){let ce=A(T,J,F,L);T.onBeforeShadow(n,T,b,S,E,ce,j),n.renderBufferDirect(S,null,E,ce,T,j),T.onAfterShadow(n,T,b,S,E,ce,j)}}}else if(N.visible){let G=A(T,N,F,L);T.onBeforeShadow(n,T,b,S,E,G,null),n.renderBufferDirect(S,null,E,G,T,null),T.onAfterShadow(n,T,b,S,E,G,null)}}let I=T.children;for(let E=0,N=I.length;E<N;E++)_(I[E],b,S,F,C,L)}function R(T){T.target.removeEventListener("dispose",R);for(let S in c){let F=c[S],C=T.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function I2(n,e){function t(){let z=!1,$=new Dt,ae=null,he=new Dt(0,0,0,0);return{setMask:function(Te){ae!==Te&&!z&&(n.colorMask(Te,Te,Te,Te),ae=Te)},setLocked:function(Te){z=Te},setClear:function(Te,Ee,Qe,oe,ft){ft===!0&&(Te*=oe,Ee*=oe,Qe*=oe),$.set(Te,Ee,Qe,oe),he.equals($)===!1&&(n.clearColor(Te,Ee,Qe,oe),he.copy($))},reset:function(){z=!1,ae=null,he.set(-1,0,0,0)}}}function i(){let z=!1,$=!1,ae=null,he=null,Te=null;return{setReversed:function(Ee){if($!==Ee){let Qe=e.get("EXT_clip_control");Ee?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),$=Ee;let oe=Te;Te=null,this.setClear(oe)}},getReversed:function(){return $},setTest:function(Ee){Ee?Me(n.DEPTH_TEST):Je(n.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!z&&(n.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if($&&(Ee=cx[Ee]),he!==Ee){switch(Ee){case Nh:n.depthFunc(n.NEVER);break;case zh:n.depthFunc(n.ALWAYS);break;case kh:n.depthFunc(n.LESS);break;case io:n.depthFunc(n.LEQUAL);break;case Fh:n.depthFunc(n.EQUAL);break;case Uh:n.depthFunc(n.GEQUAL);break;case Oh:n.depthFunc(n.GREATER);break;case Bh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Ee}},setLocked:function(Ee){z=Ee},setClear:function(Ee){Te!==Ee&&(Te=Ee,$&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){z=!1,ae=null,he=null,Te=null,$=!1}}}function s(){let z=!1,$=null,ae=null,he=null,Te=null,Ee=null,Qe=null,oe=null,ft=null;return{setTest:function(Ve){z||(Ve?Me(n.STENCIL_TEST):Je(n.STENCIL_TEST))},setMask:function(Ve){$!==Ve&&!z&&(n.stencilMask(Ve),$=Ve)},setFunc:function(Ve,Re,gt){(ae!==Ve||he!==Re||Te!==gt)&&(n.stencilFunc(Ve,Re,gt),ae=Ve,he=Re,Te=gt)},setOp:function(Ve,Re,gt){(Ee!==Ve||Qe!==Re||oe!==gt)&&(n.stencilOp(Ve,Re,gt),Ee=Ve,Qe=Re,oe=gt)},setLocked:function(Ve){z=Ve},setClear:function(Ve){ft!==Ve&&(n.clearStencil(Ve),ft=Ve)},reset:function(){z=!1,$=null,ae=null,he=null,Te=null,Ee=null,Qe=null,oe=null,ft=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},f={},d={},p=new WeakMap,m=[],y=null,g=!1,x=null,v=null,A=null,_=null,R=null,T=null,b=null,S=new pe(0,0,0),F=0,C=!1,L=null,k=null,I=null,E=null,N=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,X=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=X>=1):j.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=X>=2);let J=null,ce={},fe=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),te=new Dt().fromArray(fe),Ae=new Dt().fromArray(ht);function Ne(z,$,ae,he){let Te=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(z,Ee),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<ae;Qe++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D($+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Ee}let Xe={};Xe[n.TEXTURE_2D]=Ne(n.TEXTURE_2D,n.TEXTURE_2D,1),Xe[n.TEXTURE_CUBE_MAP]=Ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[n.TEXTURE_2D_ARRAY]=Ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xe[n.TEXTURE_3D]=Ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(io),we(!1),ze(Xd),Me(n.CULL_FACE),Z(fa);function Me(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function Je(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function dn(z,$){return z===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===$&&d[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),d[n.DRAW_FRAMEBUFFER]=$,d[n.READ_FRAMEBUFFER]=$,!0):d[z]===$?!1:(n.bindFramebuffer(z,$),d[z]=$,!0)}function je(z){return z===n.FRAMEBUFFER&&(z=n.DRAW_FRAMEBUFFER),d[z]||null}function It(z,$){let ae=m,he=!1;if(z){ae=p.get($),ae===void 0&&(ae=[],p.set($,ae));let Te=z.textures;if(ae.length!==Te.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,Qe=Te.length;Ee<Qe;Ee++)ae[Ee]=n.COLOR_ATTACHMENT0+Ee;ae.length=Te.length,he=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,he=!0);he&&n.drawBuffers(ae)}function qt(z){return y!==z?(n.useProgram(z),y=z,!0):!1}let St={[da]:n.FUNC_ADD,[Lg]:n.FUNC_SUBTRACT,[Dg]:n.FUNC_REVERSE_SUBTRACT};St[Ng]=n.MIN,St[zg]=n.MAX;let V={[kg]:n.ZERO,[du]:n.ONE,[Fg]:n.SRC_COLOR,[Yd]:n.SRC_ALPHA,[Vg]:n.SRC_ALPHA_SATURATE,[Gg]:n.DST_COLOR,[Og]:n.DST_ALPHA,[Ug]:n.ONE_MINUS_SRC_COLOR,[Zl]:n.ONE_MINUS_SRC_ALPHA,[Hg]:n.ONE_MINUS_DST_COLOR,[Bg]:n.ONE_MINUS_DST_ALPHA,[Wg]:n.CONSTANT_COLOR,[qg]:n.ONE_MINUS_CONSTANT_COLOR,[Xg]:n.CONSTANT_ALPHA,[Kg]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(z,$,ae,he,Te,Ee,Qe,oe,ft,Ve){if(z===fa){g===!0&&(Je(n.BLEND),g=!1);return}if(g===!1&&(Me(n.BLEND),g=!0),z!==fu){if(z!==x||Ve!==C){if((v!==da||R!==da)&&(n.blendEquation(n.FUNC_ADD),v=da,R=da),Ve)switch(z){case To:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xn:n.blendFunc(n.ONE,n.ONE);break;case Kd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",z);break}else switch(z){case To:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kd:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jd:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",z);break}A=null,_=null,T=null,b=null,S.set(0,0,0),F=0,x=z,C=Ve}return}Te=Te||$,Ee=Ee||ae,Qe=Qe||he,($!==v||Te!==R)&&(n.blendEquationSeparate(St[$],St[Te]),v=$,R=Te),(ae!==A||he!==_||Ee!==T||Qe!==b)&&(n.blendFuncSeparate(V[ae],V[he],V[Ee],V[Qe]),A=ae,_=he,T=Ee,b=Qe),(oe.equals(S)===!1||ft!==F)&&(n.blendColor(oe.r,oe.g,oe.b,ft),S.copy(oe),F=ft),x=z,C=!1}function ue(z,$){z.side===rn?Je(n.CULL_FACE):Me(n.CULL_FACE);let ae=z.side===hi;$&&(ae=!ae),we(ae),z.blending===To&&z.transparent===!1?Z(fa):Z(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let he=z.stencilWrite;o.setTest(he),he&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),mt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Je(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(z){L!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),L=z)}function ze(z){z!==Cg?(Me(n.CULL_FACE),z!==k&&(z===Xd?n.cullFace(n.BACK):z===Pg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Je(n.CULL_FACE),k=z}function Le(z){z!==I&&(H&&n.lineWidth(z),I=z)}function mt(z,$,ae){z?(Me(n.POLYGON_OFFSET_FILL),(E!==$||N!==ae)&&(E=$,N=ae,a.getReversed()&&($=-$,ae=-ae),n.polygonOffset($,ae))):Je(n.POLYGON_OFFSET_FILL)}function et(z){z?Me(n.SCISSOR_TEST):Je(n.SCISSOR_TEST)}function Bt(z){z===void 0&&(z=n.TEXTURE0+G-1),J!==z&&(n.activeTexture(z),J=z)}function B(z,$,ae){ae===void 0&&(J===null?ae=n.TEXTURE0+G-1:ae=J);let he=ce[ae];he===void 0&&(he={type:void 0,texture:void 0},ce[ae]=he),(he.type!==z||he.texture!==$)&&(J!==ae&&(n.activeTexture(ae),J=ae),n.bindTexture(z,$||Xe[z]),he.type=z,he.texture=$)}function si(){let z=ce[J];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ln(){try{n.compressedTexImage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function cn(){try{n.compressedTexImage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function be(){try{n.texSubImage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function In(){try{n.texSubImage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function $e(){try{n.compressedTexSubImage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function ot(){try{n.compressedTexSubImage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function P(){try{n.texStorage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function M(){try{n.texStorage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function W(){try{n.texImage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function re(){try{n.texImage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function ne(z){return f[z]!==void 0?f[z]:n.getParameter(z)}function me(z,$){f[z]!==$&&(n.pixelStorei(z,$),f[z]=$)}function ye(z){te.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),te.copy(z))}function Q(z){Ae.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Ae.copy(z))}function ee(z,$){let ae=c.get($);ae===void 0&&(ae=new WeakMap,c.set($,ae));let he=ae.get(z);he===void 0&&(he=n.getUniformBlockIndex($,z.name),n.uniformBlockBinding($,he,he),ae.set(z,he))}function xe(z,$,ae){let Te=c.get($).get(z);l[Te]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,ae),l[Te]=ae)}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},J=null,ce={},d={},l={},p=new WeakMap,m=[],y=null,g=!1,x=null,v=null,A=null,_=null,R=null,T=null,b=null,S=new pe(0,0,0),F=0,C=!1,L=null,k=null,I=null,E=null,N=null,te.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Je,bindFramebuffer:dn,getBoundFramebuffer:je,drawBuffers:It,useProgram:qt,setBlending:Z,setMaterial:ue,setFlipSided:we,setCullFace:ze,setLineWidth:Le,setPolygonOffset:mt,setScissorTest:et,activeTexture:Bt,bindTexture:B,unbindTexture:si,compressedTexImage2D:ln,compressedTexImage3D:cn,texImage2D:W,texImage3D:re,pixelStorei:me,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:xe,texStorage2D:P,texStorage3D:M,texSubImage2D:be,texSubImage3D:In,compressedTexSubImage2D:$e,compressedTexSubImage3D:ot,scissor:ye,viewport:Q,reset:ke}}function L2(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,f=new Set,d,p=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,M){return g?new OffscreenCanvas(P,M):ao("canvas")}function v(P,M,W){let re=1,ne=ot(P);if((ne.width>W||ne.height>W)&&(re=W/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let me=Math.floor(re*ne.width),ye=Math.floor(re*ne.height);d===void 0&&(d=x(me,ye));let Q=M?x(me,ye):d;return Q.width=me,Q.height=ye,Q.getContext("2d").drawImage(P,0,0,me,ye),We("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+me+"x"+ye+")."),Q}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function A(P){return P.type===Jn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){n.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(P,M,W,re,ne,me=!1){if(P!==null){if(n[P]!==void 0)return n[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ye;re&&(ye=e.get("EXT_texture_norm16"),ye||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8),W===n.UNSIGNED_SHORT&&ye&&(Q=ye.R16_EXT),W===n.SHORT&&ye&&(Q=ye.R16_SNORM_EXT)),M===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),M===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8),W===n.UNSIGNED_SHORT&&ye&&(Q=ye.RG16_EXT),W===n.SHORT&&ye&&(Q=ye.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&(W===n.UNSIGNED_SHORT&&ye&&(Q=ye.RGB16_EXT),W===n.SHORT&&ye&&(Q=ye.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),M===n.RGBA){let ee=me?El:wt.getTransfer(ne);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=ee===Gt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&ye&&(Q=ye.RGBA16_EXT),W===n.SHORT&&ye&&(Q=ye.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(P,M){let W;return P?M===null||M===ls||M===pa?W=n.DEPTH24_STENCIL8:M===Jn?W=n.DEPTH32F_STENCIL8:M===Eo&&(W=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ls||M===pa?W=n.DEPTH_COMPONENT24:M===Jn?W=n.DEPTH_COMPONENT32F:M===Eo&&(W=n.DEPTH_COMPONENT16),W}function S(P,M){return A(P)===!0||P.isFramebufferTexture&&P.minFilter!==en&&P.minFilter!==Dn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function F(P){let M=new WeakRef(P);i.get(P).__ref=M,m.add(M),y.register(P,M,M)}function C(P){let M=i.get(P).__ref;M!==void 0&&(m.delete(M),y.unregister(M))}function L(P){I(P.target)}function k(P){E(P.target)}function I(P){P.removeEventListener("dispose",L),C(P),G(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function E(P){P.removeEventListener("dispose",k),C(P),X(P)}function N(){for(let P of m){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?E(M):I(M))}m.clear(),f.clear()}function G(P){let M=i.get(P);if(M.__webglInit===void 0)return;let W=P.source,re=p.get(W);if(re){let ne=re[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&H(P),Object.keys(re).length===0&&p.delete(W)}i.remove(P)}function H(P){let M=i.get(P);n.deleteTexture(M.__webglTexture);let W=P.source,re=p.get(W);delete re[M.__cacheKey],a.memory.textures--}function X(P){let M=i.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&I(W),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let me=0;me<M.__webglFramebuffer[ne].length;me++)n.deleteFramebuffer(M.__webglFramebuffer[ne][me]);else n.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)n.deleteFramebuffer(M.__webglFramebuffer[ne]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=P.textures;for(let ne=0,me=re.length;ne<me;ne++){let ye=i.get(re[ne]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(re[ne])}i.remove(P)}let j=0;function J(){j=0}function ce(){return j}function fe(P){j=P}function ht(){let P=j;return P>=s.maxTextures&&We("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function te(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function Ae(P,M){let W=i.get(P);if(P.isVideoTexture&&In(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let re=P.image;if(re===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,P,M);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+M)}function Ne(P,M){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Z(W,P,M);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+M)}function Xe(P,M){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Z(W,P,M);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+M)}function Me(P,M){let W=i.get(P);if(P.version>0&&W.__version!==P.version){ue(W,P,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+M)}let Je={[Gn]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[so]:n.MIRRORED_REPEAT},dn={[en]:n.NEAREST,[Ao]:n.NEAREST_MIPMAP_NEAREST,[tc]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[pu]:n.LINEAR_MIPMAP_NEAREST,[Es]:n.LINEAR_MIPMAP_LINEAR},je={[tx]:n.NEVER,[dp]:n.ALWAYS,[nx]:n.LESS,[up]:n.LEQUAL,[ix]:n.EQUAL,[fp]:n.GEQUAL,[sx]:n.GREATER,[rx]:n.NOTEQUAL};function It(P,M){let W=M.magFilter,re=M.minFilter;if(M.type===Jn&&M.format!==_s&&M.format!==Rs&&e.has("OES_texture_float_linear")===!1&&((W!==en||re!==en&&re!==Ao)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=en,re=re!==en&&re!==Dn&&M.mipmaps.length>0?Ao:en),n.texParameteri(P,n.TEXTURE_WRAP_S,Je[M.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Je[M.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Je[M.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,dn[W]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,dn[re]),M.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,je[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==tc&&M.minFilter!==Es||M.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function qt(P,M){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",L),F(M));let re=M.source,ne=p.get(re);ne===void 0&&(ne={},p.set(re,ne));let me=te(M);if(me!==P.__cacheKey){ne[me]===void 0&&(ne[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[me].usedTimes++;let ye=ne[P.__cacheKey];ye!==void 0&&(ne[P.__cacheKey].usedTimes--,ye.usedTimes===0&&H(M)),P.__cacheKey=me,P.__webglTexture=ne[me].texture}return W}function St(P,M,W){return Math.floor(Math.floor(P/W)/M)}function V(P,M,W,re){let me=P.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,W,re,M.data);else{me.sort((ke,z)=>ke.start-z.start);let ye=0;for(let ke=1;ke<me.length;ke++){let z=me[ye],$=me[ke],ae=z.start+z.count,he=St($.start,M.width,4),Te=St(z.start,M.width,4);$.start<=ae+1&&he===Te&&St($.start+$.count-1,M.width,4)===he?z.count=Math.max(z.count,$.start+$.count-z.start):(++ye,me[ye]=$)}me.length=ye+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ke=0,z=me.length;ke<z;ke++){let $=me[ke],ae=Math.floor($.start/4),he=Math.ceil($.count/4),Te=ae%M.width,Ee=Math.floor(ae/M.width),Qe=he,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,Te,Ee,Qe,oe,W,re,M.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function Z(P,M,W){let re=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=n.TEXTURE_3D);let ne=qt(P,M),me=M.source;t.bindTexture(re,P.__webglTexture,n.TEXTURE0+W);let ye=i.get(me);if(me.version!==ye.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let oe=wt.getPrimaries(wt.workingColorSpace),ft=M.colorSpace===rr?null:wt.getPrimaries(M.colorSpace),Ve=M.colorSpace===rr||oe===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=v(M.image,!1,s.maxTextureSize);ee=$e(M,ee);let xe=r.convert(M.format,M.colorSpace),ke=r.convert(M.type),z=T(M.internalFormat,xe,ke,M.normalized,M.colorSpace,M.isVideoTexture);It(re,M);let $,ae=M.mipmaps,he=M.isVideoTexture!==!0,Te=ye.__version===void 0||ne===!0,Ee=me.dataReady,Qe=S(M,ee);if(M.isDepthTexture)z=b(M.format===Rs,M.type),Te&&(he?t.texStorage2D(n.TEXTURE_2D,1,z,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,z,ee.width,ee.height,0,xe,ke,null));else if(M.isDataTexture)if(ae.length>0){he&&Te&&t.texStorage2D(n.TEXTURE_2D,Qe,z,ae[0].width,ae[0].height);for(let oe=0,ft=ae.length;oe<ft;oe++)$=ae[oe],he?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,xe,ke,$.data):t.texImage2D(n.TEXTURE_2D,oe,z,$.width,$.height,0,xe,ke,$.data);M.generateMipmaps=!1}else he?(Te&&t.texStorage2D(n.TEXTURE_2D,Qe,z,ee.width,ee.height),Ee&&V(M,ee,xe,ke)):t.texImage2D(n.TEXTURE_2D,0,z,ee.width,ee.height,0,xe,ke,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){he&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,z,ae[0].width,ae[0].height,ee.depth);for(let oe=0,ft=ae.length;oe<ft;oe++)if($=ae[oe],M.format!==Ki)if(xe!==null)if(he){if(Ee)if(M.layerUpdates.size>0){let Ve=Sp($.width,$.height,M.format,M.type);for(let Re of M.layerUpdates){let gt=$.data.subarray(Re*Ve/$.data.BYTES_PER_ELEMENT,(Re+1)*Ve/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Re,$.width,$.height,1,xe,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,ee.depth,xe,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,z,$.width,$.height,ee.depth,0,$.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,ee.depth,xe,ke,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,z,$.width,$.height,ee.depth,0,xe,ke,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{he&&Te&&t.texStorage2D(n.TEXTURE_2D,Qe,z,ae[0].width,ae[0].height);for(let oe=0,ft=ae.length;oe<ft;oe++)$=ae[oe],M.format!==Ki?xe!==null?he?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,xe,$.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,z,$.width,$.height,0,$.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,xe,ke,$.data):t.texImage2D(n.TEXTURE_2D,oe,z,$.width,$.height,0,xe,ke,$.data)}else if(M.isDataArrayTexture)if(he){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,z,ee.width,ee.height,ee.depth),Ee)if(M.layerUpdates.size>0){let oe=Sp(ee.width,ee.height,M.format,M.type);for(let ft of M.layerUpdates){let Ve=ee.data.subarray(ft*oe/ee.data.BYTES_PER_ELEMENT,(ft+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,ee.width,ee.height,1,xe,ke,Ve)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,ke,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,ee.width,ee.height,ee.depth,0,xe,ke,ee.data);else if(M.isData3DTexture)he?(Te&&t.texStorage3D(n.TEXTURE_3D,Qe,z,ee.width,ee.height,ee.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,ke,ee.data)):t.texImage3D(n.TEXTURE_3D,0,z,ee.width,ee.height,ee.depth,0,xe,ke,ee.data);else if(M.isFramebufferTexture){if(Te)if(he)t.texStorage2D(n.TEXTURE_2D,Qe,z,ee.width,ee.height);else{let oe=ee.width,ft=ee.height;for(let Ve=0;Ve<Qe;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,z,oe,ft,0,xe,ke,null),oe>>=1,ft>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==oe){oe.appendChild(ee),f.add(M),oe.onpaint=gt=>{let An=gt.changedElements;for(let es of f)An.includes(es.image)&&(es.needsUpdate=!0)},oe.requestPaint();return}let ft;try{ft=oe.getElementImageDefaultSize(ee)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;oe.requestPaint();return}let Ve=Math.ceil(ft.width),Re=Math.ceil(ft.height);if(Ve===0||Re===0)return;(Te||P.__width!==Ve||P.__height!==Re)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ve,Re,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ve,P.__height=Re),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:Ve,height:Re}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(he&&Te){let oe=ot(ae[0]);t.texStorage2D(n.TEXTURE_2D,Qe,z,oe.width,oe.height)}for(let oe=0,ft=ae.length;oe<ft;oe++)$=ae[oe],he?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,xe,ke,$):t.texImage2D(n.TEXTURE_2D,oe,z,xe,ke,$);M.generateMipmaps=!1}else if(he){if(Te){let oe=ot(ee);t.texStorage2D(n.TEXTURE_2D,Qe,z,oe.width,oe.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,ke,ee)}else t.texImage2D(n.TEXTURE_2D,0,z,xe,ke,ee);A(M)&&M.mipmapsAutoUpdate===!0&&_(re),ye.__version=me.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ue(P,M,W){if(M.image.length!==6)return;let re=qt(P,M),ne=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let me=i.get(ne);if(ne.version!==me.__version||re===!0){t.activeTexture(n.TEXTURE0+W);let ye=wt.getPrimaries(wt.workingColorSpace),Q=M.colorSpace===rr?null:wt.getPrimaries(M.colorSpace),ee=M.colorSpace===rr||ye===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let xe=M.isCompressedTexture||M.image[0].isCompressedTexture,ke=M.image[0]&&M.image[0].isDataTexture,z=[];for(let Re=0;Re<6;Re++)!xe&&!ke?z[Re]=v(M.image[Re],!0,s.maxCubemapSize):z[Re]=ke?M.image[Re].image:M.image[Re],z[Re]=$e(M,z[Re]);let $=z[0],ae=r.convert(M.format,M.colorSpace),he=r.convert(M.type),Te=T(M.internalFormat,ae,he,M.normalized,M.colorSpace),Ee=M.isVideoTexture!==!0,Qe=me.__version===void 0||re===!0,oe=ne.dataReady,ft=S(M,$);It(n.TEXTURE_CUBE_MAP,M);let Ve;if(M.isDepthTexture){if(Te=b(M.format===Rs,M.type),Qe)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,$.width,$.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,$.width,$.height,0,ae,he,null)}else if(xe){Ee&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Te,$.width,$.height);for(let Re=0;Re<6;Re++){Ve=z[Re].mipmaps;for(let gt=0;gt<Ve.length;gt++){let An=Ve[gt];M.format!==Ki?ae!==null?Ee?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt,0,0,An.width,An.height,ae,An.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt,Te,An.width,An.height,0,An.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt,0,0,An.width,An.height,ae,he,An.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt,Te,An.width,An.height,0,ae,he,An.data)}}}else{if(Ve=M.mipmaps,Ee&&Qe){Ve.length>0&&ft++;let Re=ot(z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Te,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(ke){Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,z[Re].width,z[Re].height,ae,he,z[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,z[Re].width,z[Re].height,0,ae,he,z[Re].data);for(let gt=0;gt<Ve.length;gt++){let es=Ve[gt].image[Re].image;Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt+1,0,0,es.width,es.height,ae,he,es.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt+1,Te,es.width,es.height,0,ae,he,es.data)}}else{Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ae,he,z[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,ae,he,z[Re]);for(let gt=0;gt<Ve.length;gt++){let An=Ve[gt];Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt+1,0,0,ae,he,An.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt+1,Te,ae,he,An.image[Re])}}}A(M)&&M.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),me.__version=ne.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function we(P,M,W,re,ne,me){let ye=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),ee=T(W.internalFormat,ye,Q,W.normalized,W.colorSpace),xe=i.get(M),ke=i.get(W);if(ke.__renderTarget=M,!xe.__hasExternalTextures){let z=Math.max(1,M.width>>me),$=Math.max(1,M.height>>me);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,me,ee,z,$,M.depth,0,ye,Q,null):t.texImage2D(ne,me,ee,z,$,0,ye,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),be(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ne,ke.__webglTexture,0,cn(M)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ne,ke.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(P,M,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),M.depthBuffer){let re=M.depthTexture,ne=re&&re.isDepthTexture?re.type:null,me=b(M.stencilBuffer,ne),ye=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,cn(M),me,M.width,M.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,cn(M),me,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,me,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,P)}else{let re=M.textures;for(let ne=0;ne<re.length;ne++){let me=re[ne],ye=r.convert(me.format,me.colorSpace),Q=r.convert(me.type),ee=T(me.internalFormat,ye,Q,me.normalized,me.colorSpace);be(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,cn(M),ee,M.width,M.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,cn(M),ee,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ee,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(P,M,W){let re=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(M.depthTexture);ne.__renderTarget=M;let me=re?M.depthTexture.image[0]:M.depthTexture.image;(!ne.__webglTexture||me.width!==M.width||me.height!==M.height)&&(me.width=M.width,me.height=M.height,M.depthTexture.needsUpdate=!0),re?Me(M.depthTexture,0):Ae(M.depthTexture,0);let ye=ne.__webglTexture,Q=cn(M),ee=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,xe=M.depthTexture.format===Rs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===_s)be(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ee,ye,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ee,ye,0);else if(M.depthTexture.format===Rs)be(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ee,ye,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ee,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(P){let M=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=re}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)Le(M.__webglFramebuffer[re],P,re);else P.texture.mipmaps.length>0?Le(M.__webglFramebuffer[0],P,0):Le(M.__webglFramebuffer,P,0);else if(W){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=n.createRenderbuffer(),ze(M.__webglDepthbuffer[re],P,!1);else{let ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ze(M.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(P,M,W){let re=i.get(P);M!==void 0&&we(re.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&mt(P)}function Bt(P){let M=P.texture,W=i.get(P),re=i.get(M);P.addEventListener("dispose",k),F(P);let ne=P.textures,me=P.isWebGLCubeRenderTarget===!0,ye=ne.length>1;if(ye||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=M.version,a.memory.textures++),me){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let ee=0;ee<M.mipmaps.length;ee++)W.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else W.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)W.__webglFramebuffer[Q]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ye)for(let Q=0,ee=ne.length;Q<ee;Q++){let xe=i.get(ne[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&be(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let ee=ne[Q];W.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let xe=r.convert(ee.format,ee.colorSpace),ke=r.convert(ee.type),z=T(ee.internalFormat,xe,ke,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),$=cn(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,z,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),ze(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),It(n.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)we(W.__webglFramebuffer[Q][ee],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else we(W.__webglFramebuffer[Q],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(M)?_(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let Q=0,ee=ne.length;Q<ee;Q++){let xe=ne[Q],ke=i.get(xe),z=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(z=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,ke.__webglTexture),It(z,xe),we(W.__webglFramebuffer,P,xe,n.COLOR_ATTACHMENT0+Q,z,0),A(xe)&&_(z)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),It(Q,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)we(W.__webglFramebuffer[ee],P,M,n.COLOR_ATTACHMENT0,Q,ee);else we(W.__webglFramebuffer,P,M,n.COLOR_ATTACHMENT0,Q,0);A(M)?_(Q):M.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&mt(P)}function B(P){let M=P.textures;for(let W=0,re=M.length;W<re;W++){let ne=M[W];if(A(ne)&&ne.mipmapsAutoUpdate===!0){let me=R(P),ye=i.get(ne).__webglTexture;t.bindTexture(me,ye),_(me),t.unbindTexture()}}}let si=[];function ln(P){if(P.samples>0){if(be(P)===!1){let M=P.textures,W=P.width,re=P.height,ne=n.COLOR_BUFFER_BIT,me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(P),Q=M.length>1;if(Q)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);let ke=i.get(M[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,W,re,0,0,W,re,ne,n.NEAREST),l===!0&&(si.length=0,si.push(n.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&si.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,si))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);let ke=i.get(M[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function cn(P){return Math.min(s.maxSamples,P.samples)}function be(P){let M=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function In(P){let M=a.render.frame;u.get(P)!==M&&(u.set(P,M),P.update())}function $e(P,M){let W=P.colorSpace,re=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==oi&&W!==rr&&(wt.getTransfer(W)===Gt?(re!==Ki||ne!==vi)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",W)),M}function ot(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=J,this.getTextureUnits=ce,this.setTextureUnits=fe,this.setTexture2D=Ae,this.setTexture2DArray=Ne,this.setTexture3D=Xe,this.setTextureCube=Me,this.rebindTextures=et,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=be,this.dispose=N}function D2(n,e){function t(i,s=rr){let r,a=wt.getTransfer(s);if(i===vi)return n.UNSIGNED_BYTE;if(i===gu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ap)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===op)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sp)return n.BYTE;if(i===rp)return n.SHORT;if(i===Eo)return n.UNSIGNED_SHORT;if(i===mu)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===lp)return n.ALPHA;if(i===cp)return n.RGB;if(i===Ki)return n.RGBA;if(i===_s)return n.DEPTH_COMPONENT;if(i===Rs)return n.DEPTH_STENCIL;if(i===bu)return n.RED;if(i===yu)return n.RED_INTEGER;if(i===Ir)return n.RG;if(i===vu)return n.RG_INTEGER;if(i===_u)return n.RGBA_INTEGER;if(i===nc||i===ic||i===sc||i===rc)if(a===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mu||i===Su||i===wu||i===Tu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Su)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Au||i===Eu||i===Ru||i===Cu||i===Pu||i===ac||i===Iu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Au||i===Eu)return a===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ru)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cu)return r.COMPRESSED_R11_EAC;if(i===Pu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ac)return r.COMPRESSED_RG11_EAC;if(i===Iu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Lu||i===Du||i===Nu||i===zu||i===ku||i===Fu||i===Uu||i===Ou||i===Bu||i===Gu||i===Hu||i===Vu||i===Wu||i===qu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lu)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Du)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nu)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zu)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ku)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fu)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uu)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ou)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bu)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gu)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hu)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vu)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wu)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qu)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xu||i===Ku||i===ju)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xu)return a===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ku)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ju)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yu||i===Ju||i===oc||i===Zu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ju)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var N2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z2=`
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

}`,Up=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ol(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yt({vertexShader:N2,fragmentShader:z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new dt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Op=class extends Ms{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new Up,x={},v=t.getContextAttributes(),A=null,_=null,R=[],T=[],b=new de,S=null,F=null,C=new pn;C.viewport=new Dt;let L=new pn;L.viewport=new Dt;let k=[C,L],I=new hu,E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let Ae=R[te];return Ae===void 0&&(Ae=new co,R[te]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(te){let Ae=R[te];return Ae===void 0&&(Ae=new co,R[te]=Ae),Ae.getGripSpace()},this.getHand=function(te){let Ae=R[te];return Ae===void 0&&(Ae=new co,R[te]=Ae),Ae.getHandSpace()};function G(te){let Ae=T.indexOf(te.inputSource);if(Ae===-1)return;let Ne=R[Ae];Ne!==void 0&&(Ne.update(te.inputSource,te.frame,c||a),Ne.dispatchEvent({type:te.type,data:te.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",X);for(let te=0;te<R.length;te++){let Ae=T[te];Ae!==null&&(T[te]=null,R[te].disconnect(Ae))}E=null,N=null,g.reset();for(let te in x)delete x[te];if(e.setRenderTarget(A),p=null,d=null,f=null,s=null,_=null,ht.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),F!==null){let te=F.camera;te.fov=F.fov,te.zoom=F.zoom,te.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Xe=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=v.stencil?Rs:_s,Xe=v.stencil?pa:ls);let Je={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Je),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Sn(d.textureWidth,d.textureHeight,{format:Ki,type:vi,depthTexture:new Js(d.textureWidth,d.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ne={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Sn(p.framebufferWidth,p.framebufferHeight,{format:Ki,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(te){for(let Ae=0;Ae<te.removed.length;Ae++){let Ne=te.removed[Ae],Xe=T.indexOf(Ne);Xe>=0&&(T[Xe]=null,R[Xe].disconnect(Ne))}for(let Ae=0;Ae<te.added.length;Ae++){let Ne=te.added[Ae],Xe=T.indexOf(Ne);if(Xe===-1){for(let Je=0;Je<R.length;Je++)if(Je>=T.length){T.push(Ne),Xe=Je;break}else if(T[Je]===null){T[Je]=Ne,Xe=Je;break}if(Xe===-1)break}let Me=R[Xe];Me&&Me.connect(Ne)}}function j(te,Ae){Ae===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(Ae.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let Ae=te.near,Ne=te.far;g.texture!==null&&(g.depthNear>0&&(Ae=g.depthNear),g.depthFar>0&&(Ne=g.depthFar)),I.near=L.near=C.near=Ae,I.far=L.far=C.far=Ne,(E!==I.near||N!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),E=I.near,N=I.far),I.layers.mask=te.layers.mask|6,C.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let Xe=te.parent,Me=I.cameras;j(I,Xe);for(let Je=0;Je<Me.length;Je++)j(Me[Je],Xe);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&te.isPerspectiveCamera&&(F={camera:te,fov:te.fov,zoom:te.zoom}),J(te,I,Xe)};function J(te,Ae,Ne){Ne===null?te.matrix.copy(Ae.matrixWorld):(te.matrix.copy(Ne.matrixWorld),te.matrix.invert(),te.matrix.multiply(Ae.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(Ae.projectionMatrix),te.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=sa*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(te){return x[te]};let ce=null;function fe(te,Ae){if(u=Ae.getViewerPose(c||a),m=Ae,u!==null){let Ne=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Xe=!1;Ne.length!==I.cameras.length&&(I.cameras.length=0,Xe=!0);for(let je=0;je<Ne.length;je++){let It=Ne[je],qt=null;if(p!==null)qt=p.getViewport(It);else{let V=f.getViewSubImage(d,It);qt=V.viewport,je===0&&(e.setRenderTargetTextures(_,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(_))}let St=k[je];St===void 0&&(St=new pn,St.layers.enable(je),St.viewport=new Dt,k[je]=St),St.matrix.fromArray(It.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(It.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(qt.x,qt.y,qt.width,qt.height),je===0&&(I.matrix.copy(St.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Xe===!0&&I.cameras.push(St)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let je=f.getDepthInformation(Ne[0]);je&&je.isValid&&je.texture&&g.init(je,s.renderState)}if(Me&&Me.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let je=0;je<Ne.length;je++){let It=Ne[je].camera;if(It){let qt=x[It];qt||(qt=new Ol,x[It]=qt);let St=f.getCameraImage(It);qt.sourceTexture=St}}}}for(let Ne=0;Ne<R.length;Ne++){let Xe=T[Ne],Me=R[Ne];Xe!==null&&Me!==void 0&&Me.update(Xe,Ae,c||a)}ce&&ce(te,Ae),Ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ae}),m=null}let ht=new zx;ht.setAnimationLoop(fe),this.setAnimationLoop=function(te){ce=te},this.dispose=function(){}}},k2=new Ge,qx=new at;qx.set(-1,0,0,0,1,0,0,0,1);function F2(n,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,vp(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,v,A,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&p(g,x,_)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,v,A):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===hi&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===hi&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=e.get(x),A=v.envMap,_=v.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(k2.makeRotationFromEuler(_)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qx),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,A){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=A*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===hi&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let v=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function U2(n,e,t,i){let s={},r={};function a(v,A){let _=A.program;i.uniformBlockBinding(v,_,s[v.id])}function o(v,A){let _=s[v.id];_===void 0&&(m(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",g));let R=A.program;i.updateUBOMapping(v,R);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let A=n.createBuffer(),_=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,_,R),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],_=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,b=_.length;T<b;T++){let S=_[T];if(Array.isArray(S))for(let F=0,C=S.length;F<C;F++)u(S[F],T,F,R);else u(S,T,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,A,_,R){if(d(v,A,_,R)===!0){let T=v.__offset,b=v.value;if(Array.isArray(b)){let S=0;for(let F=0;F<b.length;F++){let C=b[F],L=y(C,!0);f(C,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function f(v,A,_){typeof v=="number"||typeof v=="boolean"?A[_]=v:v.isMatrix3?(A[_]=v.elements[0],A[_+1]=v.elements[1],A[_+2]=v.elements[2],A[_+3]=0,A[_+4]=v.elements[3],A[_+5]=v.elements[4],A[_+6]=v.elements[5],A[_+7]=0,A[_+8]=v.elements[6],A[_+9]=v.elements[7],A[_+10]=v.elements[8],A[_+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-_),_):v.toArray(A,_)}function d(v,A,_,R){let T=v.value,b=A+"_"+_;if(Array.isArray(T)){R[b]===void 0&&(R[b]=[]);let S=R[b],F=!1;for(let C=0;C<T.length;C++)p(T[C],S,C)===!0&&(F=!0);return F}return p(T,R,b)}function p(v,A,_){if(A[_]===void 0)return typeof v=="number"||typeof v=="boolean"?A[_]=v:ArrayBuffer.isView(v)?A[_]=v.slice():A[_]=v.clone(),!0;{let R=A[_];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(v){let A=v.uniforms,_=0,R=16;for(let b=0,S=A.length;b<S;b++){let F=Array.isArray(A[b])?A[b]:[A[b]];for(let C=0,L=F.length;C<L;C++){let k=F[C],I=Array.isArray(k.value)?k.value:[k.value],E=Array.isArray(A[b])||Array.isArray(k.value),N=_;for(let H=0,X=I.length;H<X;H++){let j=I[H],J=y(j,E),ce=_%R,fe=ce%J.boundary,ht=ce+fe;_+=fe,ht!==0&&R-ht<J.storage&&(_+=R-ht),H===0&&(N=_),_+=J.storage}let G=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new G((_-N)/Float32Array.BYTES_PER_ELEMENT),k.__offset=N}}let T=_%R;return T>0&&(_+=R-T),v.__size=_,v.__cache={},this}function y(v,A){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let A=v.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}var O2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ps=null;function B2(){return Ps===null&&(Ps=new xo(O2,16,16,Ir,zn),Ps.name="DFG_LUT",Ps.minFilter=Dn,Ps.magFilter=Dn,Ps.wrapS=Gi,Ps.wrapT=Gi,Ps.generateMipmaps=!1,Ps.needsUpdate=!0),Ps}var af=class{constructor(e={}){let{canvas:t=ax(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=vi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=p,g=new Set([_u,vu,yu]),x=new Set([vi,ls,Eo,pa,gu,xu]),v=new Uint32Array(4),A=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,b=[],S=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,k=null,I=null,E=null,N=null;this._outputColorSpace=Qt;let G=0,H=0,X=null,j=-1,J=null,ce=new Dt,fe=new Dt,ht=null,te=new pe(0),Ae=0,Ne=t.width,Xe=t.height,Me=1,Je=null,dn=null,je=new Dt(0,0,Ne,Xe),It=new Dt(0,0,Ne,Xe),qt=!1,St=new Rr,V=new Wh,Z=!1,ue=!1,we=new Ge,ze=new D,Le=new Dt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function Bt(){return X===null?Me:1}let B=i;function si(w,U){return t.getContext(w,U)}let ln,cn,be,In,$e,ot,P,M,W,re,ne,me,ye,Q,ee,xe,ke,z,$,ae,he,Te,Ee;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Re,!1),B===null){let U="webgl2";if(B=si(U,w),B===null)throw si(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(w){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ze("WebGLRenderer: "+w.message),w}function Qe(){ln=new ZM(B),ln.init(),he=new D2(B,ln),cn=new BM(B,ln,e,he),be=new I2(B,ln),cn.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),I=B.createFramebuffer(),E=B.createFramebuffer(),N=B.createFramebuffer(),In=new eS(B),$e=new x2,ot=new L2(B,ln,be,$e,cn,he,In),P=new JM(C),M=new Q1(B),Te=new UM(B,M),W=new $M(B,M,In,Te),re=new nS(B,W,M,Te,In),z=new tS(B,cn,ot),ee=new GM($e),ne=new g2(C,P,ln,cn,Te,ee),me=new F2(C,$e),ye=new y2,Q=new T2(ln),ke=new FM(C,P,be,re,m,l),xe=new P2(C,re,cn),Ee=new U2(B,In,cn,be),$=new OM(B,ln,In),ae=new QM(B,ln,In),In.programs=ne.programs,C.capabilities=cn,C.extensions=ln,C.properties=$e,C.renderLists=ye,C.shadowMap=xe,C.state=be,C.info=In}y!==vi&&(F=new sS(y,t.width,t.height,o,s,r));let oe=new Op(C,B);this.xr=oe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=ln.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ln.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(w){w===void 0||w===Me||(Me=w,this.setSize(Ne,Xe,!1))},this.getSize=function(w){return w.set(Ne,Xe)},this.setSize=function(w,U,Y=!0){if(oe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=w,Xe=U,t.width=Math.floor(w*Me),t.height=Math.floor(U*Me),Y===!0&&(t.style.width=w+"px",t.style.height=U+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Ne*Me,Xe*Me).floor()},this.setDrawingBufferSize=function(w,U,Y){Ne=w,Xe=U,Me=Y,t.width=Math.floor(w*Y),t.height=Math.floor(U*Y),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(y===vi){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ce)},this.getViewport=function(w){return w.copy(je)},this.setViewport=function(w,U,Y,q){w.isVector4?je.set(w.x,w.y,w.z,w.w):je.set(w,U,Y,q),be.viewport(ce.copy(je).multiplyScalar(Bt()).round())},this.getScissor=function(w){return w.copy(It)},this.setScissor=function(w,U,Y,q){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,U,Y,q),be.scissor(fe.copy(It).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(w){be.setScissorTest(qt=w)},this.setOpaqueSort=function(w){Je=w},this.setTransparentSort=function(w){dn=w},this.getClearColor=function(w){return w.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,Y=!0){let q=0;if(w){let K=!1;if(X!==null){let ve=X.texture.format;K=g.has(ve)}if(K){let ve=X.texture.type,Ue=x.has(ve),_e=ke.getClearColor(),Pe=ke.getClearAlpha(),Ke=_e.r,tt=_e.g,Lt=_e.b;Ue?(v[0]=Ke,v[1]=tt,v[2]=Lt,v[3]=Pe,B.clearBufferuiv(B.COLOR,0,v)):(A[0]=Ke,A[1]=tt,A[2]=Lt,A[3]=Pe,B.clearBufferiv(B.COLOR,0,A))}else q|=B.COLOR_BUFFER_BIT}U&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),F!==null&&F.dispose(),ke.dispose(),ye.dispose(),Q.dispose(),ot.dispose(),$e.dispose(),P.dispose(),re.dispose(),W.dispose(),Te.dispose(),Ee.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",T0),oe.removeEventListener("sessionend",A0),jr.stop()};function ft(w){w.preventDefault(),Rl("WebGLRenderer: Context Lost."),L=!0}function Ve(){Rl("WebGLRenderer: Context Restored."),L=!1;let w=In.autoReset,U=xe.enabled,Y=xe.autoUpdate,q=xe.needsUpdate,K=xe.type;Qe(),In.autoReset=w,xe.enabled=U,xe.autoUpdate=Y,xe.needsUpdate=q,xe.type=K}function Re(w){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function gt(w){let U=w.target;U.removeEventListener("dispose",gt),An(U)}function An(w){es(w),$e.remove(w)}function es(w){let U=$e.get(w).programs;U!==void 0&&(U.forEach(function(Y){ne.releaseProgram(Y)}),(w.isShaderMaterial||w.isNodeMaterial)&&ne.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,Y,q,K,ve){U===null&&(U=mt);let Ue=K.isMesh&&K.matrixWorld.determinantAffine()<0,_e=Uy(w,U,Y,q,K);be.setMaterial(q,Ue);let Pe=Y.index,Ke=1;if(q.wireframe===!0){if(Pe=W.getWireframeAttribute(Y),Pe===void 0)return;Ke=2}let tt=Y.drawRange,Lt=Y.attributes.position,He=tt.start*Ke,Et=(tt.start+tt.count)*Ke;ve!==null&&(He=Math.max(He,ve.start*Ke),Et=Math.min(Et,(ve.start+ve.count)*Ke)),Pe!==null?(He=Math.max(He,0),Et=Math.min(Et,Pe.count)):Lt!=null&&(He=Math.max(He,0),Et=Math.min(Et,Lt.count));let _n=Et-He;if(_n<0||_n===1/0)return;Te.setup(K,q,_e,Y,Pe);let $t,Kt=$;if(Pe!==null&&($t=M.get(Pe),Kt=ae,Kt.setIndex($t)),K.isMesh)q.wireframe===!0?(be.setLineWidth(q.wireframeLinewidth*Bt()),Kt.setMode(B.LINES)):Kt.setMode(B.TRIANGLES);else if(K.isLine){let qn=q.linewidth;qn===void 0&&(qn=1),be.setLineWidth(qn*Bt()),K.isLineSegments?Kt.setMode(B.LINES):K.isLineLoop?Kt.setMode(B.LINE_LOOP):Kt.setMode(B.LINE_STRIP)}else K.isPoints?Kt.setMode(B.POINTS):K.isSprite&&Kt.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(ln.get("WEBGL_multi_draw"))Kt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let qn=K._multiDrawStarts,Oe=K._multiDrawCounts,ri=K._multiDrawCount,Ut=Pe?M.get(Pe).bytesPerElement:1,Yr=$e.get(q).currentProgram.getUniforms();for(let Xn=0;Xn<ri;Xn++)Yr.setValue(B,"_gl_DrawID",Xn),Kt.render(qn[Xn]/Ut,Oe[Xn])}else if(K.isInstancedMesh)Kt.renderInstances(He,_n,K.count);else if(Y.isInstancedBufferGeometry){let qn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Oe=Math.min(Y.instanceCount,qn);Kt.renderInstances(He,_n,Oe)}else Kt.render(He,_n)};function w0(w,U,Y,q){k!==null&&w.isNodeMaterial&&k.setObject(q,w),Z===!0&&ee.setState(w,Y,!1),w.transparent===!0&&w.side===rn&&w.forceSinglePass===!1?(w.side=hi,w.needsUpdate=!0,cl(w,U,q),w.side=Xi,w.needsUpdate=!0,cl(w,U,q),w.side=rn):cl(w,U,q)}this.compile=function(w,U,Y=null){Y===null&&(Y=w),k!==null&&k.renderStart(w,U,Y),T=Q.get(Y),T.init(U),S.push(T),Y.traverseVisible(function(K){K.isLight&&K.layers.test(U.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),w!==Y&&w.traverseVisible(function(K){K.isLight&&K.layers.test(U.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),ue=this.localClippingEnabled,Z=ee.init(this.clippingPlanes,ue),Z===!0&&ee.setGlobalState(this.clippingPlanes,U),k!==null&&xe.render(T.state.shadowsArray,Y,U);let q=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ve=K.material;if(ve)if(Array.isArray(ve))for(let Ue=0;Ue<ve.length;Ue++){let _e=ve[Ue];w0(_e,Y,U,K),q.add(_e)}else w0(ve,Y,U,K),q.add(ve)}),T=S.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(w,U,Y=null){let q=this.compile(w,U,Y);return new Promise(K=>{function ve(){if(q.forEach(function(Ue){let Pe=$e.get(Ue).currentProgram;(Pe===void 0||Pe.isReady())&&q.delete(Ue)}),q.size===0){K(w);return}setTimeout(ve,10)}ln.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let nd=null;function ky(w){nd&&nd(w)}function T0(){jr.stop()}function A0(){jr.start()}let jr=new zx;jr.setAnimationLoop(ky),typeof self<"u"&&jr.setContext(self),this.setAnimationLoop=function(w){nd=w,oe.setAnimationLoop(w),w===null?jr.stop():jr.start()},oe.addEventListener("sessionstart",T0),oe.addEventListener("sessionend",A0),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(w,U);let Y=oe.enabled===!0&&oe.isPresenting===!0,q=F!==null&&(X===null||Y)&&F.begin(C,X);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(U),U=oe.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,U,X),T=Q.get(w,S.length),T.init(U),T.state.textureUnits=ot.getTextureUnits(),S.push(T),we.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?V.setFromArrayCamera(U):St.setFromProjectionMatrix(we,Hi,U.reversedDepth),ue=this.localClippingEnabled,Z=ee.init(this.clippingPlanes,ue),R=ye.get(w,b.length),R.init(),b.push(R),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ue=C.xr.getDepthSensingMesh();Ue!==null&&id(Ue,U,-1/0,C.sortObjects)}id(w,U,0,C.sortObjects),R.finish(),k!==null&&k.updateLights(T.state.lightsArray),C.sortObjects===!0&&R.sort(Je,dn),et=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,et&&ke.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),Z===!0&&ee.beginShadows();let K=T.state.shadowsArray;if(xe.render(K,w,U),Z===!0&&ee.endShadows(),(q&&F.hasRenderPass())===!1){let Ue=R.opaque,_e=R.transmissive;if(T.setupLights(),U.isArrayCamera){let Pe=U.cameras;if(_e.length>0)for(let Ke=0,tt=Pe.length;Ke<tt;Ke++){let Lt=Pe[Ke];R0(Ue,_e,w,Lt)}et&&ke.render(w);for(let Ke=0,tt=Pe.length;Ke<tt;Ke++){let Lt=Pe[Ke];E0(R,w,Lt,Lt.viewport)}}else _e.length>0&&R0(Ue,_e,w,U),et&&ke.render(w),E0(R,w,U)}X!==null&&H===0&&(ot.updateMultisampleRenderTarget(X),ot.updateRenderTargetMipmap(X)),q&&F.end(C),w.isScene===!0&&w.onAfterRender(C,w,U),Te.resetDefaultState(),j=-1,J=null,S.pop(),S.length>0?(T=S[S.length-1],ot.setTextureUnits(T.state.textureUnits),Z===!0&&ee.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?R=b[b.length-1]:R=null,k!==null&&k.renderEnd()};function id(w,U,Y,q){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Ue=U.isArrayCamera?V:St;if(!w.frustumCulled||w.intersectsFrustum(Ue)){q&&Le.setFromMatrixPosition(w.matrixWorld).applyMatrix4(we);let _e=re.update(w),Pe=w.material;Pe.visible&&R.push(w,_e,Pe,Y,Le.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Ue=U.isArrayCamera?V:St;if(!w.frustumCulled||w.intersectsFrustum(Ue)){let _e=re.update(w),Pe=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Le.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Le.copy(_e.boundingSphere.center)),Le.applyMatrix4(w.matrixWorld).applyMatrix4(we)),Array.isArray(Pe)){let Ke=_e.groups;for(let tt=0,Lt=Ke.length;tt<Lt;tt++){let He=Ke[tt],Et=Pe[He.materialIndex];Et&&Et.visible&&R.push(w,_e,Et,Y,Le.z,He,U)}}else Pe.visible&&R.push(w,_e,Pe,Y,Le.z,null,U)}}}let ve=w.children;for(let Ue=0,_e=ve.length;Ue<_e;Ue++)id(ve[Ue],U,Y,q)}function E0(w,U,Y,q){let{opaque:K,transmissive:ve,transparent:Ue}=w;T.setupLightsView(Y),Z===!0&&ee.setGlobalState(C.clippingPlanes,Y),q&&be.viewport(ce.copy(q)),K.length>0&&Zc(K,U,Y),ve.length>0&&Zc(ve,U,Y),Ue.length>0&&Zc(Ue,U,Y),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function R0(w,U,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let He=ln.has("EXT_color_buffer_half_float")||ln.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new Sn(1,1,{generateMipmaps:!0,type:He?zn:vi,minFilter:Es,samples:Math.max(4,cn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let ve=T.state.transmissionRenderTarget[q.id],Ue=q.viewport||ce;ve.setSize(Ue.z*C.transmissionResolutionScale,Ue.w*C.transmissionResolutionScale);let _e=C.getRenderTarget(),Pe=C.getActiveCubeFace(),Ke=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(te),Ae=C.getClearAlpha(),Ae<1&&C.setClearColor(16777215,.5),C.clear(),et&&ke.render(Y);let tt=C.toneMapping;C.toneMapping=As;let Lt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),Z===!0&&ee.setGlobalState(C.clippingPlanes,q),Zc(w,Y,q),ot.updateMultisampleRenderTarget(ve),ot.updateRenderTargetMipmap(ve),ln.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Et=0,_n=U.length;Et<_n;Et++){let $t=U[Et],{object:Kt,geometry:qn,material:Oe,group:ri}=$t;if(Oe.side===rn&&Kt.layers.test(q.layers)){let Ut=Oe.side;Oe.side=hi,Oe.needsUpdate=!0,C0(Kt,Y,q,qn,Oe,ri),Oe.side=Ut,Oe.needsUpdate=!0,He=!0}}He===!0&&(ot.updateMultisampleRenderTarget(ve),ot.updateRenderTargetMipmap(ve))}C.setRenderTarget(_e,Pe,Ke),C.setClearColor(te,Ae),Lt!==void 0&&(q.viewport=Lt),C.toneMapping=tt}function Zc(w,U,Y){let q=U.isScene===!0?U.overrideMaterial:null;for(let K=0,ve=w.length;K<ve;K++){let Ue=w[K],{object:_e,geometry:Pe,group:Ke}=Ue,tt=Ue.material;tt.allowOverride===!0&&q!==null&&(tt=q),_e.layers.test(Y.layers)&&C0(_e,U,Y,Pe,tt,Ke)}}function C0(w,U,Y,q,K,ve){k!==null&&K.isNodeMaterial&&k.setObject(w,K),w.onBeforeRender(C,U,Y,q,K,ve),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(C,U,Y,q,w,ve),K.transparent===!0&&K.side===rn&&K.forceSinglePass===!1?(K.side=hi,K.needsUpdate=!0,C.renderBufferDirect(Y,U,q,K,w,ve),K.side=Xi,K.needsUpdate=!0,C.renderBufferDirect(Y,U,q,K,w,ve),K.side=rn):C.renderBufferDirect(Y,U,q,K,w,ve),w.onAfterRender(C,U,Y,q,K,ve)}function P0(w){let U=0;for(let Y of w)Y.texture!==null&&U++;return U}function cl(w,U,Y){U.isScene!==!0&&(U=mt);let q=$e.get(w),K=T.state.lights,ve=T.state.shadowsArray,Ue=K.state.version,_e=ne.getParameters(w,K.state,ve,U,Y,T.state.lightProbeGridArray),Pe=ne.getProgramCacheKey(_e),Ke=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let tt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=P.get(w.envMap||q.environment,tt),q.envMapRotation=q.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ke===void 0&&(w.addEventListener("dispose",gt),Ke=new Map,q.programs=Ke,q.programVariants=new Map);let Lt=Ke.get(Pe);if(Lt!==void 0){if(q.currentProgram===Lt&&q.lightsStateVersion===Ue)return L0(w,_e),Lt}else _e.uniforms=ne.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,Y,_e),w.onBeforeCompile(_e,C),Lt=ne.acquireProgram(_e,Pe),Ke.set(Pe,Lt),q.uniforms=_e.uniforms;let He=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(He.clippingPlanes=ee.uniform),L0(w,_e),q.needsLights=By(w),q.lightsStateVersion=Ue,q.needsLights&&(He.ambientLightColor.value=K.state.ambient,He.sunLights.value=K.state.sun,He.sunLightShadows.value=K.state.sunShadow,He.directionalLights.value=K.state.directional,He.directionalLightShadows.value=K.state.directionalShadow,He.spotLights.value=K.state.spot,He.spotLightShadows.value=K.state.spotShadow,He.rectAreaLights.value=K.state.rectArea,He.ltc_1.value=K.state.rectAreaLTC1,He.ltc_2.value=K.state.rectAreaLTC2,He.pointLights.value=K.state.point,He.pointLightShadows.value=K.state.pointShadow,He.hemisphereLights.value=K.state.hemi,He.sunShadowMatrix.value=K.state.sunShadowMatrix,He.sunShadowCascade.value=K.state.sunShadowCascade,He.directionalShadowMatrix.value=K.state.directionalShadowMatrix,He.spotLightMatrix.value=K.state.spotLightMatrix,He.spotLightMap.value=K.state.spotLightMap,He.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=P0(T.state.lightProbeGridArray),q.currentProgram=Lt,q.uniformsList=null,Lt}function Fy(w,U,Y,q,K){let ve=$e.get(w),Ue=ve.currentProgram.id+","+q+","+K,_e=ve.programVariants.get(Ue);return _e===void 0?(_e=cl(w,U,Y),ve.programVariants.set(Ue,_e)):(ve.currentProgram=_e,ve.uniformsList=null,ve.outputColorSpace=q,ve.toneMapping=K),_e}function I0(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Co.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function L0(w,U){let Y=$e.get(w);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function Uy(w,U,Y,q,K){U.isScene!==!0&&(U=mt),ot.resetTextureUnits();let ve=U.fog,Ue=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,_e=X===null?C.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:wt.workingColorSpace,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ke=P.get(q.envMap||Ue,Pe),tt=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Lt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),He=!!Y.morphAttributes.position,Et=!!Y.morphAttributes.normal,_n=!!Y.morphAttributes.color,$t=As;q.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&($t=C.toneMapping);let Kt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,qn=Kt!==void 0?Kt.length:0,Oe=$e.get(q),ri=T.state.lights;if(Z===!0&&(ue===!0||w!==J)){let sn=w===J&&q.id===j;ee.setState(q,w,sn)}let Ut=!1,Yr=!1;q.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==ri.state.version||K.isBatchedMesh&&Oe.batching===!1||!K.isBatchedMesh&&Oe.batching===!0||K.isBatchedMesh&&Oe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Oe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Oe.instancing===!1||!K.isInstancedMesh&&Oe.instancing===!0||K.isSkinnedMesh&&Oe.skinning===!1||!K.isSkinnedMesh&&Oe.skinning===!0||K.isInstancedMesh&&Oe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Oe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Oe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Oe.instancingMorph===!1&&K.morphTexture!==null||Oe.envMap!==Ke||q.fog===!0&&Oe.fog!==ve||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ee.numPlanes||Oe.numIntersection!==ee.numIntersection)||Oe.vertexAlphas!==tt||Oe.vertexTangents!==Lt||Oe.morphTargets!==He||Oe.morphNormals!==Et||Oe.morphColors!==_n||Oe.morphTargetsCount!==qn||Oe.numLightProbeGrids!==P0(T.state.lightProbeGridArray)?Ut=!0:(Oe.outputColorSpace!==_e||Oe.toneMapping!==$t)&&(Yr=!0):(Ut=!0,Oe.__version=q.version);let Xn=Oe.currentProgram;(Ut===!0||Yr===!0)&&(Xn=Yr===!0?Fy(q,U,K,_e,$t):cl(q,U,K),k&&q.isNodeMaterial&&k.onUpdateProgram(q,Xn,Oe));let $c=!1,_r=!1,Jr=!1,zt=Xn.getUniforms(),On=Oe.uniforms;if(be.useProgram(Xn.program)&&($c=!0,_r=!0,Jr=!0),q.id!==j&&(j=q.id,_r=!0),$c||J!==w){be.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),zt.setValue(B,"projectionMatrix",w.projectionMatrix),zt.setValue(B,"viewMatrix",w.matrixWorldInverse);let Ln=zt.map.cameraPosition;Ln!==void 0&&Ln.setValue(B,ze.setFromMatrixPosition(w.matrixWorld)),cn.logarithmicDepthBuffer&&zt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&zt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,_r=!0,Jr=!0)}if(Oe.needsLights&&(ri.state.sunShadowMap.length>0&&zt.setValue(B,"sunShadowMap",ri.state.sunShadowMap,ot),ri.state.directionalShadowMap.length>0&&zt.setValue(B,"directionalShadowMap",ri.state.directionalShadowMap,ot),ri.state.spotShadowMap.length>0&&zt.setValue(B,"spotShadowMap",ri.state.spotShadowMap,ot),ri.state.pointShadowMap.length>0&&zt.setValue(B,"pointShadowMap",ri.state.pointShadowMap,ot)),K.isSkinnedMesh){zt.setOptional(B,K,"bindMatrix"),zt.setOptional(B,K,"bindMatrixInverse");let sn=K.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),zt.setValue(B,"boneTexture",sn.boneTexture,ot))}K.isBatchedMesh&&(zt.setOptional(B,K,"batchingTexture"),zt.setValue(B,"batchingTexture",K._matricesTexture,ot),zt.setOptional(B,K,"batchingIdTexture"),zt.setValue(B,"batchingIdTexture",K._indirectTexture,ot),zt.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&zt.setValue(B,"batchingColorTexture",K._colorsTexture,ot));let ts=Y.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&z.update(K,Y,Xn),(_r||Oe.receiveShadow!==K.receiveShadow)&&(Oe.receiveShadow=K.receiveShadow,zt.setValue(B,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(On.envMapIntensity.value=U.environmentIntensity),On.dfgLUT!==void 0&&(On.dfgLUT.value=B2()),_r){if(zt.setValue(B,"toneMappingExposure",C.toneMappingExposure),Oe.needsLights&&Oy(On,Jr),ve&&q.fog===!0&&me.refreshFogUniforms(On,ve),me.refreshMaterialUniforms(On,q,Me,Xe,T.state.transmissionRenderTarget[w.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let sn=_,Ln=0;for(let xs of T.state.lightProbeGridArray)xs.texture!==null&&(sn.textures[Ln]=xs.texture,sn.min[Ln]=xs.boundingBox.min,sn.max[Ln]=xs.boundingBox.max,sn.resolution[Ln]=xs.resolution,sn.intensity[Ln]=xs.intensity,Ln++);for(let xs in sn)sn[xs].length=Ln;On.probesSH.value=sn.textures,On.probesMin.value=sn.min,On.probesMax.value=sn.max,On.probesResolution.value=sn.resolution,On.probesIntensity.value=sn.intensity}Co.upload(B,I0(Oe),On,ot)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Co.upload(B,I0(Oe),On,ot),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&zt.setValue(B,"center",K.center),zt.setValue(B,"modelViewMatrix",K.modelViewMatrix),zt.setValue(B,"normalMatrix",K.normalMatrix),zt.setValue(B,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let sn=q.uniformsGroups;for(let Ln=0,xs=sn.length;Ln<xs;Ln++){let N0=sn[Ln];Ee.update(N0,Xn),Ee.bind(N0,Xn)}}return Xn}function Oy(w,U){w.ambientLightColor.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function By(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(w,U,Y){let q=$e.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),$e.get(w.texture).__webglTexture=U,$e.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let Y=$e.get(w);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,Y=0){X=w,G=U,H=Y;let q=null,K=!1,ve=!1;if(w){let _e=$e.get(w);if(_e.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(B.FRAMEBUFFER,_e.__webglFramebuffer),ce.copy(w.viewport),fe.copy(w.scissor),ht=w.scissorTest,be.viewport(ce),be.scissor(fe),be.setScissorTest(ht),j=-1;return}else if(_e.__webglFramebuffer===void 0)ot.setupRenderTarget(w);else if(_e.__hasExternalTextures)ot.rebindTextures(w,$e.get(w.texture).__webglTexture,$e.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let tt=w.depthTexture;if(_e.__boundDepthTexture!==tt){if(tt!==null&&$e.has(tt)&&(w.width!==tt.image.width||w.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(w)}}let Pe=w.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ve=!0);let Ke=$e.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[U])?q=Ke[U][Y]:q=Ke[U],K=!0):w.samples>0&&ot.useMultisampledRTT(w)===!1?q=$e.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?q=Ke[Y]:q=Ke,ce.copy(w.viewport),fe.copy(w.scissor),ht=w.scissorTest}else ce.copy(je).multiplyScalar(Me).round(),fe.copy(It).multiplyScalar(Me).round(),ht=qt;if(Y!==0&&(q=I),be.bindFramebuffer(B.FRAMEBUFFER,q)&&be.drawBuffers(w,q),be.viewport(ce),be.scissor(fe),be.setScissorTest(ht),K){let _e=$e.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,Y)}else if(ve){let _e=U;for(let Pe=0;Pe<w.textures.length;Pe++){let Ke=$e.get(w.textures[Pe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pe,Ke.__webglTexture,Y,_e)}}else if(w!==null&&Y!==0){let _e=$e.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,Y)}j=-1};function D0(w){let U=$e.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=cn.textureFormatReadable(w.format),U.__typeReadable=cn.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,Y,q,K,ve,Ue,_e=0){if(!(w&&w.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Ke=be.getBoundFramebuffer(B.READ_FRAMEBUFFER);be.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);try{let tt=w.textures[_e],Lt=tt.format,He=tt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);let Et=D0(tt);if(Et.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-q&&Y>=0&&Y<=w.height-K&&B.readPixels(U,Y,q,K,he.convert(Lt),he.convert(He),ve)}finally{be.bindFramebuffer(B.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(w,U,Y,q,K,ve,Ue,_e=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(U>=0&&U<=w.width-q&&Y>=0&&Y<=w.height-K){let Ke=be.getBoundFramebuffer(B.READ_FRAMEBUFFER);be.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);let tt=w.textures[_e],Lt=tt.format,He=tt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);let Et=D0(tt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _n=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,_n),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(U,Y,q,K,he.convert(Lt),he.convert(He),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(B.READ_FRAMEBUFFER,Ke);let $t=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await lx(B,$t,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,_n),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(_n),B.deleteSync($t),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,Y=0){let q=Math.pow(2,-Y),K=Math.floor(w.image.width*q),ve=Math.floor(w.image.height*q),Ue=U!==null?U.x:0,_e=U!==null?U.y:0;ot.setTexture2D(w,0),be.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Ue,_e,K,ve),be.unbindTexture()},this.copyTextureToTexture=function(w,U,Y=null,q=null,K=0,ve=0){let Ue,_e,Pe,Ke,tt,Lt,He,Et,_n,$t=w.isCompressedTexture?w.mipmaps[ve]:w.image;if(Y!==null)Ue=Y.max.x-Y.min.x,_e=Y.max.y-Y.min.y,Pe=Y.isBox3?Y.max.z-Y.min.z:1,Ke=Y.min.x,tt=Y.min.y,Lt=Y.isBox3?Y.min.z:0;else{let zt=Math.pow(2,-K);Ue=Math.floor(w.width*zt),_e=Math.floor(w.height*zt),w.isDataArrayTexture?Pe=$t.depth:w.isData3DTexture?Pe=Math.floor($t.depth*zt):Pe=1,Ke=0,tt=0,Lt=0}q!==null?(He=q.x,Et=q.y,_n=q.z):(He=0,Et=0,_n=0);let Kt=he.convert(U.format),qn=he.convert(U.type),Oe;U.isData3DTexture?(ot.setTexture3D(U,0),Oe=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ot.setTexture2DArray(U,0),Oe=B.TEXTURE_2D_ARRAY):(ot.setTexture2D(U,0),Oe=B.TEXTURE_2D),be.activeTexture(B.TEXTURE0),be.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),be.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),be.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let ri=be.getParameter(B.UNPACK_ROW_LENGTH),Ut=be.getParameter(B.UNPACK_IMAGE_HEIGHT),Yr=be.getParameter(B.UNPACK_SKIP_PIXELS),Xn=be.getParameter(B.UNPACK_SKIP_ROWS),$c=be.getParameter(B.UNPACK_SKIP_IMAGES);be.pixelStorei(B.UNPACK_ROW_LENGTH,$t.width),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,$t.height),be.pixelStorei(B.UNPACK_SKIP_PIXELS,Ke),be.pixelStorei(B.UNPACK_SKIP_ROWS,tt),be.pixelStorei(B.UNPACK_SKIP_IMAGES,Lt);let _r=w.isDataArrayTexture||w.isData3DTexture,Jr=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let zt=$e.get(w),On=$e.get(U),ts=$e.get(zt.__renderTarget),sn=$e.get(On.__renderTarget);be.bindFramebuffer(B.READ_FRAMEBUFFER,ts.__webglFramebuffer),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let Ln=0;Ln<Pe;Ln++)_r&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$e.get(w).__webglTexture,K,Lt+Ln),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$e.get(U).__webglTexture,ve,_n+Ln)),B.blitFramebuffer(Ke,tt,Ke+Ue,tt+_e,He,Et,He+Ue,Et+_e,B.DEPTH_BUFFER_BIT,B.NEAREST);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||$e.has(w)){let zt=$e.get(w),On=$e.get(U);be.bindFramebuffer(B.READ_FRAMEBUFFER,E),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,N);for(let ts=0;ts<Pe;ts++)_r?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.__webglTexture,K,Lt+ts):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,zt.__webglTexture,K),Jr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,On.__webglTexture,ve,_n+ts):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,On.__webglTexture,ve),K!==0?B.blitFramebuffer(Ke,tt,Ke+Ue,tt+_e,He,Et,He+Ue,Et+_e,B.COLOR_BUFFER_BIT,B.NEAREST):Jr?B.copyTexSubImage3D(Oe,ve,He,Et,_n+ts,Ke,tt,Ue,_e):B.copyTexSubImage2D(Oe,ve,He,Et,Ke,tt,Ue,_e);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Jr?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Oe,ve,He,Et,_n,Ue,_e,Pe,Kt,qn,$t.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Oe,ve,He,Et,_n,$t.width,$t.height,Pe,Kt,$t.data):B.texSubImage3D(Oe,ve,He,Et,_n,Ue,_e,Pe,Kt,qn,$t):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,He,Et,Ue,_e,Kt,qn,$t.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,He,Et,$t.width,$t.height,Kt,$t.data):B.texSubImage2D(B.TEXTURE_2D,ve,He,Et,Ue,_e,Kt,qn,$t);be.pixelStorei(B.UNPACK_ROW_LENGTH,ri),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ut),be.pixelStorei(B.UNPACK_SKIP_PIXELS,Yr),be.pixelStorei(B.UNPACK_SKIP_ROWS,Xn),be.pixelStorei(B.UNPACK_SKIP_IMAGES,$c),ve===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Oe),be.unbindTexture()},this.initRenderTarget=function(w){$e.get(w).__webglFramebuffer===void 0&&ot.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ot.setTextureCube(w,0):w.isData3DTexture?ot.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ot.setTexture2DArray(w,0):ot.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){G=0,H=0,X=null,be.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};function Kx(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let f=n[u],d=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,f=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+u);u+=n[d].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Xx(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let p=[];for(let y=0;y<a[u].length;++y)p.push(a[u][y][d]);let m=Xx(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Xx(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Jn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Yt(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let d=0,p=u.count;d<p;d++)for(let m=0;m<t;m++){let y=u.getComponent(d,m);o.setComponent(d+f,m,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var G2=new Float64Array(1),J3=new Int32Array(G2.buffer);function Bp(n,e){if(e===hp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ro||e===lc){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Ro)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function mc(n){let e=new Map,t=new Map,i=n.clone();return jx(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function jx(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)jx(n.children[i],e.children[i],t)}var cf=class extends Ts{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kp(t)}),this.register(function(t){return new jp(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new sm(t)}),this.register(function(t){return new rm(t)}),this.register(function(t){return new am(t)}),this.register(function(t){return new Zp(t)}),this.register(function(t){return new $p(t)}),this.register(function(t){return new Qp(t)}),this.register(function(t){return new em(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new tm(t)}),this.register(function(t){return new Jp(t)}),this.register(function(t){return new im(t)}),this.register(function(t){return new nm(t)}),this.register(function(t){return new Wp(t)}),this.register(function(t){return new hf(t,Tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new hf(t,Tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new om(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ir.extractUrlBase(e);a=ir.resolveURL(c,this.path)}else a=ir.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _o(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Qx){try{a[Tt.KHR_BINARY_GLTF]=new lm(e)}catch(f){s&&s(f);return}r=JSON.parse(a[Tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new mm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(f){case Tt.KHR_MATERIALS_UNLIT:a[f]=new qp;break;case Tt.KHR_DRACO_MESH_COMPRESSION:a[f]=new cm(r,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:a[f]=new hm;break;case Tt.KHR_MESH_QUANTIZATION:a[f]=new um;break;default:d.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function H2(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function bn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wp=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new pe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],oi);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new nr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new jl(u),c.distance=f;break;case"spot":c=new ha(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ls(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},qp=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Rn}extendParams(e,t,i){let s=[];e.color=new pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],oi),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Qt))}return Promise.all(s)}},Xp=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=bn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Kp=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return bn(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=bn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(r,r)}return Promise.all(s)}},jp=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return bn(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=bn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Yp=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return bn(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=bn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Jp=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return bn(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=bn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Zp=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return bn(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=bn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],oi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Qt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},$p=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return bn(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=bn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Qp=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return bn(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=bn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(r[0],r[1],r[2],oi),Promise.all(s)}},em=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){return bn(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=bn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},tm=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return bn(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=bn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(r[0],r[1],r[2],oi),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Qt)),Promise.all(s)}},nm=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){return bn(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=bn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},im=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return bn(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=bn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},sm=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},rm=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},am=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},hf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(p),u,f,d,s.mode,s.filter),p})})}else return null}},om=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==ji.TRIANGLES&&c.mode!==ji.TRIANGLE_STRIP&&c.mode!==ji.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],d=c[0].count,p=[];for(let m of f){let y=new Ge,g=new D,x=new mn,v=new D(1,1,1),A=new Ss(m.geometry,m.material,d);for(let R=0;R<d;R++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,R),l.SCALE&&v.fromBufferAttribute(l.SCALE,R),A.setMatrixAt(R,y.compose(g,x,v));let _=null;for(let R in l)if(R==="_COLOR_0"){let T=l[R];A.instanceColor=new Ii(T.array,T.itemSize,T.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(_===null){let b=A.geometry;_=new tn,_.name=b.name;for(let S in b.attributes)_.setAttribute(S,b.attributes[S]);for(let S in b.morphAttributes)_.morphAttributes[S]=b.morphAttributes[S];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let S of b.groups)_.addGroup(S.start,S.count,S.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),A.geometry=_}let T=l[R];_.setAttribute(R,new Ii(T.array,T.itemSize,T.normalized))}gn.prototype.copy.call(A,m),this.parser.assignFinalMaterial(A),p.push(A)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Qx="glTF",gc=12,Yx={JSON:1313821514,BIN:5130562},lm=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,gc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-gc,r=new DataView(e,gc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Yx.JSON){let c=new Uint8Array(e,gc+a,o);this.content=i.decode(c)}else if(l===Yx.BIN){let c=gc+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cm=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let f=dm[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=dm[u]||u.toLowerCase();if(a[u]!==void 0){let d=i.accessors[e.attributes[u]],p=Do[d.componentType];c[f]=p.name,l[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,d){s.decodeDracoFile(u,function(p){for(let m in p.attributes){let y=p.attributes[m],g=l[m];g!==void 0&&(y.normalized=g)}f(p)},o,c,oi,d)})})}},hm=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},um=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},uf=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,f=(i-t)/u,d=f*f,p=d*f,m=e*c,y=m-c,g=-2*p+3*d,x=p-d,v=1-g,A=x-d+f;for(let _=0;_!==o;_++){let R=a[y+_+o],T=a[y+_+l]*u,b=a[m+_+o],S=a[m+_]*u;r[_]=v*R+A*T+g*b+x*S}return r}},V2=new mn,fm=class extends uf{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return V2.fromArray(r).normalize().toArray(r),r}},ji={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Do={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jx={9728:en,9729:Dn,9984:Ao,9985:pu,9986:tc,9987:Es},Zx={33071:Gi,33648:so,10497:Gn},Gp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dm={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Lr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},W2={CUBICSPLINE:void 0,LINEAR:ia,STEP:na},Hp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function q2(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new bi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xi})),n.DefaultMaterial}function ga(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ls(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function X2(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(i){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):n.attributes.position;a.push(d)}if(s){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=f),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function K2(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function j2(n){let e,t=n.extensions&&n.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vp(t.attributes):e=n.indices+":"+Vp(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Vp(n.targets[i]);return e}function Vp(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function pm(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Y2(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var J2=new Ge,mm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new H2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new la(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Jl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _o(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return ga(r,o,s),Ls(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(ir.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Gp[s.type],o=Do[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Yt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Gp[s.type],c=Do[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,y,g;if(p&&p!==f){let x=Math.floor(d/p),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,A=t.cache.get(v);A||(y=new c(o,x*p,s.count*p/u),A=new ra(y,p/u),t.cache.add(v,A)),g=new Er(A,l,d%p/u,m)}else o===null?y=new c(s.count*l):y=new c(o,d,s.count*l),g=new Yt(y,l,m);if(s.sparse!==void 0){let x=Gp.SCALAR,v=Do[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,R=new v(a[1],A,s.sparse.count*x),T=new c(a[2],_,s.sparse.count*l);o!==null&&(g=new Yt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,S=R.length;b<S;b++){let F=R[b];if(g.setX(F,T[b*l]),l>=2&&g.setY(F,T[b*l+1]),l>=3&&g.setZ(F,T[b*l+2]),l>=4&&g.setW(F,T[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Jx[d.magFilter]||Dn,u.minFilter=Jx[d.minFilter]||Es,u.wrapS=Zx[d.wrapS]||Gn,u.wrapT=Zx[d.wrapT]||Gn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==Dn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,m){t.parse(d,p,m)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(p,m){let y=p;t.isImageBitmapLoader===!0&&(y=function(g){let x=new Nn(g);x.needsUpdate=!0,p(x)}),t.load(ir.resolveURL(d,r.path),y,void 0,m)})})}let f=u.then(function(d){return c===!0&&o.revokeObjectURL(l),Ls(d,a),d.userData.mimeType=a.mimeType||Y2(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=f,f}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new yo,li.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new bo,li.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return bi}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Tt.KHR_MATERIALS_UNLIT]){let f=s[Tt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new pe(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],oi),o.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,Qt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=rn);let u=r.alphaMode||Hp.OPAQUE;if(u===Hp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Hp.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Rn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Rn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Rn){let f=r.emissiveFactor;o.emissive=new pe().setRGB(f[0],f[1],f[2],oi)}return r.emissiveTexture!==void 0&&a!==Rn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Qt)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Ls(f,r),t.associations.set(f,{materials:e}),r.extensions&&ga(s,f,r),f})}createUniqueName(e){let t=jt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return $x(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=j2(c),f=s[u];if(f)a.push(f.promise);else{let d;c.extensions&&c.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=$x(new tn,c,t),c.mode===ji.TRIANGLE_STRIP?d=d.then(p=>Bp(p,lc)):c.mode===ji.TRIANGLE_FAN&&(d=d.then(p=>Bp(p,Ro))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?q2(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let p=0,m=u.length;p<m;p++){let y=u[p],g=a[p],x,v=c[p];if(g.mode===ji.TRIANGLES||g.mode===ji.TRIANGLE_STRIP||g.mode===ji.TRIANGLE_FAN||g.mode===void 0){let A=r.isSkinnedMesh===!0,_=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");A&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=A&&_?new Dl(y,v):new bt(y,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===ji.LINES)x=new zl(y,v);else if(g.mode===ji.LINE_STRIP)x=new oa(y,v);else if(g.mode===ji.LINE_LOOP)x=new kl(y,v);else if(g.mode===ji.POINTS)x=new Ys(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&K2(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Ls(x,r),g.extensions&&ga(s,x,g),t.assignFinalMaterial(x),f.push(x)}for(let p=0,m=f.length;p<m;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&ga(s,f[0],r),f[0];let d=new hn;r.extensions&&ga(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,m=f.length;p<m;p++)d.add(f[p]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new pn(ef.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new tr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ls(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let f=a[c];if(f){o.push(f);let d=new Ge;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Nl(o,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let f=0,d=s.channels.length;f<d;f++){let p=s.channels[f],m=s.samplers[p.sampler],y=p.target,g=y.node,x=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",v)),c.push(m),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let d=f[0],p=f[1],m=f[2],y=f[3],g=f[4],x=[];for(let A=0,_=d.length;A<_;A++){let R=d[A],T=p[A],b=m[A],S=y[A],F=g[A];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let C=i._createAnimationTracks(R,T,b,S,F);if(C)for(let L=0;L<C.length;L++)x.push(C[L])}let v=new ql(r,void 0,x);return Ls(v,s),v})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],f=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,J2)});for(let p=0,m=f.length;p<m;p++)u.add(f[p]);if(u.userData.pivot!==void 0&&f.length>0){let p=u.userData.pivot,m=f[0];u.pivot=new D().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new go:c.length>1?u=new hn:c.length===1?u=c[0]:u=new gn,u!==c[0])for(let f=0,d=c.length;f<d;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Ls(u,r),r.extensions&&ga(i,u,r),r.matrix!==void 0){let f=new Ge;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new hn;i.name&&(r.name=s.createUniqueName(i.name)),Ls(r,i),i.extensions&&ga(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++){let d=l[u];d.parent!==null?r.add(mc(d)):r.add(d)}let c=u=>{let f=new Map;for(let[d,p]of s.associations)(d instanceof li||d instanceof Nn)&&f.set(d,p);return u.traverse(d=>{let p=s.associations.get(d);p!=null&&f.set(d,p)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Lr[r.path]===Lr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Lr[r.path]){case Lr.weights:u=$s;break;case Lr.rotation:u=Qs;break;case Lr.translation:case Lr.scale:u=Cr;break;default:switch(i.itemSize){case 1:u=$s;break;case 2:case 3:default:u=Cr;break}break}let f=s.interpolation!==void 0?W2[s.interpolation]:ia,d=this._getArrayFromAccessor(i);for(let p=0,m=l.length;p<m;p++){let y=new u(l[p]+"."+Lr[r.path],t.array,d,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=pm(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Qs?fm:uf;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Z2(n,e,t){let i=e.attributes,s=new Pi;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let u=pm(Do[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){let y=pm(Do[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new xi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function $x(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=dm[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return wt.workingColorSpace!==oi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),Ls(n,e),Z2(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?X2(n,e.targets,t):n})}var eb=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(x){r=x.instance,r.exports.__wasm_call_ctors()});function o(x){for(var v=new Uint8Array(x.length),A=0;A<x.length;++A){var _=x.charCodeAt(A);v[A]=_>96?_-97:_>64?_-39:_+4}for(var R=0,A=0;A<x.length;++A)v[R++]=v[A]<60?i[v[A]]:(v[A]-60)*64+v[++A];return v.buffer.slice(0,R)}function l(x,v,A,_,R,T,b){var S=x.exports.sbrk,F=_+3&-4,C=S(F*R),L=S(T.length),k=new Uint8Array(x.exports.memory.buffer);k.set(T,L);var I=v(C,_,R,L,T.length);if(I==0&&b&&b(C,F,R),A.set(k.subarray(C,C+_*R)),S(C-S(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function p(x){var v={object:new Worker(x),pending:0,requests:{}};return v.object.onmessage=function(A){var _=A.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function m(x){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),A=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(A),R=f.length;R<x;++R)f[R]=p(_);for(var R=x;R<f.length;++R)f[R].object.postMessage({});f.length=x,URL.revokeObjectURL(_)}function y(x,v,A,_,R){for(var T=f[0],b=1;b<f.length;++b)f[b].pending<T.pending&&(T=f[b]);return new Promise(function(S,F){var C=new Uint8Array(A),L=++d;T.pending+=x,T.requests[L]={resolve:S,reject:F},T.object.postMessage({id:L,count:x,size:v,source:C,mode:_,filter:R},[C.buffer])})}function g(x){var v=x.data;self.ready.then(function(A){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);l(A,A.exports[v.mode],_,v.count,v.size,v.source,A.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(R){self.postMessage({id:v.id,count:v.count,action:"reject",value:R})}})}return{ready:a,supported:!0,useWorkers:function(x){m(x)},decodeVertexBuffer:function(x,v,A,_,R){l(r,r.exports.meshopt_decodeVertexBuffer,x,v,A,_,r.exports[c[R]])},decodeIndexBuffer:function(x,v,A,_){l(r,r.exports.meshopt_decodeIndexBuffer,x,v,A,_)},decodeIndexSequence:function(x,v,A,_){l(r,r.exports.meshopt_decodeIndexSequence,x,v,A,_)},decodeGltfBuffer:function(x,v,A,_,R,T){l(r,r.exports[u[R]],x,v,A,_,r.exports[c[T]])},decodeGltfBufferAsync:function(x,v,A,_,R){return f.length>0?y(x,v,A,u[_],c[R]):a.then(function(){var T=new Uint8Array(x*v);return l(r,r.exports[u[_]],T,x,v,A,r.exports[c[R]]),T})}}})();var ff=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$2=new tr(-1,1,1,-1,0,1),gm=class extends tn{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},Q2=new gm,No=class{constructor(e){this._mesh=new bt(Q2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var df={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var tb={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var zo=class n extends ff{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(r,a,{type:zn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Sn(r,a,{type:zn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Sn(r,a,{type:zn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=tb;this.highPassUniforms=hc.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new de(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hc.clone(df.uniforms),this.blendMaterial=new yt({uniforms:this.copyUniforms,vertexShader:df.vertexShader,fragmentShader:df.fragmentShader,premultipliedAlpha:!0,blending:xn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pe,this._oldClearAlpha=1,this._basic=new Rn,this._fsQuad=new No(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new de(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new yt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};zo.BlurDirectionX=new de(1,0);zo.BlurDirectionY=new de(0,1);var cb="px py pz pyaw ppitch proll sx sy sz hx hy hz lx ly lz le lf lw rx ry rz re rf rw lax lay laz lap law lak rax ray raz rap raw rak air".split(" "),Qn=cb.length,qe=Object.fromEntries(cb.map((n,e)=>[n,e])),nb={bx:["lx","rx"],by:["ly","ry"],bz:["lz","rz"],be:["le","re"],bf:["lf","rf"],bw:["lw","rw"],fx:["lax","rax"],fy:["lay","ray"],fz:["laz","raz"],fp:["lap","rap"],fw:["law","raw"],fk:["lak","rak"]},xm=gf({py:.925,sx:.16,sy:-.18,pyaw:-.22,hx:-.1,hy:.36,lx:-.02,ly:-.1,lz:.66,lf:.9,rx:-.16,ry:-.12,rz:.5,rf:.9,lax:.05,laz:.2,law:.05,rax:.1,raz:-.18,raw:.45,rap:.1,ray:.015,fk:.22});function gf(n,e){let t=new Float32Array(Qn);e?t.set(e):t[qe.py]=1;for(let[i,s]of Object.entries(n))if(i!=="t")if(nb[i])for(let r of nb[i])t[qe[r]]=s;else if(i in qe)t[qe[i]]=s;else throw Error("pose key "+i);return t}function Fe(n,{base:e=xm,loop:t=!1}={}){let i=e,s=n.map(o=>{let l=gf(o,o.hold?i:e);return i=l,{t:o.t,p:l}}),r=s.length,a=s.map((o,l)=>{let c=new Float32Array(Qn);if(l===0||l===r-1)return c;let u=s[l-1],f=s[l+1],d=o.t-u.t,p=f.t-o.t;for(let m=0;m<Qn;m++){let y=(o.p[m]-u.p[m])/d,g=(f.p[m]-o.p[m])/p;c[m]=y*g<=0?0:2*y*g/(y+g)}return c});return{dur:s[r-1].t,loop:t,sample(o,l){t&&(o%=this.dur),o=Math.min(Math.max(o,0),this.dur);let c=0;for(;c<r-2&&o>s[c+1].t;)c++;let u=s[c],f=s[c+1]||u,d=Math.max(1e-5,f.t-u.t),p=(o-u.t)/d,m=p*p,y=m*p,g=2*y-3*m+1,x=(y-2*m+p)*d,v=3*m-2*y,A=(y-m)*d;for(let _=0;_<Qn;_++)l[_]=u.p[_]*g+a[c][_]*x+f.p[_]*v+(a[c+1]||a[c])[_]*A;return l}}}var $n=()=>new D,Nr=()=>new mn,pf=$n(),mf=$n(),Ds=$n(),xa=$n(),xc=$n(),ib=$n(),pR=$n(),cs=$n(),sb=Nr(),Ns=Nr(),bc=Nr(),rb=new Ge,yc=new Yn,ew=new D(1,0,0),ab=new D(0,1,0),ob=new D(0,0,1),ba=$n(),lb=$n(),ko=$n();function Dr(n,e,t){return ba.copy(n).normalize(),ko.copy(e).addScaledVector(ba,-e.dot(ba)),ko.lengthSq()<1e-8&&ko.set(0,0,1).addScaledVector(ba,-ba.z),ko.normalize(),lb.crossVectors(ko,ba),rb.makeBasis(ba,lb,ko),t.setFromRotationMatrix(rb)}var vc=class{constructor(e){this.root=e,this.bones={},e.updateMatrixWorld(!0);let t=new Ge().copy(e.matrixWorld).invert();this.list=[],e.traverse(s=>{if(s.isBone){this.bones[s.name]=s;let r=$n().setFromMatrixPosition(s.matrixWorld).applyMatrix4(t),a={o:s,name:s.name,rest:r,parent:s.parent?.isBone?this.list.find(o=>o.o===s.parent):null,off:s.position.clone(),w:Nr(),p:$n()};s.userData.b=a,this.list.push(a)}}),this.B=Object.fromEntries(this.list.map(s=>[s.name,s]));let i=this.B;this.hip=i.pelvis.rest.y,this.reach={l:{w:0,p:$n()},r:{w:0,p:$n()}},this.side={};for(let s of"lr"){let r=i["upperarm_"+s].rest,a=i["lowerarm_"+s].rest,o=i["hand_"+s].rest,l=i["thigh_"+s].rest,c=i["calf_"+s].rest,u=i["foot_"+s].rest,f={};f.u0=a.clone().sub(r),f.f0=o.clone().sub(a),f.la=f.u0.length(),f.lb=f.f0.length();let d=o.clone().sub(r).normalize();f.ap=a.clone().sub(r),f.ap.addScaledVector(d,-f.ap.dot(d)).normalize(),f.ua=Dr(f.u0,f.ap,Nr()).invert(),f.fa=Dr(f.f0,f.ap,Nr()).invert(),f.t0=c.clone().sub(l),f.c0=u.clone().sub(c),f.lt=f.t0.length(),f.lc=f.c0.length(),f.ut=Dr(f.t0,ob,Nr()).invert(),f.uc=Dr(f.c0,ob,Nr()).invert(),f.palm=i["pinky_01_"+s].rest.clone().sub(i["index_01_"+s].rest).normalize(),f.sg=s==="l"?1:-1,f.fing=[];for(let m of["index","middle","ring","pinky"])for(let y of[1,2,3]){let g=i[`${m}_0${y}_${s}`];g&&f.fing.push([g,y])}f.th=[1,2,3].map(m=>i[`thumb_0${m}_${s}`]).filter(Boolean);let p=i["middle_01_"+s].rest.clone().sub(o).normalize();f.curl=f.palm.clone().multiplyScalar(1).normalize(),f.nrm=$n().crossVectors(p,f.palm).normalize(),f.hd=p,this.side[s]=f}this.leg=this.side.l.lt+this.side.l.lc,this.arm=this.side.l.la+this.side.l.lb}set(e){let t=e.parent;t?(sb.copy(t.w).invert().multiply(e.w),e.o.quaternion.copy(sb)):e.o.quaternion.copy(e.w)}fwd(e){let t=e.parent;t&&e.p.copy(e.off).applyQuaternion(t.w).add(t.p)}apply(e){let t=this.B,i=this.leg,s=t.pelvis;s.p.set(e[0]*i,e[1]*this.hip,e[2]*i),s.w.setFromEuler(yc.set(e[4],e[3],e[5],"YXZ")),s.o.position.copy(s.p),this.set(s);let r=[["spine_01",.3],["spine_02",.35],["spine_03",.35]];for(let[l,c]of r){let u=t[l];this.fwd(u),u.w.copy(u.parent.w).multiply(Ns.setFromEuler(yc.set(e[6]*c,e[7]*c,e[8]*c,"YXZ"))),this.set(u)}for(let[l,c]of[["neck_01",.45],["head",.55]]){let u=t[l];this.fwd(u),u.w.copy(u.parent.w).multiply(Ns.setFromEuler(yc.set(e[9]*c,e[10]*c,e[11]*c,"YXZ"))),this.set(u)}let a=t.spine_03;for(let l of"lr"){let c=this.side[l],u=l==="l"?12:18,f=c.sg,d=t["clavicle_"+l],p=t["upperarm_"+l],m=t["lowerarm_"+l],y=t["hand_"+l],g=this.reach[l],x=Math.max(0,e[u+1]),v=Math.max(0,e[u+2]);this.fwd(d),d.w.copy(a.w).multiply(Ns.setFromEuler(yc.set(0,-f*.28*v*v,f*.42*x*x))),this.set(d),this.fwd(p),xa.set(e[u]*f,e[u+1],e[u+2]).multiplyScalar(this.arm).applyQuaternion(a.w).applyAxisAngle(ab,-(e[3]+e[7])*(1-e[36])*.92).add(p.p),g.w>0&&xa.lerp(g.p,g.w),cs.set(f*.55,-.85,-.45),x>.4&&cs.lerp(ib.set(f*1,-.1,-.25),Math.min(1,(x-.4)*2)),cs.applyQuaternion(a.w),this.ik(p,m,xa,cs,c.la,c.lb,e[u+3]*f),p.w.copy(Dr(pf,cs,Ns)).multiply(c.ua),this.set(p),this.fwd(m),m.w.copy(Dr(mf,cs,Ns)).multiply(c.fa),bc.setFromAxisAngle(xc.copy(mf).normalize(),e[u+5]*.5*f),m.w.premultiply(bc),this.set(m),this.fwd(y),y.w.copy(m.w),y.w.premultiply(bc);let A=e[u+4];y.w.multiply(Ns.setFromAxisAngle(c.curl,-.25*A*0)),this.set(y);for(let[_,R]of c.fing)_.o.quaternion.setFromAxisAngle(c.curl,f*(.12+A*(R===1?1.25:R===2?1.55:1)));c.th[0]&&c.th[0].o.quaternion.setFromAxisAngle(c.hd,f*A*.5),c.th[1]&&c.th[1].o.quaternion.setFromAxisAngle(c.nrm,f*A*.75),c.th[2]&&c.th[2].o.quaternion.setFromAxisAngle(c.nrm,f*A*.7)}let o=e[36];bc.setFromAxisAngle(ab,e[3]);for(let l of"lr"){let c=this.side[l],u=l==="l"?24:30,f=c.sg,d=t["thigh_"+l],p=t["calf_"+l],m=t["foot_"+l],y=t["ball_"+l];this.fwd(d),xa.set(m.rest.x*.62+e[u]*f*i,m.rest.y+e[u+1]*i,m.rest.z+e[u+2]*i),o>0&&(xc.copy(xa).sub(ib.set(0,this.hip,0)).applyQuaternion(s.w).add(s.p),xa.lerp(xc,o)),cs.set(f*(e[u+5]+e[u+4]*.5),0,1).applyQuaternion(bc),o>0&&(xc.set(f*e[u+5],0,1).applyQuaternion(s.w),cs.lerp(xc,o)),this.ik(d,p,xa,cs,c.lt,c.lc,0),d.w.copy(Dr(pf,cs,Ns)).multiply(c.ut),this.set(d),this.fwd(p),p.w.copy(Dr(mf,cs,Ns)).multiply(c.uc),this.set(p),this.fwd(m),m.w.setFromEuler(yc.set(e[u+3],e[u+4]*f+(1-o)*0,0,"YXZ")),o>0&&(Ns.copy(s.w).multiply(m.w),m.w.slerp(Ns,o)),this.set(m),y&&y.o.quaternion.setFromAxisAngle(ew,o>.5?0:-Math.min(.7,Math.max(0,e[u+3])))}}ik(e,t,i,s,r,a,o){Ds.copy(i).sub(e.p);let l=Ds.length();Ds.normalize(),l=Math.min(Math.max(l,Math.abs(r-a)*1.02),(r+a)*.9985),s.addScaledVector(Ds,-s.dot(Ds)),s.lengthSq()<1e-6&&s.set(0,0,1).addScaledVector(Ds,-Ds.z),s.normalize(),o&&s.applyAxisAngle(Ds,o);let c=(r*r-a*a+l*l)/(2*l),u=Math.sqrt(Math.max(0,r*r-c*c));pf.copy(Ds).multiplyScalar(c).addScaledVector(s,u),mf.copy(Ds).multiplyScalar(l).sub(pf)}},hb=Math.PI*2;function zr(n,e,t=1,i=.34){e.set(xm);let s=Math.sin(n),r=Math.cos(n*2),a=u=>{u=(u/hb%1+1)%1;let f=.36;if(u<f){let m=u/f;return[.42-1.02*m,0+.1*Math.max(0,m-.55),.05+Math.max(0,m-.45)*1.5-.25*Math.max(0,.25-m)*4*.3]}let d=(u-f)/(1-f);return[-.6+1.02*(d*d*(3-2*d)),.05+.46*Math.sin(Math.PI*Math.min(1,d*1.05))**1.2*(1-.35*d),.85*(1-d)-.12*d]},o=a(n),l=a(n+Math.PI);e[qe.py]=.945+.035*r*-1*t,e[qe.pyaw]=.2*Math.cos(n)*-1,e[qe.proll]=.05*Math.cos(n),e[qe.sx]=i,e[qe.sy]=.42*Math.cos(n),e[qe.hx]=-i*.8,e[qe.hy]=-.22*Math.cos(n),e[qe.pz]=0;for(let[u,f]of[[24,o],[30,l]])e[u]=0,e[u+1]=f[1],e[u+2]=f[0],e[u+3]=f[2],e[u+4]=0,e[u+5]=.06;let c=(u,f)=>{e[u]=.02-.1*Math.max(0,f),e[u+1]=-.62+.46*Math.max(0,f)-.02*Math.max(0,-f),e[u+2]=.18+.46*f,e[u+3]=0,e[u+4]=.75,e[u+5]=0};return c(12,Math.cos(n)*-1),c(18,Math.cos(n)),e}function xf(n,e,t=1,i=1){e.set(xm);let s=o=>{o=(o/hb%1+1)%1;let l=.6;if(o<l){let u=o/l;return[i*(.26-.52*u),.03*Math.max(0,u-.7),.45*Math.max(0,u-.7)/.3*.6]}let c=(o-l)/(1-l);return[i*(-.26+.52*c*c*(3-2*c)),.03+.12*Math.sin(Math.PI*c),.25*(1-c)-.15*c]},r=s(n),a=s(n+Math.PI);e[qe.py]=.965-.012*Math.cos(n*2),e[qe.pyaw]=-.1*Math.cos(n),e[qe.proll]=.06*Math.cos(n),e[qe.sy]=.2*Math.cos(n),e[qe.hy]=-.1*Math.cos(n),e[qe.sx]=.12;for(let[o,l]of[[24,r],[30,a]])e[o]=.1,e[o+1]=l[1],e[o+2]=l[0],e[o+3]=l[2],e[o+4]=.18,e[o+5]=.2;for(let[o,l]of[[12,-Math.cos(n)],[18,Math.cos(n)]])e[o]=e[o]*t+.18*(1-t),e[o+1]=e[o+1]*t+-.86*(1-t),e[o+2]=e[o+2]*t+(.12+.22*l)*(1-t),e[o+4]=.8;return e}var tw=gf({py:.985,bx:.16,by:-.9,bz:.14,bf:.55,fx:.06,fk:.12,fw:.2}),wn={pyaw:0,sy:0,py:.115,ppitch:-1.52,air:1,sx:.05,hx:.18,bx:.62,by:-.5,bz:.1,bf:.35,fx:.13,fy:.02,fz:.02,fp:.55,fw:.35,fk:.5,laz:.16,lay:.1},_t={idle:Fe([{t:0},{t:.55,py:.905,sx:.19,ly:-.07,ry:-.15,hx:-.12,lz:.68},{t:1.1}],{loop:!0}),bossIdle:Fe([{t:0,py:.95,sx:.1,pyaw:0,sy:0,hy:0,bx:.34,by:-.52,bz:.36,bf:.7,fx:.16,laz:.08,raz:-.06,fw:.3},{t:.8,py:.93,sx:.16,pyaw:0,sy:.08,hy:-.05,hz:.06,bx:.38,by:-.46,bz:.38,bf:.95,fx:.16,laz:.08,raz:-.06,fw:.3},{t:1.6,py:.95,sx:.1,pyaw:0,sy:0,hy:0,bx:.34,by:-.52,bz:.36,bf:.7,fx:.16,laz:.08,raz:-.06,fw:.3}],{loop:!0}),jab:Fe([{t:0},{t:.08,sy:-.4,pyaw:-.35,lz:.45,py:.9},{t:.17,sy:.38,pyaw:.1,lx:-.1,ly:.06,lz:1,lw:-.8,pz:.1,hy:-.15,laz:.36},{t:.24,sy:.3,pyaw:.05,lx:-.08,ly:.04,lz:.92,lw:-.6,pz:.09,laz:.34},{t:.46}]),cross:Fe([{t:0},{t:.12,sy:-.55,pyaw:-.45,rx:.06,ry:-.18,rz:.18,py:.9,pz:-.05},{t:.24,sy:.75,pyaw:.55,rx:-.18,ry:.08,rz:1,rw:-.8,pz:.2,sx:.26,hy:-.55,rap:.7,ray:.06,laz:.34,py:.9},{t:.32,sy:.7,pyaw:.5,rx:-.18,ry:.03,rz:.95,rw:-.6,pz:.2,sx:.28,hy:-.5,rap:.7,ray:.06,laz:.34,py:.9},{t:.58}]),clothesline:Fe([{t:0},{t:.14,sy:-.7,pyaw:-.5,rx:.85,ry:.08,rz:-.15,rf:1,py:.9,pz:-.06,re:1.2},{t:.28,sy:.55,pyaw:.45,rx:.45,ry:.2,rz:.86,rf:1,re:1.2,pz:.3,py:.93,sx:.1,laz:.46,rap:.8,ray:.1,hy:-.4},{t:.4,sy:1.05,pyaw:.75,rx:-.45,ry:.1,rz:.72,rf:1,re:1,pz:.34,py:.9,sx:.24,laz:.46,rap:.8,ray:.08,hy:-.7},{t:.68}]),uppercut:Fe([{t:0},{t:.14,py:.8,sx:.42,sy:-.5,pyaw:-.4,rx:.1,ry:-.72,rz:.25,rf:1,fk:.35},{t:.28,py:1,sx:-.16,sy:.6,pyaw:.5,rx:-.25,ry:.62,rz:.66,rf:1,rw:1.2,pz:.16,hx:-.25,rap:.8,ray:.1,laz:.3},{t:.38,py:.99,sx:-.14,sy:.6,pyaw:.5,rx:-.25,ry:.68,rz:.56,rf:1,rw:1.2,pz:.16,hx:-.25,rap:.8,ray:.1,laz:.3},{t:.66}]),dropkick:Fe([{t:0},{t:.16,py:.78,sx:.45,by:-.5,bz:-.3,fk:.3,fz:.02},{t:.34,py:1.08,ppitch:-.75,air:1,sx:.35,fz:.62,fy:.62,fx:-.05,fp:-.2,bx:.5,by:.1,bz:.3,pz:.1},{t:.46,py:1.1,ppitch:-1.35,air:1,sx:.18,fz:.15,fy:.02,fx:-.05,fp:-.3,bx:.62,by:.12,bz:.1,pz:.3},{t:.56,py:1.02,ppitch:-1.42,air:1,sx:.15,fz:.12,fy:.02,fx:-.04,fp:-.3,bx:.62,by:0,bz:0,pz:.28},{t:.78,py:.14,ppitch:-1.45,air:1,sx:.2,fz:.35,fy:.35,fx:.06,bx:.7,by:-.35,bz:-.12,hx:.4,pz:0},{t:1,py:.32,ppitch:-1,air:.6,sx:.7,fz:.3,fy:.25,bx:.5,by:-.6,bz:-.2,pz:-.2},{t:1.22,py:.72,ppitch:.1,air:0,sx:.5,bz:.3,by:-.4},{t:1.45}]),hit:Fe([{t:0},{t:.07,sx:-.3,hx:-.45,sy:.35,hy:.5,py:.94,pz:-.1,bx:.35,by:-.25,bz:.35,bf:.3},{t:.18,sx:-.18,hx:-.2,sy:.25,hy:.3,py:.9,pz:-.14,bx:.35,by:-.35,bz:.35,bf:.4,raz:-.34},{t:.42}]),hitGut:Fe([{t:0},{t:.08,sx:.75,hx:.3,py:.86,pz:-.1,bx:0,by:-.55,bz:.45,bf:.3},{t:.24,sx:.6,hx:.1,py:.85,pz:-.1,bx:0,by:-.55,bz:.42,bf:.4},{t:.5}]),stagger:Fe([{t:0,py:.86,sx:.42,hx:.3,pyaw:0,bx:.22,by:-.88,bz:.2,bf:.2,fk:.3,hz:.15,fx:.12},{t:.5,py:.88,sx:.34,sz:.14,hx:.35,pyaw:.1,bx:.26,by:-.88,bz:.16,bf:.2,fk:.3,hz:-.2,px:.05,fx:.12},{t:1,py:.86,sx:.42,hx:.3,pyaw:0,bx:.22,by:-.88,bz:.2,bf:.2,fk:.3,hz:.15,fx:.12}],{loop:!0}),knockdown:Fe([{t:0},{t:.08,sx:-.35,hx:-.5,bx:.5,by:.1,bz:.45,bf:.2,py:.97},{t:.26,py:.92,ppitch:-.75,air:.8,sx:-.12,hx:-.2,bx:.7,by:.35,bz:.3,bf:.2,fz:.3,fy:.16,laz:.5,lay:.35},{t:.46,...wn,py:.2,ppitch:-1.45,bx:.75,by:.15,bz:.1,laz:.4,lay:.4,raz:.2,ray:.2,hx:.35},{t:.58,...wn,py:.17,laz:.3,lay:.25,raz:.12,ray:.08},{t:.76,...wn},{t:1.2,...wn}]),down:Fe([{t:0,...wn},{t:1.2,...wn,sx:.09,hx:.22,hy:.1},{t:2.4,...wn}],{loop:!0}),getup:Fe([{t:0,...wn},{t:.35,py:.3,ppitch:-.75,air:.8,sx:.7,bx:.45,by:-.72,bz:-.25,fz:.35,fy:.22,hx:.2},{t:.7,py:.52,ppitch:.35,air:0,sx:.55,laz:.3,raz:-.35,rap:.9,ray:.05,lx:-.05,ly:-.55,lz:.5,rx:.1,ry:-.8,rz:.2,fk:.2},{t:1.05}]),windup:Fe([{t:0,pyaw:0,sy:0,hy:0},{t:.35,py:1,pyaw:0,sy:0,hy:0,sx:-.26,hx:.05,bx:-.12,by:.92,bz:.05,bf:1,be:.2,fx:.16,laz:.12,raz:-.12},{t:.75,py:1.01,pyaw:0,sy:0,hy:0,sx:-.34,hx:.12,bx:-.14,by:.9,bz:-.06,bf:1,be:.2,fx:.16,laz:.12,raz:-.12}]),slam:Fe([{t:0,py:1.01,pyaw:0,sy:0,hy:0,sx:-.34,bx:-.14,by:.9,bz:-.06,bf:1,fx:.16},{t:.1,py:.84,pyaw:0,sy:0,hy:0,ppitch:.25,sx:.55,bx:-.14,by:.25,bz:.88,bf:1,fx:.18,laz:.3,raz:-.2,pz:.14,fk:.4},{t:.18,py:.66,pyaw:0,sy:0,hy:0,ppitch:.45,sx:.95,bx:-.14,by:-.6,bz:.72,bf:1,fx:.2,laz:.3,raz:-.2,pz:.14,fk:.5,hx:-.5},{t:.42,py:.68,pyaw:0,sy:0,hy:0,ppitch:.42,sx:.9,bx:-.14,by:-.62,bz:.7,bf:1,fx:.2,laz:.3,raz:-.2,pz:.14,fk:.5,hx:-.5},{t:.85,pyaw:0,sy:0,hy:0}]),bossPunch:Fe([{t:0,pyaw:0,sy:0,hy:0},{t:.2,sy:-.8,pyaw:-.35,rx:.62,ry:.12,rz:-.15,rf:1,py:.94,re:1},{t:.34,sy:.75,pyaw:.4,rx:-.05,ry:0,rz:.98,rf:1,pz:.18,py:.9,sx:.28,hy:-.4,laz:.36},{t:.46,sy:1,pyaw:.55,rx:-.45,ry:-.1,rz:.75,rf:1,pz:.18,py:.89,sx:.32,hy:-.6,laz:.36},{t:.8,pyaw:0,sy:0,hy:0}]),roar:Fe([{t:0},{t:.3,py:.92,sx:.3,bx:.3,by:-.5,bz:.3,bf:1,pyaw:0,sy:0,hy:0},{t:.65,py:.99,sx:-.35,hx:-.35,bx:.62,by:-.05,bz:.12,bf:1,pyaw:0,sy:0,hy:0,fx:.14,be:-.6},{t:1.2,py:.98,sx:-.38,hx:-.4,bx:.66,by:-.02,bz:.08,bf:1,pyaw:0,sy:0,hy:0,fx:.14,be:-.6},{t:1.6}]),victory:Fe([{t:0,py:.99,sx:-.1,hx:-.18,pyaw:0,sy:0,hy:0,bx:.34,by:.86,bz:.1,bf:.95,fx:.1,laz:.02,raz:-.02,fk:.1},{t:.4,py:.96,sx:-.16,hx:-.28,pyaw:0,sy:.12,hy:0,bx:.3,by:.93,bz:.06,bf:1,fx:.1,laz:.02,raz:-.02,fk:.1},{t:.8,py:.99,sx:-.1,hx:-.18,pyaw:0,sy:0,hy:0,bx:.34,by:.86,bz:.1,bf:.95,fx:.1,laz:.02,raz:-.02,fk:.1},{t:1.2,py:.96,sx:-.16,hx:-.28,pyaw:0,sy:-.12,hy:0,bx:.3,by:.93,bz:.06,bf:1,fx:.1,laz:.02,raz:-.02,fk:.1},{t:1.6,py:.99,sx:-.1,hx:-.18,pyaw:0,sy:0,hy:0,bx:.34,by:.86,bz:.1,bf:.95,fx:.1,laz:.02,raz:-.02,fk:.1}],{loop:!0}),flex:Fe([{t:0,py:.985,pyaw:0,sy:0,hy:0,sx:.05,bx:.42,by:.3,bz:.12,bf:1,be:-.9,bw:.8,fx:.08,laz:.05,raz:-.05},{t:.7,py:.965,pyaw:0,sy:.08,hy:.25,sx:.12,bx:.34,by:.36,bz:.12,bf:1,be:-.9,bw:.9,fx:.08,laz:.05,raz:-.05},{t:1.4,py:.985,pyaw:0,sy:0,hy:0,sx:.05,bx:.42,by:.3,bz:.12,bf:1,be:-.9,bw:.8,fx:.08,laz:.05,raz:-.05}],{loop:!0}),title:Fe([{t:0,py:.99,pyaw:0,sy:0,hy:0,sx:-.12,hx:-.3,bx:-.06,by:.94,bz:.18,bf:1,fx:.1,laz:.05,raz:-.05},{t:.6,py:.965,pyaw:0,sy:.07,hy:0,sx:-.18,hx:-.36,bx:-.06,by:.96,bz:.12,bf:1,fx:.1,laz:.05,raz:-.05},{t:1.2,py:.99,pyaw:0,sy:0,hy:0,sx:-.12,hx:-.3,bx:-.06,by:.94,bz:.18,bf:1,fx:.1,laz:.05,raz:-.05}],{loop:!0}),fanClap:Fe([{t:0,py:.99,pyaw:0,sy:0,hy:0,sx:.05,bx:-.1,by:-.12,bz:.55,bf:.1,laz:0,raz:0},{t:.25,py:.98,pyaw:0,sy:0,hy:0,sx:.05,bx:-.36,by:-.08,bz:.55,bf:.1,laz:0,raz:0},{t:.5,py:.99,pyaw:0,sy:0,hy:0,sx:.05,bx:-.1,by:-.12,bz:.55,bf:.1,laz:0,raz:0}],{loop:!0,base:tw})},un={pyaw:0,sy:0,hy:0},_c={dur:5.2,att:Fe([{t:0},{t:.22,...un,py:.92,air:0,sx:-.15,raz:.1,ray:.42,rap:.4,rak:.1,by:-.3,bz:.4},{t:.36,...un,py:.96,sx:-.32,raz:.62,ray:.8,rap:.5,rak:0,laz:0,by:-.35,bz:.2,bx:.3},{t:.6,...un,py:.9,sx:.15,fx:.12},{t:.95,...un,py:.86,sx:.62,ppitch:.25,bx:.1,by:-.55,bz:.62,bf:.7,fx:.22,laz:.05,raz:-.05,fk:.4,hx:-.3},{t:1.3,...un,py:.72,sx:.62,ppitch:.35,bx:.08,by:-.55,bz:.62,bf:.8,fx:.26,laz:.05,raz:-.05,fk:.5,hx:-.35,pz:-.05},{t:1.62,...un,py:.93,sx:.05,ppitch:0,bx:.05,by:.15,bz:.8,bf:.8,fx:.24,laz:.05,raz:-.05,fk:.4,hx:-.2},{t:1.9,...un,py:.99,sx:-.16,bx:.05,by:.62,bz:.62,bf:.8,fx:.22,laz:.05,raz:-.05,fk:.3,hx:-.3},{t:2.55,...un,py:1,sx:-.2,bx:.05,by:.64,bz:.58,bf:.8,fx:.22,laz:.05,raz:-.05,fk:.3,hx:-.35},{t:2.78,...un,py:.86,sx:.35,ppitch:.15,bx:.05,by:.05,bz:.9,bf:.7,fx:.22,laz:.26,raz:-.18,fk:.4},{t:2.95,...un,py:.6,sx:.75,ppitch:.45,bx:.1,by:-.55,bz:.75,bf:.5,fx:.24,laz:.34,raz:-.24,fk:.5,hx:-.4,pz:.1},{t:3.35,...un,py:.6,sx:.72,ppitch:.45,bx:.1,by:-.58,bz:.72,bf:.5,fx:.24,laz:.34,raz:-.24,fk:.5,hx:-.45,pz:.1},{t:3.95,...un,py:.95,sx:.05,bx:.25,by:-.6,bz:.25,bf:1,fx:.14},{t:4.4,...un,py:.98,sx:-.25,hx:-.35,bx:.62,by:.25,bz:.12,bf:1,fx:.14,be:-.7},{t:5.2,...un,py:.98,sx:-.26,hx:-.35,bx:.6,by:.3,bz:.12,bf:1,fx:.14,be:-.7}]),vic:Fe([{t:0},{t:.34},{t:.44,...un,py:.86,sx:.8,hx:.35,pz:-.06,bx:0,by:-.6,bz:.35,bf:.3},{t:.75,...un,py:.86,ppitch:.45,sx:.75,hx:.35,bx:.1,by:-.65,bz:.35,bf:.3,fx:.1},{t:1.15,...un,py:.88,ppitch:1.05,sx:.45,hx:.25,bx:.45,by:-.35,bz:.5,bf:.4,fx:.12,fk:.3},{t:1.34,...un,py:.92,ppitch:1.25,sx:.45,hx:.2,bx:.5,by:-.1,bz:.5,bf:.3,air:.3,fx:.1},{t:1.62,...un,py:1,ppitch:.2,sx:.75,hx:.3,bx:.6,by:.2,bz:.4,bf:.2,air:1,fx:.12,fz:.55,fy:.45,fk:.6},{t:1.9,...un,py:1,ppitch:-.1,sx:.12,hx:-.1,bx:.72,by:.42,bz:.1,bf:.1,air:1,fx:.1,fz:.72,fy:.42,fk:.5},{t:2.5,...un,py:1,ppitch:-.22,sx:-.12,hx:-.35,bx:.7,by:.55,bz:.05,bf:.1,air:1,fx:.1,fz:.72,fy:.42,fk:.5},{t:2.78,...un,py:1,ppitch:-1.05,sx:.25,hx:.25,bx:.75,by:.45,bz:.1,bf:.1,air:1,fx:.1,fz:.62,fy:.5,fk:.4},{t:2.95,...un,py:1,ppitch:-1.62,sx:.22,hx:.45,bx:.8,by:0,bz:-.1,bf:.1,air:1,fx:.14,fz:.55,fy:.62,fk:.4},{t:3.12,...un,py:1,ppitch:-1.55,sx:.05,hx:.15,bx:.75,by:-.1,bz:-.14,bf:.1,air:1,fx:.16,fz:.35,fy:.3,fk:.4},{t:3.45,...wn,py:1,laz:.1,lay:.06},{t:5.2,...wn,py:1}]),path:[[0,1.45,null],[.6,1.35,null],[1.15,1.05,1.08],[1.34,.95,1.16],[1.62,.62,1.62],[1.9,.3,1.98],[2.5,.24,2.02],[2.78,.92,1.35],[2.95,1.45,.24],[3.05,1.48,.36],[3.2,1.52,.18],[3.45,1.52,.15],[5.2,1.52,.15]]};_t.pin=Fe([{t:0,py:.5,ppitch:.55,sx:.55,sy:0,hy:0,pyaw:0,hx:-.5,laz:-.34,raz:-.4,fp:1.1,ray:.06,lay:.06,fx:.1,bx:.1,by:-.62,bz:.66,bf:.1,fk:.3},{t:.5,py:.47,ppitch:.62,sx:.62,sy:0,hy:0,pyaw:0,hx:-.4,laz:-.34,raz:-.4,fp:1.1,ray:.06,lay:.06,fx:.1,bx:.1,by:-.66,bz:.62,bf:.1,fk:.3},{t:1,py:.5,ppitch:.55,sx:.55,sy:0,hy:0,pyaw:0,hx:-.5,laz:-.34,raz:-.4,fp:1.1,ray:.06,lay:.06,fx:.1,bx:.1,by:-.62,bz:.66,bf:.1,fk:.3}],{loop:!0});var lt={pyaw:0,sy:0,hy:0};_t.counter=Fe([{t:0},{t:.09,...lt,py:.93,sx:-.15,raz:.12,ray:.45,rap:.4,rak:.1,by:-.3,bz:.4,law:.4},{t:.2,...lt,py:.97,sx:-.4,hx:.1,raz:.6,ray:.88,rap:.4,rak:0,laz:0,by:-.3,bz:.15,bx:.4,law:.4},{t:.34,...lt,py:.96,sx:-.34,raz:.55,ray:.8,rap:.4,rak:0,laz:0,by:-.3,bz:.2,bx:.4,law:.4},{t:.62}]);_t.hop=Fe([{t:0,...lt,py:.8,sx:.4,by:-.6,bz:-.3},{t:.14,...lt,py:1,air:1,sx:.2,bx:.5,by:.2,bz:.1,fy:.28,fz:.12,fk:.4},{t:.48,...lt,py:1,air:1,sx:.3,bx:.5,by:.1,bz:.2,fy:.34,fz:.16,fk:.4},{t:.62,...lt,py:.8,sx:.45,bx:.3,by:-.5,bz:.2},{t:.85}]);_t.kickout=Fe([{t:0,...wn},{t:.1,...wn,py:.3,sx:.75,hx:.4,bx:.4,by:.1,bz:.75,bf:.6,fy:.4,fz:.3,fk:.6},{t:.26,...wn,py:.24,sx:.45,bx:.6,by:.2,bz:.6,bf:.5,fy:.5,fz:.1,fk:.6},{t:.6,...wn}]);_t.thrownOff=Fe([{t:0,py:.55,...lt,ppitch:.5,sx:.5,bx:.4,by:.2,bz:.5},{t:.18,py:.72,...lt,ppitch:-.4,air:.5,sx:-.2,hx:-.3,bx:.6,by:.3,bz:.3,fz:.3,fy:.1},{t:.42,...wn,py:.2,ppitch:-1.1,sx:.4,fz:.3,fy:.2,fk:.5},{t:.85,py:.55,...lt,ppitch:.2,sx:.5,by:-.7,bz:.3,laz:.25,raz:-.35,rap:.9},{t:1.15}]);var kr={bf:1,...lt};_t.chairWind=Fe([{t:0,...kr},{t:.16,...kr,py:.7,sx:.95,ppitch:.3,hx:-.4,rx:.1,ry:-.75,rz:.35,lx:.2,ly:-.6,lz:.3,fk:.5,fx:.14},{t:.42,...kr,py:.94,sx:-.05,sy:-.85,pyaw:-.45,hy:.8,rx:.46,ry:.42,rz:-.05,lx:-.42,ly:.28,lz:.42,laz:.2,raz:-.2,rap:.4,fx:.1},{t:.95,...kr,py:.9,sx:0,sy:-1,pyaw:-.55,hy:.95,rx:.5,ry:.46,rz:-.12,lx:-.48,ly:.32,lz:.36,laz:.2,raz:-.2,rap:.4,fx:.1}]);_t.chairSwing=Fe([{t:0,...kr,py:.9,sy:-1,pyaw:-.55,hy:.95,rx:.5,ry:.46,rz:-.12,lx:-.48,ly:.32,lz:.36,laz:.2,raz:-.2,fx:.1},{t:.09,...kr,py:.86,sx:.2,sy:.1,pyaw:.1,rx:0,ry:.12,rz:.92,lx:-.12,ly:.08,lz:.88,laz:.34,raz:-.1,fx:.12,pz:.12},{t:.19,...kr,py:.85,sx:.28,sy:1,pyaw:.6,hy:-.6,rx:-.42,ry:.05,rz:.72,lx:.36,ly:.05,lz:.62,laz:.36,rap:.7,fx:.12,pz:.16},{t:.42,...kr,py:.86,sx:.3,sy:1.1,pyaw:.6,hy:-.6,rx:-.48,ry:-.05,rz:.62,lx:.4,ly:-.05,lz:.52,laz:.36,rap:.7,fx:.12,pz:.16},{t:.85,...lt}]);_t.quakeUp=Fe([{t:0,...lt},{t:.4,...lt,py:.7,sx:.65,ppitch:.15,hx:-.5,bx:.3,by:-.5,bz:-.45,bf:1,fx:.18,fk:.6},{t:.74,...lt,py:.66,sx:.7,ppitch:.15,hx:-.5,bx:.3,by:-.45,bz:-.5,bf:1,fx:.18,fk:.6},{t:.84,...lt,py:1,sx:-.2,hx:-.2,bx:.35,by:.85,bz:.05,bf:1,air:.9,fx:.1,fk:.3},{t:1.05,...lt,py:1,sx:-.05,bx:.35,by:.85,bz:.1,bf:1,air:1,fx:.12,fy:.26,fz:.1,fk:.6}]);_t.quakeLand=Fe([{t:0,...lt,py:.98,sx:0,bx:.35,by:.8,bz:.1,bf:1,fx:.16,fk:.5},{t:.08,...lt,py:.6,sx:.75,ppitch:.2,hx:-.6,bx:.45,by:-.55,bz:.3,bf:1,fx:.26,fk:.8},{t:.4,...lt,py:.62,sx:.7,ppitch:.2,hx:-.5,bx:.45,by:-.55,bz:.3,bf:1,fx:.26,fk:.8},{t:.85,...lt}]);_t.fold=Fe([{t:0,...lt},{t:.22,...lt,py:.82,sx:.8,hx:.4,bx:-.3,by:-.05,bz:.35,bf:.5,fx:.04},{t:.5,...lt,py:.8,sx:.85,hx:.4,bx:-.3,by:-.05,bz:.35,bf:.5,fx:.04}]);_t.spread=Fe([{t:0,py:.99,...lt,sx:-.14,hx:.18,bx:.8,by:-.2,bz:.12,bf:.1,fx:.05},{t:.9,py:.975,...lt,sx:-.2,hx:.1,bx:.84,by:-.1,bz:.1,bf:.1,fx:.05},{t:1.8,py:.99,...lt,sx:-.14,hx:.18,bx:.8,by:-.2,bz:.12,bf:.1,fx:.05}],{loop:!0});_t.apron=Fe([{t:0,py:.97,...lt,sx:.12,rx:.12,ry:.1,rz:.75,rf:.2,lx:.16,ly:-.45,lz:.35,lf:.8,fx:.06},{t:.6,py:.95,...lt,sx:.18,hy:.15,rx:.12,ry:.18,rz:.78,rf:.2,lx:.16,ly:-.45,lz:.35,lf:.8,fx:.06},{t:1.2,py:.97,...lt,sx:.12,rx:.12,ry:.1,rz:.75,rf:.2,lx:.16,ly:-.45,lz:.35,lf:.8,fx:.06}],{loop:!0});_t.swagger=Fe([{t:0,...lt,py:.95,sx:.16,sy:.22,proll:.05,bx:.4,by:-.55,bz:.34,bf:1,fx:.16,laz:.08,raz:-.06},{t:.55,...lt,py:.94,sx:.18,sy:-.22,proll:-.05,bx:.4,by:-.52,bz:.36,bf:1,fx:.16,laz:.08,raz:-.06},{t:1,...lt,py:.95,sx:.1,bx:.34,by:.02,bz:.56,bf:1,fx:.16,laz:.08,raz:-.06},{t:1.14,...lt,py:.94,sx:.14,bx:-.12,by:0,bz:.62,bf:1,fx:.16,laz:.08,raz:-.06},{t:1.34,...lt,py:.95,sx:.1,bx:.3,by:.02,bz:.58,bf:1,fx:.16,laz:.08,raz:-.06},{t:1.48,...lt,py:.94,sx:.14,bx:-.12,by:0,bz:.62,bf:1,fx:.16,laz:.08,raz:-.06},{t:2.1,...lt,py:.95,sx:.16,sy:.22,proll:.05,bx:.4,by:-.55,bz:.34,bf:1,fx:.16,laz:.08,raz:-.06}],{loop:!0});_t.looming=Fe([{t:0,...lt,py:.97,sx:.02,hx:.1,bx:.72,by:-.3,bz:.22,bf:.8,fx:.24},{t:1.1,...lt,py:.955,sx:-.1,hx:.14,bx:.82,by:-.14,bz:.2,bf:.5,fx:.24},{t:2.2,...lt,py:.97,sx:.02,hx:.1,bx:.72,by:-.3,bz:.22,bf:.8,fx:.24}],{loop:!0});_t.proud=Fe([{t:0,...lt,py:.98,sx:-.04,hx:-.06,bx:.42,by:.3,bz:.12,bf:1,be:-.9,bw:.8,fx:.14},{t:.8,...lt,py:.965,sx:.08,sy:.14,hx:0,hy:.25,bx:.34,by:.37,bz:.12,bf:1,be:-.9,bw:.95,fx:.14},{t:1.6,...lt,py:.98,sx:-.06,sy:-.18,hy:-.2,bx:.4,by:-.62,bz:.1,bf:1,fx:.14},{t:2.1,...lt,py:.97,sx:-.02,sy:.1,bx:.38,by:-.6,bz:.16,bf:1,fx:.14},{t:2.8,...lt,py:.98,sx:-.04,hx:-.06,bx:.42,by:.3,bz:.12,bf:1,be:-.9,bw:.8,fx:.14}],{loop:!0});var nn=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)),At=(n,e,t)=>n+(e-n)*t,bf=new D,_i=Math.PI,Ur=new Float32Array(Qn),Nt={pyaw:0,sy:0,hy:0},lr={...wn,...Nt},ub=(n,e,t)=>{for(let i=24;i<36;i++)n[i]=At(n[i],e[i],t);n[qe.py]=At(n[qe.py],e[qe.py],t),n[qe.pyaw]=At(n[qe.pyaw],e[qe.pyaw],t),n[qe.proll]=At(n[qe.proll],e[qe.proll],t)},nw=(n,e)=>{let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],s=n[t+1],r=nn((e-i[0])/(s[0]-i[0]));return i.map((a,o)=>o&&a!=null?At(a,s[o]??a,r):a)},fb=1.5,ya=3.13,va=-3.13,hs=2.3,Fo=2.68,Fr=3.42,ar=4.1,iw=Fe([{t:0,...Nt,py:.7,sx:.75,bx:.5,by:-.3,bz:.1,fx:.05,laz:.05,raz:-.05,fk:.5,hx:-.3},{t:.3,...Nt,py:.97,sx:-.08,hx:-.1,bx:.5,by:.7,bz:.06,bf:.9,fx:.05,laz:.05,raz:-.05,fk:.2},{t:.52,...Nt,py:.98,sx:-.1,hx:-.1,bx:.46,by:.78,bz:.04,bf:.9,fx:.05,laz:.05,raz:-.05,fk:.2},{t:.74,...Nt,py:.66,ppitch:.3,sx:.6,hx:-.6,bx:.35,by:-.55,bz:-.45,fx:.05,laz:.05,raz:-.05,fk:.45}]),sw=Fe([{t:0,...Nt,py:.66,ppitch:.3,sx:.6,hx:-.6,bx:.35,by:-.55,bz:-.45,fx:.05,laz:.05,raz:-.05,fk:.45},{t:.12,...Nt,py:1,ppitch:.75,sx:-.1,hx:-.5,bx:.42,by:.6,bz:.45,bf:.2,air:.8,fx:.06,fy:.02,fz:-.1,fp:.8},{t:.32,...Nt,py:1,ppitch:1.25,sx:.7,hx:-.45,bx:.3,by:-.35,bz:.45,bf:.8,air:1,fx:.14,fy:.52,fz:.22,fp:.5,fk:.5},{t:.54,...Nt,py:.75,ppitch:1.42,sx:-.22,hx:-.55,bx:.85,by:.4,bz:.2,bf:0,air:1,fx:.16,fy:.05,fz:-.14,fp:.9,fk:.2},{t:.68,...Nt,py:.42,ppitch:1.5,sx:-.05,hx:-.3,bx:.85,by:.25,bz:.12,bf:.1,air:1,fx:.18,fy:.04,fz:-.05,fp:.9,fk:.2},{t:.84,...Nt,py:.52,ppitch:1.42,sx:.2,hx:-.35,bx:.6,by:-.2,bz:.3,bf:.4,air:1,fx:.16,fy:.14,fz:.04,fp:.7,fk:.3},{t:1.04,...Nt,py:.4,ppitch:1.45,sx:.1,hx:-.25,bx:.6,by:-.25,bz:.3,bf:.4,air:1,fx:.16,fy:.1,fz:0,fp:.8,fk:.3},{t:1.5,...Nt,py:.58,ppitch:.75,sx:.55,hx:-.5,bx:.25,by:-.75,bz:.35,bf:.3,air:0,fx:.12,laz:.25,raz:-.45,rap:1,ray:.05,fk:.3},{t:2,...Nt,py:.98,sx:-.22,hx:-.3,bx:.4,by:.8,bz:.06,bf:1,air:0,fx:.14,laz:.04,raz:-.04},{t:2.55,...Nt,py:.98,sx:-.24,hx:-.32,bx:.42,by:.82,bz:.06,bf:1,air:0,fx:.14,laz:.04,raz:-.04}]),rw=Fe([{t:0,...lr},{t:.07,...lr,py:.1,sx:.75,hx:.5,bx:.5,by:.1,bz:.6,bf:.1,fy:.22,fz:.34},{t:.3,...lr,py:.115,sx:.3,hx:.3,bx:.6,by:-.1,bz:.35,fy:.15,fz:.25},{t:.75,...lr},{t:3,...lr}]),aw={still:!0,dur:6.65,hit:ar,slow:[[Fo+.18,Fo+.55,.7],[Fr+.14,ar-.14,.38],[ar-.02,ar+.1,.22]],marks:[[.46,.55,1.35]],wide:[2.05,42],chest(n){return[n.x,n.z-2.02-.42]},place(n,e,t){let[i,s]=this.chest(e),r=ya-e.x,a=va-e.z,o=0,l=Math.hypot(r,a);r/=l,a/=l;let c=ya-r*.95,u=va-a*.95,f=Math.atan2(r,a)+2*_i,d=i-ya,p=s-va,m=Math.hypot(d,p),y=Math.atan2(d,p)+2*_i,g=i-d/m*.4,x=s-p/m*.4;if(n<1.12)return Object.assign(t,{x:e.x,z:e.z,y:o,yaw:_i});if(n<hs){let _=(n-1.12)/(hs-1.12),R=_*_*(1.6-.6*_);return Object.assign(t,{x:At(e.x,c,R),z:At(e.z,u,R),y:o,yaw:At(_i,f,nn(_*3.2))})}if(n<Fr){let _=Math.min(1,(n-hs)/(Fo-hs));return o=fb*_+.75*4*_*(1-_)*.55,Object.assign(t,{x:At(c,ya,nn(_)),z:At(u,va,nn(_)),y:o,yaw:At(f,y<f?y:y-2*_i,nn(_))})}let v=Math.min(1,(n-Fr)/(ar-Fr)),A=nn((n-ar-.5)/.5);return o=fb*(1-v)+4*.62*v*(1-v),Object.assign(t,{x:At(ya,g,v)+-d/m*A*.55,z:At(va,x,v)+-p/m*A*.55,y:o,yaw:y<f?y:y-2*_i})},att(n,e){if(n<1.12){_t.dropkick.sample(n*1.18,e);return}if(n<hs){_t.dropkick.sample(1.32,e);let t=nn((n-1.12)/.16);zr(n*11.5,Ur,1,.42);for(let i=0;i<Qn;i++)e[i]=At(e[i],Ur[i],t);return}if(n<Fr){let t=nn((n-hs)/.14);if(iw.sample(Math.max(0,n-Fo),e),n<Fo){let i=(n-hs)/(Fo-hs),s=Math.sin(_i*i);e[qe.air]=.9*s,e[qe.lay]=e[qe.ray]=.42*s,e[qe.laz]+=.18*s,e[qe.raz]+=.18*s}if(t<1){zr(hs*11.5,Ur,1,.42);for(let i=0;i<Qn;i++)e[i]=At(Ur[i],e[i],t)}return}sw.sample(n-Fr,e)},vic(n,e,t){let i=n-.4;n<.4?_t.idle.sample(0,e):n<ar-.03?i<1.2?_t.knockdown.sample(i,e):_t.down.sample(i-1.2,e):rw.sample(n-ar+.03,e),t.z=At(1.45,2.02,nn((n-.38)/.42)),t.x=0,t.h=null},cam(n,e,t){let{a:i,p:s,l:r,O:a}=e,[o,l]=this.chest(a);if(n<1.25)return s.set(a.x-2.9,1.75,a.z+.55),r.set(a.x,1.45,a.z-.95),t?62:46;if(n<hs+.1)return s.set(-1.6,1.55,2.7),r.set(i.x,i.y+1.05,i.z),t?56:40;if(n<Fr+.1){let u=nn((n-hs)/1.1);return s.set(At(-.2,.35,u),At(1.5,1,u),At(1.4,.55,u)),r.set(ya-.15,3.15,va+.1),t?62:46}if(n<ar-.06){let u=nn((n-Fr)/.68);return s.set(At(.9,-.7,u),At(1.3,1.75,u),At(-.1,1.1,u)),r.set(At(ya,i.x,.75),At(2.75,i.y+.65,.8*u+.2),At(va,i.z,.75)),t?72:58}if(n<5.15)return s.set(o-1.75,2.35,l+2.05),r.set(o+.1,.75,l+.05),t?64:50;let c=nn((n-5.15)/1.3);return s.set(i.x-1.5+c*.4,1,Math.min(3.1,i.z+2.9)),r.set(i.x,1.75,i.z),t?60:48}},db=-1.55,yf=-.25,Mc=.72,Li=2.45,or=3.18,ow=Fe([{t:0},{t:.14,sy:-.55,pyaw:-.4,rx:.15,ry:-.55,rz:-.05,rf:1,py:.88,sx:.25},{t:.28,sy:.65,pyaw:.45,rx:-.18,ry:-.42,rz:.85,rf:1,py:.84,sx:.42,pz:.16,hy:-.4,laz:.36},{t:.4,sy:.6,pyaw:.4,rx:-.18,ry:-.42,rz:.8,rf:1,py:.85,sx:.42,pz:.16,hy:-.4,laz:.36},{t:.8,...Nt,py:.7,ppitch:.4,sx:.72,hx:-.5,bx:.1,by:-.5,bz:.7,bf:.6,fx:.2,laz:.16,raz:-.22,fk:.45},{t:1,...Nt,py:.66,ppitch:.36,sx:.66,hx:-.45,bx:.05,by:-.35,bz:.62,bf:.7,fx:.22,laz:.14,raz:-.2,fk:.5},{t:1.42,...Nt,py:.95,ppitch:0,sx:0,hx:-.05,bx:.05,by:.05,bz:.5,bf:.8,fx:.18,laz:.06,raz:-.06,fk:.35},{t:1.62,...Nt,py:.98,sx:-.1,hx:-.1,sz:-.1,hz:-.22,bx:.05,by:.1,bz:.45,bf:.8,fx:.18,laz:.06,raz:-.06,fk:.35},{t:2.35,...Nt,py:.96,sx:.02,hx:0,sz:-.08,hz:-.22,bx:.05,by:.1,bz:.45,bf:.8,fx:.14,fk:.3},{t:2.92,...Nt,py:.95,sx:.24,hx:-.2,sz:-.06,hz:-.2,bx:.05,by:.1,bz:.5,bf:.8,fx:.12,fk:.3},{t:3.06,...Nt,py:.8,ppitch:.7,sx:.2,hx:-.4,bx:.1,by:-.05,bz:.85,bf:.6,air:.5,fx:.14,fz:-.15,fy:.1,fp:.8},{t:or,...Nt,py:.52,ppitch:1.36,sx:.18,hx:-.55,bx:.25,by:-.15,bz:.75,bf:.6,air:1,fx:.18,fy:.03,fz:-.05,fp:.9},{t:3.34,...Nt,py:.58,ppitch:1.32,sx:.18,hx:-.55,bx:.25,by:-.15,bz:.7,bf:.6,air:1,fx:.18,fy:.08,fz:0,fp:.9},{t:3.75,...Nt,py:.47,ppitch:1.32,sx:.15,hx:-.5,bx:.3,by:-.25,bz:.65,bf:.6,air:1,fx:.18,fy:.03,fz:-.03,fp:.9},{t:4.25,...Nt,py:.56,ppitch:.6,sx:.55,hx:-.45,bx:.22,by:-.75,bz:.35,bf:.8,air:0,fx:.3,laz:.24,raz:-.4,rap:1,ray:.05,fk:.4},{t:4.8,...Nt,py:.97,sx:-.1,hx:-.2,bx:.42,by:.3,bz:.12,bf:1,be:-.9,bw:.8,air:0,fx:.3,laz:.02,raz:-.02},{t:5.7,...Nt,py:.96,sx:-.06,hx:-.18,bx:.36,by:.36,bz:.12,bf:1,be:-.9,bw:.9,air:0,fx:.3,laz:.02,raz:-.02}]),lw=Fe([{t:0},{t:.26},{t:.36,...Nt,py:.86,sx:.8,hx:.35,pz:-.06,bx:0,by:-.6,bz:.35,bf:.3},{t:.8,...Nt,py:.86,ppitch:.4,sx:.7,hx:.3,bx:.15,by:-.55,bz:.4,bf:.3,fx:.1},{t:1.05,...Nt,py:.92,ppitch:.85,sx:.55,hx:.2,bx:.5,by:-.2,bz:.5,bf:.2,air:.4,fx:.1,fy:.05},{t:1.42,...Nt,py:1,ppitch:1.42,sx:.62,hx:.35,bx:.35,by:.05,bz:.8,bf:.1,air:1,fx:.08,fy:.22,fz:.34,fk:.2,fp:.3},{t:2.35,...Nt,py:1,ppitch:1.4,sx:.7,hx:.4,bx:.3,by:.1,bz:.85,bf:.1,air:1,fx:.08,fy:.24,fz:.36,fk:.2,fp:.3},{t:2.9,...Nt,py:1,ppitch:1.32,sx:.62,hx:.35,bx:.4,by:.15,bz:.8,bf:.1,air:1,fx:.1,fy:.24,fz:.38,fk:.2,fp:.3},{t:3.05,...Nt,py:1,ppitch:-.1,sx:.25,hx:.3,bx:.75,by:.35,bz:.35,bf:.1,air:1,fx:.14,fy:.3,fz:.42,fk:.4},{t:or,...lr,py:1,ppitch:-1.55,sx:.2,hx:.45,bx:.85,by:.1,bz:.05,fx:.2,fy:.3,fz:.4},{t:3.4,...lr,py:1,sx:.12,hx:.3,bx:.75,fx:.24,fy:.12,fz:.18},{t:3.8,...lr,py:1,fx:.24},{t:5.7,...lr,py:1,fx:.24}]),pb=[[0,0,1.45,null],[.8,-.06,1.12,null],[1.05,-.24,.78,1.12],[1.42,-.37,.14,1.82],[2.9,-.37,.14,1.82],[3.05,-.06,.45,1.2],[or,.18,.1,.22],[3.3,.18,.1,.3],[3.48,.18,.1,.16],[5.7,.18,.1,.16]],cw={dur:5.7,hit:or,slow:[[1.32,1.62,.6],[2.95,or-.02,.4],[or-.02,or+.1,.22]],marks:[[.28,.45,1.25]],wide:[1.75,38],grip:[.8,1.05,2.94,3.06],hands:{l:[.1,-.26,.17],r:[.1,-.42,-.12]},place(n,e,t){if(n<1.55)return Object.assign(t,{x:e.x,y:0,z:e.z,yaw:_i});if(n<Li){let s=nn((n-1.55)/(Li-1.55));return Object.assign(t,{x:At(e.x,db,s),y:0,z:At(e.z,yf,s),yaw:At(_i,_i/2,s)})}let i=Math.min(1,(n-Li)/(or-Li));return Object.assign(t,{x:At(db,Mc,i*(.45+.55*i)),y:0,z:yf,yaw:_i/2})},att(n,e){ow.sample(n,e),n>1.55&&n<Li+.05&&(xf(-(n-1.55)*9,Ur,1,1),ub(e,Ur,nn((n-1.55)/.12)*(1-nn((n-Li+.08)/.12)))),n>Li-.05&&n<3.06&&(zr((n-Li)*13,Ur,1,.2),ub(e,Ur,nn((n-Li+.05)/.14)*(1-nn((n-2.94)/.12))))},vic(n,e,t){lw.sample(n,e);let[,i,s]=nw(pb,n);if(t.x=i,t.z=s,t.h=hw(n),n>Li&&n<2.95){let r=Math.sin((n-Li)*26)*.02*nn((n-Li)/.1);t.h.a+=r,t.h.b+=r,e[qe.sx]+=r*3}},cam(n,e,t){let{a:i,p:s,l:r,O:a}=e;if(n<.75)return s.set(a.x+2.9,1.7,a.z+.7),r.set(a.x,1.45,a.z-.7),t?62:46;if(n<1.6){let l=nn((n-.75)/.85);return s.set(a.x+At(2.5,2,l),At(1.3,1,l),a.z+At(1,1.7,l)),r.set(a.x,At(1.3,2,l),a.z-.3),t?64:50}if(n<Li){let l=n-1.6;return s.set(i.x+1.5-l*.4,1,2.95),r.set(i.x+.1,1.85,i.z),t?66:52}if(n<or-.03)return s.set(i.x+1.35,1.15,2.85),r.set(i.x+.35,1.65,i.z),t?66:54;if(n<4.3)return s.set(Mc+1.3,1.35,2.6),r.set(Mc+.35,.75,yf),t?64:46;let o=nn((n-4.3)/1.2);return s.set(Mc+1.9-o*.5,.95,2.5),r.set(Mc+.1,1.75,yf),t?60:48}};function hw(n){let e=pb,t=0;for(;t<e.length-2&&n>e[t+1][0];)t++;let i=e[t],s=e[t+1];return{a:i[3],b:s[3],e:nn((n-i[0])/(s[0]-i[0]))}}var uw={dur:_c.dur,hit:2.95,slow:[[1.7,2.55,.45],[2.93,3.05,.22]],marks:[],wide:[1.75,36],grip:[.85,1.1,2.86,2.98],hands:{l:[-.2,.1,-.06],r:[.2,.1,-.06]},place(n,e,t){return Object.assign(t,{x:e.x,y:0,z:e.z,yaw:_i})},att(n,e){_c.att.sample(n,e)},vic(n,e,t){_c.vic.sample(n,e);let i=_c.path,s=0;for(;s<i.length-2&&n>i[s+1][0];)s++;let r=i[s],a=i[s+1],o=nn((n-r[0])/(a[0]-r[0]));t.x=0,t.z=At(r[1],a[1],o),t.h={a:r[2],b:a[2],e:o}},cam(n,e,t){let{p:i,l:s,O:r}=e,a=r.x,o=r.z-.7;if(n<.62)return i.set(a+2.9,1.75,o+1.5),s.set(a,1.5,o),t?60:44;if(n<1.62){let c=nn((n-.62)/1);return i.set(a+At(2.9,2.1,c),At(1.6,1.05,c),o+At(1.5,2.6,c)),s.set(a,At(1.35,2.05,c),o),t?62:48}if(n<2.62){let c=n-1.62;return i.set(a-1.9+c*.7,.95,o+2.75),s.set(a,2.35,o+.1),t?72:60}if(n<3.75)return i.set(a+2.9,1.35,o+1.1),s.set(a,1,o-.35),t?68:52;let l=nn((n-3.75)/1.3);return i.set(a+1.1-l*.7,1.2,o-2),s.set(a,1.95,o+.7),t?56:46}},bm={vex:uw,volt:aw,gold:cw},Sc={},_a={},Ma={};function ym(n,e,t,i,s,r,a){let o=e.root;n.place(i,r,Sc),o.position.set(Sc.x,a+Sc.y,Sc.z),o.rotation.y=Sc.yaw,o.updateMatrixWorld(!0),n.still?Object.assign(_a,{x:r.x,z:r.z,yaw:_i}):n.place(Math.min(i,n.hit),r,_a),n.vic(i,s,Ma,r);let l=s[1]*t.hip,c=l;if(Ma.h){let{a:m,b:y,e:g}=Ma.h;c=At(m??l,y??l,g)}let u=Math.sin(_a.yaw),f=Math.cos(_a.yaw);t.root.position.set(_a.x+f*Ma.x+u*Ma.z,a+c-l,_a.z-u*Ma.x+f*Ma.z),t.root.rotation.y=_a.yaw+_i,t.apply(s),t.root.updateMatrixWorld(!0),n.att(i,s,r);let d=n.grip,p=d?nn((i-d[0])/(d[1]-d[0]))*(1-nn((i-d[2])/(d[3]-d[2]))):0;for(let m of"lr"){let y=e.reach[m];p>0&&n.hands[m]&&(y.w=p,bf.set(...n.hands[m]).applyQuaternion(t.B.pelvis.w).add(t.B.pelvis.p),t.root.localToWorld(bf),o.worldToLocal(bf),y.p.copy(bf))}e.apply(s),e.reach.l.w=e.reach.r.w=0}var nt={pyaw:0,sy:0,hy:0},Ni={...wn,...nt},zs=Math.PI,TR=new Float32Array(Qn),vf=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)),wc=(n,e,t)=>n+(e-n)*t,fw=(n,e,t)=>{let i=0;for(;i<n.length-2&&e>n[i+1][0];)i++;let s=n[i],r=n[i+1],a=vf((e-s[0])/(r[0]-s[0]));t.x=wc(s[1],r[1],a),t.z=wc(s[2],r[2],a),t.h={a:s[3],b:r[3],e:a}},vm=(n,e,t,i)=>({slow:[],marks:[],quick:!0,place(s,r,a){return Object.assign(a,{x:r.x,y:0,z:r.z,yaw:zs})},att(s,r){n.sample(s,r)},vic(s,r,a){e.sample(s,r),fw(t,s,a)},...i}),gb=(n,e={})=>[{t:n,...Ni,py:1,...e},{t:9,...Ni,py:1,...e}],dw=vm(Fe([{t:0},{t:.2,...nt,py:.8,sx:.62,ppitch:.2,bx:.12,by:-.45,bz:.62,bf:.5,fx:.18,laz:.16,raz:-.12,fk:.4},{t:.42,...nt,py:.74,sx:.6,ppitch:.25,bx:.12,by:-.42,bz:.55,bf:.6,fx:.22,laz:.12,raz:-.1,fk:.5},{t:.74,...nt,py:.97,sx:-.16,hx:-.1,bx:.14,by:-.05,bz:.52,bf:.6,fx:.18,laz:.06,raz:-.06,fk:.3},{t:.92,...nt,py:.99,sx:-.2,hx:-.15,bx:.14,by:.05,bz:.5,bf:.6,fx:.18,laz:.06,raz:-.06,fk:.3},{t:1.1,...nt,py:.66,sx:.85,ppitch:.35,hx:-.4,bx:.14,by:-.55,bz:.62,bf:.4,fx:.22,laz:.24,raz:-.18,fk:.5},{t:1.35,...nt,py:.7,sx:.75,ppitch:.3,hx:-.4,bx:.14,by:-.55,bz:.55,bf:.4,fx:.22,laz:.24,raz:-.18,fk:.5},{t:1.75,...nt,py:.96,sx:.05,by:-.5,bz:.3,bf:1},{t:2.05}]),Fe([{t:0},{t:.22,...nt,py:.92,sx:.35,hx:.2,bx:.45,by:-.1,bz:.55,bf:.3},{t:.44,...nt,py:.95,ppitch:-.25,sx:.25,bx:.5,by:.1,bz:.45,bf:.2,air:.5,fy:.1,fz:.12},{t:.74,...nt,pyaw:1.45,py:1,ppitch:-1.35,sx:.55,hx:.35,bx:.55,by:.2,bz:.35,bf:.2,air:1,fx:.1,fy:.26,fz:.4,fk:.3},{t:.92,...nt,pyaw:1.4,py:1,ppitch:-1.45,sx:.45,hx:.3,bx:.62,by:.3,bz:.35,bf:.2,air:1,fx:.1,fy:.24,fz:.38,fk:.3},{t:1.1,...Ni,py:1,sx:.2,hx:.4,bx:.8,by:.1,bz:.1,fy:.22,fz:.32,fk:.4},...gb(1.45)]),[[0,0,1.2,null],[.22,0,.95,null],[.44,0,.72,1],[.74,.02,.5,1.28],[.92,.02,.5,1.38],[1.1,0,1.05,.24],[1.2,0,1.08,.32],[1.35,0,1.08,.16],[9,0,1.08,.16]],{name:"BODY SLAM",dur:2.05,hit:1.1,grip:[.18,.36,.98,1.1],hands:{l:[-.1,-.3,-.1],r:[.12,.38,-.12]},slow:[[1.08,1.18,.35]]}),pw=vm(Fe([{t:0},{t:.16,...nt,py:.86,sx:.4,bx:-.02,by:-.05,bz:.85,bf:.6},{t:.34,...nt,pyaw:-.7,sy:-.5,hy:.6,py:.8,sx:.4,bx:-.05,by:-.15,bz:.75,bf:.8,fk:.4},{t:.52,...nt,pyaw:2.6,py:1.05,sx:.1,bx:.05,by:.1,bz:.75,bf:.8,air:1,fx:.02,fy:.22,fz:-.05,fk:.3},{t:.72,...nt,pyaw:6,sy:.2,py:1.08,sx:.05,bx:.1,by:.3,bz:.8,bf:.7,air:1,fx:.02,fy:.16,fz:.05,fk:.2},{t:.86,...nt,pyaw:6.75,sy:.5,py:.86,sx:.45,hy:-.3,rx:-.35,ry:.15,rz:.8,lx:.3,ly:-.2,lz:.5,bf:.6,fx:.12,laz:.26,raz:-.22,fk:.4},{t:1.2,...nt,pyaw:6.5,sy:.3,py:.86,sx:.4,bx:.1,by:-.3,bz:.5,bf:.8,laz:.24,raz:-.2,fk:.4},{t:1.7,pyaw:6.063}]),Fe([{t:0},{t:.18,...nt,py:.92,sx:.45,hx:.2,bx:.1,by:-.1,bz:.8,bf:.3},{t:.5,...nt,py:.94,sx:.3,sz:.2,hx:.1,bx:.1,by:.05,bz:.85,bf:.3,laz:.2,raz:-.1},{t:.66,...nt,py:1,ppitch:-.55,sx:-.25,hx:-.4,bx:.5,by:.55,bz:.35,bf:.1,air:.9,fz:.2,fy:.1},{t:.8,...nt,py:1,ppitch:-3,sx:.45,hx:.3,bx:.7,by:.35,bz:.35,bf:.1,air:1,fy:.32,fz:.35,fk:.4},{t:.93,...nt,py:1,ppitch:-5.4,sx:.55,hx:.3,bx:.8,by:.25,bz:.25,bf:.1,air:1,fy:.36,fz:.4,fk:.5},{t:1.06,...Ni,py:1,ppitch:-1.52-2*zs,sx:.25,hx:.45,bx:.85,by:.15,bz:.05,fy:.28,fz:.36,fk:.5},{t:1.4,...Ni,ppitch:-1.52-2*zs,py:1},{t:9,...Ni,ppitch:-1.52-2*zs,py:1}]),[[0,0,1.2,null],[.18,0,1,null],[.5,0,1,1.02],[.66,0,1.05,1.3],[.8,0,1.3,1.62],[.93,0,1.52,1.05],[1.06,0,1.66,.22],[1.18,0,1.7,.34],[1.34,0,1.72,.16],[9,0,1.72,.16]],{name:"WHIRLWIND",dur:1.75,hit:1.06,grip:[.1,.18,.6,.7],hands:{l:[-.24,.34,.1],r:[.24,.34,.1]},slow:[[.6,.92,.55]],spin:6.283}),mw=vm(Fe([{t:0},{t:.18,...nt,sy:.35,py:.95,sx:.12,rx:-.08,ry:.16,rz:.92,rf:.7,lx:.2,ly:-.7,lz:.1,lf:1,laz:.26,raz:-.2},{t:.46,...nt,sy:.25,py:.88,sx:.18,rx:-.06,ry:.16,rz:.82,rf:.7,lx:.2,ly:-.7,lz:.1,lf:1,laz:.2,raz:-.18,fk:.4},{t:.82,...nt,sy:.18,py:1,sx:-.12,hx:-.35,rx:.02,ry:.74,rz:.56,rf:.7,lx:.25,ly:-.72,lz:0,lf:1,laz:.1,raz:-.1},{t:1.16,...nt,sy:.2,py:1,sx:-.16,hx:-.4,rx:.02,ry:.76,rz:.54,rf:.7,lx:.25,ly:-.72,lz:0,lf:1,laz:.1,raz:-.1},{t:1.36,...nt,sy:.35,py:.62,sx:.95,ppitch:.35,hx:-.4,rx:-.05,ry:-.55,rz:.72,rf:.4,lx:.3,ly:-.5,lz:-.2,lf:1,laz:.4,raz:-.25,rap:.8,fk:.4},{t:1.62,...nt,sy:.35,py:.64,sx:.9,ppitch:.35,hx:-.4,rx:-.05,ry:-.55,rz:.7,rf:.4,lx:.3,ly:-.5,lz:-.2,lf:1,laz:.4,raz:-.25,rap:.8,fk:.4},{t:2,...nt,py:.96,sx:0,by:-.5,bz:.3,bf:1},{t:2.3}]),Fe([{t:0},{t:.2,...nt,py:.98,sx:-.05,hx:-.35,bx:-.16,by:.22,bz:.4,bf:.7},{t:.48,...nt,py:.98,sx:0,hx:-.4,bx:-.16,by:.24,bz:.38,bf:.8},{t:.84,...nt,py:1,ppitch:-.08,sx:.05,hx:-.35,bx:-.16,by:.26,bz:.36,bf:.8,air:1,fx:.03,fy:.08,fz:.1,fk:.2},{t:1,...nt,py:1,ppitch:-.1,sx:.1,hx:-.35,bx:-.16,by:.26,bz:.36,bf:.8,air:1,fx:.03,fy:.22,fz:-.12,fk:.2},{t:1.16,...nt,py:1,ppitch:-.14,sx:.1,hx:-.35,bx:-.16,by:.26,bz:.36,bf:.8,air:1,fx:.04,fy:.12,fz:.22,fk:.2},{t:1.36,...Ni,py:1,sx:.2,hx:.45,bx:.8,by:.1,bz:.1,fy:.3,fz:.4,fk:.5},...gb(1.7)]),[[0,0,1.2,null],[.2,0,1,null],[.48,0,.95,null],[.84,0,.7,1.62],[1.16,0,.68,1.66],[1.36,0,1.32,.22],[1.48,0,1.36,.34],[1.64,0,1.36,.16],[9,0,1.36,.16]],{name:"GOLD LIFT",dur:2.3,hit:1.36,grip:[.12,.22,1.28,1.38],hands:{r:[0,.5,.16]},slow:[[.86,1.14,.6],[1.34,1.44,.35]]}),gw=Fe([{t:0},{t:.16,...nt,py:.84,sx:.45,bx:0,by:-.05,bz:.85,bf:.7},{t:.4,...nt,sy:-.75,pyaw:-.5,hy:.4,py:.8,sx:.35,rx:.3,ry:-.1,rz:.6,lx:-.35,ly:-.1,lz:.6,bf:.9,fx:.18,fk:.5},{t:.62,...nt,sy:.95,pyaw:.8,hy:-.2,py:.86,sx:.4,rx:-.45,ry:.05,rz:.75,lx:.55,ly:.05,lz:.55,bf:.2,fx:.2,laz:.25,raz:-.25,rap:.6,fk:.4},{t:.95,...nt,sy:.8,pyaw:.7,py:.88,sx:.32,rx:-.4,ry:0,rz:.7,lx:.5,ly:0,lz:.5,bf:.3,fx:.2,laz:.25,raz:-.25,rap:.6,fk:.4},{t:1.5,...nt,py:.96,sx:-.05,bx:.4,by:.3,bz:.1,bf:1,be:-.7},{t:2.2,...nt,py:.96,sx:-.05,bx:.4,by:.3,bz:.1,bf:1,be:-.7},{t:2.45}]),xw=n=>{for(let e=12;e<18;e++){let t=n[e];n[e]=n[e+6],n[e+6]=t}for(let e=24;e<30;e++){let t=n[e];n[e]=n[e+6],n[e+6]=t}for(let e of[3,5,7,8,10,11,0])n[e]*=-1},bw=Fe([{t:0,...nt,py:.94,sx:-.05,hx:-.3,bx:.35,by:.62,bz:.55,bf:.1},{t:.08,...nt,py:.95,sx:-.18,hx:.3,bx:.62,by:.7,bz:.42,bf:0,laz:.12},{t:.24,...nt,py:.93,sx:-.3,hx:-.4,bx:.7,by:.35,bz:.2,bf:.1,pz:-.06,laz:.15,raz:-.15},{t:.44,...nt,py:.7,ppitch:-.8,air:.8,sx:.1,bx:.7,by:.2,bz:.2,fz:.3,fy:.12},{t:.66,...Ni,py:.17,bx:.75},{t:.9,...Ni},{t:9,...Ni}]),yw=Fe([{t:0,...nt,py:.94,sx:.2,bx:.4,by:.4,bz:.7,bf:.2},{t:.2,...nt,py:1,ppitch:1.5,air:1,sx:.35,bx:.6,by:.3,bz:.6,fz:-.15,fk:.2},{t:.46,...nt,py:1,ppitch:3.4,air:1,sx:.4,bx:.7,by:.4,bz:.3,fy:.3,fz:.3,fk:.4},{t:.74,...Ni,py:1,ppitch:2*zs-1.52,sx:.25,hx:.4,bx:.8,by:.1,fy:.24,fz:.35},{t:1.05,...Ni,py:1,ppitch:2*zs-1.52},{t:9,...Ni,py:1,ppitch:2*zs-1.52}]),Di=1,mb=n=>({quick:!0,name:n?"OVER THE TOP!":"INTO THE STEEL!",dur:n?2.45:2.3,hit:n?1.72:Di,slow:n?[[1,1.5,.45]]:[[Di-.02,Di+.12,.3]],marks:n?[[Di,.6,1.2]]:[],grip:[.1,.18,.5,.6],hands:{l:[-.24,.3,.1],r:[.24,.3,.1]},over:n,place(e,t,i){return Object.assign(i,{x:t.x,y:0,z:t.z,yaw:zs})},att(e,t,i){gw.sample(e,t),i.side>0&&xw(t)},vic(e,t,i,s){let r=s.side,a=s.wall-r*(n?.35:.42)-s.x,o=vf((e-.36)/.2),l=Math.min(1,Math.max(0,(e-.42)/(Di-.42)));if(i.h=null,i.z=wc(wc(1.2,1,vf(e/.2)),.55,l),e<.42)_t.hitGut.sample(Math.min(.2,e*.8),t),t[qe.py]=.92;else if(e<Di)zr((e-.42)*13,t,1,.3);else if(!n)bw.sample(e-Di,t);else{yw.sample(e-Di,t);let u=e-Di,f=Math.min(1,u/.74),d=Math.max(0,Math.sin(Math.min(1,Math.max(0,(u-.74)/.26))*zs))*.12,p=wc(1.05,-1.09,f)+4*1.55*f*(1-f)+d;i.h={a:p,b:p,e:0}}let c=n&&e>Di?r*(1.75*Math.min(1,(e-Di)/.74)):e>Di?-r*.55*vf((e-Di-.2)/.5):0;i.x=-(a*l+c),t[qe.pyaw]+=r*zs/2*o}}),_m={vex:dw,volt:pw,gold:mw,cage:mb(!1),over:mb(!0)};var Mm={vex:[.12,2.921],volt:[3.161,2.707],gold:[5.988,2.824],king:[8.931,3.117],jack:[12.168,2.763],titan:[15.051,3.09],phantom:[18.261,2.776],i_vex:[21.158,3.282],i_volt:[24.559,3.275],i_gold:[27.955,3.204],i_king:[31.279,3.572],i_jack:[34.971,2.953],i_titan:[38.044,3.65],i_phantom:[41.814,2.654],title:[44.588,3.149],cage:[47.857,3.23],tag:[51.207,2.929],royal:[54.256,2.878],winner:[57.254,2.481],new:[59.854,3.164],still:[63.139,3.184],reversal:[66.443,2.125],tagin:[68.688,2.202],out:[71.01,2.228],wind:[73.357,2.741],one:[76.219,1.882],two:[78.221,1.833],three:[80.174,1.87],c_vex:[82.164,3.206],c_volt:[85.49,3.171],c_gold:[88.781,3.257],c_awesome:[92.158,3.205],c_one:[95.483,2.491],c_two:[98.095,2.543],c_three:[100.758,2.741],c_ooh:[103.619,2.871],c_boo:[106.61,3.461],c_yeah:[110.191,2.886],bed:[113.298,6]};var _f={start:[0,3.9802],start_reply:[4.1202,2.8917],recruit:[7.1519,2.88],power:[10.1719,1.6925],trap:[12.0045,2.5968],charge:[14.7413,2.9572],ring:[17.8385,2.4],ring_reply:[20.3785,1.5858],counter:[22.1043,2.9507],dodge:[25.195,2.3215],big_hit:[27.6565,2.56],finisher:[30.3565,3.4345],finisher_hit:[33.931,2.5143],boss_finisher:[36.5853,3.5905],pin:[40.3158,3.1981],kickout:[43.6539,2.4093],win:[46.2032,3.0024],win_reply:[49.3455,1.7968],loss:[51.2824,3.713],title:[55.1354,2.9609]},Sm={punch:[0,.2765],slam:[.4165,.3957],bell:[.9522,.5053],power:[1.5975,.8831],finisher:[2.6206,1.157],menu:[3.9177,.1915],victory:[4.2492,1.5034],chair:[5.8926,.4919],cage:[6.5245,.6943],whoosh:[7.3588,.2573],pyro:[7.7562,1.0139],counter:[8.9101,.5006]};var xb={main:{end:22.5,x:.5},vex:{end:10.45,x:.4},volt:{end:12.79,x:.4},gold:{end:17.87,x:.4},jack:{end:14.28,x:.35},king:{end:16.37,x:.45},titan:{end:13.71,x:.45},phantom:{end:13.85,x:.45},crowd:{end:18.2,x:1.5}},bb={punch:[.018,.58],slam:[.852,1.45],bell:[2.61,.72],power:[3.612,1.14],finisher:[5.012,3],menu:[8.385,.17],victory:[8.848,1.35]};var Mf,Sf,Tc=[],Ac=[],wf=0,Ec=0,wm={},Tm=0,Rc=[],Be,Sa,ks,wa,Am,Uo,Em,Rm,Cm,Lm,Pm=!1,us={},yb={},cr=null,Oo="",Im=0,Bo={music:1,crowd:1,sfx:1,ui:1,voice:1},Mi={},vb=(n,e,t)=>Math.min(t,Math.max(e,n)),Si=(...n)=>n.join(""),Dm={vex:{bpm:138,root:40,lead:"saw",drive:14,bass:Si("0.00.00.3.0.5.3.","0.00.00.3.0.a.7.","0.00.00.3.0.5.3.","8.8.8.8.a.a.a.a."),top:Si("................","................","c---f---a---7---","8-------a-------"),drums:["x.....x.x.......","....x.......x...","x.x.x.x.x.x.x.x."]},volt:{bpm:150,root:45,lead:"square",drive:2,bass:Si("0.0.0.0.0.0.0.0.","8.8.8.8.8.8.8.8.","3.3.3.3.3.3.3.3.","a.a.a.a.a.a.a.a."),top:Si("c..f..c..7..c.f.","c..f..c..8..c.f.","f..c..f..7..c.7.","a..e..a..e..a.c."),drums:["x...x...x...x...","....x.......x...","..x...x...x...x."]},gold:{bpm:94,root:38,lead:"brass",drive:3,bass:Si("0-----0...3-5---","0-----0...3-5---","8-----8...7-----","5-----5...7-----"),top:Si("0..0..3.....5.3.","0..0..3.....7.5.","8..8..7.....5.7.","5..5..3.....7..."),drums:["x.....x...x.....","....x.......x..x","x.xxx.x.x.xxx.x."]},king:{bpm:88,root:36,lead:"brass",drive:2,choir:!0,bass:Si("0---0-0-7---7-7-","8---8-8-3---3-3-","5---5-5-0---0-0-","7---7-7-7---7-7-"),top:Si("0---3---7-----7.","8---7---3-------","5---8---c-----a.","b---7---b-------"),drums:["x...x.x.x...x.x.","....x.......x.xx","................"]},jack:{bpm:168,root:42,lead:"saw",drive:18,bass:Si("0000000000005555","3333333333337777","0000000000005555","aaaa7777aaaa7777"),top:Si("................","................","7.7.7.5.3.5.7...","a.a.a.7.5.7.a..."),drums:["x.x...x.x.x...x.","....x.......x...","x.x.x.x.x.x.x.x."]},titan:{bpm:70,root:33,lead:"saw",drive:26,bass:Si("0-----0-----1---","0-----0-----6-5-","0-----0-----1---","8-----7-----6-5-"),top:Si("................","................","c-------d-------","c-------7-------"),drums:["x.....x...x.....","........x.......","x...x...x...x..."]},phantom:{bpm:104,root:41,lead:"bell",drive:2,choir:!0,bass:Si("0-------0-------","1-------1-------","8-------8-------","7-------b-------"),top:Si("c.f.j.f.c.f.j.f.","d.g.k.g.d.g.k.g.","c.f.k.f.c.f.k.f.","b.e.j.e.b.e.h.e."),drums:["x.........x.....","............x...","..x...x...x...x."]}},Go=n=>440*2**((n-69)/12),_b=n=>n==="."||n==="-"?null:parseInt(n,36);async function Mb(n){let e=Dm[n],t=60/e.bpm/4,i=t*64,s=Be.sampleRate,r=1.2,a=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new a(2,Math.ceil((i+r)*s),s),l=o.createDynamicsCompressor();l.threshold.value=-14,l.ratio.value=5,l.connect(o.destination);let c=o.createBuffer(1,s,s),u=c.getChannelData(0),f=1;for(let C=0;C<s;C++)f=f*16807%2147483647,u[C]=f/10737418235e-1-1;let d=(C,L,k,I,E)=>{let N=o.createGain();return N.gain.setValueAtTime(1e-4,L),N.gain.linearRampToValueAtTime(I,L+k),N.gain.setValueAtTime(I,L+Math.max(k,E*.7)),N.gain.linearRampToValueAtTime(1e-4,L+E),C.connect(N),N},p=o.createWaveShaper(),m=new Float32Array(1024);for(let C=0;C<1024;C++)m[C]=Math.tanh((C/511.5-1)*e.drive);p.curve=m,p.oversample="2x";let y=o.createBiquadFilter();y.type="lowpass",y.frequency.value=e.drive>8?3600:2200;let g=o.createGain();g.gain.value=e.drive>8?.2:.26,p.connect(y).connect(g).connect(l);let x=(C,L)=>{for(let k=0;k<C.length;k++){let I=_b(C[k]);if(I===null)continue;let E=1;for(;C[k+E]==="-";)E++;L(I,k*t,E*t)}},v=(C,L,k,I,E=0)=>{let N=o.createOscillator();return N.type=C,N.frequency.value=L,N.detune.value=E,N.start(k),N.stop(k+I+.02),N};if(x(e.bass,(C,L,k)=>{let I=e.root+C;for(let[E,N]of e.drive>8?[[0,.5],[7,.36],[12,.3]]:[[0,.55],[12,.2]])for(let G of[-6,6])d(v("sawtooth",Go(I+E),L,k,G),L,.006,N*.5,k*.96).connect(p);d(v("sine",Go(I<40?I:I-12),L,k),L,.008,.34,k*.96).connect(l)}),x(e.top,(C,L,k)=>{let I=e.root+24+C+(e.lead==="brass"?-12:0),E=o.createStereoPanner?.()||o.createGain();if(E.pan&&(E.pan.value=Math.sin(L*3)*.25),E.connect(l),e.lead==="bell"){for(let[G,H,X]of[[1,.2,1.1],[2.76,.07,.5],[5.4,.03,.25]]){let j=o.createGain();j.gain.setValueAtTime(H,L),j.gain.exponentialRampToValueAtTime(4e-4,L+X),v("sine",Go(I)*G,L,X).connect(j).connect(E)}return}let N=o.createBiquadFilter();N.type="lowpass",N.Q.value=1.5,N.frequency.setValueAtTime(e.lead==="brass"?500:2600,L),N.frequency.linearRampToValueAtTime(e.lead==="brass"?2600:3400,L+.07),N.frequency.linearRampToValueAtTime(1300,L+k);for(let G of e.lead==="brass"?[-9,0,9]:[-7,7])d(v(e.lead==="square"?"square":"sawtooth",Go(I),L,k,G),L,e.lead==="brass"?.035:.01,e.lead==="square"?.05:.075,Math.max(.12,k*.95)).connect(N);N.connect(E),e.lead==="brass"&&d(v("sawtooth",Go(I-5),L,k,4),L,.035,.05,Math.max(.12,k*.95)).connect(N)}),e.choir)for(let C=0;C<4;C++){let L=_b(e.bass[C*16]),k=C*16*t,I=16*t;for(let E of[0,e.lead==="bell"?6:7,12])for(let N of[-12,0,11]){let G=o.createBiquadFilter();G.type="bandpass",G.frequency.value=720,G.Q.value=1.6,d(v("sawtooth",Go(e.root+24+L+E),k,I,N),k,.22,.055,I).connect(G).connect(l)}}let A=(C,L,k,I,E)=>{let N=o.createBufferSource(),G=o.createBiquadFilter(),H=o.createGain();N.buffer=c,G.type=k,G.frequency.value=L,H.gain.setValueAtTime(I,C),H.gain.exponentialRampToValueAtTime(8e-4,C+E),N.connect(G).connect(H).connect(l),N.start(C,C*7.3%.6),N.stop(C+E+.02)};for(let C=0;C<4;C++)for(let L=0;L<16;L++){let k=(C*16+L)*t;if(e.drums[0][L]==="x"){let I=o.createOscillator(),E=o.createGain();I.frequency.setValueAtTime(150,k),I.frequency.exponentialRampToValueAtTime(44,k+.11),E.gain.setValueAtTime(.95,k),E.gain.exponentialRampToValueAtTime(.001,k+.3),I.connect(E).connect(l),I.start(k),I.stop(k+.32),A(k,2400,"highpass",.1,.02)}e.drums[1][L]==="x"&&(A(k,1500,"highpass",.42,.19),A(k,260,"bandpass",.5,.1)),e.drums[2][L]==="x"&&A(k,7800,"highpass",L%4?.08:.13,.05)}A(0,5200,"highpass",.26,1.1);let _=await new Promise((C,L)=>{o.oncomplete=I=>C(I.renderedBuffer),o.startRendering()?.catch?.(L)}),R=Math.round(i*s),T=Be.createBuffer(2,R,s),b=0,S=0;for(let C=0;C<2;C++){let L=_.getChannelData(C),k=T.getChannelData(C);k.set(L.subarray(0,R));for(let I=R;I<L.length&&I-R<R;I++)k[I-R]+=L[I];for(let I=0;I<R;I++)b+=k[I]*k[I],S=Math.max(S,Math.abs(k[I]))}let F=Math.min(.17/Math.sqrt(b/R/2),.95/S);for(let C=0;C<2;C++){let L=T.getChannelData(C);for(let k=0;k<R;k++)L[k]*=F}return T}var wb=n=>new Promise((e,t)=>{Be.decodeAudioData(n,e,t)?.catch?.(()=>{})});async function Sb(n){let{end:e,x:t}=xb[n],i=await wb(await Lm("audio/"+n+".mp3")),s=i.sampleRate,r=Math.round((e+t)*s),a=Math.round(t*s);if(i.length<r)throw Error("track too short: "+n);let o=Be.createBuffer(2,r,s),l=0,c=0;for(let f=0;f<2;f++){let d=i.getChannelData(Math.min(f,i.numberOfChannels-1)),p=o.getChannelData(f);p.set(d.subarray(0,r));for(let m=0;m<a;m++){let y=m/a*Math.PI/2;p[r-a+m]=d[r-a+m]*Math.cos(y)+d[m]*Math.sin(y)}for(let m=0;m<r;m++)l+=p[m]*p[m],c=Math.max(c,Math.abs(p[m]))}let u=Math.min(.16/Math.sqrt(l/r/2),.95/c);for(let f=0;f<2;f++){let d=o.getChannelData(f);for(let p=0;p<r;p++)d[p]*=u}return o.from=t,o.recorded=!0,o}var vw={hit:"punch",big:"slam",bell:"bell",finisher:"finisher",power:"power",win:"victory",tap:"menu",chair:"chair",cage:"cage",whoosh:"whoosh",pyro:"pyro",counter:"counter"},_w={hit:["punch",.8],big:["slam",1],bell:["bell",.9],finisher:["finisher",.9],power:["power",.8],win:["victory",.9],tap:["menu",.8]},pt={volume(n,e){Bo[n]=vb(e,0,1),Mi[n]&&Mi[n].gain.setTargetAtTime(Bo[n],Be.currentTime,.02)},duck(n=.45,e=.35){if(!Be)return;let t=wa.gain,i=Be.currentTime;t.cancelScheduledValues(i),t.setTargetAtTime(n,i,.02),t.setTargetAtTime(1,i+e,.18)},cue(n,{gain:e=1,delay:t=0,to:i="sfx"}={}){if(!Rm||Be.state!=="running")return!1;let[s,r]=bb[n],a=Be.createBufferSource(),o=Be.createGain();return a.buffer=Rm,o.gain.value=e,a.connect(o).connect(Mi[i]),a.start(Be.currentTime+t,s,r),!0},get commentaryReady(){return!!Mf},get effectsReady(){return!!Sf},get commentaryHistory(){return Rc.slice()},stopComment(){for(let n of Tc)try{n.stop()}catch{}Tc=[],wf=0,Tm=0},clearAnnouncer(){for(let n of Ac)try{n.stop()}catch{}Ac=[],Ec=0},resetComment(){this.stopComment(),this.clearAnnouncer(),wm={},Rc=[]},comment(n,{priority:e=1,reply:t=null,delay:i=0}={}){if(!Mf||Be.state!=="running"||Pm||Bo.voice===0||!_f[n])return!1;let s=Be.currentTime;if(s-(wm[n]??-100)<12)return!1;if(s<Ec){if(e<4)return!1;i=Math.max(i,Ec-s+.12)}if(wf>0&&s<wf+1.4){if(e<=Tm||e<3)return!1;this.stopComment()}Tm=e,wm[n]=s;let r=s+i;for(let a of[n,t]){if(!a||!_f[a])continue;let[o,l]=_f[a],c=Be.createBufferSource(),u=Be.createGain();c.buffer=Mf,u.gain.value=.93,c.connect(u).connect(Am),c.start(r,o,l),Tc.push(c),c.onended=()=>{Tc=Tc.filter(f=>f!==c)},Rc.push(a),r+=l+.24}return Rc=Rc.slice(-40),wf=r,this.duck(.3,r-s),!0},newCue(n,e){if(!Sf||!Sm[n]||Be.state!=="running")return!1;let[t,i]=Sm[n],s=Be.createBufferSource(),r=Be.createGain();return s.buffer=Sf,r.gain.value=e==="ui"?.52:.86,s.connect(r).connect(Mi[e]),s.start(Be.currentTime,t,i),!0},get playing(){return cr?{name:Oo,recorded:!!cr.s.buffer.recorded,sources:1}:null},get cached(){return Object.keys(us)},get volumes(){return{...Bo}},get graph(){return{master:Sa,bus:Mi,music:ks,dip:wa}},get state(){return Be?.state},get context(){return Be},themes:Object.keys(Dm),render:n=>Mb(n),start(n){if(!Be)try{Lm=n,Be=new(window.AudioContext||window.webkitAudioContext),Sa=Be.createGain(),Sa.gain.value=Pm?0:.8;let e=Be.createDynamicsCompressor();e.threshold.value=-8,e.ratio.value=8,e.attack.value=.002,e.release.value=.16;let t=Be.createWaveShaper(),i=new Float32Array(4097);for(let l=0;l<4097;l++){let c=(l/2048-1)*4;i[l]=Math.abs(c)<.7?c:Math.sign(c)*(.7+.27*Math.tanh((Math.abs(c)-.7)/.27))}t.curve=i;let s=Be.createGain();s.gain.value=.25,Sa.connect(e).connect(s).connect(t).connect(Be.destination);for(let l in Bo)Mi[l]=Be.createGain(),Mi[l].gain.value=Bo[l],Mi[l].connect(Sa);wa=Be.createGain(),wa.connect(Mi.music),ks=Be.createGain(),ks.gain.value=0,ks.connect(wa),Am=Mi.voice,Uo=Be.createGain(),Uo.gain.value=.12,Uo.connect(Mi.crowd),Cm=Be.createBuffer(1,Be.sampleRate*2,Be.sampleRate);let r=Cm.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;let a=l=>Promise.resolve(Lm(l)).then(wb),o=(l,c,u,f)=>{let d=Be.createBufferSource(),p=Be.createGain();p.gain.value=f,d.buffer=l,d.loop=!0,d.loopStart=c,d.loopEnd=u,d.connect(p).connect(Uo),d.start(0,c)};a("voice.mp3").then(l=>{Em=l;let[c,u]=Mm.bed;o(l,c,c+u,.7)}).catch(l=>console.warn("voices unavailable",l)),a("audio/commentary.mp3").then(l=>Mf=l).catch(l=>console.warn("commentary unavailable",l)),a("audio/elevenfx.mp3").then(l=>Sf=l).catch(l=>console.warn("new effects unavailable",l)),a("audio/sfx.mp3").then(l=>Rm=l).catch(l=>console.warn("effects unavailable",l)),Sb("crowd").then(l=>o(l,l.from,l.duration,.55)).catch(l=>console.warn("crowd unavailable",l))}catch(e){console.warn(e),Be=null}},resume(){Be&&Be.state!=="running"&&Be.resume().catch(()=>{})},suspend(){Be?.suspend().catch(()=>{})},mute(n){Pm=n,Sa&&(Sa.gain.value=n?0:.8)},crowd(n){if(wanted=n,!Uo)return;let e=Uo.gain,t=.05+vb(n,0,1.2)*.34;e.value+=(t-e.value)*.06},say(n,{gain:e=1,delay:t=0,rate:i=1}={}){let s=Mm[n];if(!s)return 0;if(Em&&Be.state==="running"){n.startsWith("c_")||(this.stopComment(),Ec=Math.max(Ec,Be.currentTime+t+s[1]/i));let r=Be.createBufferSource(),a=Be.createGain();if(r.buffer=Em,r.playbackRate.value=i,a.gain.value=e,r.connect(a).connect(n.startsWith("c_")?Mi.crowd:Am),r.start(Be.currentTime+t,s[0],s[1]),n.startsWith("c_")||(Ac.push(r),r.onended=()=>{Ac=Ac.filter(o=>o!==r)}),!n.startsWith("c_")&&ks){let o=Be.currentTime+t;wa.gain.setTargetAtTime(.32,o,.06),wa.gain.setTargetAtTime(1,o+Math.max(.05,s[1]-.25),.32)}}return(s[1]-1.15)/i},prepare(n){if(Be){if(us[n]){let e=us[n];return delete us[n],us[n]=e,Promise.resolve()}return yb[n]??=Sb(n).catch(e=>(console.warn("track "+n,e),Mb(Dm[n]?n:"vex"))).then(e=>{us[n]=e;let t=Object.keys(us);t.length>3&&delete us[t.find(i=>i!==Oo&&i!==n)]}).catch(e=>console.warn("theme",e)).finally(()=>delete yb[n])}},theme(n,e=.8,{fade:t=.25,rise:i=.01}={}){if(!Be)return;if(n===Oo){ks.level=e,cr&&cr.g.gain.setTargetAtTime(e,Be.currentTime,.12);return}this.quiet(t),Oo=n,ks.level=e;let s=++Im;ks.gain.value=1;let r=()=>{if(s!==Im||Oo!==n||!us[n]||cr)return;let a=Be.createBufferSource(),o=Be.createGain(),l=Be.currentTime,c=us[n];a.buffer=c,a.loop=!0,c.recorded&&(a.loopStart=c.from,a.loopEnd=c.duration),o.gain.setValueAtTime(1e-4,l),o.gain.linearRampToValueAtTime(ks.level,l+Math.max(i,.005)),a.connect(o).connect(ks),a.start(),cr={s:a,g:o}};us[n]?r():this.prepare(n)?.then(r)},quiet(n=.3){if(Oo="",Im++,!cr)return;let{s:e,g:t}=cr,i=Be.currentTime,s=t.gain.value;t.gain.cancelScheduledValues(i),t.gain.setValueAtTime(s,i),t.gain.linearRampToValueAtTime(1e-4,i+n),e.stop(i+n+.05),cr=null},fx(n){if(!Be||Be.state!=="running")return;let e=Be.currentTime,t=n==="tap"?Mi.ui:Mi.sfx,i=_w[n],s=this.newCue(vw[n],n==="tap"?"ui":"sfx"),r=s||i&&this.cue(i[0],{gain:i[1],to:n==="tap"?"ui":"sfx"}),a=r?.26:1,o=(c,u,f,d,p,m=0)=>{let y=Be.createOscillator(),g=Be.createGain(),x=e+m;y.type=d,y.frequency.setValueAtTime(c,x),y.frequency.exponentialRampToValueAtTime(u,x+f),g.gain.setValueAtTime(p*a,x),g.gain.exponentialRampToValueAtTime(.001,x+f),y.connect(g).connect(t),y.start(x),y.stop(x+f+.02)},l=(c,u,f,d,p=0,m=.7)=>{let y=Be.createBufferSource(),g=Be.createGain(),x=Be.createBiquadFilter(),v=e+p;y.buffer=Cm,x.type=c,x.frequency.value=u,x.Q.value=m,g.gain.setValueAtTime(f*a,v),g.gain.exponentialRampToValueAtTime(.001,v+d),y.connect(x).connect(g).connect(t),y.start(v,Math.random()),y.stop(v+d+.05)};if(s){(n==="big"||n==="finisher")&&this.duck(n==="finisher"?.3:.5,n==="finisher"?.9:.3);return}switch(n){case"bell":for(let c of[0,.22,.44])for(let[u,f,d]of[[1,.2,1.1],[2.4,.09,.7],[3.9,.05,.4]])o(760*u,752*u,d,"sine",f,c);break;case"hit":o(150,36,.16,"sine",.7),l("lowpass",2600,.4,.12);break;case"big":this.duck(.5,.3),o(95,24,.55,"sine",1),l("lowpass",1800,.8,.4),o(210,60,.12,"triangle",.4);break;case"tap":r||o(900,700,.05,"triangle",.2);break;case"finisher":this.duck(.3,.9),r||(o(70,24,.9,"sine",1),l("lowpass",1500,1,.7));break;case"power":r||o(330,990,.4,"sawtooth",.1);break;case"swirl":for(let c=0;c<3;c++)l("bandpass",620+c*260,.34,.3,c*.22,1.6);break;case"gate":o(520,1050,.18,"sine",.2);break;case"warn":o(130,190,.25,"sawtooth",.12);break;case"win":o(740,1174,.5,"triangle",.25);break;case"chair":for(let[c,u]of[[410,.3],[987,.22],[1720,.16],[2630,.1]])o(c,c*.97,.42,"square",u*.5);l("bandpass",2400,.9,.1),o(120,40,.2,"sine",.8);break;case"cage":for(let[c,u]of[[182,.3],[301,.22],[544,.16],[903,.1]])o(c,c*.98,.7,"triangle",u);for(let c=0;c<6;c++)l("bandpass",3200+c*300,.3/(c+1),.09,c*.055,4);break;case"whoosh":l("bandpass",900,.5,.35,0,1.2);break;case"vanish":o(900,90,.6,"sine",.22),l("highpass",3e3,.25,.6);break;case"appear":o(80,640,.28,"sawtooth",.1),l("bandpass",1200,.4,.3);break;case"pyro":l("lowpass",1300,1,.8),l("highpass",4200,.35,1.2,.05),o(70,28,.6,"sine",.9);break;case"counter":o(340,1360,.14,"square",.1),o(1360,2040,.22,"triangle",.18,.09),l("highpass",5e3,.2,.15);break;case"slap":l("bandpass",2100,1,.07),o(260,120,.06,"triangle",.3)}}};var zm=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)),Gr=(n,e,t)=>n+(e-n)*t,Ea=Math.PI,De={pyaw:0,sy:0,hy:0},ui={...wn,...De},Mw=(n,e,t)=>{let i=0;for(;i<n.length-2&&e>n[i+1][0];)i++;let s=n[i],r=n[i+1],a=zm((e-s[0])/(r[0]-s[0]));t.x=Gr(s[1],r[1],a),t.z=Gr(s[2],r[2],a),t.h={a:s[3],b:r[3],e:a}},Sw=(n,e,t)=>Object.assign(t,{x:e.x,y:0,z:e.z,yaw:e.yaw}),Tf=(n,e,t,i)=>({boss:!0,slow:[],marks:[],wide:[1.4,40],place:Sw,att(s,r){n.sample(s,r)},vic(s,r,a){e.sample(s,r),Mw(t,s,a)},...i}),Af=(n,e={})=>[{t:n,...ui,py:1,...e},{t:9,...ui,py:1,...e}],Cc=.78,Ta=1.42,Or=1.62,ww=Tf(Fe([{t:0,...De,py:.9,sy:-1,pyaw:-.55,hy:.95,rx:.5,ry:.46,rz:-.12,lx:-.48,ly:.32,lz:.36,bf:1,laz:.2,raz:-.2,rap:.4,fx:.1},{t:.14,...De,py:.86,sx:.2,sy:.4,pyaw:.2,rx:-.1,ry:.25,rz:.9,lx:-.05,ly:.2,lz:.86,bf:1,laz:.3,raz:-.1,fx:.12},{t:.3,...De,py:.9,sx:.1,sy:.9,pyaw:.5,hy:-.5,rx:-.3,ry:.1,rz:.7,lx:.4,ly:-.1,lz:.5,bf:.4,laz:.3,raz:-.2,rap:.4,fx:.12},{t:.52,...De,py:.86,sx:.42,sy:-.2,rx:.25,ry:-.02,rz:.8,lx:.3,ly:-.45,lz:.4,bf:.3,laz:.22,raz:-.18,fk:.4,fx:.14},{t:Cc,...De,py:.84,sx:.12,sy:-.35,hy:-.2,rx:-.05,ry:-.1,rz:.62,rf:.8,lx:.75,ly:.1,lz:.05,lf:.1,laz:.3,raz:-.3,fx:.2,fk:.5},{t:1.1,...De,py:.84,sx:-.22,sy:-.25,hx:-.25,rx:-.05,ry:-.08,rz:.58,rf:.9,lx:.85,ly:.18,lz:-.05,lf:.1,laz:.34,raz:-.34,fx:.22,fk:.6},{t:Ta,...De,py:.88,sx:-.3,hx:-.3,rx:-.05,ry:-.05,rz:.58,rf:.9,lx:.8,ly:.3,lz:0,lf:.1,laz:.22,raz:-.24,fx:.18,fk:.4},{t:Or,...ui,py:.16,ppitch:-1.4,sx:.12,hx:.45,lx:.75,ly:.2,lz:.1,rx:.05,ry:.25,rz:.55,rf:.9,fz:.32,fy:.24,fk:.5},{t:1.78,...ui,py:.18,rx:.05,ry:.25,rz:.5,lx:.7,ly:.2,fz:.2,fy:.14},{t:2.05,...ui,rx:.1,ry:.2,rz:.45},{t:2.45,...De,py:.32,ppitch:-.7,air:.7,sx:.7,hx:.1,bx:.42,by:-.7,bz:-.2,fz:.34,fy:.2,fk:.4},{t:2.85,...De,py:.7,ppitch:.15,sx:.35,bx:.3,by:-.3,bz:.4,bf:1,laz:.24,raz:-.3,rap:.7,fx:.16},{t:3.3,...De,py:.97,sx:-.22,hx:-.35,bx:.62,by:.1,bz:.1,bf:1,fx:.16,be:-.5}]),Fe([{t:0},{t:.16,...De,py:.7,sx:.75,hx:.2,bx:.3,by:.15,bz:.4,bf:.8,fk:.4},{t:.4,...De,py:.86,sx:.35,hx:-.2,bx:.25,by:0,bz:.55,bf:.6},{t:.6,...De,py:.9,sx:.55,hx:.35,bx:.2,by:-.1,bz:.55,bf:.4},{t:Cc,...De,py:1,ppitch:.75,sx:.45,hx:.3,bx:.25,by:-.35,bz:.4,bf:.3,air:.6,fz:-.1,fx:.08},{t:1.06,...De,py:1,ppitch:1.3,sx:.1,hx:.1,bx:.42,by:-.35,bz:.25,bf:.2,air:1,fz:-.1,fy:.02,fx:.1,fp:.7},{t:Ta-.1,...De,py:1,ppitch:1.3,sx:.05,hx:.1,bx:.55,by:-.3,bz:.2,bf:.2,air:1,fz:-.12,fx:.12,fp:.7},{t:Ta+.06,...De,py:1,pyaw:-Ea/2,ppitch:0,proll:-Ea/2,sx:.1,bx:.65,by:.1,bz:.25,bf:.1,air:1,fz:.05,fy:.05,fx:.14},{t:Or,...ui,py:1,pyaw:-Ea,ppitch:-1.52,sx:.2,hx:.45,bx:.85,by:.15,bz:.1,fy:.24,fz:.34,fk:.4},...Af(1.95,{pyaw:-Ea,bx:.75})]),[[0,0,1.25,null],[.4,0,1.15,null],[.6,0,.95,null],[Cc,-.1,.98,1.1],[1.06,-.14,1.02,1.26],[Ta-.1,-.14,1.02,1.28],[Ta+.06,-.2,.95,.95],[Or,-.34,.82,.2],[1.74,-.34,.82,.3],[1.92,-.34,.82,.16],[9,-.34,.82,.16]],{name:"GUTTER BREAKER",dur:3.3,hit:Or,drop:.34,slow:[[1.36,Or-.02,.5],[Or-.02,Or+.1,.24]],grip:[.5,.7,Or,1.8],hands:{r:[-.05,.62,.12]},place(n,e,t){let i=zm((n-Cc)/(Ta-Cc));return Object.assign(t,{x:e.x,y:0,z:e.z,yaw:e.yaw+e.s*2*Ea*i})},cam(n,e,t){let{p:i,l:s,O:r}=e,a=r.x,o=r.z+.55;if(n<.6)return i.set(a+r.s*2.5,1.7,o+2.1),s.set(a,1.35,o),t?64:48;if(n<Ta){let l=n-.6;return i.set(a+r.s*(1.6-l*1.6),1.15,Math.min(3.15,o+2.6)),s.set(a,1.35,o-.4),t?68:54}return n<2.4?(i.set(a-r.s*2,1.35,Math.min(2.7,o+2.3)),s.set(a,.55,o-.2),t?64:48):(i.set(a-r.s*1.3,.95,Math.min(3.15,o+2.4)),s.set(a,1.35,o-.6),t?60:46)}}),Nm=1.3,Aa=1.78,Tw=Tf(Fe([{t:0,...De,py:.98,sx:0,bx:.35,by:.8,bz:.1,bf:1,fx:.16,fk:.5},{t:.1,...De,py:.62,sx:.72,ppitch:.2,hx:-.6,bx:.45,by:-.55,bz:.3,bf:1,fx:.26,fk:.8},{t:.38,...De,py:.66,sx:.62,ppitch:.15,hx:-.5,bx:.45,by:-.5,bz:.3,bf:1,fx:.26,fk:.7},{t:.74,...De,py:.99,sx:-.3,hx:-.35,bx:.8,by:.12,bz:.15,bf:.3,fx:.18,fk:.2},{t:.92,...De,py:.98,sx:-.32,hx:-.38,bx:.82,by:.16,bz:.12,bf:.4,fx:.18,fk:.2},{t:1.18,...De,py:.66,sx:.7,ppitch:.15,hx:-.5,bx:.35,by:-.45,bz:-.5,bf:1,fx:.22,fk:.6},{t:Nm,...De,py:1,sx:-.1,hx:-.1,bx:.7,by:.4,bz:.1,bf:.3,air:.8,fx:.14,fk:.3},{t:1.54,...De,py:1,sx:.25,hx:.25,bx:.85,by:.45,bz:.15,bf:.1,air:1,fx:.24,fy:.42,fz:.24,fk:.7,fp:-.2},{t:1.7,...De,py:1,sx:.2,hx:.3,bx:.85,by:.35,bz:.2,bf:.3,air:1,fx:.28,fy:.16,fz:.12,fk:.6,fp:-.1},{t:Aa,...De,py:.7,sx:.55,ppitch:.1,hx:-.2,bx:.75,by:-.15,bz:.25,bf:1,fx:.32,fk:.9},{t:1.92,...De,py:.56,sx:.7,ppitch:.15,hx:-.4,bx:.6,by:-.5,bz:.3,bf:1,fx:.32,fk:.9},{t:2.2,...De,py:.6,sx:.66,ppitch:.15,hx:-.4,bx:.6,by:-.5,bz:.3,bf:1,fx:.32,fk:.9},{t:2.65,...De,py:.98,sx:-.25,hx:-.4,bx:.62,by:-.05,bz:.12,bf:1,fx:.28,be:-.6},{t:3.1,...De,py:.98,sx:-.3,hx:-.42,bx:.66,by:0,bz:.08,bf:1,fx:.28,be:-.6}]),Fe([{t:0},{t:.1,...De,py:.9,sx:.2,bx:.5,by:.1,bz:.3,bf:.2,air:.4,fk:.3},{t:.3,...De,py:1,ppitch:-.7,sx:.35,hx:.4,bx:.75,by:.4,bz:.3,bf:.1,air:1,fz:.25,fy:.12},{t:.52,...ui,py:1,ppitch:-1.6,sx:.15,hx:.4,bx:.85,by:.2,fy:.2,fz:.3,fk:.4},{t:.8,...ui,py:1,bx:.7},{t:1.35,...ui,py:1,sx:.35,hx:.4,bx:.6,by:-.2,bz:.2},{t:1.7,...ui,py:1,sx:.3,hx:.4,bx:.55,by:0,bz:.3},{t:Aa,...ui,py:1,sx:.2,hx:.3,bx:.75,by:0,bz:.2},{t:1.9,...ui,py:1,sx:.45,hx:.5,bx:.75,by:.2,bz:.35,fz:.28,fy:.2,fk:.4},{t:2.1,...ui,py:1,sx:.1,bx:.8},...Af(2.4,{bx:.78})]),[[0,0,1.45,null],[.1,0,1.5,1],[.3,0,1.75,.95],[.52,0,1.95,.17],[.62,0,2,.26],[.74,0,2,.15],[Aa,0,2,.15],[1.92,0,2,.42],[2.1,0,2,.15],[9,0,2,.15]],{name:"FAULT LINE SLAM",dur:3.1,hit:Aa,slow:[[1.4,1.7,.45],[Aa-.02,Aa+.1,.24]],marks:[],place(n,e,t){let i=Math.min(1,Math.max(0,(n-Nm)/(Aa-Nm)));return Object.assign(t,{x:e.x,y:4*.95*i*(1-i),z:e.z+Gr(0,1.42,i),yaw:e.yaw})},cam(n,e,t){let{a:i,p:s,l:r,O:a}=e,o=a.x,l=a.z;if(n<.66)return s.set(o+2.7,1.6,Math.min(3.15,l+2.9)),r.set(o,1,l+1.1),t?66:50;if(n<1.24){let c=n-.66;return s.set(o+.9-c*.4,.95,Math.min(3.15,l+3.6)),r.set(o,1.75,l),t?66:52}return n<1.72?(s.set(o-1.1,.9,Math.min(3.15,l+3.6)),r.set(i.x,i.y+1.15,i.z),t?80:64):n<2.35?(s.set(Math.min(2.7,o+2.4),2.2,Math.min(2.6,l+2.7)),r.set(o-.25,1.2,l+1.45),t?80:60):(s.set(o-1.5,1.75,Math.min(3.3,l+4.6)),r.set(o,1.35,l+1.2),t?72:56)}}),Ho=.62,hr=1.92,ur=2.16,Aw=Tf(Fe([{t:0,py:1.01,...De,sx:-.3,bx:-.1,by:.85,bz:.1,bf:.4,fx:.16},{t:.16,...De,py:.84,sx:.5,bx:.05,by:-.1,bz:.85,bf:.5,fx:.18,laz:.2,raz:-.2,fk:.4},{t:.36,...De,py:.7,ppitch:.36,sx:.66,hx:-.5,bx:.08,by:-.4,bz:.66,bf:.6,fx:.2,laz:.14,raz:-.2,fk:.45},{t:Ho,...De,py:.95,sx:0,hx:-.05,bx:.05,by:.12,bz:.55,bf:.7,fx:.18,laz:.18,raz:-.18,fk:.4},{t:.9,...De,py:.93,sx:-.1,hx:-.1,sz:-.1,hz:-.25,bx:.08,by:.24,bz:.48,bf:.7,fx:.18,laz:.22,raz:-.22,fk:.45},{t:hr-.1,...De,py:.93,sx:-.08,hx:-.1,sz:-.1,hz:-.25,bx:.08,by:.24,bz:.48,bf:.7,fx:.18,laz:.22,raz:-.22,fk:.45},{t:ur,...De,py:.6,sx:.8,ppitch:.4,hx:-.4,bx:.1,by:-.45,bz:.8,bf:.4,fx:.24,laz:.34,raz:-.24,fk:.6},{t:2.5,...De,py:.62,sx:.75,ppitch:.36,hx:-.4,bx:.12,by:-.5,bz:.7,bf:.3,fx:.24,laz:.34,raz:-.24,fk:.6},{t:2.95,...De,py:.97,sx:-.12,hx:.1,bx:.78,by:-.2,bz:.12,bf:.1,fx:.08},{t:3.3,...De,py:.98,sx:-.16,hx:.12,bx:.82,by:-.14,bz:.12,bf:.1,fx:.08}]),Fe([{t:0,sy:.3},{t:.18,...De,py:.92,sx:.2,hx:-.2,bx:.4,by:.1,bz:.5,bf:.4},{t:.38,...De,py:.92,ppitch:.45,sx:.65,hx:.3,bx:.3,by:-.4,bz:.45,bf:.3,air:.3,fx:.08},{t:Ho,...De,py:1,ppitch:1.3,sx:.45,hx:.2,bx:.4,by:-.05,bz:.65,bf:.1,air:1,fx:.1,fy:.1,fz:.05,fk:.2,fp:.5},{t:.9,...De,py:1,ppitch:1.55,sx:.35,hx:.2,bx:.55,by:.15,bz:.6,bf:.1,air:1,fx:.16,fy:.1,fz:0,fk:.2,fp:.6},{t:hr-.1,...De,py:1,ppitch:1.55,sx:.3,hx:.2,bx:.62,by:.25,bz:.55,bf:.1,air:1,fx:.2,fy:.08,fz:-.04,fk:.2,fp:.6},{t:hr+.05,...De,py:1,ppitch:0,sx:.3,hx:.3,bx:.7,by:.4,bz:.4,bf:.1,air:1,fx:.16,fy:.25,fz:.35,fk:.3},{t:ur,...ui,py:1,ppitch:-1.55,sx:.22,hx:.45,bx:.85,by:.1,bz:.05,fy:.3,fz:.4,fk:.4},...Af(2.5,{bx:.74})]),[[0,0,1.05,null],[.18,0,.98,null],[.38,0,.86,1],[Ho,-.1,.5,1.46],[.9,-.16,.16,1.7],[hr-.1,-.16,.16,1.72],[hr+.05,-.06,.55,1.45],[ur,0,1.15,.22],[2.28,0,1.18,.34],[2.44,0,1.18,.16],[9,0,1.18,.16]],{name:"PHANTOM ECLIPSE",dur:3.3,hit:ur,slow:[[hr-.06,ur-.03,.42],[ur-.02,ur+.1,.24]],grip:[.3,.5,hr+.08,ur],hands:{l:[.12,-.2,.16],r:[-.12,.24,.14]},swirl:[Ho-.05,ur],place(n,e,t){let i=(n-Ho)/(hr-Ho),s=i<=0?0:i>=1?1:i<.2?i*i*2.778:i>.8?1-(1-i)**2*2.778:.1111+(i-.2)*1.2963;return Object.assign(t,{x:e.x,y:0,z:e.z,yaw:e.yaw+e.s*4*Ea*s})},cam(n,e,t){let{p:i,l:s,O:r}=e,a=r.x,o=r.z,l=o-.2;if(n<.5)return i.set(a+r.s*2.5,1.55,Math.max(-1.6,o-1.7)),s.set(a,1.35,o-.5),t?66:50;if(n<hr){let c=(n-.5)/1.4;return i.set(a+r.s*Gr(2.4,1.4,c),Gr(1,1.35,c),o-Gr(2,2.7,c)),s.set(a,1.55,l),t?72:56}return n<2.6?(i.set(a-r.s*2.6,1.35,o-1.9),s.set(a,.75,o-.75),t?66:50):(i.set(a-r.s*1.1,.9,o-3.3),s.set(a,1.45,o-.4),t?60:46)}}),Vo=.52,Br=1.3,Fs=1.52,Ew=Tf(Fe([{t:0,py:1.01,...De,sx:-.34,bx:-.14,by:.9,bz:-.06,bf:1,fx:.16},{t:.16,...De,py:.86,sx:.4,bx:0,by:-.1,bz:.85,bf:.5,fx:.18,laz:.25,raz:-.2,fk:.4},{t:.32,...De,py:.8,sx:.42,ppitch:.1,hx:-.2,bx:.02,by:-.25,bz:.62,bf:.7,fx:.2,laz:.2,raz:-.2,fk:.45},{t:Vo,...De,py:.96,sx:-.1,hx:-.15,bx:0,by:-.12,bz:.55,bf:.8,fx:.18,laz:.18,raz:-.18,fk:.4},{t:.9,...De,py:.95,sx:-.24,hx:-.35,bx:0,by:-.08,bz:.52,bf:.8,fx:.18,laz:.24,raz:-.24,fk:.45},{t:Br-.08,...De,py:.96,sx:-.22,hx:-.35,bx:0,by:-.06,bz:.52,bf:.8,fx:.18,laz:.24,raz:-.24,fk:.45},{t:Fs,...De,py:.52,sx:.62,ppitch:.62,hx:-.5,bx:.08,by:-.45,bz:.78,bf:.6,laz:.42,raz:-.42,rap:1,ray:.05,fx:.2,fk:.5},{t:1.9,...De,py:.52,sx:.58,ppitch:.6,hx:-.5,bx:.1,by:-.5,bz:.72,bf:.6,laz:.42,raz:-.42,rap:1,ray:.05,fx:.2,fk:.5},{t:2.35,...De,py:.92,sx:.1,bx:.3,by:-.5,bz:.2,bf:1,laz:.18,raz:-.18,fx:.16},{t:2.75,...De,py:.99,sx:-.24,hx:-.35,bx:.55,by:.55,bz:.12,bf:1,fx:.16,be:-.4},{t:3.1,...De,py:.99,sx:-.26,hx:-.38,bx:.55,by:.62,bz:.1,bf:1,fx:.16,be:-.4}]),Fe([{t:0},{t:.16,...De,py:.94,sx:.15,bx:.4,by:.1,bz:.5,bf:.4},{t:.32,...De,py:.95,sx:.3,hx:.1,bx:.35,by:.05,bz:.6,bf:.2,air:.3},{t:Vo,...De,py:1,ppitch:.3,sx:.45,hx:.2,bx:.25,by:.15,bz:.75,bf:.2,air:1,fx:.1,fy:.08,fz:-.1,fk:.2,fp:.5},{t:.9,...De,py:1,ppitch:.42,sx:.5,hx:.2,bx:.22,by:.15,bz:.78,bf:.2,air:1,fx:.16,fy:.14,fz:-.32,fk:.2,fp:.8},{t:Br-.08,...De,py:1,ppitch:.36,sx:.48,hx:.2,bx:.25,by:.18,bz:.76,bf:.2,air:1,fx:.18,fy:.12,fz:-.28,fk:.2,fp:.8},{t:Br+.08,...De,py:1,ppitch:-.75,sx:.3,hx:.35,bx:.6,by:.35,bz:.45,bf:.1,air:1,fx:.16,fy:.22,fz:.32,fk:.3},{t:Fs,...ui,py:1,ppitch:-1.55,sx:.22,hx:.45,bx:.85,by:.1,bz:.05,fy:.3,fz:.38,fk:.4},...Af(1.86,{bx:.76})]),[[0,0,1.25,null],[.16,0,1,null],[.32,0,.62,null],[Vo,0,.44,1.32],[.9,0,.42,1.44],[Br-.08,0,.42,1.46],[Br+.08,0,.72,1.05],[Fs,0,1.02,.22],[1.64,0,1.04,.34],[1.8,0,1.04,.16],[9,0,1.04,.16]],{name:"IRON VERDICT",dur:3.1,hit:Fs,slow:[[Br-.05,Fs-.03,.42],[Fs-.02,Fs+.1,.24]],grip:[.18,.34,Fs-.06,Fs+.08],hands:{l:[-.1,.12,-.17],r:[.1,.02,-.17]},swirl:[Vo-.05,Fs],place(n,e,t){let i=(n-Vo+.06)/(Br-Vo+.06);return Object.assign(t,{x:e.x,y:0,z:e.z,yaw:e.yaw+e.s*2*Ea*zm(i)})},cam(n,e,t){let{p:i,l:s,O:r}=e,a=r.x,o=r.z;if(n<.4)return i.set(a+r.s*2.7,1.6,Math.min(3.15,o+2.1)),s.set(a,1.4,o+.4),t?66:50;if(n<Br+.1){let l=Math.min(1,(n-.4)/.9);return i.set(a+r.s*Gr(1.9,.6,l),Gr(.95,1.15,l),Math.min(3.15,o+2.9)),s.set(a,1.5,o),t?70:54}return n<2.15?(i.set(a-r.s*2.4,1.45,Math.min(2.7,o+2.6)),s.set(a,.7,o+.6),t?66:50):(i.set(a-r.s*1.1,.8,Math.min(3.15,o+3.2)),s.set(a,1.55,o),t?62:48)}}),Tb={jack:ww,titan:Tw,phantom:Aw,king:Ew},Pc={jack:{c:[1,2.6,.5]},titan:{c:[3.4,1.2,.25],crack:!0},phantom:{c:[1.7,.7,3.4]},king:{c:[3.2,2.1,.6]},vex:{c:[3.6,.5,.5]},volt:{c:[.5,2.2,3.6]},gold:{c:[3.4,2.2,.5]}};var Ic=new D;function Yi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ic.copy(e),Ic[i]=0,Ic.normalize();let c=.5*a/(a+o),u=1-Ic.angleTo(n)/l;return Math.sign(Ic[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Ef=class n extends Ot{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,u=new D(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=f.length/6,y=new D,g=.5/a;for(let x=0,v=0;x<f.length;x+=3,v+=2)switch(l.fromArray(f,x),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[x+0]=u.x*Math.sign(l.x)+c.x*r,f[x+1]=u.y*Math.sign(l.y)+c.y*r,f[x+2]=u.z*Math.sign(l.z)+c.z*r,d[x+0]=c.x,d[x+1]=c.y,d[x+2]=c.z,Math.floor(x/m)){case 0:y.set(1,0,0),p[v+0]=Yi(y,c,"z","y",r,i),p[v+1]=1-Yi(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),p[v+0]=1-Yi(y,c,"z","y",r,i),p[v+1]=1-Yi(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),p[v+0]=1-Yi(y,c,"x","z",r,e),p[v+1]=Yi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),p[v+0]=1-Yi(y,c,"x","z",r,e),p[v+1]=1-Yi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),p[v+0]=1-Yi(y,c,"x","y",r,e),p[v+1]=1-Yi(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),p[v+0]=Yi(y,c,"x","y",r,e),p[v+1]=1-Yi(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Se=.45,an=-.8,ki=3.6,Vt=261,qo=256,Lc=4.25,yn={value:0},Bn={value:.25},Wo=new pe(659492),Pf=[{name:"Indie Circuit",rows:5,fog:1248276,beams:[[2,.85,.25],[2,.26,.34],[1.5,1.2,.85]]},{name:"Regional Arena",rows:10,fog:1051426,beams:[[.75,.42,2.1],[2,.28,.42],[1.5,1.35,1.1]]},{name:"World Stadium",rows:17,fog:659492,beams:[[.35,.75,2],[2,.28,.42],[1.5,1.35,1.1]]}],km='"Lilita One",Impact,sans-serif',Xo=(n,e,t)=>{let i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d"),n,e),i};function zi(n,e,t,{srgb:i=!0,rep:s,an:r=8}={}){let a=new os(Xo(n,e,t));return i&&(a.colorSpace=Qt),s&&(a.wrapS=a.wrapT=Gn,a.repeat.set(...s)),a.anisotropy=r,a}var Ab=7,se=()=>(Ab=Ab*16807%2147483647)/2147483647;function Xt(n,e,t,i,s,{fill:r=["#ffffff","#dfe5ee","#8b94a6","#f4f7fb","#aab3c4"],stroke:a="#0a0c12",lw:o=.12,align:l="center",skew:c=-.12,max:u}={}){if(n.save(),n.translate(t,i),n.transform(1,0,c,1,0,0),n.font=`${s}px ${km}`,n.textAlign=l,n.textBaseline="middle",u){let d=n.measureText(e).width;d>u&&n.scale(u/d,1)}n.lineJoin="round",n.lineWidth=s*o,n.strokeStyle=a,n.strokeText(e,0,0);let f=n.createLinearGradient(0,-s*.5,0,s*.5);r.forEach((d,p)=>f.addColorStop([0,.32,.5,.54,1][p]??1,d)),n.fillStyle=f,n.fillText(e,0,0),n.restore()}var Nc=["#ffb3ab","#ff3b46","#b80f26","#ff4a52","#8d0a1d"],Ji=["#fff6cf","#ffd768","#b9791b","#ffe08a","#a9660f"];function Eb(n,e,t,i){Xt(n,"RINGSIDE",e,t-i*.42,i),Xt(n,"RAMP",e+i*.1,t+i*.5,i*1.28,{fill:Nc,stroke:"#12030a"})}function Fm(n,e,t,i=2,s){let r=Xo(n,e,t),a=r.getContext("2d"),o=a.getImageData(0,0,n,e),l=o.data,c=new Float32Array(n*e);for(let f=0;f<n*e;f++)c[f]=l[f*4]/255;for(let f=0;f<e;f++)for(let d=0;d<n;d++){let p=f*n+d,m=(c[f*n+(d+1)%n]-c[f*n+(d+n-1)%n])*i,y=(c[(f+1)%e*n+d]-c[(f+e-1)%e*n+d])*i,g=1/Math.hypot(m,y,1);l[p*4]=(-m*g*.5+.5)*255,l[p*4+1]=(y*g*.5+.5)*255,l[p*4+2]=(g*.5+.5)*255,l[p*4+3]=255}a.putImageData(o,0,0);let u=new os(r);return u.wrapS=u.wrapT=Gn,s&&u.repeat.set(...s),u.anisotropy=8,u}var Cf=(n,e,t,i,s=9e3)=>{for(let r=0;r<s;r++){let a=se()*255|0;n.fillStyle=`rgba(${a},${a},${a},${i})`,n.fillRect(se()*e,se()*t,1+se()*2,1+se()*2)}},Ht=n=>new bi(n),dr=(n,e=1)=>new Rn({color:new pe(n).multiplyScalar(e)}),Ye=(n,e,t,i=.03,s=2)=>new Ef(n,e,t,s,Math.min(i,n/2.01,e/2.01,t/2.01)),Wt=(n,e,t,i,s=0,r=0,a=0)=>n.applyMatrix4(new Ge().compose(new D(e,t,i),new mn().setFromEuler(new Yn(s,r,a)),new D(1,1,1))),Rt=n=>Kx(n.map(e=>e.index?e.toNonIndexed():e)),ei=(n,e,t=14)=>new Wi(n,n,e,t);function Dc(n,e,t,i=5){let s=new D().subVectors(e,n),r=new Wi(t,t,s.length(),i,1,!0);return r.applyQuaternion(new mn().setFromUnitVectors(new D(0,1,0),s.clone().normalize())),r.translate((n.x+e.x)/2,(n.y+e.y)/2,(n.z+e.z)/2)}function fi(n,e=.42){let t=(a,o,l)=>new D(a,o,l),i=[],s=Math.round(n/.62),r=e/2;for(let[a,o]of[[r,r],[r,-r],[-r,r],[-r,-r]])i.push(Dc(t(-n/2,a,o),t(n/2,a,o),.028,6));for(let a=0;a<s;a++){let o=-n/2+n*a/s,l=-n/2+n*(a+1)/s,c=a%2?1:-1;i.push(Dc(t(o,r*c,r),t(l,-r*c,r),.014,4),Dc(t(o,r*c,-r),t(l,-r*c,-r),.014,4),Dc(t(o,r,r*c),t(l,r,-r*c),.014,4),Dc(t(o,-r,r*c),t(l,-r,-r*c),.014,4))}return Rt(i)}var Rb="varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",Cb="float fg=1.-exp(-pow(distance(vW,cameraPosition)*.0125,2.));";function fr(n,{rep:e=[1,1],speed:t=0,gain:i=1.6,px:s=[200,40]}={}){return new yt({uniforms:{map:{value:n},t:yn,rep:{value:new de(...e)},sp:{value:t},gain:{value:i},px:{value:new de(...s)},fog:{value:Wo}},vertexShader:Rb,fragmentShader:`uniform sampler2D map;uniform float t,sp,gain;uniform vec2 rep,px;uniform vec3 fog;varying vec2 vUv;varying vec3 vW;void main(){vec2 u=vUv*rep+vec2(t*sp,0.);vec3 c=texture2D(map,u).rgb;vec2 q=fract(vUv*px)-.5;float fw=length(fwidth(vUv*px));float dots=smoothstep(.52,.28,length(q));c*=mix(mix(.35,1.35,dots),.8,clamp(fw*1.3,0.,1.));c*=gain;${Cb}gl_FragColor=vec4(mix(c,fog,fg*.55),1.);}`})}var Rf=(n,e,t,i,s,r,a)=>{let o=n.createLinearGradient(0,0,0,t);o.addColorStop(0,i),o.addColorStop(1,s),n.fillStyle=o,n.fillRect(0,0,e,t),n.save(),n.globalAlpha=.35,n.fillStyle=a;for(let l=-2;l<14;l++)n.beginPath(),n.moveTo(l*e/10,t),n.lineTo(l*e/10+e/22,t),n.lineTo(l*e/10+e/22+t*.6,0),n.lineTo(l*e/10+t*.6,0),n.fill();n.restore()};function Pb(n,e){let t=[],i=(V,Z,ue,we)=>{let ze=zi(V,Z,ue,we);return t.push(Le=>{ue(ze.image.getContext("2d"),V,Z,Le),ze.needsUpdate=!0}),ze},s={},r=(V,Z,ue={})=>{let we=new bt(V,Z);return ue.p&&we.position.set(...ue.p),ue.r&&we.rotation.set(...ue.r),we.castShadow=!!ue.c,we.receiveShadow=ue.rs!==!1,ue.refl&&we.layers.enable(1),we.matrixAutoUpdate=!1,we.updateMatrix(),n.add(we),we},a=Fm(256,256,(V,Z,ue)=>{V.fillStyle="#555",V.fillRect(0,0,Z,ue),V.strokeStyle="#eee",V.lineWidth=9,V.lineCap="round";for(let we=0;we<8;we++)for(let ze=0;ze<8;ze++){let Le=(ze+we)%2?.78:-.78,mt=ze*32+16,et=we*32+16;V.beginPath(),V.moveTo(mt-Math.cos(Le)*10,et-Math.sin(Le)*10),V.lineTo(mt+Math.cos(Le)*10,et+Math.sin(Le)*10),V.stroke()}},2.2),o=zi(512,512,(V,Z,ue)=>{V.fillStyle="#8a8a8a",V.fillRect(0,0,Z,ue),Cf(V,Z,ue,.1,16e3);for(let we=0;we<260;we++){V.strokeStyle=`rgba(${se()>.5?"240,240,240":"30,30,30"},${se()*.16})`,V.lineWidth=.5+se()*2,V.beginPath();let ze=se()*Z,Le=se()*ue,mt=se()*6.3,et=20+se()*120;V.moveTo(ze,Le),V.lineTo(ze+Math.cos(mt)*et,Le+Math.sin(mt)*et),V.stroke()}},{srgb:!1,rep:[1,1]});o.wrapS=o.wrapT=Gn;let l=Ht({color:10134192,metalness:1,roughness:.38,roughnessMap:o}),c=Ht({color:2830138,metalness:.95,roughness:.45}),u=Ht({color:789777,roughness:.7}),f=Ht({color:1711141,roughness:.88});s.steel=l,r(new dt(90,Vt+110),Ht({color:1119003,roughness:.62,metalness:.1,roughnessMap:o}),{p:[0,an,Vt/2-8],r:[-Math.PI/2,0,0]});let d=Vt+3-ki-1.2,p=(Vt+3+ki+1.2)/2;s.refl=new Sn(512,384,{type:zn}),s.reflM={value:new Ge},s.reflK={value:1};let m=zi(1024,1024,(V,Z,ue)=>{V.fillStyle="#15171f",V.fillRect(0,0,Z,ue),Cf(V,Z,ue,.035,14e3);for(let we=0;we<120;we++){V.strokeStyle=`rgba(190,200,220,${se()*.05})`,V.beginPath();let ze=se()*Z,Le=se()*ue;V.moveTo(ze,Le),V.lineTo(ze+se()*60-30,Le+se()*160-80),V.stroke()}V.strokeStyle="#05060a",V.lineWidth=7;for(let we of[0,Z/4,Z/2,Z*3/4,Z])V.beginPath(),V.moveTo(we,0),V.lineTo(we,ue),V.stroke();for(let we of[0,ue/2,ue])V.beginPath(),V.moveTo(0,we),V.lineTo(Z,we),V.stroke()},{rep:[1,d/8]}),y=Ht({map:m,roughness:.3,metalness:.35,roughnessMap:o.clone(),envMapIntensity:.7});y.roughnessMap.repeat.set(3,d/3),y.onBeforeCompile=V=>{V.uniforms.rT={value:s.refl.texture},V.uniforms.rM=s.reflM,V.uniforms.rK=s.reflK,V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 rM;varying vec4 vR;varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wq=modelMatrix*vec4(position,1.);vWp=wq.xyz;vR=rM*wq;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D rT;uniform float rK;varying vec4 vR;varying vec3 vWp;`).replace("#include <opaque_fragment>",`vec2 ru=vR.xy/vR.w;ru+=normal.xz*.0;float rr=roughnessFactor;vec2 o=vec2(.0035,.007)*(.5+rr*2.);vec3 rc=texture2D(rT,ru).rgb*.3+(texture2D(rT,ru+o).rgb+texture2D(rT,ru-o).rgb+texture2D(rT,ru+o*vec2(-1.,1.)).rgb+texture2D(rT,ru+o*vec2(1.,-1.)).rgb)*.175;float fr=.10+.62*pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);outgoingLight+=min(rc,vec3(6.))*fr*rK*(1.-rr*.8);
#include <opaque_fragment>`)},r(new dt(Lc*2,d,1,1),y,{p:[0,0,p],r:[-Math.PI/2,0,0]});let g=Ht({color:7173252,metalness:.95,roughness:.42,normalMap:a.clone()});g.normalMap.repeat.set(1,d);for(let V of[-1,1]){r(new dt(.55,d),g,{p:[V*(Lc+.36),.012,p],r:[-Math.PI/2,0,0]}),r(Ye(.1,.11,d,.03,1),c,{p:[V*(Lc+.02),.02,p]}),r(new Ot(.035,.03,d),dr(V<0?2476287:16722504,5),{p:[V*(Lc+.02),.088,p],refl:1,rs:!1});let Z=zi(1024,64,(ue,we,ze)=>{Rf(ue,we,ze,"#16020a","#4b0716",0,"#ff2a48"),Xt(ue,"RINGSIDE RAMP",we*.26,ze*.53,46),Xt(ue,"MAIN EVENT",we*.76,ze*.53,46,{fill:Ji})},{rep:[1,1]});Z.wrapS=Gn,r(new dt(d,.74),fr(Z,{rep:[d/9*(V>0,1),1],speed:.03,gain:1.2,px:[d*12,10]}),{p:[V*(Lc+.66),-.42,p],r:[0,V*Math.PI/2,0],rs:!1})}s.chev=r(new dt(2.6,d),new yt({transparent:!0,depthWrite:!1,blending:xn,uniforms:{t:yn,L:{value:d},fog:{value:Wo}},vertexShader:Rb,fragmentShader:"uniform float t,L;varying vec2 vUv;varying vec3 vW;void main(){float x=abs(vUv.x-.5)*2.;float z=vUv.y*L;float c=fract((z-x*1.15)/5.5);float w=fwidth((z-x*1.15)/5.5);float b=smoothstep(.0,w+.004,c)*smoothstep(.050+w,.05,c)+.55*smoothstep(.085,.085+w,c)*smoothstep(.105+w,.105,c);b*=smoothstep(1.,.93,x);float run=.25+.75*pow(.5+.5*sin(z*.35-t*7.),4.);float f=exp(-distance(vW,cameraPosition)*.035);gl_FragColor=vec4(vec3(1.,.10,.16)*b*run*2.4*f,1.);}"}),{p:[0,.006,p],r:[-Math.PI/2,0,0],rs:!1});let x=zi(2048,128,(V,Z,ue)=>{Rf(V,Z,ue,"#05070f","#101a35",0,"#2d62ff"),Xt(V,"RINGSIDE RAMP",Z*.14,ue*.53,88,{fill:Nc}),Xt(V,"WORLD CHAMPIONSHIP",Z*.43,ue*.53,80,{fill:Ji}),Xt(V,"STEEL SYNDICATE",Z*.71,ue*.53,74),Xt(V,"10 / 10",Z*.92,ue*.53,84,{fill:["#d8fbff","#4fe3ff","#0b86b4","#77ecff","#075f86"]})});x.wrapS=Gn;let v=Ht({color:1316382,roughness:.38,metalness:.1}),A=[],_=[],R=(V,Z,ue,we)=>{let ze=new Ge().makeRotationY(we).setPosition(V,0,Z);A.push(Ye(ue,.14,.3,.06).applyMatrix4(new Ge().makeTranslation(0,an+1.18,0).premultiply(ze)),Ye(ue,.16,.34,.04).applyMatrix4(new Ge().makeTranslation(0,an+.08,0).premultiply(ze)),Ye(ue,1,.16,.02).applyMatrix4(new Ge().makeTranslation(0,an+.62,-.03).premultiply(ze)));let Le=new dt(ue,.84).applyMatrix4(new Ge().makeTranslation(0,an+.63,.056).premultiply(ze)),mt=Le.attributes.uv;for(let et=0;et<mt.count;et++)mt.setX(et,mt.getX(et)*ue);_.push(Le);for(let et=0;et<=ue/3;et++)A.push(Ye(.09,1.12,.36,.03).applyMatrix4(new Ge().makeTranslation(-ue/2+Math.min(ue,et*3),an+.6,0).premultiply(ze)))},T=6.1,b=7.2;R(-T,(Vt+3+b)/2,Vt+3-b,Math.PI/2),R(T,(Vt+3+b)/2,Vt+3-b,-Math.PI/2),R(-b,0,b*2,Math.PI/2),R(b,0,b*2,-Math.PI/2),R(0,-b,b*2,0),r(Rt(A),v),r(Rt(_),fr(x,{rep:[1/9,1],speed:.018,gain:1.5,px:[16,13]}),{refl:1,rs:!1});let S=17,F=[[],[],[]],C=V=>V<5?0:V<10?1:2,L=[],k=[],I=[],E=[],N=V=>[V<2?V*.95:1.9+(V-2)*1.02,V<2?0:.35+(V-2)*.55],G=-16,H=Vt+8;for(let V of[-1,1])for(let Z=0;Z<S;Z++){let[ue,we]=N(Z),ze=V*(b+1.1+ue+0),Le=an+we;Z>1&&(F[C(Z)].push(new Ot(1.02,.55,H-G).translate(ze,Le-.275,(G+H)/2)),Z===2&&E.push(new Ot(.03,.03,H-G).translate(ze-V*.51,Le+.01,(G+H)/2)));let mt=(Z<2,G);for(let et=mt;et<H;et+=.74){if(Math.abs((et+400)%13.3-6.6)<.62)continue;let B=ze+(se()-.5)*.12;et<-8&&Z<0||(Z>1&&Z<9&&et<70&&k.push([B+V*.22,Le,et,V>0?-Math.PI/2:Math.PI/2,Z]),se()<.93&&I.push([B,Le,et+(se()-.5)*.14,V>0?-1:1,0,Z]))}}for(let V of[-1,1])for(let Z=b+1.2;Z<H;Z+=.74)Math.abs((Z+400)%13.3-6.6)>.5&&se()<.95&&I.push([V*(T+.75),an,Z,-V,0,0]);for(let V=0;V<12;V++){let[Z,ue]=N(V),we=-(b+1.1+Z),ze=an+ue;V>1&&F[C(V)].push(new Ot(34,.55,1.02).translate(0,ze-.275,we));for(let Le=-b-.4;Le<b+.6;Le+=.74)se()<.94&&I.push([Le,ze,we,0,1,V])}let X=F.map(V=>r(Rt(V),f));I.sort((V,Z)=>V[5]-Z[5]),k.sort((V,Z)=>V[4]-Z[4]),r(Rt(E),dr(3108351,1.6),{rs:!1});let j=Rt([Ye(.52,.07,.46,.03,1).translate(0,.44,0),Ye(.52,.5,.07,.03,1).applyMatrix4(new Ge().makeRotationX(-.14).setPosition(0,.72,-.24)),new Ot(.05,.42,.36).translate(-.22,.21,0),new Ot(.05,.42,.36).translate(.22,.21,0)]),J=new Ss(j,Ht({color:5902368,roughness:.55}),k.length),ce=new Ge;k.forEach((V,Z)=>{ce.makeRotationY(V[3]).setPosition(V[0],V[1],V[2]),J.setMatrixAt(Z,ce)}),J.receiveShadow=!1,n.add(J),J.frustumCulled=!1;let fe=new Yl,ht=new dt(2.04,2.55).translate(0,1.275,0);fe.index=ht.index,fe.attributes.position=ht.attributes.position,fe.attributes.uv=ht.attributes.uv;let te=new Float32Array(I.length*3),Ae=new Float32Array(I.length*4),Ne=new Float32Array(I.length*2);I.forEach((V,Z)=>{te.set(V.slice(0,3),Z*3),Ae.set([Math.floor(se()*6),se(),.88+se()*.14,se()],Z*4),Ne.set([V[3],V[4]],Z*2)}),fe.setAttribute("off",new Ii(te,3)),fe.setAttribute("inf",new Ii(Ae,4)),fe.setAttribute("face",new Ii(Ne,2)),fe.instanceCount=I.length,s.crowdMat=new yt({alphaToCoverage:!0,uniforms:{map:{value:null},t:yn,ex:Bn,fog:{value:Wo},hue:{value:new pe(.55,.7,1.35)},focus:{value:new D}},vertexShader:"attribute vec3 off;attribute vec4 inf;attribute vec2 face;uniform float t,ex;varying vec2 vUv;varying vec3 vW;varying float vS;varying float vD;void main(){vec3 c=cameraPosition-off;vec2 d=normalize(c.xz);vec2 f=normalize(face);float cr=f.x*d.y-f.y*d.x;float dt=dot(f,d);float side=(dt>.86)?0.:1.;float up=step(1.-ex,inf.w);float fr=floor(mod(t*(up>.5?2.6:3.4)+inf.y*2.,2.));float col=side*4.+up*2.+fr;vec2 u=uv;if(cr>0.)u.x=1.-u.x;vUv=vec2((col+u.x)/8.,1.-(inf.x+1.-u.y)/6.);vec3 r=vec3(d.y,0.,-d.x);vec3 p=off+r*position.x*inf.z+vec3(0.,position.y*inf.z+up*abs(sin(t*7.+inf.y*6.28))*.10*ex,0.);vW=p;vS=.75+.5*inf.y;vD=inf.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform sampler2D map;uniform vec3 fog,hue,focus;uniform float t;varying vec2 vUv;varying vec3 vW;varying float vS,vD;void main(){vec4 c=texture2D(map,vUv);float a=clamp((c.a-.5)/max(fwidth(c.a),.0001)+.5,0.,1.);if(a<.02)discard;c.rgb=pow(c.rgb,vec3(2.2));float sweep=pow(.5+.5*sin(vW.z*.16+vW.x*.22-t*1.3),6.);float sweep2=pow(.5+.5*sin(vW.z*.13-vW.x*.25+t*1.05+2.),6.);float near=exp(-pow(max(0.,abs(vW.x)-6.)*.11,2.));vec3 l=vec3(.26,.28,.39)+near*vec3(.59,.56,.62)+sweep*vec3(.20,.52,1.40)+sweep2*vec3(1.40,.21,.30);l*=mix(.55,1.,smoothstep(-.8,1.6,vW.y)*.6+.4);vec3 o=c.rgb*l*vS;${Cb}gl_FragColor=vec4(mix(o,fog,fg*.85),a);}`});let Xe=new bt(fe,s.crowdMat);Xe.frustumCulled=!1,n.add(Xe),s.fans=I.length;{let Z=new tn,ue=new Float32Array(210),we=new Float32Array(70);for(let Le=0;Le<70;Le++){let mt=I[Math.floor(se()*I.filter(et=>et[5]<5).length)];ue.set([mt[0],mt[1]+1.7,mt[2]],Le*3),we[Le]=se()*40}Z.setAttribute("position",new Yt(ue,3)),Z.setAttribute("ph",new Yt(we,1));let ze=new Ys(Z,new yt({transparent:!0,depthWrite:!1,blending:xn,uniforms:{t:yn},vertexShader:"attribute float ph;uniform float t;varying float k;void main(){k=smoothstep(.985,1.,sin(t*(1.6+fract(ph)*1.2)+ph*7.));vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=min(90.,900./-v.z)*k;gl_Position=projectionMatrix*v;}",fragmentShader:"varying float k;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);float s=exp(-d*14.)+exp(-abs(p.x)*60.)*exp(-abs(p.y)*9.)*.6+exp(-abs(p.y)*60.)*exp(-abs(p.x)*9.)*.6;if(k<.01)discard;gl_FragColor=vec4(vec3(.85,.93,1.)*s*2.4*k,1.);}"}));ze.frustumCulled=!1,n.add(ze)}{let V=an+N(S-1)[1]+2.3,Z=b+1.1+N(S-1)[0]+.6,ue=H-G,we=i(2048,96,(Le,mt,et,Bt)=>{Rf(Le,mt,et,"#22040c","#5a0a1b",0,"#ff4257"),Xt(Le,"ROAD TO GLORY",mt*.17,et*.54,72),Xt(Le,Bt?Bt.boss+"  VS  "+Bt.hero:"MAIN EVENT",mt*.6,et*.54,70,{fill:Ji,max:900})});we.wrapS=Gn;for(let Le of[-1,1])L.push(r(new dt(ue,1.3),fr(we,{rep:[ue/28,1],speed:.02*Le,gain:1.5,px:[ue*7,9]}),{p:[Le*Z,V,(G+H)/2],r:[0,-Le*Math.PI/2,0],refl:1,rs:!1}));let ze=Ht({color:724245,roughness:.95});for(let Le of[-1,1])L.push(r(new dt(ue,14),ze,{p:[Le*(Z+.3),V+4,(G+H)/2],r:[0,-Le*Math.PI/2,0]}));r(new dt(70,30),ze,{p:[0,10,-22]})}let Me=-19.2,Je=[];s.tron=fr(e,{gain:1.35,px:[260,146]}),r(new dt(17,9.55),s.tron,{p:[0,9.2,Me+.32],refl:1,rs:!1});for(let V of[-1,1]){Je.push(Wt(fi(12,.6),V*9.1,8.2,Me+.2,0,0,Math.PI/2));let Z=i(256,1024,(ue,we,ze,Le)=>{let mt=ue.createLinearGradient(0,0,0,ze);mt.addColorStop(0,"#3a0612"),mt.addColorStop(.5,"#c10f2b"),mt.addColorStop(1,"#2a040c"),ue.fillStyle=mt,ue.fillRect(0,0,we,ze),ue.save(),ue.translate(we/2,ze/2),ue.rotate(-Math.PI/2),Xt(ue,Le?V<0?Le.hero:Le.boss:"MAIN EVENT",0,6,170,{fill:Ji,max:900}),ue.restore()});r(new dt(2.6,9.55),fr(Z,{gain:1.2,px:[40,146]}),{p:[V*11.2,9.2,Me+.5],r:[0,-V*.25,0],refl:1,rs:!1})}Je.push(Wt(fi(24,.6),0,14.5,Me+.2),Wt(fi(24,.6),0,4.1,Me+.2));let dn=[],je=[],It=[],qt=(V,Z,ue)=>{dn.push(Ye(.26,.34,.26,.06,1).translate(V,Z-.42,ue),Ye(.34,.1,.2,.03,1).translate(V,Z-.2,ue)),je.push(ei(.105,.03,12).translate(V,Z-.6,ue))};for(let V=14;V<Vt+4;V+=V<77?9:14){Je.push(Wt(fi(17),0,7.6,V));for(let Z=0;Z<7;Z++){let ue=-7.2+Z*2.4;qt(ue,7.6,V),Z%2===0&&It.push([ue,7,V,Z%4===0?0:1,se()*6])}}for(let V of[-1,1])Je.push(Wt(fi(Vt-4),V*8.3,7.6,(Vt+14)/2-2,0,Math.PI/2,0));for(let V of[-1,1]){Je.push(Wt(fi(11,.5),0,7.4,V*5),Wt(fi(10,.5),V*5.4,7.4,0,0,Math.PI/2,0),Wt(fi(10,.5),V*2.4,7.4,0,0,Math.PI/2,0));for(let Z=0;Z<8;Z++)qt(-4.9+Z*1.4,7.4,V*5),qt(V*5.4,7.4,-4.2+Z*1.2);for(let Z=0;Z<3;Z++)It.push([-4+Z*4,6.8,V*5,2,se()*6])}r(Rt(Je),Ht({color:4870238,metalness:.95,roughness:.4})),r(Rt(dn),Ht({color:526605,roughness:.5,metalness:.4})),r(Rt(je),dr(16773852,7),{rs:!1});{let V=fr(e,{gain:1.2,px:[130,73]});r(new dt(5.2,2.9),V,{p:[0,9.7,2.7],r:[.14,0,0],rs:!1,refl:1});for(let Z of[-1,1])r(new dt(5.2,2.9),V,{p:[Z*2.7,9.7,0],r:[0,Z*Math.PI/2,0],rs:!1});r(Rt([Ye(5.7,.3,5.7,.08).translate(0,11.35,0),Ye(5.7,.3,5.7,.08).translate(0,8.05,0)]),c)}{let V=new Wi(.1,.95,9,20,1,!0).translate(0,-4.5,0),Z=new Ss(V,new yt({transparent:!0,depthWrite:!1,side:rn,blending:xn,uniforms:{t:yn},vertexShader:"varying vec2 vUv;varying vec3 vN,vV,vC;void main(){vUv=uv;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);vV=normalize(cameraPosition-w.xyz);vC=instanceColor;gl_Position=projectionMatrix*viewMatrix*w;}".replace("vC=instanceColor","vC=instanceColor"),fragmentShader:"varying vec2 vUv;varying vec3 vN,vV,vC;void main(){float e=pow(abs(dot(vN,vV)),2.4);float l=pow(vUv.y,1.7);gl_FragColor=vec4(vC*e*l*.42,1.);}"}),It.length),ue=[new pe(.35,.75,2),new pe(2,.28,.42),new pe(1.5,1.35,1.1)];It.forEach((et,Bt)=>Z.setColorAt(Bt,ue[et[3]])),s.beamColors=et=>{It.forEach((Bt,B)=>Z.setColorAt(B,new pe(...et[Bt[3]]))),Z.instanceColor.needsUpdate=!0},Z.frustumCulled=!1,Z.layers.enable(1),n.add(Z);let we=new Yn,ze=new mn,Le=new D(1,1,1),mt=new D;s.beams=et=>{It.forEach((Bt,B)=>{let si=Bt[3]===2?.18:.5;we.set(Math.sin(et*.9+Bt[4])*si+(Bt[3]===2?-Math.sign(Bt[2])*0:.15),0,Math.cos(et*.7+Bt[4]*1.7)*si*.8),Z.setMatrixAt(B,ce.compose(mt.set(Bt[0],Bt[1],Bt[2]),ze.setFromEuler(we),Le))}),Z.instanceMatrix.needsUpdate=!0}}Rw(s,r,{plate:a,scuff:o,steel:l,darkSteel:c,rubber:u});let St=L.map(V=>V.position.clone());return s.setMatch=V=>t.forEach(Z=>Z(V)),s.setVenue=V=>{let Z=Pf[V],ue=N(S-1),we=N(Z.rows-1);fe.instanceCount=s.fans=I.filter(ze=>ze[5]<Z.rows).length,J.count=k.filter(ze=>ze[4]<Z.rows).length,X.forEach((ze,Le)=>ze.visible=Le<=V),L.forEach((ze,Le)=>{ze.position.copy(St[Le]),ze.position.x-=Math.sign(St[Le].x)*(ue[0]-we[0]),ze.position.y-=ue[1]-we[1],ze.updateMatrix()}),Wo.set(Z.fog),n.fog.color.set(Z.fog),s.beamColors(Z.beams)},s}function Rw(n,e,{plate:t,scuff:i,steel:s,darkSteel:r,rubber:a}){let o=ki,l=o+.45,c=zi(2048,2048,(E,N,G)=>{let H=E.createRadialGradient(N/2,G/2,80,N/2,G/2,N*.72);H.addColorStop(0,"#c9ccd4"),H.addColorStop(.6,"#b3b7c2"),H.addColorStop(1,"#8e93a2"),E.fillStyle=H,E.fillRect(0,0,N,G),E.save(),E.translate(N/2,G/2),E.globalAlpha=.9,E.lineWidth=22,E.strokeStyle="#a01226",E.beginPath(),E.arc(0,0,640,0,7),E.stroke(),E.lineWidth=7,E.strokeStyle="#2a2e3a",E.beginPath(),E.arc(0,0,598,0,7),E.stroke();for(let X=0;X<48;X++)E.save(),E.rotate(X*Math.PI/24),E.fillStyle=X%2?"#a01226":"#2a2e3a",E.fillRect(-7,-585,14,X%4?26:52),E.restore();E.globalAlpha=.92,E.scale(1.55,1.55),Eb(E,0,0,190),E.restore();for(let X=0;X<4;X++)E.save(),E.translate(N/2,G/2),E.rotate(X*Math.PI/2),Xt(E,"WORLD CHAMPIONSHIP",0,N*.405,104,{fill:["#3a3f4d","#23262f","#14161c","#2b2f3a","#0d0e13"],stroke:"#c9ccd4",lw:.02}),E.restore();E.strokeStyle="rgba(40,44,56,.35)",E.lineWidth=4;for(let X of[N*.335,N*.665])E.beginPath(),E.moveTo(X,0),E.lineTo(X,G),E.stroke();Cf(E,N,G,.05,4e4);for(let X=0;X<420;X++){E.strokeStyle=`rgba(30,30,40,${se()*.14})`,E.lineWidth=1+se()*5,E.beginPath();let j=N*(.15+se()*.7),J=G*(.15+se()*.7),ce=se()*6.3;E.moveTo(j,J),E.quadraticCurveTo(j+se()*60-30,J+se()*60-30,j+Math.cos(ce)*110,J+Math.sin(ce)*110),E.stroke()}for(let X=0;X<26;X++){let j=N*(.2+se()*.6),J=G*(.2+se()*.6),ce=20+se()*70,fe=E.createRadialGradient(j,J,0,j,J,ce);fe.addColorStop(0,"rgba(60,50,60,.16)"),fe.addColorStop(1,"rgba(60,50,60,0)"),E.fillStyle=fe,E.fillRect(j-ce,J-ce,ce*2,ce*2)}}),u=Fm(256,256,(E,N,G)=>{E.fillStyle="#808080",E.fillRect(0,0,N,G);for(let H=0;H<N;H+=4)E.fillStyle="rgba(255,255,255,.22)",E.fillRect(H,0,2,G),E.fillStyle="rgba(0,0,0,.22)",E.fillRect(0,H,N,2);Cf(E,N,G,.1,2500)},1.2,[26,26]);n.dent={value:new Dt(0,0,0,0)};let f=new bi({map:c,color:11843780,normalMap:u,normalScale:new de(.5,.5),roughness:.82,envMapIntensity:.6});f.onBeforeCompile=E=>{E.uniforms.dent=n.dent,E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 dent;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position.xz,dent.xy);transformed.y-=dent.z*exp(-dd*dd*1.1)+dent.w*sin(dd*5.)*exp(-dd*.8)*.35;`)};let d=new dt(l*2,l*2,40,40).rotateX(-Math.PI/2);n.canvas=e(d,f,{p:[0,Se,0]}),e(Rt([[0,l,0],[0,-l,0],[l,0,1],[-l,0,1]].map(([E,N,G])=>Wt(Ye(l*2+.1,.17,.12,.05),E,Se-.07,N,0,G*Math.PI/2,0))),Ht({color:9179170,roughness:.45}));let p=zi(2048,336,(E,N,G)=>{let H=E.createLinearGradient(0,0,0,G);H.addColorStop(0,"#1a1c26"),H.addColorStop(1,"#050609"),E.fillStyle=H,E.fillRect(0,0,N,G),E.save(),E.globalAlpha=.9,E.fillStyle="#a10f24";for(let X of[0,1])E.save(),X&&(E.translate(N,0),E.scale(-1,1)),E.beginPath(),E.moveTo(0,0),E.lineTo(330,0),E.lineTo(210,G),E.lineTo(0,G),E.fill(),E.fillStyle="#e03048",E.beginPath(),E.moveTo(350,0),E.lineTo(385,0),E.lineTo(265,G),E.lineTo(230,G),E.fill(),E.fillStyle="#a10f24",E.restore();E.restore(),Eb(E,N/2,G*.5,128),Xt(E,"MAIN EVENT",N*.23,G*.5,84,{fill:Ji}),Xt(E,"MAIN EVENT",N*.77,G*.5,84,{fill:Ji}),E.fillStyle="#d8b04a",E.fillRect(0,G-12,N,7)}),m=Ht({map:p,roughness:.72,side:rn});for(let E=0;E<4;E++){let N=new dt(l*2,1.1,150,6),G=N.attributes.position;for(let X=0;X<G.count;X++){let j=G.getX(X),J=(.55-G.getY(X))/1.1;G.setZ(X,(Math.sin(j*5.2+Math.sin(j*1.7)*2)*.045+Math.sin(j*13.1)*.012)*J+J*.05)}N.computeVertexNormals();let H=E*Math.PI/2;e(N,m,{p:[Math.sin(H)*(l+.02),Se-.7,Math.cos(H)*(l+.02)],r:[0,H,0]})}let y=o+.18,g=[],x=[[],[],[]],v=[],A=[12784682,15330288,12784682],_=[.52,.93,1.34];for(let E of[-1,1])for(let N of[-1,1])g.push(ei(.085,2.9,20).translate(E*y,an+1.45,N*y),ei(.11,.06,20).translate(E*y,an+2.92,N*y),Ye(.34,.05,.34,.02).translate(E*y,an+.03,N*y)),_.forEach((G,H)=>{let X=Math.atan2(-E,-N);x[H].push(Wt(Ye(.3,.34,.17,.07,3),E*(o-.1),Se+G,N*(o-.1),0,X,0)),v.push(Wt(ei(.022,.36,8),E*(o+.02),Se+G,N*(o+.02),Math.PI/2,X,0,0),Wt(new Hl(.05,.014,8,16),E*(o-.02),Se+G,N*(o-.02),0,X+Math.PI/2,0))});e(Rt(g),s,{c:1}),e(Rt(v),s);let R=zi(256,288,(E,N,G)=>{E.fillStyle="#b1112a",E.fillRect(0,0,N,G);let H=E.createLinearGradient(0,0,N,0);H.addColorStop(0,"rgba(0,0,0,.35)"),H.addColorStop(.5,"rgba(255,255,255,.12)"),H.addColorStop(1,"rgba(0,0,0,.35)"),E.fillStyle=H,E.fillRect(0,0,N,G),Xt(E,"RR",N/2,G/2,150)});x.forEach((E,N)=>e(Rt(E),Ht({map:R,color:16777215,roughness:.38}),{c:1}));let T=Fm(64,64,(E,N,G)=>{E.fillStyle="#777",E.fillRect(0,0,N,G),E.strokeStyle="#ddd",E.lineWidth=9;for(let H=-4;H<8;H++)E.beginPath(),E.moveTo(H*16,0),E.lineTo(H*16+32,G),E.stroke()},1.5,[60,2]);n.ropes={value:0},_.forEach((E,N)=>{let G=[];for(let X=0;X<4;X++){let j=X*Math.PI/2,J=[];for(let ce=0;ce<=12;ce++){let fe=ce/12*2-1,ht=1-fe*fe;J.push(new D(fe*(o-.16),Se+E-ht*.035,o-0-ht*.03).applyAxisAngle(new D(0,1,0),j))}G.push(new Vl(new vo(J),24,.03,8,!1))}let H=Ht({color:A[N],roughness:.33,normalMap:T});H.onBeforeCompile=X=>{X.uniforms.rw=n.ropes,X.uniforms.t=yn,X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
uniform float rw,t;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ax=min(abs(position.x),abs(position.z));float kk=1.-pow(ax/3.6,2.);transformed.y+=kk*rw*sin(t*46.+${N}.)*.06;`)},e(Rt(G),H,{c:1})});let b=Ht({color:11844552,metalness:1,roughness:.36,normalMap:t.clone(),roughnessMap:i});b.normalMap.repeat.set(3,2);let S=(E,N,G)=>{let H=new Ge().makeRotationY(G).setPosition(E,an,N),X=[],j=[];for(let J=0;J<3;J++){let ce=.32*(J+1),fe=1.05-.35*J;j.push(Ye(1.25,ce-.03,fe,.02).translate(0,(ce-.03)/2,-fe/2+1.05-.35*J)),X.push(Ye(1.3,.035,.38,.012,1).translate(0,ce-.012,1.05-.35*J-.19))}for(let[J,ce]of[[j,Ht({color:7107458,metalness:1,roughness:.42,roughnessMap:i})],[X,b]])e(Rt(J).applyMatrix4(H),ce,{c:1})};S(l-1.1,l+.1,0),S(-l-.1,-l+1.1,-Math.PI/2),e(Rt([Ye(3.2,.22,.55,.03).translate(0,.11,l+.62),Ye(3.2,.4,.42,.03).translate(0,.2,l+.24)]),b,{c:1}),e(Rt([new Ot(3.1,.02,.02).translate(0,.215,l+.9),new Ot(3.1,.02,.02).translate(0,.395,l+.455)]),dr(16722504,4),{rs:!1,refl:1});let F=[Ye(3.4,.09,1,.03).translate(0,.86,0),Ye(3.3,.8,.08,.03).translate(0,.42,.38),Ye(.08,.8,.9,.02).translate(-1.6,.42,0),Ye(.08,.8,.9,.02).translate(1.6,.42,0)],C=[],L=[];for(let E of[-.9,.2,1.1])C.push(Wt(Ye(.52,.32,.04,.015),E,1.12,.05,-.12,Math.PI,0),ei(.02,.18,8).translate(E,.96,.05)),L.push(Wt(new dt(.47,.27),E,1.12,.025,.12,Math.PI,0));let k=new Ge().makeRotationY(-Math.PI/2).setPosition(-l-1.75,an,1);e(Rt(F).applyMatrix4(k),Ht({color:1316382,roughness:.35,metalness:.3}),{c:1}),e(Rt(C).applyMatrix4(k),a),e(Rt(L).applyMatrix4(k),dr(4892927,1.6),{rs:!1});let I=zi(512,128,(E,N,G)=>{Rf(E,N,G,"#20040b","#6a0c20",0,"#ff4257"),Xt(E,"RINGSIDE RAMP",N/2,G/2,62)});e(new dt(3.1,.62).translate(0,.44,.43).applyMatrix4(k),fr(I,{gain:1.3,px:[60,12]}),{rs:!1})}var Cw=(n,e,t,i)=>{n.save(),n.translate(e,t),n.scale(i,i);for(let[s,r,a]of[[-34,.8,.75],[34,.8,.75],[0,1,1]])n.save(),n.globalAlpha*=a,n.translate(s,(1-r)*18),n.scale(r,r),n.beginPath(),n.arc(0,-30,15,0,7),n.fill(),n.beginPath(),n.moveTo(-30,34),n.quadraticCurveTo(-32,-8,-13,-12),n.lineTo(13,-12),n.quadraticCurveTo(32,-8,30,34),n.fill(),n.restore();n.restore()},Pw=(n,e,t,i)=>{n.save(),n.translate(e,t),n.scale(i,i),n.beginPath(),[[8,-46],[-26,6],[-4,6],[-12,46],[26,-10],[4,-10]].forEach(([s,r],a)=>a?n.lineTo(s,r):n.moveTo(s,r)),n.fill(),n.restore()},Iw=(()=>{let n;return()=>n||(n=Rt([-1,1].flatMap(e=>[Ye(.2,2.75,.26,.05).translate(e*2,1.37,0),Ye(.42,.3,.55,.06).translate(e*2,.15,0),Ye(.3,.16,.34,.05).translate(e*2,2.76,0)]).concat([Ye(4.1,.13,.2,.04).translate(0,2.8,0)])))})(),Lw=(()=>{let n;return()=>n||(n=Rt([-1,1].flatMap(e=>[new Ot(.045,2.4,.02).translate(e*2,1.45,.14),new Ot(.02,2.4,.045).translate(e*1.89,1.45,0)]).concat([new Ot(3.7,.03,.02).translate(0,2.8,.11),new Ot(3.7,.02,.04).translate(0,.03,0)])))})();function Um(n,e,t,i){let s=n==="lose"||n==="weak"?new pe(1.5,.1,.09):n==="recruit"?new pe(.1,.78,1.25):new pe(1.35,.72,.1),r=new hn,a=zi(768,512,(p,m,y)=>{p.clearRect(0,0,m,y),p.shadowColor="#fff",p.fillStyle="#fff",(n==="recruit"||n==="lose"?Cw:Pw)(p,m/2,92,1.35),p.font=`230px ${km}`,p.textAlign="center",p.textBaseline="middle",p.shadowBlur=20,p.fillText(e,m/2,278),p.shadowBlur=10,p.font=`74px ${km}`,p.fillText(t,m/2,438)},{an:8}),o={map:{value:a},t:yn,c:{value:s},k:{value:0},off:{value:0},seed:{value:se()*9}},l=new yt({transparent:!0,depthWrite:!1,side:rn,uniforms:o,blending:fu,blendSrc:du,blendDst:Zl,vertexShader:"uniform float k;varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec3 p=position;p.z+=k*sin(uv.x*9.+uv.y*7.)*.7;p.xy*=1.+k*.35;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D map;uniform vec3 c;uniform float t,k,off,seed;varying vec2 vUv;varying vec3 vW;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  vec2 hex(vec2 p,out float e){vec2 r=vec2(1.,1.732),a=mod(p,r)-r*.5,b=mod(p-r*.5,r)-r*.5;vec2 g=dot(a,a)<dot(b,b)?a:b;vec2 q=abs(g);e=.5-max(dot(q,normalize(r)),q.x);return p-g;}
  void main(){vec2 p=vUv*vec2(3.7,2.6);float e;vec2 id=hex(p*4.6,e);float n=h(id+seed);float line=smoothstep(.07,.0,e);float pulse=pow(.5+.5*sin(t*2.2+n*6.28),3.);float edge=pow(max(abs(vUv.x-.5),abs(vUv.y-.5))*2.,7.);float scan=.82+.18*sin(vUv.y*210.-t*9.);float sweep=exp(-pow((fract(vUv.y*.8-t*.35+seed)-.5)*9.,2.));float tx=texture2D(map,vUv).a;float sh=texture2D(map,vUv+vec2(.008,-.012)).a;
  float body=.21+.13*pulse*n+line*.43+edge*1.1+sweep*.24+(1.-vUv.y)*.12;vec3 col=c*body*scan;float a=.39+edge*.30+sh*.33;col*=1.-smoothstep(.02,.5,sh)*.55;col=mix(col,vec3(1.)+c*.28,smoothstep(.35,.75,tx)*(.93+.07*scan));a=max(a,smoothstep(.35,.75,tx)*.98);float dis=smoothstep(k*1.25-.12,k*1.25+.02,n+.001);float burn=smoothstep(.0,.2,k)*(1.-dis)*.0+exp(-pow((n-k*1.2)*9.,2.))*step(.01,k)*2.;col=(col+c*burn*2.)*dis;a*=dis;float f=(1.-off);gl_FragColor=vec4(col*f,a*f);}`}),c=new bt(new dt(3.75,2.62),l);c.position.y=1.43,c.renderOrder=3,c.layers.enable(1);let u=new bt(Iw(),i);u.castShadow=!0;let f=new bt(Lw(),new Rn({color:s.clone().multiplyScalar(4.2)}));f.layers.enable(1);let d=new bt(new dt(4.6,3.4).rotateX(-Math.PI/2),new yt({transparent:!0,depthWrite:!1,blending:xn,uniforms:{c:{value:s},off:o.off},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float off;varying vec2 vUv;void main(){vec2 p=(vUv-.5)*2.;gl_FragColor=vec4(c*exp(-p.y*p.y*5.-pow(abs(p.x),6.)*2.)*smoothstep(1.,.8,abs(p.x))*.55*(1.-off),1.);}"}));return d.position.y=.012,r.add(c,u,f,d),r.userData={u:o,map:a,panel:c,fr:u,st:f,dispose(){a.dispose(),l.dispose()}},r}var pr={vex:{c:16720960,sub:"THE ALL-ROUNDER",pose:"flex"},volt:{c:2275583,sub:"THE HIGH FLYER",pose:"victory"},gold:{c:16758062,sub:"THE POWERHOUSE",pose:"proud"},king:{c:16762954,sub:"WORLD CHAMPION",pose:"title"},jack:{c:8257354,sub:"THE WRONG SIDE OF TOWN",pose:"swagger"},titan:{c:16738846,sub:"350 POUNDS OF TROUBLE",pose:"looming"},phantom:{c:10112511,sub:"PARTS UNKNOWN",pose:"spread"}},Ib="float h1(float x){return fract(sin(x*91.7)*4375.5);}float h2(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}float pick(){if(pat<.5){float a=fract(u.y*2.6+u.x*1.1-t*.8);return smoothstep(0.,.05,a)*smoothstep(.5,.42,a);}if(pat<1.5){float o=0.;for(int i=0;i<3;i++){float f=float(i),s=floor(t*3.+f*.33),x=.5+(ns(vec2(u.y*7.,s+f*9.))-.5)*.9+(ns(vec2(u.y*23.,s))-.5)*.25;o+=exp(-abs(u.x-x)*34.)*(.35+.65*fract(-t*3.-f*.33));}return o;}if(pat<2.5){float a=fract(length((u-vec2(.5,0.))*vec2(1.,2.4))*2.2-t*.55);return smoothstep(0.,.5,a)*smoothstep(1.,.6,a);}if(pat<3.5){float a=fract((u.y*2.4+u.x)*2.-t*.5);return step(.5,a);}if(pat<4.5){float v=abs(ns(u*vec2(4.,9.))-.5)+abs(ns(u*vec2(9.,20.)+4.)-.5)*.35;return exp(-v*26.)*(.7+.3*sin(t*2.+u.y*8.))+pow(1.-u.y,5.)*.8;}if(pat<5.5){vec2 q=(u-vec2(.5,.62))*vec2(1.,2.47);float d=length(q);return exp(-pow((d-.33)*20.,2.))+smoothstep(.33,.9,d)*ns(u*vec2(3.,5.)+vec2(0.,-t*.35))*.45;}float a=abs(fract(u.x*3.)-.5);return smoothstep(.18,.10,a)*(.55+.45*u.y)+exp(-pow((fract(u.y*1.-t*.22)-.5)*14.,2.))*.5;}",Dw=["vex","volt","gold","jack","titan","phantom","king"];function Lb(n,e,t,i){n.save();let s=(a,o)=>{for(let l=0;l<a;l++)o(l)},r=(...a)=>{n.beginPath(),a.forEach(([o,l],c)=>c?n.lineTo(o,l):n.moveTo(o,l)),n.closePath(),n.fill()};if(i==="vex")n.globalAlpha=.42,n.fillStyle="#08080b",s(19,a=>r([(a-3)*90,t],[(a-3)*90+44,t],[(a-3)*90+200,0],[(a-3)*90+156,0]));else if(i==="jack")for(let a of[0,t-46])n.globalAlpha=.95,n.fillStyle="#15150f",n.fillRect(0,a,e,46),n.fillStyle="#e0b41c",s(17,o=>r([o*66-20,a+46],[o*66+12,a+46],[o*66+42,a],[o*66+10,a]));else if(i==="volt")n.lineJoin="round",s(5,a=>{let o=90+a*215,l=-10;for(n.beginPath(),n.moveTo(o,l);l<t;)o+=(a*37+l*13)%71-35,l+=38,n.lineTo(o,l),o+=(a*53+l*7)%43-10;n.globalAlpha=.3,n.strokeStyle="#dff8ff",n.lineWidth=12,n.stroke(),n.globalAlpha=.85,n.lineWidth=3,n.stroke()});else if(i==="gold"||i==="king"){if(n.translate(e/2,t*.5),n.globalAlpha=.26,n.fillStyle="#fff3c8",s(24,()=>{n.rotate(Math.PI/12),r([0,0],[900,-40],[900,40])}),i==="king"){n.setTransform(1,0,0,1,0,0),n.globalAlpha=.75,n.fillStyle="#ffe9a8";for(let a of[-1,1])s(9,o=>{let l=-1.25+o*.3,c=e/2+a*(395+70*Math.cos(l)),u=t*.5-Math.sin(l)*150;n.save(),n.translate(c,u),n.rotate(a*(.9-l)),n.beginPath(),n.ellipse(0,0,30,9,0,0,7),n.fill(),n.restore()})}}else i==="titan"?(n.strokeStyle="#ffd08a",s(9,a=>{let o=(a*127+40)%e,l=t;for(n.beginPath(),n.moveTo(o,l);l>40;)o+=(a*61+l*17)%97-48,l-=34+a*7%20,n.lineTo(o,l);n.globalAlpha=.25,n.lineWidth=14,n.stroke(),n.globalAlpha=.8,n.lineWidth=3,n.stroke()})):i==="phantom"&&(n.globalAlpha=.9,n.fillStyle="#07050c",n.shadowColor="#e9d8ff",n.shadowBlur=46,n.beginPath(),n.arc(e/2,t*.46,168,0,7),n.fill(),n.fill(),n.shadowBlur=0,n.lineWidth=4,n.strokeStyle="#f2e8ff",n.stroke());n.restore()}var Us=Vt+7.2;function Db(n){let e=new hn,t=Us,i=(b,S,F=0,C=0,L=0,k=0)=>{let I=new bt(b,S);return I.position.set(F,C,L),I.rotation.y=k,e.add(I),I};n.add(e);let s=Ht({color:724244,roughness:.55,metalness:.4}),r=Ht({color:5923186,roughness:.38,metalness:.95}),a=new pe(1,1,1),o={value:0};i(Ye(17,.1,8,.03,1),Ht({color:1382175,roughness:.32,metalness:.35}),0,-.052,t-1.2).receiveShadow=!0,i(new Ot(17,1,8),s,0,-.6,t-1.2);let l=22,c=11.5,u=1.8,f=3.7;i(Rt([new Ot(l/2-u,c,.5).translate(-(l/2+u)/2,c/2,0),new Ot(l/2-u,c,.5).translate((l/2+u)/2,c/2,0),new Ot(u*2,c-f,.5).translate(0,(c+f)/2,0)]),s,0,0,t);let d={c:{value:a},t:yn,lit:o,pat:{value:0}},p="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";i(new dt(u*2,f),new yt({uniforms:d,vertexShader:p,fragmentShader:"uniform vec3 c;uniform float t,lit,pat;varying vec2 u;"+Ib+"float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){float b=pick();float s=n(u*vec2(3.,2.)+vec2(t*.3,-t*.5))*.6+n(u*vec2(7.,5.)-vec2(t*.5,t*.9))*.4;float r=pow(.5+.5*sin(atan(u.y-.55,u.x-.5)*16.+t*.8),3.);float g=exp(-length((u-vec2(.5,.45))*vec2(1.5,1.))*2.6);vec3 k=pat>2.5&&pat<3.5?mix(c,vec3(1.,.70,.04),step(.5,fract((u.y*1.2+u.x*.5)*2.-t*.25))):c;vec3 o=c*(.10+s*.40+r*.14)*g*1.1+k*b*(.16+.5*smoothstep(.15,.6,length((u-vec2(.5,.45))*vec2(1.3,1.))))+vec3(1.,.97,.9)*pow(g,5.)*1.3;gl_FragColor=vec4(o*(.12+lit),1.);}"}),0,f/2,t+.18,Hn);let m=[Wt(fi(5.2,.5),0,f+.45,0),Wt(fi(f+.7,.5),-u-.35,(f+.7)/2,0,0,0,Hn/2),Wt(fi(f+.7,.5),u+.35,(f+.7)/2,0,0,0,Hn/2),Wt(fi(l-1,.6),0,c-.2,-.2),Wt(fi(c,.6),-l/2+.4,c/2,-.2,0,0,Hn/2),Wt(fi(c,.6),l/2-.4,c/2,-.2,0,0,Hn/2)];i(Rt(m),r,0,0,t-.6);let y=new yt({uniforms:d,vertexShader:p,fragmentShader:"uniform vec3 c;uniform float t,lit;varying vec2 u;void main(){gl_FragColor=vec4((c*1.9+.18)*(.10+lit*(.8+.2*sin(t*9.+u.y*20.))),1.);}"}),g=[];for(let b of[-1,1]){g.push(new Ot(.07,f,.07).translate(b*(u+.03),f/2,0));for(let S=0;S<4;S++)g.push(new Ot(.1,8.4-S*1.3,.08).translate(b*(3.2+S*.42),(8.4-S*1.3)/2+.3,.3));g.push(new Ot(.05,.05,6.2).translate(b*3.6,.03,-2.4))}g.push(new Ot(u*2,.07,.07).translate(0,f,0));for(let b=0;b<4;b++)g.push(new Ot(6.6,.05,.05).translate(0,.025,-.8-b*1.3));i(Rt(g),y,0,0,t-.75);let x=zi(1024,384,()=>{}),v=fr(x,{gain:0,px:[190,71]});i(new dt(12.6,4.72),v,0,f+1.05+2.36,t-.45,Hn);let A=new yt({uniforms:d,side:rn,vertexShader:p,fragmentShader:"uniform vec3 c;uniform float t,lit,pat;varying vec2 u;"+Ib+"void main(){float b=pick();vec2 q=fract(u*vec2(26.,64.))-.5;float d=smoothstep(.5,.2,length(q));vec3 k=pat>2.5&&pat<3.5?mix(c,vec3(1.,.78,.05),step(.5,u.y)):c;gl_FragColor=vec4((k*(.05+b*.9)+b*.10)*(.4+d)*(.08+lit),1.);}"});for(let b of[-1,1])i(new dt(3.4,8.4),A,b*7.9,4.6,t-.5,Hn-b*0);let _=new Wi(.55,.06,9,18,1,!0).translate(0,4.5,0),R=new yt({transparent:!0,depthWrite:!1,side:rn,blending:xn,uniforms:d,vertexShader:"varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 c;uniform float lit;varying vec2 u;varying vec3 n,v;void main(){float e=pow(abs(dot(n,v)),2.);gl_FragColor=vec4((c+.15)*e*pow(1.-u.y,1.6)*.30*lit,1.);}"}),T=[];for(let b of[-1,1])for(let S=0;S<3;S++){let F=i(_,R,b*(3.4+S*2),.1,t-.9);F.userData=[b,S],T.push(F)}return{root:e,art(b){let S=x.image.getContext("2d"),F=S.createLinearGradient(0,0,0,384),C="#"+a.getHexString();F.addColorStop(0,"#05060b"),F.addColorStop(.5,C),F.addColorStop(1,"#05060b"),S.globalAlpha=1,S.fillStyle=F,S.fillRect(0,0,1024,384),Lb(S,1024,384,b),x.needsUpdate=!0},set(b,S,F){let C=pr[b];a.set(C.c),d.pat.value=Dw.indexOf(b);let L=x.image.getContext("2d"),k=1024,I=384,E=L.createLinearGradient(0,0,0,I),N="#"+new pe(C.c).getHexString();E.addColorStop(0,"#05060b"),E.addColorStop(.55,N),E.addColorStop(1,"#05060b"),L.fillStyle=E,L.fillRect(0,0,k,I),Lb(L,k,I,b),Xt(L,S,k/2,I*.44,190,{max:900}),Xt(L,F||C.sub,k/2,I*.8,70,{fill:Ji,max:820}),x.needsUpdate=!0},step(b,S){o.value=S,v.uniforms.gain.value=1.05*S;for(let F of T){let[C,L]=F.userData;F.rotation.set(-.35+Math.sin(b*1.1+L)*.16,0,-C*(.18+.3*Math.sin(b*1.5+L*1.1)))}},hue:a}}var Hn=Math.PI;function Nb(n){let e=new hn;n.add(e),e.visible=!1;let t=ki+.34,i=3.15,s=zi(256,256,(p,m,y)=>{p.clearRect(0,0,m,y),p.lineCap="round";for(let[g,x,v]of[["#0b0d12",26,3],["#aab2c2",16,0],["#f4f7ff",5,-3]]){p.strokeStyle=g,p.lineWidth=x;for(let A of[-1,1])for(let _=-1;_<3;_++)p.beginPath(),p.moveTo(m/2+_*m-m,A>0?-y/2:y*1.5),p.lineTo(m/2+_*m+m,A>0?y*1.5:-y/2),p.stroke();p.translate(0,v)}},{an:8});s.wrapS=s.wrapT=Gn;let r=p=>new bi({map:s,transparent:!0,opacity:p,side:rn,metalness:.75,roughness:.35,depthWrite:!1}),a=()=>{let p=new dt(t*2,i).translate(0,i/2,0),m=p.attributes.uv;for(let y=0;y<m.count;y++)m.setXY(y,m.getX(y)*t*2/.24,m.getY(y)*i/.24);return p},o=r(.11),l=r(.45),c=r(.85);for(let[p,m,y,g]of[[0,-t,0,c],[0,t,0,o],[-t,0,Hn/2,l],[t,0,Hn/2,c]]){let x=new bt(a(),g);x.position.set(p,0,m),x.rotation.y=y,x.renderOrder=4,e.add(x)}let u=[],f=(p,m,y,g,x=0,v=0)=>u.push(Wt(ei(.034,p,10),m,y,g,0,x,v));for(let p of[-t,t])for(let m of[-t,t])f(i,p,i/2,m);for(let p of[.03,i])f(t*2,0,p,-t,0,Hn/2),f(t*2,0,p,t,0,Hn/2),u.push(Wt(ei(.034,t*2,10),-t,p,0,Hn/2),Wt(ei(.034,t*2,10),t,p,0,Hn/2));for(let p of[-t/3,t/3])f(i,p,i/2,-t),u.push(Wt(ei(.026,i,8),-t,i/2,p),Wt(ei(.026,i,8),t,i/2,p));u.push(Wt(ei(.026,t*2,8),0,i*.5,-t,0,0,Hn/2),Wt(ei(.026,t*2,8),t,i*.5,0,Hn/2),Wt(ei(.026,t*2,8),-t,i*.5,0,Hn/2));let d=new bt(Rt(u),Ht({color:12042189,metalness:1,roughness:.3}));return d.castShadow=!0,e.add(d),{root:e,S:t,shake:0,step(p,m){this.shake*=Math.exp(-p*5),e.position.x=Math.sin(m*52)*this.shake*.05,e.rotation.z=Math.sin(m*41)*this.shake*.006}}}function zb(n){let e=[],t=(l,c,u=.014)=>{let f=new D().subVectors(c,l),d=new Wi(u,u,f.length(),8);d.applyQuaternion(new mn().setFromUnitVectors(new D(0,1,0),f.clone().normalize())),e.push(d.translate((l.x+c.x)/2,(l.y+c.y)/2,(l.z+c.z)/2))},i=(l,c,u)=>new D(l,c,u);for(let l of[-.21,.21])t(i(l,-.1,0),i(l,.86,0)),t(i(l*.86,-.08,.05),i(l*.86,.62,.05));for(let l of[-.08,.12,.86])t(i(-.21,l,0),i(.21,l,0));t(i(-.18,-.06,.05),i(.18,-.06,.05));let s=Ht({color:10134452,metalness:1,roughness:.32}),r=new hn,a=new bt(Rt(e),s),o=new bt(Rt([Ye(.4,.38,.03,.012,1).translate(0,.3,.03),Ye(.42,.24,.022,.01,1).translate(0,.72,0)]),Ht({color:3093567,metalness:.85,roughness:.42}));return a.castShadow=o.castShadow=!0,r.add(a,o),r.visible=!1,n.add(r),r}function kb(n){let e={t:yn,k:{value:0},s:{value:new de(1,1)},c:{value:new pe(2.2,.18,.14)}},t=new bt(new dt(1,1).rotateX(-Hn/2),new yt({transparent:!0,depthWrite:!1,blending:xn,polygonOffset:!0,polygonOffsetFactor:-3,uniforms:e,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,k;uniform vec2 s;uniform vec3 c;varying vec2 u;void main(){vec2 p=(u-.5)*s,d=s*.5-abs(p);float e=min(d.x,d.y);float b=exp(-e*e*160.)*1.5+smoothstep(.0,.5,e)*.10;float st=smoothstep(.46,.5,abs(fract((p.x+p.y)*1.1-t*.8)-.5)*1.02)*0.+step(.62,fract((p.x+p.y)*.9-t*.7))*.22;float w=step(1.-k,1.-abs(u.x-.5)*2.)*.0+k*.22;gl_FragColor=vec4(c*(b+st+w)*(.75+.25*sin(t*22.)),1.);}"}));return t.visible=!1,n.add(t),t}var mr=2.4,Nw=22,zw=12,Fb=11,kw={rail:1.3,twin:1.3,case:1.02,fire:1.25,spear:.95},Fw=.95,Ub={rail:"BARRICADE!",twin:"FIND THE GAP!",case:"ROAD CASE!",fire:"FIRE!",spear:"HERE HE COMES!"},Bm=n=>n[Math.floor(se()*n.length)],Uw=()=>Bm([-1,0,1]);function Ob(n){let e=[],t=[],i=[],s="",r=0,a=(o,l)=>{let c=l<1?["rail"]:l<3&&n<3?["rail","case","spear"]:l<6&&n<3?["rail","twin","case","spear"]:["twin","case","spear","fire","twin"],u=Bm(c);for(let f=0;u===s&&f<6;f++)u=Bm(c);s=u,t.push({kind:u,z:o,i:l,lane:u==="rail"&&l<1?0:Uw(),dir:se()>.5?1:-1,ph:se()*6.283,rate:1.5+n*.06+l*.05,wide:n>=5&&l>=5,x:0,done:!1})};for(let o=0;o<Fb;o++){let l=zw+o*Nw,c=o%3===2&&o<Fb-1,u=2+Math.floor(se()*3),f=o%2===1||o===4||o===8,d=se()<.62?{type:"recruit",v:u+1}:{type:"power",v:1.2},p=se()<.6?{type:"lose",v:3+Math.floor(n/3)}:{type:"weak",v:.7},m=f?[d,p]:[{type:"recruit",v:u},{type:"power",v:1.3}];if(se()<.5&&m.reverse(),e.push({z:l,index:o,left:m[0],right:m[1],shuffle:o>=(n<2?6:3)&&f,flip:!1,x:1,next:0,done:!1,k:0}),c)for(let y of[8.6,13.2,17.8])a(l+y,o);else a(l+10.4,o),i.push({z:l+17.6,n:Ow(r,n),done:!1,i:r++,t:0,members:[],charge:0})}return{gates:e,hazards:t,waves:i}}var Ow=(n,e)=>Math.round(4+n*2+e*(.35+n*.1)),Hm=n=>n.type==="recruit"?["+"+n.v,"RECRUITS"]:n.type==="lose"?["\u2212"+n.v,"RECRUITS"]:[+n.v+"X","POWER"],Bb=n=>n.type==="recruit"||n.type==="power",Gb=(n,e)=>Math.sin(e*n.rate+n.ph)*2.75,Gm=(n,e,t)=>{let i=Math.floor(t/Fw+n.ph),s=((i*n.dir+e)%3+3)%3;return s===0||n.wide&&s===1};function Ko(n,e,t){let i=kw[n.kind];return n.kind==="rail"?Math.abs(e-n.lane*mr)<i:n.kind==="twin"?[-1,0,1].some(s=>s!==n.lane&&Math.abs(e-s*mr)<i):n.kind==="case"?Math.abs(e-Gb(n,t))<i:n.kind==="fire"?[-1,0,1].some(s=>Gm(n,s,t)&&Math.abs(e-s*mr)<i):Math.abs(e-n.x)<i}function Hb(n,e,t){let i=e,s=1e9;for(let r=-2.8;r<=2.81;r+=.2){if(Ko(n,r-.2,t)||Ko(n,r+.2,t)||Ko(n,r,t))continue;let a=Math.abs(r-e);a<s&&(s=a,i=r)}return i}var Om;function Bw(){if(Om)return Om;let n=Ht({color:9410728,metalness:.95,roughness:.35}),e=Ht({color:1053210,metalness:.35,roughness:.42}),t=Ht({color:12062502,roughness:.4,metalness:.15}),i=dr(16722492,5),s=dr(16753956,5),r=2.45,a={steel:Rt([Ye(r,.09,.09,.03,1).translate(0,1.12,0),Ye(r,.09,.09,.03,1).translate(0,.16,0),...[-1,1].flatMap(f=>[Ye(.1,1.12,.1,.03,1).translate(f*r*.48,.58,0),Ye(.12,.07,.95,.03,1).translate(f*r*.42,.05,0)])]),pad:Rt([Ye(r-.22,.72,.16,.06,1).translate(0,.64,0)]),lamp:Rt([Ye(r-.3,.07,.03,.01,1).translate(0,.92,.1),Ye(r-.3,.07,.03,.01,1).translate(0,.36,.1),Ye(r+.1,.02,.1,.005,1).translate(0,.02,.55)])},o={dark:Ye(1.75,1.35,1.15,.05,1).translate(0,.86,0),steel:Rt([...[-1,1].flatMap(f=>[Ye(.07,1.42,.07,.02,1).translate(f*.87,.86,.57),Ye(.07,1.42,.07,.02,1).translate(f*.87,.86,-.57)]),Ye(1.82,.07,.07,.02,1).translate(0,1.55,.57),Ye(1.82,.07,.07,.02,1).translate(0,.18,.57),Ye(1.82,.05,.05,.02,1).translate(0,1.12,.585),Ye(.34,.12,.05,.02,1).translate(0,.86,.6)].concat([-1,1].flatMap(f=>[-1,1].map(d=>ei(.1,.08,10).rotateZ(Math.PI/2).translate(f*.7,.1,d*.4))))),lamp:Rt([Ye(1.5,.06,.03,.01,1).translate(0,1.36,.6),Ye(1.5,.06,.03,.01,1).translate(0,.36,.6)])},l=Rt([Ye(2.1,.05,.75,.02,1).translate(0,.025,0)]),c=Rt([Ye(2.2,.02,.05,.005,1).translate(0,.055,.4),Ye(2.2,.02,.05,.005,1).translate(0,.055,-.4)]),u=new dt(2.3,2.9).translate(0,1.42,0);return Om={steel:n,dark:e,red:t,lamp:i,amber:s,rail:a,cs:o,grate:l,ring:c,flame:u}}var Os=(n,e,t=!0)=>{let i=new bt(n,e);return i.castShadow=t,i};function Gw(){return new yt({transparent:!0,depthWrite:!1,side:rn,blending:xn,uniforms:{t:yn,k:{value:0},s:{value:se()*9}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,k,s;varying vec2 u;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec2 p=vec2(u.x*6.+s,u.y*4.-t*7.);float q=n(p)*.6+n(p*2.1)*.4,x=abs(u.x-.5)*2.;float jets=.6+.4*cos(u.x*18.85);float y=u.y/max(k,.02);float b=smoothstep(1.,.15,y+q*.55-.12)*smoothstep(1.,.62,x+q*.25)*jets*step(.01,k);vec3 c=mix(vec3(1.5,.16,.02),vec3(3.,1.5,.35),smoothstep(.25,.9,b));gl_FragColor=vec4(c*b*1.25,1.);}`})}function Vb(n){let e=Bw(),t=new hn;n.root=t,n.bits=[],t.position.z=Vt-n.z;let i=s=>{let r=new hn;r.add(Os(e.rail.steel,e.steel),Os(e.rail.pad,n.i%2?e.dark:e.red),Os(e.rail.lamp,e.lamp,!1)),r.children[2].layers.enable(1),r.position.x=s,t.add(r),n.bits.push({g:r,l:s/mr})};if(n.kind==="rail")i(n.lane*mr);else if(n.kind==="twin")for(let s of[-1,0,1])s!==n.lane&&i(s*mr);else if(n.kind==="case"){let s=new hn;s.add(Os(e.cs.dark,e.dark),Os(e.cs.steel,e.steel),Os(e.cs.lamp,e.amber,!1)),s.children[2].layers.enable(1),t.add(s),n.bits.push({g:s})}else if(n.kind==="fire")for(let s of[-1,0,1]){let r=new hn,a=Gw(),o=dr(16742940,1);r.add(Os(e.grate,e.dark,!1),Os(e.ring,o,!1),Os(e.flame,a,!1)),r.children[2].renderOrder=4,r.position.x=s*mr,t.add(r),n.bits.push({g:r,l:s,m:a,lamp:o,k:0})}else{let s=Os(new dt(1.7,15).rotateX(-Math.PI/2).translate(0,.03,-6),new Rn({color:new pe(2.2,.12,.1),transparent:!0,opacity:.42,depthWrite:!1,blending:xn}),!1);s.visible=!1,t.add(s)}return t.visible=!1,t}function Wb(n){for(let e of n.bits)e.m?.dispose(),e.lamp?.dispose()}function qb(n,e,t,i){let s=e<46&&e>-7;if(n.root.visible=s,!s)return;let r=n.bits[0]?.g;if(n.kind==="case"&&!n.smashed){let a=Gb(n,t);r.rotation.y=(a-r.position.x)/Math.max(i,.001)*.03,r.position.x=a}if(n.kind==="fire")for(let a of n.bits){let o=Gm(n,a.l,t),l=Gm(n,a.l,t+.35);a.k+=((o?1:0)-a.k)*Math.min(1,i*(o?16:9)),a.m.uniforms.k.value=a.k,a.lamp.color.setRGB(1,.34,.05).multiplyScalar(o?7:l?3+3*Math.sin(t*40):.5)}if(n.smashed){n.fly=(n.fly||0)+i;for(let a of n.bits)if(a.hit){let o=n.fly;a.g.position.y=Math.max(0,3.6*o-6*o*o),a.g.position.z=-Math.min(o,1.1)*4.2,a.g.position.x+=a.vx*i*(o<1?1:0),a.g.rotation.x=-Math.min(o*5,Hw/2*3),a.g.rotation.z=Math.min(o,1)*a.vx*.4}}}var Hw=Math.PI;function Xb(n,e){if(n.smashed=!0,n.kind==="fire"||n.kind==="spear")return;let t=n.bits[0];for(let i of n.bits)Math.abs(i.g.position.x-e)<Math.abs(t.g.position.x-e)&&(t=i);t.hit=!0,t.vx=(Math.sign(t.g.position.x-e)||1)*1.6}function Kb(){let n=document.createElement("canvas");n.width=256,n.height=128;let e=n.getContext("2d"),t=new os(n);t.colorSpace=Qt;let i=new Ll(new mo({map:t,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}));i.scale.set(2.3,1.15,1),i.renderOrder=6,i.visible=!1;let s="";return i.set=(r,a)=>{let o=r+"|"+a;o!==s&&(s=o,e.clearRect(0,0,256,128),Xt(e,String(r),128,70,104,{fill:a?["#ffd0c8","#ff3b30","#8d0a12"]:["#ffffff","#cfd6e4","#6d7688"]}),t.needsUpdate=!0)},i}var ie=n=>document.getElementById(n),Ie=(n,e,t)=>Math.min(t,Math.max(e,n)),ni=n=>(n=Ie(n,0,1),n*n*(3-2*n)),Wn=(n,e,t)=>n+(e-n)*t,Pn=Math.PI,Vf=new URLSearchParams(location.search),Cn=(...n)=>new D(...n),Oc=window.RR_ASSETS||{},iy=n=>{let e=atob(Oc[n]),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t.buffer};try{window.createImageBitmap=void 0}catch{}var zf="ringside-ramp-v1",el=window.RampNative,Xr=10,gi=Xr-1,le={wins:0,champion:!1,credits:0,leader:0,power:0,recruits:0,mute:!1,view:"auto",tag:0,cage:0,royal:0,haptics:!0,volMusic:.8,volCrowd:.8,volSfx:1,volUi:.8,volVoice:1},Wf=[["volMusic","music","Music"],["volCrowd","crowd","Crowd"],["volSfx","sfx","Ring and impacts"],["volVoice","voice","Commentary & announcer"],["volUi","ui","Menu sounds"]];function Ww(){try{let n=JSON.parse(el?el.getItem(zf):localStorage.getItem(zf));if(!n)return;for(let e of Object.keys(le))typeof n[e]==typeof le[e]&&(le[e]=n[e]);le.wins=Ie(Math.floor(le.wins)||0,0,Xr),le.credits=Ie(Math.floor(le.credits)||0,0,999999),le.leader=Ie(Math.floor(le.leader)||0,0,2),le.power=Ie(Math.floor(le.power)||0,0,12),le.recruits=Ie(Math.floor(le.recruits)||0,0,8);for(let e of["tag","cage","royal"])le[e]=Ie(Math.floor(le[e])||0,0,9999);for(let[e]of Wf)le[e]=Number.isFinite(le[e])?Ie(le[e],0,1):.8;["auto","duo","single"].includes(le.view)||(le.view="auto"),le.champion=le.champion&&le.wins===Xr,le.wins===Xr&&!le.champion&&(le.wins=gi)}catch{}}function Ca(){try{let n=JSON.stringify(le);el?el.setItem(zf,n):localStorage.setItem(zf,n)}catch{}}Ww();var yr=[{name:"Crimson Vex",kind:"vex",role:"All-rounder",power:1,agility:1,fin:"CRIMSON DRIVER",song:"Redline Reckoning",wear:"Black and crimson mask, two-tone chevron tights, red lace-up boots"},{name:"Volt Ace",kind:"volt",role:"High flyer",power:.91,agility:1.25,fin:"VOLTAGE DROP",song:"Live Wire",wear:"Metallic turquoise tights with gold lightning, white boots and tape"},{name:"Gold Rush",kind:"gold",role:"Powerhouse",power:1.2,agility:.9,fin:"GOLD STANDARD",song:"Heavy on Gold",wear:"Black trunks with gold scrollwork, gold knee pads and wrist tape"}],Da=[{name:"The Iron King",kind:"king",role:"World Champion",fin:"IRON VERDICT"},{name:"Gutter Jack",kind:"jack",role:"Street brawler",fin:"GUTTER BREAKER"},{name:"Titan Maul",kind:"titan",role:"Super heavyweight",fin:"FAULT LINE SLAM"},{name:"The Phantom",kind:"phantom",role:"Unpredictable",fin:"PHANTOM ECLIPSE"}],kf=n=>n>=gi?Da[0]:Da[1+n%3],n0=n=>n<3?0:n<7?1:2,Bc=()=>Math.min(le.wins,gi),fn=()=>yr[h.who],br=()=>h.type==="career"&&h.challenge>=gi,qc={tag:{name:"TAG TEAM",about:"You and a partner against two bosses. Tag out before you go down; whoever is resting recovers.",pay:150},cage:{name:"STEEL CAGE",about:"One on one with no way out and no faction. Every grapple sends the boss into the steel.",pay:130},royal:{name:"BATTLE ROYAL",about:"Build a faction on the ramp, then throw every rival over the top rope. The boss comes in last.",pay:170}},ka=()=>{let n=h.type;if(n==="career"){let e=Bc();return{c:e,foe:kf(e)}}return{c:Math.min(le.wins,8),foe:Da[1+le[n]%3],foe2:n==="tag"?Da[0]:null}},Pa=()=>h.type==="tag"||h.type==="cage",tl=()=>h.type!=="career",sy=n=>qc[n].pay+Math.min(le.wins,8)*12,ry=n=>tl()?qc[h.type].name:n>=gi?"CHAMPIONSHIP":`MATCH ${n+1} / ${Xr}`,Ff=n=>65+le[n]*45,it=new af({canvas:ie("c"),antialias:!1,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:Vf.has("cap")});it.toneMapping=$l;it.toneMappingExposure=1;it.shadowMap.enabled=!0;it.shadowMap.type=ua;it.autoClear=!1;it.info.autoReset=!1;var Ct=new ho;Ct.fog=new Il(Wo,.0125);var wi=new pn(50,1,.1,220),Ra=new pn(45,1,.1,220),ay=new pn;ay.layers.set(1);var kt=new ha(16773599,900,40,.5,.55,1.6);kt.castShadow=!0;kt.shadow.mapSize.set(1536,1536);kt.shadow.bias=-3e-4;kt.shadow.normalBias=.012;kt.shadow.radius=3;Ct.add(kt,kt.target);var pi=new nr(4892415,2.6),mi=new nr(16726610,2.4),Ia=new nr(14673663,.75);pi.position.set(-6,4,-7);mi.position.set(6,4,-7);Ia.position.set(0,5,9);Ct.add(pi,mi,Ia,new Xl(9413336,2759204,.55));Ct.traverse(n=>{n.isLight&&n.layers.enable(1)});{let n=new ho;n.background=new pe(.012,.016,.03);let e=(i,s,r,a,o,l,c)=>{let u=new bt(new dt(l,c),new Rn({color:new pe(i).multiplyScalar(s),side:rn}));u.position.set(r,a,o),u.lookAt(0,0,0),n.add(u)};for(let i=-2;i<3;i++)e(16773340,9,i*3.2,8,-2,1.5,1),e(16773340,7,i*3.2,8,3,1.5,1);e(3116287,3.2,-9,2,-3,2.2,5),e(16720964,3.2,9,2,-3,2.2,5),e(9417983,1,0,3,10,9,1.6),e(16732256,1.1,0,3,-10,9,3);let t=new Po(it);Ct.environment=t.fromScene(n,.03).texture,Ct.environmentIntensity=.45}var Vn,Nf,Fc=.9,jo=!1,If=new No(new yt({uniforms:{m:{value:null},split:{value:0},t:yn,fl:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D m;uniform float split,t,fl;varying vec2 u;void main(){vec3 c=texture2D(m,u).rgb;vec2 q=u;if(split>.5)q.y=fract(u.y*2.);vec2 d=q-.5;c*=1.-dot(d,d)*.35;c+=fl*vec3(1.,.95,.88);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
gl_FragColor.rgb=mix(vec3(dot(gl_FragColor.rgb,vec3(.3,.59,.11))),gl_FragColor.rgb,1.15);
#include <colorspace_fragment>
}`})),Zt=1,Tn=1,$o=!1;function Xc(){Zt=innerWidth,Tn=innerHeight;let n=Vf.get("view")||le.view;$o=n==="duo"||n!=="single"&&Math.min(Zt,Tn)>=560,document.body.classList.toggle("duo",$o);let e=Math.min(devicePixelRatio||1,2)*Fc;it.setPixelRatio(e),it.setSize(Zt,Tn,!1);let t=Math.round(Zt*e),i=Math.round(Tn*e);Vn?.dispose(),Vn=new Sn(t,i,{type:zn,samples:4}),Nf?.dispose(),Nf=new zo(new de(t/2,i/2),.24,.42,2.1),Nf.setSize(t/1.5,i/1.5)}var jb=["vex","volt","gold","king","redc","steel"],Uf={},qw={vex:2.03,volt:1.98,gold:2.04,king:2.26,jack:1.98,titan:2.35,phantom:2.05},Fi=new Float32Array(Qn),Lf=new Float32Array(Qn),Ei=[],oy=(n,e)=>t=>{let i=t.image,s=Xo(1024,1024,c=>c.drawImage(i,0,0,1024,1024)),r=s.getContext("2d"),a=r.getImageData(0,0,1024,1024),o=a.data;for(let c=0;c<o.length;c+=4){let u=o[c],f=o[c+1],d=o[c+2],p=Math.max(u,f,d),m=Math.min(u,f,d),y=(p-m)/(p||1),g=0;if(n==="volt"?d>u*1.35&&y>.25?g=1:u>200&&f>170&&d<120&&(g=2):u>95&&f>u*.66&&d<f*.62&&y>.5&&(g=1),g){let x=p/(g===2?255:n==="volt"?150:225),v=g===2?e[1]:e[0];o[c]=Math.min(255,v[0]*x),o[c+1]=Math.min(255,v[1]*x),o[c+2]=Math.min(255,v[2]*x)}}r.putImageData(a,0,0);let l=new os(s);return l.colorSpace=Qt,l.flipY=t.flipY,l.wrapS=t.wrapS,l.wrapT=t.wrapT,l.anisotropy=4,l},Vm=(n,e,t)=>({map:oy("volt",n),hair:e,tone:t}),Wm=(n,e,t)=>({map:oy("gold",n),hair:e,tone:t}),Xw=(()=>{let n=Wm([[214,222,235]],16777215,16049884),e=Vm([[116,40,168],[255,120,220]],5913130,15784136),t=Wm([[226,52,60]],16777215,16777215),i=Vm([[30,142,60],[240,250,240]],14200944,16777215),s=Wm([[70,170,240]],16777215,16771548),r=Vm([[214,96,16],[30,30,34]],2759188,14466212);return[e,n,i,t,r,s,e,n,i].map((a,o)=>a)})(),Qo=class{constructor(e){this.kind=e,this.root=mc(Uf[e]),this.parts={},this.root.traverse(t=>{t.isMesh&&(t.frustumCulled=!1,t.layers.enable(1),(this.parts[t.name]??=[]).push(t))}),Ct.add(this.root),this.rig=new vc(this.root),this.cur=new Float32Array(Qn),this.from=new Float32Array(Qn),this.fade=1,this.mode="idle",this.t=se()*2,this.ph=se()*6,this.shot=null,this.shotT=0,this.lod=-1,this.on=!0,this.setLod(0),Ei.push(this)}setLod(e){if(e!==this.lod){this.lod=e;for(let[t,i]of Object.entries(this.parts)){let s=t.match(/_lod(\d)$/),a=(s?+s[1]:0)===e&&!(this.noBelt&&t.startsWith("belt"))&&(this.robed||!t.startsWith("mantle"));for(let o of i)o.visible=a,o.castShadow=a&&!t.startsWith("hair")}}}dispose(){Ct.remove(this.root),Ei.splice(Ei.indexOf(this),1);for(let e of Object.values(this.parts))for(let t of e){t.geometry.dispose(),t.skeleton.dispose();let i=t.material;for(let s of["map","normalMap","roughnessMap","metalnessMap","aoMap"])i[s]?.dispose();i.dispose()}}gear(e,t){this.noBelt=!e,this.robed=!!t;let i=Math.max(0,this.lod);this.lod=-1,this.setLod(i)}show(e){this.on=e,this.root.visible=e,e||(this.shot=null,this.mode="idle",this.fade=1)}variant(e){for(let[t,i]of Object.entries(this.parts))for(let s of i){let r=t.startsWith("hair");s.material=(e.cache??={})[r?"h":"b"]??=(()=>{let a=s.material.clone();return r?a.color.set(e.hair):(a.map=e.map(s.material.map),a.color.set(e.tone||16777215)),a})()}}blend(){this.from.set(this.cur),this.fade=0}set(e){this.mode!==e&&(this.mode=e,this.shot||this.blend(),_t[e]&&!_t[e].loop&&(this.t=0))}play(e,t=1,i=!1){this.shot=_t[e],this.shotT=0,this.rate=t,this.hold=i,this.blend()}stop(){this.shot&&(this.shot=null,this.blend())}update(e,t=0){if(!this.on)return;if(this.t+=e,this.fade=Math.min(1,this.fade+e/.11),this.shot&&(this.shotT+=e*this.rate,this.shotT>=this.shot.dur&&!this.hold&&(this.shot=null,this.blend())),this.shot?this.shot.sample(this.shotT,Fi):this.mode==="run"?(this.ph+=e*t*2.05,zr(this.ph,Fi)):this.mode==="walk"?(this.ph+=e*Math.max(1.2,Math.abs(t))*3,xf(this.ph,Fi,this.guard??1,t<0?-1:1)):_t[this.mode].sample(this.t,Fi),this.lift){_t.title.sample(this.t,Lf);for(let s=12;s<24;s++)Fi[s]=Lf[s];Fi[qe.sx]=Lf[qe.sx],Fi[qe.hx]=Lf[qe.hx],Fi[qe.sy]*=.4}let i=ni(this.fade);for(let s=0;s<Qn;s++)this.cur[s]=this.from[s]+(Fi[s]-this.from[s])*i;this.rig.apply(this.cur)}},i0=20,Bs=12,h={type:"career",who:le.leader,foe:Da[1],boss2:null,phase:"load",challenge:0,choices:0,warnMax:1.05,defeatedBy:"",paused:!1,progress:0,px:0,tx:0,count:3,mult:1,meter:0,bossHP:0,bossMax:0,ringTime:0,clock:0,factionHP:0,ringMax:0,ringStart:0,ringX:0,ringTarget:0,cool:0,warning:0,warningX:0,stun:0,hold:0,entrance:0,slam:0,nextSlam:0,nextJab:0,finT:0,won:!1,finishTime:0,defeated:0,slow:1,shake:0,flash:0,combo:0,lunger:0,credits:0},ms,Zi,ii,Yo,ge=[],Of=[],Ym=[],Fa=[],on,O,Ti,gs=[],xr=[],Gs=[],Ft;var Kw=n=>{if(n===0)return[0,0];let e=Math.ceil((Math.sqrt(8*n+1)-1)/2-1e-4),t=0,i=1,s=n-1;for(;s>=i+1;)s-=i+1,i++;return[(s-i/2)*1.18,i*1.22]},ut=(n,e="")=>{let t=ie("toast");t.textContent=n,t.className=e,t.offsetWidth,t.classList.add("pop")},sl=(n,e)=>{let t=ie("plate");if(!n){t.hidden=!0;return}t.style.setProperty("--c","#"+new pe(pr[e].c).getHexString()),t.querySelector("span").textContent=n,t.hidden=!1,t.classList.remove("in"),t.offsetWidth,t.classList.add("in")},Ai=()=>{try{el?.activateAudio()}catch{}pt.mute(le.mute);for(let[n,e]of Wf)pt.volume(e,le[n]);pt.start(n=>Oc[n]?iy(n):fetch("assets/"+n).then(e=>e.arrayBuffer())),pt.resume(),h.phase==="menu"&&pt.theme("main",ly)},ct=n=>pt.fx(n),Mt=(n,e)=>pt.say(n,e),ly=.62,rl=n=>{if(n>=.3&&le.haptics)try{el?.haptic()}catch{}},ds=700,Pt={p:new Float32Array(ds*3),v:new Float32Array(ds*3),c:new Float32Array(ds*3),l:new Float32Array(ds),s:new Float32Array(ds),i:0,g:new Float32Array(ds)},al=new tn;al.setAttribute("position",new Yt(Pt.p,3));al.setAttribute("col",new Yt(Pt.c,3));al.setAttribute("l",new Yt(Pt.l,1));al.setAttribute("s",new Yt(Pt.s,1));var s0=new Ys(al,new yt({transparent:!0,depthWrite:!1,blending:xn,uniforms:{h:{value:800}},vertexShader:"attribute vec3 col;attribute float l,s;uniform float h;varying vec3 c;varying float a;void main(){c=col;a=clamp(l*2.5,0.,1.);vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=l>0.?min(h*.2,s*h/-v.z):0.;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(c*a*(exp(-d*d*5.)),1.);}"}));s0.frustumCulled=!1;Ct.add(s0);function Mn(n,e,t,i,s=5,r=[3,2.1,1.1],a=.05,o=.55,l=9){for(let c=0;c<i;c++){let u=Pt.i++%ds,f=se()*6.283,d=se()*2-.6,p=s*(.3+se()*.7);Pt.p.set([n,e,t],u*3),Pt.v.set([Math.cos(f)*p*.8,d*p*.8+s*.25,Math.sin(f)*p*.8],u*3),Pt.c.set(r,u*3),Pt.l[u]=o*(.5+se()*.6),Pt.s[u]=a*(.5+se()),Pt.g[u]=l}}function jw(){for(let n=0;n<5;n++){let e=Pt.i++%ds;Pt.p.set([(se()-.5)*9,7+se()*2,(se()-.5)*9],e*3),Pt.v.set([(se()-.5)*2,-1.2-se(),(se()-.5)*2],e*3),Pt.c.set([[1.6,1.1,.2],[1.5,.15,.25],[1.2,1.3,1.5],[.2,.9,1.6]][n%4],e*3),Pt.l[e]=4.5,Pt.s[e]=.075,Pt.g[e]=.15}}function Yw(n){for(let e=0;e<ds;e++)if(!(Pt.l[e]<=0)){Pt.l[e]-=n;for(let t=0;t<3;t++)Pt.p[e*3+t]+=Pt.v[e*3+t]*n;Pt.v[e*3+1]-=Pt.g[e]*n}for(let e of["position","col","l","s"])al.attributes[e].needsUpdate=!0;for(let e of r0)e.k+=n*2.2/e.size,e.visible=e.k<1,e.visible&&(e.scale.setScalar(.4+e.k*3.4*e.size),e.material.uniforms.k.value=e.k);Oi.k+=n*.62,Oi.visible=Oi.k<1,Oi.material.uniforms.k.value=Oi.k}var r0=[0,1,2,3].map(()=>new bt(new dt(2,2).rotateX(-Pn/2),new yt({transparent:!0,depthWrite:!1,blending:xn,uniforms:{k:{value:0},c:{value:new pe(2.4,1.7,1)}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;uniform vec3 c;varying vec2 u;void main(){float d=length(u);gl_FragColor=vec4(c*exp(-pow((d-.85)*9.,2.))*(1.-k),1.);}"}))),Jw=0;for(let n of r0)n.k=1,n.size=1,n.visible=!1,Ct.add(n);function Qi(n,e,t,i=[2.4,1.7,1],s=1){let r=r0[Jw++%4];r.position.set(n,e+.03,t),r.k=0,r.size=s,r.material.uniforms.c.value.setRGB(...i)}var Oi=new bt(new dt(5.6,5.6).rotateX(-Pn/2),new yt({transparent:!0,depthWrite:!1,blending:xn,polygonOffset:!0,polygonOffsetFactor:-3,uniforms:{k:{value:1},c:{value:new pe(3.4,1.2,.25)}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;uniform vec3 c;varying vec2 u;vec2 h(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}void main(){vec2 p=u*4.2;vec2 n=floor(p),f=fract(p);float a=8.,b=8.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 g=vec2(float(i),float(j)),r=g+h(n+g)-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}float e=sqrt(b)-sqrt(a),r=length(u),front=smoothstep(0.,.10,min(1.,k*7.)-r);float l=exp(-e*e*520.)*1.5+exp(-e*7.)*.10;gl_FragColor=vec4(c*l*front*smoothstep(1.,.35,r)*(1.-k)*(1.-k),1.);}"}));Oi.k=1;Oi.visible=!1;Ct.add(Oi);var ps=new bt(new Wi(1.45,1.25,1.7,48,1,!0),new yt({transparent:!0,depthWrite:!1,side:rn,blending:xn,uniforms:{k:{value:0},t:yn,c:{value:new pe}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k,t;uniform vec3 c;varying vec2 u;void main(){float o=0.;for(int i=0;i<3;i++){float f=float(i),y=.5+.36*sin(u.x*6.283+f*2.1+t*2.)*(.5+.25*f)+(f-1.)*.16,d=u.y-y,a=fract(u.x-t*1.6+f*.37);o+=exp(-d*d*2600.)*pow(a,1.6)*1.3+exp(-d*d*160.)*pow(a,2.)*.16;}gl_FragColor=vec4(c*o*k,1.);}"}));ps.visible=!1;ps.frustumCulled=!1;Ct.add(ps);var Uc=new Ss(new dt(1.7,1.7).rotateX(-Pn/2),new yt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float d=dot(u,u);gl_FragColor=vec4(0.,0.,.01,.62*exp(-d*4.2)*smoothstep(1.,.6,d));}"}),48);Uc.frustumCulled=!1;Ct.add(Uc);var Jo=new bt(new dt(3,3).rotateX(-Pn/2),new yt({transparent:!0,depthWrite:!1,blending:xn,polygonOffset:!0,polygonOffsetFactor:-3,uniforms:{t:yn,k:{value:0},c:{value:new pe(2.2,.18,.14)}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,k;uniform vec3 c;varying vec2 u;void main(){float d=length(u);float a=atan(u.y,u.x);float r=exp(-pow((d-.88)*22.,2.))*1.8+exp(-pow((d-k)*20.,2.))*1.4+smoothstep(.9,.3,d)*.22+step(.94,sin(a*24.+t*5.))*step(.70,d)*step(d,.82)*1.1;gl_FragColor=vec4(c*r*(.75+.25*sin(t*24.)),1.);}"}));Jo.visible=!1;Ct.add(Jo);function vn(n=.5){h.shake=Math.max(h.shake,n),ct(n>.8?"big":"hit"),rl(n)}var cy=Xo(1024,576,()=>{}),qf=new os(cy);qf.colorSpace=Qt;qf.anisotropy=8;var Zo={},Kr={},Bf=!1;function Yb(n,e,t,i,s){Bf=!0;let r=Ei.map(y=>y.on),a=[],o=$w(n);a.push(o.root.position.clone(),o.root.rotation.y),o.setLod(0);for(let y of Ei)y.root.visible=y===o;o.root.position.set(0,300,0),o.root.rotation.y=s.yaw||0,o.shot=null,o.fade=1,o.from.fill(0),_t[e].sample(s.t||0,o.cur),o.rig.apply(o.cur);let l=Ct.fog,c=pi.color.clone(),u=mi.color.clone(),f=pi.intensity,d=mi.intensity;Ct.fog=null,pi.color.set(10799359),mi.color.set(16770514),pi.intensity=1.3,mi.intensity=1.2,it.setPixelRatio(1),it.setSize(t,i,!1),it.setRenderTarget(null),it.setClearColor(0,0),it.setViewport(0,0,t,i),it.setScissorTest(!1),it.clear();let p=new pn(24,t/i,.1,30);p.position.set(s.x||0,300+s.y,s.z),p.lookAt(s.lx||0,300+s.ly,0),kt.position.set(2.4,305,4),kt.target.position.set(0,301,0),kt.target.updateMatrixWorld(),kt.intensity=70,it.render(Ct,p);let m=Xo(t,i,y=>y.drawImage(it.domElement,0,0));return Ct.fog=l,pi.color.copy(c),mi.color.copy(u),pi.intensity=f,mi.intensity=d,o.root.position.copy(a[0]),o.root.rotation.y=a[1],Ei.forEach((y,g)=>y.root.visible=r[g]),m}function Zw(n){let e=n==="king"&&!Zo.king;e&&on.gear(!0,!0);let t=qw[n],i=yr.some(s=>s.kind===n);Zo[n]??=Yb(n,i?"flex":"bossIdle",640,660,{x:i?.35:-.3,y:t*.785,z:t*2.12,ly:t*.705}),Kr[n]??=Yb(n,"bossIdle",160,160,{x:.12,y:t*.893,z:t*.9,ly:t*.893}).toDataURL(),e&&on.gear(!1)}function Jm(...n){let e=Ft.crowdMat.visible;Ft.crowdMat.visible=!1,n.forEach(Zw),Ft.crowdMat.visible=e,Bf&&(Bf=!1,Xc())}var $w=n=>O?.kind===n?O:h.boss2?.kind===n?h.boss2:n==="king"?on:Of.find(e=>e.kind===n);function Kc(n="versus",e="",t=""){let i=cy.getContext("2d"),s=1024,r=576,a=i.createLinearGradient(0,0,s,r);a.addColorStop(0,"#2b0410"),a.addColorStop(.5,"#0a0b14"),a.addColorStop(1,"#33230a"),i.globalAlpha=1,i.fillStyle=a,i.fillRect(0,0,s,r),i.save(),i.translate(s/2,r/2);for(let c=0;c<40;c++)i.rotate(Pn/20),i.fillStyle=c%2?"rgba(255,60,80,.10)":"rgba(255,200,90,.08)",i.beginPath(),i.moveTo(0,0),i.lineTo(900,-34),i.lineTo(900,34),i.fill();i.restore();let o=fn(),l=h.foe;if(n==="menu")i.drawImage(Zo[o.kind],s/2-330,0,660,680);else if(n==="versus"){i.drawImage(Zo[o.kind],-70,20,540,560),i.drawImage(Zo[l.kind],540,-6,580,600);let c=i.createLinearGradient(0,r*.55,0,r);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,.88)"),i.fillStyle=c,i.fillRect(0,0,s,r),Xt(i,"VS",s/2,r*.46,190,{fill:Ji}),Xt(i,o.name.toUpperCase(),s*.25,r*.86,78,{fill:Nc,max:430}),Xt(i,l.name.toUpperCase(),s*.75,r*.86,78,{fill:Ji,max:450}),Xt(i,br()?"WORLD CHAMPIONSHIP":ry(h.challenge),s/2,50,58)}else{let c=Zo[n==="win"?o.kind:l.kind];i.drawImage(c,s*.42,-20,620,640),Xt(i,e,s*.3,r*.4,150,{fill:n==="win"?Ji:Nc,max:540}),Xt(i,t,s*.3,r*.66,78,{max:540})}qf.needsUpdate=!0}var Zm,Gc=[];function hy(){for(let n of gs)Ct.remove(n.root),n.l.userData.dispose(),n.r.userData.dispose();for(let n of Gs)Ct.remove(n.root),Wb(n),n.actor?.show(!1);for(let n of Gc)n.visible=!1;gs=[],xr=[],Gs=[]}function Qw(){hy(),{gates:gs,waves:xr,hazards:Gs}=Ob(h.challenge);for(let n of gs)n.root=new hn,n.l=Um(n.left.type,...Hm(n.left),Zm),n.r=Um(n.right.type,...Hm(n.right),Zm),n.l.position.x=-2.12,n.r.position.x=2.12,n.root.add(n.l,n.r),n.root.position.z=Vt-n.z,Ct.add(n.root);for(let n of Gs)Ct.add(Vb(n));for(;Gc.length<2;){let n=Kb();Gc.push(n),Ct.add(n)}for(let n of Fa)n.show(!1)}var eT=.68,uy=.42,tT=1.1,nT=1.25,Jb=null,Gf;async function fy(n){let e=Oc[n+".glb"]?await Gf.parseAsync(iy(n+".glb"),""):await Gf.loadAsync("assets/"+n+".glb"),t=Math.min(8,it.capabilities.getMaxAnisotropy());return e.scene.traverse(i=>{if(i.isMesh){i.receiveShadow=!0;let s=i.material;if(s.name==="hair")s.alphaToCoverage=!0,s.side=Xi,s.envMapIntensity=.6;else{s.envMapIntensity=1;for(let r of["map","normalMap","roughnessMap"])s[r]&&(s[r].anisotropy=t);s.normalScale?.set(1.15,1.15)}}}),e.scene}var iT=async n=>{if(O.kind===n)return;let e=O;if(n==="king")O=on;else{let t=await fy(n);Uf[n]=t,O=new Qo(n),delete Uf[n],n==="phantom"&&(Wr=sT(t))}if(O.show(!1),e.show(!1),e!==on&&e.dispose(),n!=="phantom"&&Wr.length){for(let t of Wr)Ct.remove(t.root),t.mat.dispose();Wr=[]}},Wr=[],sT=n=>[1,2,3].map(e=>{let t=mc(n),i=new yt({transparent:!0,depthWrite:!1,blending:xn,uniforms:{k:{value:0}},vertexShader:`#include <common>
#include <skinning_pars_vertex>
varying float f;void main(){
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#include <skinning_vertex>
vec4 v=modelViewMatrix*vec4(transformed,1.);vec3 n=normalize(normalMatrix*objectNormal);f=1.-abs(dot(n,normalize(v.xyz)));gl_Position=projectionMatrix*v;}`,fragmentShader:"uniform float k;varying float f;void main(){gl_FragColor=vec4(vec3(1.1,.42,2.4)*(.10+pow(f,2.)*1.1)*k,1.);}"});return t.traverse(s=>{s.isMesh&&(s.frustumCulled=!1,s.castShadow=s.receiveShadow=!1,s.visible=s.name==="body_lod1",s.material=i)}),t.visible=!1,Ct.add(t),{root:t,mat:i,rig:new vc(t),i:e}}),zc=[];function Xf(n,e,t){if(Wr.length){if(!n){zc.length=0;for(let i of Wr)i.root.visible=!1;return}zc.push({t:e,cur:t.cur.slice(),p:t.root.position.clone(),y:t.root.rotation.y}),zc.length>90&&zc.shift();for(let i of Wr){let s=zc.findLast(r=>r.t<=e-i.i*.085);i.root.visible=!!s,s&&(i.root.position.copy(s.p),i.root.rotation.y=s.y,i.rig.apply(s.cur),i.mat.uniforms.k.value=.52-i.i*.13)}}}function dy(){h.boss2&&(O===on&&([O,h.boss2]=[h.boss2,O]),h.boss2.show(!1),h.boss2=null)}function Kf(){return Jb??=(async()=>{dy();let n=ka();await iT(n.foe.kind),Jm(yr[le.leader].kind,n.foe.kind),n.foe2&&Jm(n.foe2.kind)})().finally(()=>Jb=null)}var qm=!1;async function a0(n="career"){if(qm)return;qm=!0;let e=h.phase==="finish"&&!h.won&&n===h.type;h.type=n,h.who=le.leader,document.body.classList.add("busy");try{do await Kf();while(O.kind!==ka().foe.kind);await Promise.race([Promise.all([pt.prepare(O.kind),pt.prepare(yr[h.who].kind)]),new Promise(t=>setTimeout(t,2500))]),rT(e)}finally{qm=!1,document.body.classList.remove("busy")}}function py(){let n=ka(),e=h.challenge=n.c;h.foe=n.foe,h.who=le.leader;let t=n0(e),i=n.foe,s=fn(),r=br();ge=[0,1,2].map(a=>Of[(le.leader+a)%3]).concat(Ym),Ft.setVenue(t),Ft.setMatch({hero:s.name.toUpperCase(),boss:i.name.toUpperCase(),title:r}),ie("bossname").textContent=i.name.toUpperCase(),ie("match").innerHTML=tl()?qc[h.type].name.replace(" ","<br>"):r?"TITLE<br>MATCH":`MATCH<br>${e+1} / ${Xr}`,ie("pk").src=Kr[i.kind],ie("pv").src=Kr[s.kind],Kc(h.phase==="menu"?"menu":"versus")}function rT(n){pt.resetComment(),py(),Kc();let e=ka();for(let t of ge)t.show(!1);document.body.classList.remove("cine");for(let t of ge)t.daze=0,t.e0=null,t.toss=null,t.away=t.up=t.out=!1,t.root.scale.setScalar(1);for(let t of Fa)t.ko=!1,t.show(!1);vr=!0,Object.assign(h,{paused:!1,progress:0,px:0,tx:0,count:Pa()?h.type==="tag"?2:1:3+le.recruits,mult:Pa()?2:1,meter:0,choices:0,bossMax:0,bossHP:0,factionHP:0,ringMax:0,earned:0,settled:!1,crowned:!1,koByFin:!1,roared:!1,wound:!1,jabAt:0,ringTime:0,cool:0,warning:0,stun:0,hold:0,entrance:0,slam:0,finT:0,move:null,won:!1,finishTime:0,defeated:0,slow:1,slowT:0,shake:0,flash:0,combo:0,ringX:0,ringTarget:0,pin:null,bf:null,sig:!1,speed:0,sq:0,clean:0,kicked:!1,bossDown:0,groggy:!1,grab:0,atkN:0,warnKind:"slam",spent:!1,jumped:!1,mark:!1,wind:0,winded:!1,dark:0,chant:4,foes:[],queue:0,royal:!1,sent:0,outs:0,benchHP:0,bench2HP:0,bench2Max:0,tagCool:0,nextTag:15,hot:0,tagged:!1,thrown:!1,chairFly:null}),h.bossMax=h.bossHP=Math.round((1080+h.challenge*150+(br()?350:0))*({tag:.75,cage:.95,royal:.85}[h.type]||1)),Qw(),O.ghost=!1,O.show(!0),O.stop(),O.gear(!1),O.mode="bossIdle",O.root.position.set(0,Se,-1.6),O.root.rotation.set(0,0,0),Ti.visible=ii.visible=!1,Zi.root.visible=!1,ps.visible=!1,Oi.k=1,Xf(!1),sl(),e.foe2&&(h.boss2=on,on.gear(!1),on.show(!0),on.stop(),on.root.position.set(2.7,Se,-3.86),on.root.rotation.set(0,0,0),on.mode="apron",h.bench2HP=h.bench2Max=h.bossMax),ge.forEach((t,i)=>{t.stop(),t.show(i<Math.min(h.count,Bs)),t.at=null,t.down=0,t.atk=null,t.mode="run",t.root.rotation.set(0,Pn,0)}),Bn.value=.35,ie("menu").hidden=ie("panel").hidden=ie("paused").hidden=!0,ie("result").hidden=!0,n?xy():aT()}function aT(){h.phase="walkout",document.body.dataset.phase="walkout",ie("hud").hidden=!0,ie("hint").hidden=!0;for(let n of gs)n.root.visible=!1;for(let n of Gs)n.root.visible=!1;h.walk={i:-1,t:0,cast:[]},jf()}function jf(){pt.clearAnnouncer();let n=h.walk;for(let r of n.cast)r.show(!1),r.stop(),r.guard=void 0,r.lift=!1,r.gear(!1);if(ii.visible=Ti.visible=!1,n.art=n.tossed=!1,n.step=0,n.i++,n.t=0,n.pyro=0,vr=!0,n.i>1)return xy();let e=n.i===1,t=e?fn().kind:O.kind;n.kind=t,n.ours=e,n.cast=e?ge.slice(0,h.type==="tag"?2:h.type==="cage"?1:3):[O,...h.boss2?[h.boss2]:[]],n.cast.forEach((r,a)=>{r.show(!0),r.stop(),r.mode="walk",r.guard=0,r.gear(!1,r===on),r===on&&(r.lift=!0,Ti.visible=!0),r.root.position.set(a?a%2?1.25:-1.25:0,0,Us+.9+(a?1:0)),!e&&n.cast.length>1&&r.root.position.set(a?.95:-.95,0,Us+1),e&&n.cast.length===2&&r.root.position.set(a?.95:-.95,0,Us+1),r.root.rotation.set(0,Pn,0)});let i=(e?yr:Da).filter(r=>n.cast.some(a=>a.kind===r.kind)&&(n.cast.length===2||r.kind===t)).map(r=>r.name.toUpperCase());ms.set(t,i.join(" & "),n.cast.length===2?"TAG TEAM":void 0),ie("card").hidden=!1,ie("cname").textContent=i.join(" & "),ie("cname").className=e?"m r":"m g",ie("csub").textContent=n.cast.length===2?"Tag team partners":pr[t].sub.toLowerCase().replace(/^./,r=>r.toUpperCase()),pt.theme(t,.9,{fade:.2});let s=.5;s+=Mt("i_"+t,{delay:s}),Mt(t,{delay:s+.05}),e?(Mt("c_yeah",{gain:.5,delay:1.1}),Mt("c_"+t,{gain:.45,delay:3.6})):Mt("c_boo",{gain:.35,delay:1.6}),Bn.value=e?.85:.55}function Zb(n){let e=ms.hue,t=[e.r*3+.7,e.g*3+.6,e.b*3+.5];for(let i of[-1,1])for(let s=0;s<(n?3:1);s++)Mn(i*(2.6+s*1.5),.2,Us-1.4,n?60:36,n?11:8,t,.075,1,7);ct("pyro"),h.shake=Math.max(h.shake,.5),rl(.5),h.flash=.1}var my={vex:{sp:1.95,cam:[1.55,.72,3.1,1.12,48]},volt:{sp:2.1,cam:[.55,.8,2.9,1.3,50]},gold:{sp:1.7,cam:[-.75,.46,2.9,1.16,60]},jack:{sp:2.05,cam:[-1,1.45,2.7,1.18,50],sway:1},titan:{sp:1.45,cam:[.75,.3,3,1.4,58]},phantom:{sp:1.7,cam:[.1,1.25,3.2,1.12,46],dolly:1.7},king:{sp:1.4,cam:[0,.55,3.7,1.42,54]}};function oT(n,e,t,i,s=1){let r=ms.hue;for(let a=0;a<n;a++){let o=Pt.i++%ds;Pt.p.set([e+(se()-.5)*3.2,t+se()*.5,i+(se()-.5)*1.2],o*3),Pt.v.set([(se()-.5)*1.2,.12+se()*.35,-.5-se()*1.1],o*3),Pt.c.set([(r.r*.8+.1)*.16*s,(r.g*.8+.1)*.16*s,(r.b*.8+.1)*.16*s],o*3),Pt.l[o]=1.3+se()*.9,Pt.s[o]=1.5+se(),Pt.g[o]=-.03}}function lT(n){let e=h.walk,t=e.t+=n,i=my[e.kind],s=Us-3.7;if(h.dark=t<.25?1:Math.max(0,1-(t-.25)/.6)*.75+.22,ms.step(yn.value,ni(t/.55)),t<1.5||e.kind==="phantom"&&t<4.5)for(e.haze=(e.haze||0)+n*(t<1.5?26:12);e.haze>1;)e.haze--,oT(1,0,.05,Us-(t<1.5?.8:3.2));!e.art&&t>1.4&&(e.art=!0,ms.art(e.kind)),e.pyro===0&&t>.75&&(e.pyro=1,Zb(!0)),e.cast.forEach((r,a)=>{let o=r.root.position,l=t>.8&&o.z>s+(a&&e.cast.length>2?1.5:0);if(l?(o.z-=n*i.sp,r.set("walk")):t<=.8?r.set("idle"):(r.set(r.kind===e.kind||e.cast.length===2?pr[r.kind].pose:a%2?"victory":"flex"),e.pyro===1&&!a&&(e.pyro=2,Zb(!1),e.kind==="titan"&&(vn(.9),Qi(o.x,0,o.z,Pc.titan.c)),Bn.value=1,Mt(e.ours?"c_yeah":"c_ooh",{gain:.45}))),r.update(n,l?i.sp:0),e.kind==="titan"&&l&&!a){let c=Math.floor(r.ph/Pn);c!==e.step&&(e.step=c,h.shake=Math.max(h.shake,.42),ct("hit"))}}),on.lift&&on.on&&gy(on),O.on&&O.kind==="jack"&&e.cast.includes(O)&&(O.mode!=="swagger"?nl(O):e.tossed||(e.tossed=!0,nl(O),ol(),h.chairFly.v.set(2.2,1.6,.5)),Cy(n)),t>5.6&&jf()}function gy(n){let e=n.rig.B.hand_l.p,t=n.rig.B.hand_r.p;Ti.position.copy(e).add(t).multiplyScalar(.5).applyAxisAngle(Cn(0,1,0),n.root.rotation.y).add(n.root.position),Ti.rotation.set(-.1,n.root.rotation.y,0,"YXZ")}function xy(){pt.resetComment(),ie("card").hidden=!0,h.walk=null,Ti.visible=ii.visible=!1;for(let n of[O,on])n.lift=!1,n.gear(!1);pt.prepare("main"),h.dark=0,ms.step(yn.value,.35),kt.color.set(16773599),pi.color.set(4892415),mi.color.set(16726610);for(let n of gs)n.root.visible=!0;O.show(!0),O.stop(),O.guard=void 0,O.mode="bossIdle",O.root.position.set(0,Se,h.type==="royal"?-3.86:-1.6),O.root.rotation.set(0,0,0),h.boss2&&(on.show(!0),on.root.position.set(2.7,Se,-3.86),on.root.rotation.set(0,0,0),on.set("apron")),ge.forEach((n,e)=>{n.stop(),n.guard=void 0,n.show(e<Math.min(h.count,Bs)),n.at=null,n.mode="run",n.root.rotation.set(0,Pn,0)}),vr=!0,ie("hud").hidden=!1,Bn.value=.4,pt.theme(fn().kind,.6),Pa()?(h.progress=qo,ge.forEach((n,e)=>n.at=[e?.9:0,9.5+e]),by()):(h.phase="ramp",document.body.dataset.phase="ramp",ie("hint").hidden=!1,ut(ry(h.challenge),"gold"),ct("bell"),pt.comment("start",{reply:"start_reply"}))}function by(){h.phase="entrance",h.entrance=0,ge.forEach((e,t)=>{t>=h.count?(e.stop(),e.show(!1)):e.shot&&e.stop()}),document.body.dataset.phase="entrance",ut(tl()?qc[h.type].name:"ENTER THE RING","red"),ct("bell"),Bn.value=.7;let n=br()?"title":tl()?h.type:"";n&&Mt(n,{delay:.35}),h.type==="cage"&&(Zi.root.visible=!0)}var Hc=(n,e)=>e!==n.flip?n.left:n.right;function cT(n){n.done=!0,h.choices++,ie("hint").hidden=!0;let e=h.px<0,t=Hc(n,e),i=t===n.left;n.pick=i?n.l:n.r,n.other=i?n.r:n.l;let s=e?-2.12:2.12,r=Bb(t);if(t.type==="recruit"){let a=h.count;h.count=Math.min(i0,h.count+t.v);for(let o=a;o<Math.min(h.count,Bs);o++){let l=ge[o];l.show(!0),l.mode="run",l.at=[s+(se()-.5)*1.5,Vt-n.z+.4+se()]}ut(h.count>a?"+"+(h.count-a)+" RECRUITS":"FACTION FULL","cyan"),il("squad")}else if(t.type==="lose"){let a=yy(t.v);ut(a?"TRAP! \u2212"+a:"TRAP!","red")}else h.mult=Ie(h.mult*t.v,.5,4),ut((r?"":"TRAP! ")+h.mult.toFixed(1)+"X POWER",r?"gold":"red"),il("power");Mn(s,1.3,Vt-n.z,60,6,r?t.type==="recruit"?[.4,2.2,3.4]:[3.2,1.9,.4]:[3.6,.4,.3],.06,.7,3),h.flash=.1,r?h.meter=Ie(h.meter+8,0,100):vn(.6),ct(r?t.type==="recruit"?"gate":"power":"warn"),rl(.3),pt.comment(r?t.type==="recruit"?"recruit":"power":"trap")}function yy(n){let e=Math.min(n,h.count-1);return h.count-=e,e&&il("squad"),e}function hT(n){if(n.done=!0,ie("hint").hidden=!0,Ko(n,h.px,yn.value)&&!(n.kind==="spear"&&!n.actor)){h.clean=0;let e=yy(1+(h.count>=8)+(h.count>=14)+Math.floor(h.challenge/4));Xb(n,h.px),h.hold=Math.max(h.hold,.28),vn(1),ct(n.kind==="fire"?"pyro":n.kind==="spear"?"slap":"cage"),Mn(h.px,1.1,Vt-n.z+.3,50,6,n.kind==="fire"?[3.4,1.2,.2]:[2.6,2.4,2.2]),ge[0].play("hit",1.2),ut(e?"OUCH! \u2212"+e:"OUCH!","red")}else if(h.meter=Ie(h.meter+6,0,100),ct("whoosh"),++h.clean%4===0){let e=h.count;h.count=Math.min(i0,h.count+2);for(let t=e;t<Math.min(h.count,Bs);t++){let i=ge[t];i.show(!0),i.mode="run",i.at=[h.px+(se()-.5)*2,Vt-h.progress+3]}ut(h.count>e?"CLEAN RUN! +"+(h.count-e):"CLEAN RUN!","gold"),il("squad")}}function uT(n){for(let t of Gs){let i=t.z-h.progress;if(qb(t,i,yn.value,n),h.challenge<2&&!t.said&&!t.done&&i<17&&(t.said=!0,ut(Ub[t.kind],"red")),t.kind!=="spear")continue;if(!t.actor&&!t.done&&i<24){let a=Fa.find(o=>!o.on);a&&(a.show(!0),a.stop(),a.ko=!1,a.mode="run",t.actor=a,t.x=t.lane*mr)}let s=t.actor;if(!s||t.gone)continue;if(i<-6){t.gone=!0,s.show(!1);continue}!t.done&&i>7?t.x+=Ie(h.px-t.x,-n*4.2,n*4.2):t.set||(t.set=!0,ct("warn")),s.root.scale.setScalar(Ie((24.4-i)/1.2,.05,1)),s.root.position.set(t.x,0,Vt-t.z-i*.62),s.root.rotation.y=0,s.set("run"),s.update(n,8.5);let r=t.root.children[0];r&&(r.position.x=t.x,r.visible=t.set&&!t.done)}let e=Gs.some(t=>{let i=t.z-h.progress;return i>-1.4&&i<4.5});h.sq+=((e?1:0)-h.sq)*Math.min(1,n*9)}var fT=()=>h.count*h.mult*(1+le.power*.1)*fn().power,vy=n=>Math.max(0,Math.ceil((n.n-fT()*eT)*(.55+h.challenge*.02))),_y=()=>{let n=xr.find(e=>!e.done);return n&&h.speed>0&&(n.z-1.5-h.progress)/h.speed<1.5?n:null},My=n=>(n.z-1.5-h.progress)/h.speed;function dT(){let n=_y();return!n||n.charge||h.hold>0?!1:(n.charge=My(n)<uy?1:-1,n.charge>0?(ut("PERFECT CHARGE!","cyan"),ct("counter"),pt.comment("charge",{priority:2}),h.meter=Ie(h.meter+12,0,100),h.shake=Math.max(h.shake,.5)):(ut("TOO EARLY!","red"),ct("whoosh")),il("act"),rl(.4),n.charge>0)}function pT(n){n.done=!0,n.t=0,h.hold=.95;let e=vy(n);n.charge>0&&(e=Math.floor(e*.3)),n.slam&&(e=0),e=Math.min(e,Math.ceil(h.count*.5),n.i<2?h.count-1:h.count),h.count=Math.max(0,h.count-e),h.meter=Ie(h.meter+12,0,100),h.defeated+=n.n;let t=["clothesline","dropkick","uppercut","cross"];ge.filter(i=>i.on).slice(0,5).forEach((i,s)=>{i.play(t[(s+n.i)%4],s===0?1.05:.95+se()*.2)}),n.loss=e}function Yf(n,e){if(!["ramp","ring"].includes(h.phase))return;h.won=n;let t=br(),i=tl();h.repeat=le.champion,h.earned=i?n?sy(h.type):15:n?85+h.challenge*12+(t?220:0):12+h.defeated*2,le.credits+=h.earned,n&&(i?le[h.type]++:t?(le.champion=!0,le.wins=Xr):le.wins=Math.min(gi,le.wins+1)),Ca(),ie("hint").hidden=!0,h.phase="finish",pt.comment(n?t&&!i?"title":"win":"loss",{priority:5,reply:n&&!t?"win_reply":null}),h.finishTime=0,h.warning=0,h.pin=null,h.royal=!1,h.bossDown=0,O.ghost=!1,ol(),document.body.classList.remove("cine"),document.body.dataset.phase="finish",Bn.value=1;for(let s of ge)s.atk=null;if(n)h.finishTime=e?2:2.75,ct("bell");else{ut(h.count<=0?"FACTION WIPED OUT":"YOU LOSE");for(let s of ge)s.on&&!s.toss&&s.play("knockdown",1,!0);for(let s of h.foes)s.a.set("victory");Mt("c_boo",{gain:.6}),pt.theme(O.kind,.7),(h.type!=="royal"||O.root.position.z>-3)&&O.set("victory")}}function jc(){if(h.phase!=="ring"||h.paused||h.cool>0||h.finT||h.pin||h.bossDown>0&&!h.royal)return!1;Ai(),h.cool=.42/fn().agility;let n=["jab","cross","uppercut","dropkick","clothesline"][(h.combo+1)%5];if(h.royal){let e=ed(0);return!e||Math.abs(e.a.root.position.x-ge[0].root.position.x)>2.4?!1:(h.combo++,Vc(ge[0],n,!0,e,1.15),!0)}return O.ghost?!1:Math.abs(h.ringX-O.root.position.x)>2.9?(ut("MOVE CLOSER"),!1):(h.combo++,Vc(ge[h.lunger=0],n,!0),!0)}var $i=n=>Math.atan2(Math.sin(n),Math.cos(n)),o0=()=>(4.4+(Pa()?9:h.count)*.55)*h.mult*(1+le.power*.1)*fn().power,l0=.42,Sy=.35;function Jf(n=h.warnKind){let e=h.ringX,t=h.warningX;return n==="chair"?e*Math.sign(t)>-.35:n==="quake"?Math.abs(e)<2.15:Math.abs(e-t)<1.3}var c0=()=>h.bossDown>0&&!h.groggy&&!h.kicked&&h.bossHP<=h.bossMax*Sy;function h0(){if(h.phase==="ramp"){let n=_y(),e=!!n&&!n.charge;return["CHARGE",e,e&&My(n)<uy]}return h.pin?["HOLD!",!0,!0]:h.royal?Py()?["THROW OUT",!0,!0]:["SHOVE",h.grab<=0,!1]:h.groggy?["THROW OUT",!0,!0]:h.bossDown>0?c0()?["PIN!",!0,!0]:["GRAPPLE",!1,!1]:h.warning>0?O.ghost?["WAIT...",!1,!1]:[h.warnKind==="quake"?"JUMP":"COUNTER",!h.spent,!h.spent&&h.warning<l0&&Jf()]:["GRAPPLE",h.grab<=0&&h.slam<=0&&!(h.wind>0),!1]}function u0(){if(h.phase==="ramp"&&!h.paused)return dT();if(h.phase!=="ring"||h.paused||h.finT)return!1;if(h.pin)return h.pin.hold=Math.min(1,h.pin.hold+.14),il("act"),rl(.3),!0;if(h.royal){let n=Py();if(n)return v0(n,ge[0]),!0;if(h.grab>0)return!1;let e=ed(0);return e?(h.grab=2.6,ge[0].atk=null,Vc(ge[0],"clothesline",!0,e,2.6),!0):!1}return h.groggy?(h.groggy=!1,h.bossDown=0,wy("over")):h.bossDown>0?c0()?vT():!1:h.warning>0?mT():gT()}function mT(){if(O.ghost||h.spent)return!1;if(h.warning>l0)return h.spent=!0,ut("TOO SOON"),!1;if(!Jf())return!1;let n=ge[0],e=O.root.position;if(h.warnKind==="quake")return h.jumped=!0,h.spent=!0,n.atk=null,n.play("hop",.95),ct("whoosh"),!0;let t=h.warnKind==="chair";h.warning=0,h.wound=!1,h.spent=!0,h.slam=0,n.atk=null,n.down=0;let i=e.x-n.root.position.x,s=e.z-n.root.position.z,r=Math.hypot(i,s)||1,a=1.25;r>a&&(n.root.position.x+=i*(1-a/r),n.root.position.z+=s*(1-a/r)),n.root.rotation.y=Math.atan2(i,s),n.play("counter",1.15),ct("counter"),t&&(ct("chair"),zT(i/r,s/r)),pt.comment("counter",{priority:2}),Mt("c_ooh",{gain:.6}),ut("COUNTER!","cyan"),h.slowT=.45,h.camHold=!0,h.side=Math.abs(i)>.15?Math.sign(i):n.root.position.x>0?-1:1,h.flash=.12,h.meter=Ie(h.meter+22,0,100),vn(1),Mn(e.x-i/r*.3,Se+1.7,e.z-s/r*.3,60,8,[.5,2.4,3.2]);let o=o0()*2.4;return h.bossHP=Math.max(0,h.bossHP-o),O.play("knockdown",1,!0),h.nextSlam=h.ringTime+3.6,h.nextJab=h.ringTime+3,h.bossHP<=0?d0():f0(1.9),!0}function gT(){return h.grab>0||h.wind>0||h.slam>0||O.ghost||h.tagging>0?!1:Math.abs(h.ringX-O.root.position.x)>2.4?(ut("MOVE CLOSER"),!1):wy(h.type==="cage"?"cage":fn().kind)}function wy(n){let e=_m[n],t=ge[0],i=t.root.position,s=O.root.position;h.move=e,h.finT=1e-4,h.finHit=!1,h.grab=6.5,h.jabAt=0,h.warning=0,h.wound=!1,t.atk=null,t.down=0,t.stop(),O.stop();for(let r of ge)r.atk=null;return h.from={a:i.clone(),b:s.clone(),ya:t.root.rotation.y,yb:O.root.rotation.y},di.side=Math.abs(s.x)>.4?Math.sign(s.x):se()>.5?1:-1,di.wall=di.side*ki,di.x=Ie(s.x,-1.7,1.7),di.z=Ie(s.z+1.2,.35,1.5),h.side=n==="cage"||n==="over"?-di.side:di.x>0?-1:1,h.camHold=!0,ct("slap"),!0}function xT(n,e){let t=n===_m.cage;if(h.shake=1,t&&(ct("cage"),Zi.shake=1.4,Ft.ropes.value=1.4),n.over){vn(1),ut("OVER THE TOP!","gold"),Mt("c_yeah",{gain:.8});return}vn(1),Qi(e.x,Se,e.z),Mn(e.x,Se+(t?1.3:.2),e.z,60,7),t||Ft.dent.value.set(e.x,e.z,.24,.2),ut(n.name,"gold"),Mt("c_ooh",{gain:.5}),h.meter=Ie(h.meter+14,0,100),h.bossHP=Math.max(0,h.bossHP-o0()*(t?4.2:3.2)*(h.hot>0?1.5:1))}function bT(n,e){let t=O.root.position,i={};if(h.finT=0,h.move=null,n.att(n.dur,e.cur,di),e.cur[qe.pyaw]-=n.spin||0,e.mode="idle",e.shot=null,e.blend(),n.over){O.play("down",1,!0),O.fade=1,h.outs++,Yf(!0,!0);return}n.vic(n.dur,O.cur,i,di),O.cur[qe.ppitch]=$i(O.cur[qe.ppitch]),O.root.rotation.y=$i(O.root.rotation.y+O.cur[qe.pyaw]),O.cur[qe.pyaw]=0,O.cur[qe.py]=.115,t.y=Se,t.x=Ie(t.x,-2.7,2.7),t.z=Ie(t.z,-2.6,2.6),O.play("down",1,!0),h.ringX=Ie(e.root.position.x,-2.7,2.7),h.nextSlam=Math.max(h.nextSlam,h.ringTime+2.6),h.nextJab=h.ringTime+2.4,f0(1.5)}function f0(n){if(h.kicked=!1,h.warning=0,h.wound=!1,h.jabAt=0,h.jumped=!1,h.bossHP<=0)return d0();h.bossDown=n,c0()&&ut("PIN HIM?","cyan")}function d0(){h.kicked=!1,h.warning=0,h.wound=!1,h.jabAt=0,h.slam=0,ol(),h.bossHP=0,vn(1);let n=O.root.position;h.type==="royal"?(h.groggy=!0,h.bossDown=6,O.stop(),O.set("stagger"),ut("THROW HIM OUT!","gold")):(h.bossDown=5,O.shot!==_t.down&&O.shot!==_t.knockdown&&O.play("knockdown",1,!0),Qi(n.x,Se,n.z),ut("PIN HIM!","gold")),Mt("c_yeah",{gain:.5})}function yT(){h.bossDown=0,h.kicked=!1,h.groggy=!1,h.stun=1,h.bossHP<=0&&(h.bossHP=Math.round(h.bossMax*.14),ut("HE'S UP!","red"));let n=O.root.position;h.type!=="royal"&&O.play("getup",.95),h.nextSlam=Math.max(Math.min(h.nextSlam,h.ringTime+1.5),h.ringTime+1.2),h.nextJab=Math.max(h.nextJab,h.ringTime+1.1)}var Df=[.78,-.95],Xm=[.62,1.34,2.06];function vT(){pt.comment("pin",{priority:3});let n=ge[0],e=h.bossHP/h.bossMax/Sy,t=O.kind==="king"&&h.type==="career"&&!h.winded;n.atk=null,n.down=0,n.stop(),h.pin={t:0,hold:1,drain:e>0?.3+e*1:0,saved:t},h.bossDown=9,O.shot!==_t.down&&O.play("down",1,!0);for(let i of ge)i!==n&&(i.atk=null);return!0}function _T(n){let e=h.pin,t=ge[0],i=O.root.position,s=O.root.rotation.y,r=Math.cos(s),a=Math.sin(s),o=e.t,l=t.root.position,c=1-Math.exp(-n*11);e.t+=n,l.x+=(i.x+r*Df[0]+a*Df[1]-l.x)*c,l.z+=(i.z-a*Df[0]+r*Df[1]-l.z)*c,l.y=Se,t.root.rotation.y+=$i(s-Pn/2-t.root.rotation.y)*c,t.set(e.t<.16?"walk":"pin"),t.update(n,2),o>.3&&(e.hold=Math.max(0,e.hold-e.drain*n)),Bn.value=Math.min(1,.6+e.t*.2),Xm.forEach((f,d)=>{o<f&&e.t>=f&&!(d===2&&e.saved)&&(ut(["1","2","3!"][d],"count"),Mt(["one","two","three"][d],{gain:.9}),Mt(["c_one","c_two","c_three"][d],{gain:.8}),vn(.5),Ft.dent.value.set(i.x+.8,i.z+.3,.06,.05))});let u=ge[0].on;if(t.on=!1,Qf(n),t.on=u,e.t>=Xm[2]&&!e.saved)return h.koByFin=!0,Yf(!0);(e.hold<=0||e.saved&&e.t>=Xm[2]-.12)&&MT()}function MT(){let n=ge[0],e=h.pin.saved;h.pin=null,h.kicked=!0,O.play("kickout",1),O.hold=!0,n.stop(),n.play("thrownOff",1),n.root.position.x=Ie(n.root.position.x,-2.7,2.7),h.ringX=h.ringTarget=n.root.position.x,ut("KICK OUT!","red"),pt.comment("kickout",{priority:3}),vn(.7),Mt("c_ooh",{gain:.8}),h.bossDown=.55,e&&(h.bossHP=Math.max(h.bossHP,1))}function p0(){if(h.type!=="tag"||h.phase!=="ring"||h.paused||h.finT||h.pin||h.tagCool>0||h.benchHP<=0||ge[0].down>0)return!1;let n=h.factionHP<h.ringMax*.4;return Ty(),h.meter=Ie(h.meter+8,0,100),n?(h.hot=5,ut("HOT TAG!","gold"),Mt("c_yeah",{gain:.7})):ut("TAG!","cyan"),Mt("tagin"),!0}function Ty(){[ge[0],ge[1]]=[ge[1],ge[0]],[h.factionHP,h.benchHP]=[h.benchHP,h.factionHP],h.who=yr.findIndex(t=>t.kind===ge[0].kind),ie("pv").src=Kr[fn().kind];let[n,e]=ge;n.atk=e.atk=null,n.down=e.down=0,n.stop(),e.stop(),n.play("hop",1.1),ct("slap"),h.tagCool=2.5,h.ringX=Ie(n.root.position.x,-2.7,2.7)}function ST(){[O,h.boss2]=[h.boss2,O],[h.bossHP,h.bench2HP]=[h.bench2HP,h.bossHP],[h.bossMax,h.bench2Max]=[h.bench2Max,h.bossMax],h.tagged=!0,h.tagging=.9,h.nextTag=h.ringTime+17,h.boss2.stop(),O.stop(),O.play("hop",1),ct("slap"),h.foe=Da.find(n=>n.kind===O.kind),ie("bossname").textContent=h.foe.name.toUpperCase(),ie("pk").src=Kr[O.kind],ut(h.foe.name.toUpperCase()+" IN!","red"),h.nextSlam=h.ringTime+2.6,h.nextJab=h.ringTime+2}var wT={jab:.17,cross:.24,uppercut:.28,dropkick:.46,clothesline:.28},TT={jab:1,cross:1.05,uppercut:.85,dropkick:1.45,clothesline:.95};function Vc(n,e,t,i,s=1){!n||!n.on||n.down>0||!t&&n.daze>0||n.atk&&!(t&&n.atk.hit&&n.atk.t>n.atk.ht+.14)||(n.play(e,t?1.5:1.1),n.atk={mv:e,foe:i,k:s,t:0,hit:!1,player:t,from:n.root.position.clone(),dur:_t[e].dur/(t?1.5:1.1),ht:wT[e]/(t?1.5:1.1)})}function Zf(){if(h.paused||h.meter<100)return!1;if(h.phase==="ramp"){let e=xr.find(t=>!t.done&&t.z-h.progress<13);if(h.meter=0,e)e.z=h.progress+1.6,e.slam=!0,ut("FACTION SLAM!","gold");else{let t=h.count;h.count=Math.min(i0,h.count+3);for(let i=t;i<Math.min(h.count,Bs);i++){let s=ge[i];s.show(!0),s.mode="run",s.at=[h.px+(se()-.5)*2,Vt-h.progress+3]}ut("FACTION BOOST!","cyan")}return!0}if(h.phase!=="ring"||h.finT||h.pin||h.wind>0||h.groggy||O.ghost)return!1;if(h.royal)return FT();h.meter=0,h.finT=1e-4,h.move=null,h.bossDown=0,h.jabAt=0,ol(),h.warning=0,h.warnMove=0,O.stop(),O.down=0;for(let e of ge)e.atk=null,e.stop(),e.down=0;let n=ge[0];return n.root.rotation.set(0,Pn,0),di.x=Ie(O.root.position.x,-.4,.4),n.root.position.set(di.x,Se,di.z),h.finHit=!1,Bn.value=1,document.body.classList.add("cine"),sl(fn().fin,fn().kind),ct("warn"),pt.comment("finisher",{priority:3}),!0}function $f(n){if(h.phase!=="ring")return;if(h.factionHP=Math.max(0,h.factionHP-n),h.type==="tag"){if(h.factionHP>0)return;if(h.benchHP>0){Ty(),ut("PARTNER IN!","cyan"),Mt("tagin"),h.lastOne=!0;return}}let e=Math.max(0,Math.ceil(h.factionHP/h.ringMax*h.ringStart));e<h.count&&h.type!=="tag"&&(h.count=e),h.factionHP<=0&&(h.count=0,Yf(!1))}function AT(n,e,t,i,s){h.bossDown>0||h.wind>0||(h.bossHP=Math.max(0,h.bossHP-n*(h.hot>0?1.5:1)),Mn(e,t,i,s?26:12,s?6:4),h.bossHP<=0&&!h.finT&&d0())}var $m=[2.75,3.86],Ay=[[0,1.75],[-1.35,2.05],[1.35,2.05],[-2.5,2.6],[2.5,2.6]],m0=[[-3.1,5],[3.1,5],[-1.9,5.6],[1.9,5.6],[-4.9,3],[4.9,2.6],[0,6.1]];function Ui(n,e,t,i){let s=O.root.position,r=n-s.x,a=e-s.z,o=Math.hypot(r,a),l=o>.02?Math.min(1,t*i/o):0;s.x+=r*l,s.z+=a*l,O.spd=o*l/Math.max(i,.001)}function g0(n){if(h.paused)return;h.slowT=Math.max(0,h.slowT-n),h.slow+=((h.finT?Na().slow.find(s=>h.finT>s[0]&&h.finT<s[1])?.[2]??1:h.slowT>0?.3:1)-h.slow)*Math.min(1,n*14);let e=n*h.slow;h.clock+=e,yn.value+=e,h.cool=Math.max(0,h.cool-e),h.stun=Math.max(0,h.stun-e),h.shake=Math.max(0,h.shake-n*2.2),h.flash=Math.max(0,h.flash-n*1.6),h.slam=Math.max(0,h.slam-e),Yw(e),Ft.beams(yn.value),Ft.ropes.value*=Math.exp(-e*4),Ft.dent.value.z*=Math.exp(-e*7),Ft.dent.value.w*=Math.exp(-e*5),pt.crowd(Bn.value),Zi&&Zi.step(e,h.clock);let t=O.root.position;for(let s of gs)s.done&&(s.k+=e*2.2,s.pick.userData.u.k.value=Ie(s.k,0,1.2),s.other.userData.u.off.value=Ie(s.k*1.4,0,1),s.root.position.y=-3.3*ni((s.k-.12)/.75),s.root.visible=s.k<1);if(h.phase==="menu"){if(h.turn){let s=ge[0];h.turn.held||(h.turn.y+=e*.7),s.root.rotation.y=h.turn.y}ge.forEach((s,r)=>s.update(e)),O.update(e);return}if(h.phase==="walkout")return lT(e);h.dark=Math.max(0,h.dark-e*2.4);{let s=h.phase==="ring"&&!h.bf&&(h.finT&&h.move&&!(h.move.over&&h.finT>1)||h.slowT>0||h.bossDown>.5&&h.camHold);s||(h.camHold=!1),h.camK=(h.camK||0)+((s?1:0)-(h.camK||0))*(1-Math.exp(-n*(s?9:4)))}h.grab=Math.max(0,h.grab-e),h.tagCool=Math.max(0,h.tagCool-e),h.hot=Math.max(0,h.hot-e),Cy(e),h.boss2&&(h.boss2.set("apron"),h.boss2.update(e));let i=0;if(h.phase==="ramp"){if(h.px+=(Ie(h.tx,-2.85,2.85)-h.px)*Math.min(1,e*11),h.hold>0)h.hold-=e;else{let r=h.progress;i=h.speed=7.6+h.progress/qo*2+h.challenge*.13,h.progress=Math.min(qo,r+e*i);for(let a of gs)!a.done&&r<a.z&&h.progress>=a.z&&cT(a);for(let a of Gs)!a.done&&h.progress>=a.z-.3&&hT(a);for(let a of xr)!a.done&&h.progress>=a.z-1.5&&pT(a);h.progress>=qo-1&&by()}uT(e);for(let r of gs){let a=r.z-h.progress;!r.shuffle||r.done||a>40||(r.next-=e,a>8.5&&r.next<=0&&(r.next=.95,r.flip=!r.flip,a<26&&ct("whoosh")),r.x+=((r.flip?-1:1)-r.x)*Math.min(1,e*13),r.l.position.x=-2.12*r.x,r.r.position.x=2.12*r.x,r.l.position.z=.25*(1-r.x*r.x))}Gc.forEach((r,a)=>{let o=xr.filter(l=>!l.done&&l.z-h.progress<18)[a];if(r.visible=!!o&&!!o.members[0],o&&r.visible){let l=o.members[0].root.position;r.position.set(Ie(l.x+1.35,-2.6,2.6),3.05,l.z),r.set(o.n,vy(o)>0)}}),h.type==="royal"?(O.mode="apron",O.spd=0):(O.mode="walk",O.guard=.25,Ui(Math.sin(h.clock*.55)*2.2,-1.2+Math.sin(h.clock*1.1)*.5,1.7,e),O.root.rotation.y=Math.cos(h.clock*.55)*1),ge.forEach((r,a)=>{if(!r.on)return;if(a>=Math.min(h.count,Bs)){r.shot||(r.play("knockdown",1,!0),r.gone=0),r.gone=(r.gone||0)+e,r.gone>1.4&&(r.show(!1),r.gone=0),r.update(e);return}let[o,l]=Kw(a),c=Ie(h.px+o*(1-.62*h.sq),-3.95,3.95),u=Vt-h.progress+l;r.at||(r.at=[c,u]);let f=1-Math.exp(-e*(a?7:14)),d=r.at[0];r.at[0]+=(c-d)*f,r.at[1]+=(u-r.at[1])*(1-Math.exp(-e*9)),r.at[1]-=i*e*Math.exp(-e*9)*.88,r.root.position.set(r.at[0],0,r.at[1]),r.root.rotation.y=Pn-Ie((r.at[0]-d)/Math.max(e,.001)*.07,-.5,.5),r.set(h.hold>0?"idle":"run"),r.update(e,i)});let s=0;for(let r of xr){let a=r.z-h.progress;if(a>18||r.done&&r.t>1.8)continue;r.done&&(r.t+=e);let o=Math.min(r.n,5);for(let l=0;l<o;l++){if(!r.members[l]){let d=Fa.find(p=>!p.on);if(!d)break;d.show(!0),d.stop(),d.mode="run",r.members[l]=d}let c=r.members[l],u=Math.floor(l/3),f=Ie(1-a/22,0,1);if(r.done){let d=.26+l*.1;if(!c.ko&&r.t>d){c.ko=!0,c.play("knockdown",1+se()*.2,!0);let p=c.root.position;Mn(p.x,1.45,p.z+.35,16,5),c.vx=(se()-.5)*3.2,c.vz=-4.2-se()*2,vn(l?.35:.75)}if(c.ko){let p=Math.exp(-r.t*2.6);c.root.position.x=Ie(c.root.position.x+c.vx*p*e,-3.9,3.9),c.root.position.z+=c.vz*p*e*1.6}else c.set("idle");c.update(e)}else{let d=Ie(h.px,-2.4,2.4)*f;c.root.scale.setScalar(Ie((18.4-a)/1.2,.05,1)),c.root.position.set(Ie(d+(l%3-1)*1.35+(u?.5:0),-3.9,3.9),0,Vt-r.z+1.1-Math.max(0,a)*.62-u*1.25-1),c.root.rotation.y=0,c.set("run"),c.update(e,5.5)}}if(r.done&&r.t>.95&&!r.said&&(r.said=!0,ut(r.loss?"FACTION \u2212"+r.loss:"RIVALS CLEARED",r.loss?"":"gold"),h.count<=0&&Yf(!1)),r.t>1.75)for(let l of r.members)l&&(l.ko=!1,l.show(!1))}}else if(h.phase==="entrance"){h.entrance+=e;let s=h.entrance;if(Zi.root.visible){let r=Zi.root.position.y;Zi.root.position.y=Se+Wn(9,0,ni((s-.1)/1.5)),r>Se+.02&&Zi.root.position.y<=Se+.02&&(ct("cage"),Zi.shake=1,h.shake=.7)}for(let r of xr)for(let a of r.members)a?.on&&(a.ko=!1,a.show(!1));for(let r of Gs)r.root.visible=!1,r.actor?.show(!1);for(let r of Gc)r.visible=!1;if(ge.forEach((r,a)=>{if(!r.on)return;let o=a<5,[l,c]=h.type==="tag"&&a===1?$m:o?Ay[a]:m0[(a-5)%7],u=a*.13,f=ni((s-u)/1.35);r.e0??=r.at?[...r.at]:[0,6];let d=Wn(r.e0[0],l,ni(f*1.3)),p=Wn(r.e0[1],c,f),m=ki+.45,y=0;o&&(y=p<m?Se:p<m+.9?Se*ni((m+.9-p)/.9):0);let g=o?Math.max(0,1-Math.abs(p-ki)/1)*.95:0;r.root.position.set(d,y+g*(1-(1-Math.abs(p-ki))*0),p),r.root.rotation.y=Pn,r.set(f<.97?"run":"idle"),r.update(e,f<.97?6:0)}),h.type!=="royal"&&(O.mode="bossIdle",Ui(0,-1.7,2.5,e),O.root.rotation.y*=.9,s>.5&&!h.roared&&(h.roared=!0,O.play("roar",.95))),s>2.5){h.phase="ring",document.body.dataset.phase="ring",h.ringTime=0,h.nextSlam=2.8,h.grab=2.5,h.wound=!1,pt.theme("main",.34,{fade:1.4,rise:1.4}),h.jabAt=0,h.nextJab=1.5,h.ringX=h.ringTarget=0,h.ringStart=h.count,h.ringMax=h.factionHP=h.type==="cage"?150:h.type==="tag"?105:100+h.count*5,h.type==="tag"&&(h.benchHP=h.ringMax),h.type==="royal"&&(h.royal=!0,h.queue=h.rivals=8+Math.floor(h.challenge/3)),ut("FIGHT!","gold"),ct("bell"),pt.comment("ring",{priority:2,reply:"ring_reply"}),h.roared=!1;for(let r of ge)r.e0=null}}else h.phase==="ring"&&!h.finT&&NT(e);h.phase==="ring"&&BT(e),h.bf?LT(e):h.finT?HT(e):h.phase==="finish"&&WT(e),h.finT||O.update(e,O.spd)}function Qf(n){ge.forEach((e,t)=>{if(e.daze>0&&!h.finT&&(e.daze-=n),!e.on||h.bf?.v===e)return;let i=t<5;if(t>=Math.min(h.count,Bs)){e.out||(e.out=!0,e.atk=null,e.play("knockdown",1,!0),h.type==="royal"&&i&&(e.toss=Iy(e))),e.toss&&y0(e,n),e.update(n);return}e.out=!1;let s=e.root.position,[r,a]=i?Ay[t]:m0[(t-5)%7],o=i?Ie(h.ringX*(t?.8:1)+r*(1-Math.abs(h.ringX)*.1),-3,3):r,l=a;if(h.type==="tag"&&t===1){let g=1-Math.exp(-n*5);s.x+=($m[0]-s.x)*g,s.z+=($m[1]-s.z)*g,s.y=Se,e.root.rotation.y=Pn,e.set(h.benchHP>0?"apron":"stagger"),e.update(n);return}if(h.pin&&i&&t===0)return;let c=h.royal&&i?ed(t):null;if(c){let g=c.a.root.position,x=t%2?1:-1;o=t?Ie(g.x+x*(t>2?1:.4),-3,3):h.ringX,l=Ie(g.z+1.05,t?.15:.6,2.5)}else t===0&&O.root.position.z>1&&!O.ghost&&h.bossDown>0&&(l=.45);if(i&&h.finT&&!Na().quick){s.set(...[[-4.9,0,5.3],[4.9,0,5.3],[-5.4,0,3.6],[5.4,0,3.6]][t-1]),s.y=an,e.stop(),e.down=0,e.root.rotation.y=Math.atan2(-s.x,-s.z),e.set(h.bf?"idle":"victory"),e.update(n),e.away=!0;return}if(e.away&&(e.away=!1,s.set(r*1.5,Se,2.8)),e.down>0){e.down-=n,e.down<=1.05&&!e.up&&(e.up=!0,e.play("getup")),e.down<=0&&(e.up=!1),e.update(n);return}if(e.atk){let g=e.atk,x=g.foe?g.foe.a:O,v=x.root.position;g.t+=n;let A=v.x-g.from.x,_=v.z-g.from.z,R=Math.hypot(A,_)||1,T=TT[g.mv]+.15,b=v.x-A/R*T,S=v.z-_/R*T,F=g.t<g.ht?ni(g.t/g.ht):1-ni((g.t-g.ht-.1)/(g.dur-g.ht-.1));if(s.x=Wn(g.from.x,b,F),s.z=Wn(g.from.z,S,F),e.root.rotation.y=Math.atan2(A,_),!g.hit&&g.t>=g.ht){g.hit=!0;let C=(g.player?o0()*tT:(1.6+h.count*.3)*h.mult*(1+le.power*.08)*nT)*g.k;h.meter=Ie(h.meter+(g.player?5:1.5),0,100),g.foe?UT(g.foe,C,g,A/R,_/R):h.bossDown>0||h.wind>0||O.ghost||((h.warning<=0&&h.slam<=0&&!O.shot||O.shot===_t.hit||O.shot===_t.hitGut)&&O.play(g.mv==="jab"||g.mv==="dropkick"?"hitGut":"hit"),v.x+=A/R*.12,v.z=Math.max(-2.7,v.z+_/R*.16),AT(C,v.x-A/R*.35,Se+(g.mv==="dropkick"?1.35:1.8),v.z-_/R*.35,g.player)),vn(g.player?.38:.16)}g.t>=g.dur&&(e.atk=null),e.update(n);return}let u=1-Math.exp(-n*(t?6:10)),f=(o-s.x)*u,d=(l-s.z)*u;s.x+=f,s.z+=d,s.y=i?Se:Math.abs(s.x)<4.1&&s.z>5?0:an;let p=Math.hypot(f,d)/Math.max(n,.001),m=(c?c.a:O).root.position,y=Math.atan2(m.x-s.x,m.z-s.z);e.root.rotation.y+=$i(y-e.root.rotation.y)*Math.min(1,n*14),e.set(i?p>.7?"walk":"idle":Bn.value>.8||t%2?"victory":"idle"),e.guard=1,e.update(n,p)})}function Km(n,e,t=1.9){for(let[i,s]of ge.entries())s.on&&i<(h.type==="tag"?1:3)&&i<h.count&&Math.abs(s.root.position.x-n)<e&&(s.atk=null,s.play("knockdown",1,!0),s.down=t,s.up=!1)}var x0={slam:{w:1.05,d:18,say:"DODGE!"},chair:{w:1.35,d:21,say:"CHAIR!"},quake:{w:1.35,d:17,say:"RING SHAKER!"},vanish:{w:1.95,d:20,say:"VANISHED!"}},ET={jack:"chair",titan:"quake",phantom:"vanish"};function RT(){let n=h.sig=h.atkN++%2===1,e=n&&ET[O.kind]||"slam",t=x0[e],i=h.winded?.86:1;h.warnKind=e,h.warning=h.warnMax=(t.w-h.challenge*.03)*i,h.spent=h.jumped=h.wound=!1,h.mark=e!=="vanish",h.warningX=e==="chair"?h.ringX<0?-1.4:1.4:e==="quake"?0:h.ringX,ut(t.say,"red"),ct("warn")}function Hf(n,e){Mn(n,Se+1.1,e,90,3.2,[1,.35,2.2],.16,.8,-1),Mn(n,Se+.5,e,50,2.4,[.35,.12,.8],.22,1,-.6)}function CT(n,e){let t=O.root.position,i=h.warnKind,s=h.warning,r=h.warnMax-s,a=!h.wound;if(h.wound=!0,i==="slam")a&&O.play("windup",1,!0),s<.3?Ui(h.warningX*.9,.45,11,n):Ui(t.x,-2.2,1.5,n),e();else if(i==="chair"){a&&O.play("chairWind",.95/h.warnMax,!0),r>.18&&nl(O);let o=Math.sign(h.warningX);s<.36?Ui(o*.95,.3,9,n):Ui(o*.3,-1.5,2.2,n),O.root.rotation.y+=$i(Math.atan2(o*1,2.4)-O.root.rotation.y)*Math.min(1,n*8)}else if(i==="quake"){a&&O.play("quakeUp",1.05/h.warnMax,!0),r<.5&&Ui(0,-.35,3.2,n),O.root.rotation.y*=.9;let o=h.warnMax*.27;t.y=Se+(s<o?4*.95*(1-s/o)*(s/o):0)}else{a&&(O.play("fold",1.1,!0),h.dark=0);let o=r>.45&&s>.7;r>.3&&s>.7&&(h.dark=Math.min(.75,h.dark+n*5)),o&&!O.ghost&&(O.ghost=!0,Hf(t.x,t.z),ct("vanish"),Mt("c_ooh",{gain:.4})),!o&&O.ghost&&(O.ghost=!1,h.mark=!0,h.warningX=Ie(h.ringX,-2.6,2.6),t.set(h.warningX,Se,3),O.root.rotation.y=Pn,Hf(t.x,t.z),ct("appear"),ut("BEHIND YOU!","red"),O.play("windup",1.25,!0)),!O.ghost&&s<.25&&Ui(h.warningX,2.55,6,n)}}function PT(){let n=h.warnKind,e=h.warningX,t=Jf(n)&&!(n==="quake"&&h.jumped),i=O.root.position;if(h.wound=!1,h.slam=.8,h.mark=!1,i.y=Se,t&&h.sig&&ge[0].on&&ge[0].down<=0)return Ey(n);if(n==="slam"||n==="vanish")O.play("slam"),Qi(e,Se,1.75,[3,.8,.4]),Mn(e,Se+.1,1.75,40,7,[2.6,1.3,.8]),Ft.dent.value.set(e,1.75,.2,.16),Ft.ropes.value=1,vn(1);else if(n==="chair")O.play("chairSwing"),ct("whoosh"),t?(ct("chair"),vn(1)):vn(.3),Mn(Math.sign(e)*1.2,Se+1.4,1.3,t?50:10,6,[2.4,2.4,2.8]);else{O.play("quakeLand"),Qi(i.x,Se,i.z,[3,1.3,.4]);for(let s=0;s<8;s++){let r=s*.785;Mn(i.x+Math.cos(r)*1.5,Se+.1,i.z+Math.sin(r)*1.5,10,5,[2.2,1.4,.8])}Ft.dent.value.set(i.x,i.z,.34,.42),Ft.ropes.value=2.2,vn(1.5)}t?(pt.comment("big_hit",{priority:2}),ut({slam:"BOSS SLAM!",chair:"CHAIR SHOT!",quake:"RING SHAKER!",vanish:"BLINDSIDED!"}[n]),n==="quake"?Km(0,2.3):n==="chair"?Km(e,1.9):Km(e,1.7),Mt("c_ooh",{gain:.6}),$f(x0[n].d+h.challenge*1.4)):(h.meter=Ie(h.meter+(h.jumped?24:18),0,100),ut(h.jumped?"JUMPED IT!":"DODGED!","cyan"),pt.comment("dodge")),h.nextSlam=h.ringTime+(2.9-h.challenge*.09)*(h.winded?.75:1)}var Wc={x:0,z:0,yaw:0,s:1},IT=()=>(2.9-h.challenge*.09)*(h.winded?.75:1);function Ey(n){pt.comment("boss_finisher",{priority:3});let e=Tb[O.kind],t=O,i=ge[0],s=t.root.position,r=i.root.position,a=n==="vanish";h.bf={F:e,a:t,v:i,k:n,d:x0[n].d+h.challenge*1.4,c:Pc[t.kind].c},h.move=e,h.finT=1e-4,h.finHit=!1,h.jabAt=0,h.camHold=!1;for(let l of ge)l.atk=null;i.stop(),t.stop(),t.ghost=!1,Object.assign(Wc,{x:Ie(a||n==="slam"?r.x:s.x,-1.35,1.35),z:a?2.45:Ie(s.z,-.35,.2),yaw:a?Pn:0,s:(n==="chair"?Math.sign(h.warningX):r.x>0?-1:1)||1}),h.from={a:s.clone(),b:r.clone(),ya:t.root.rotation.y,yb:i.root.rotation.y},document.body.classList.add("cine"),sl(e.name,t.kind);let o=new pe(pr[t.kind].c);pi.color.copy(o),mi.color.copy(o),Kc("fin",e.name.split(" ").slice(0,-1).join(" "),e.name.split(" ").at(-1)),Bn.value=1,n==="quake"?(Qi(s.x,Se,s.z,h.bf.c),h.shake=1.2,ct("big"),Ft.dent.value.set(s.x,s.z,.3,.36),Ft.ropes.value=1.8):ct("whoosh"),Mt("c_ooh",{gain:.5})}function LT(n){let e=h.bf,{F:t,a:i,v:s,c:r}=e,a=h.finT,o=h.finT+=n,l=i.root.position,c=s.root.position;if(ym(t,i.rig,s.rig,o,Fi,Wc,Se),i.cur.set(Fi),o<.18){let f=ni(o/.18),d=h.from;l.lerpVectors(d.a,Cn().copy(l),f),c.lerpVectors(d.b,Cn().copy(c),f)}Ly(n,s),t.drop&&(o<t.drop?nl(i):a<t.drop&&(nl(i),ol(),h.chairFly.v.set(Wc.s*-1.6,1.8,-1.2)));let u=t.swirl&&o>t.swirl[0]&&o<t.swirl[1]+.25;if(ps.visible=!!u,u&&(a<=t.swirl[0]&&ct("swirl"),ps.position.set(l.x,Se+1.15,l.z),ps.material.uniforms.c.value.setRGB(...r),ps.material.uniforms.k.value=ni((o-t.swirl[0])/.25)*(1-ni((o-t.swirl[1])/.25))),Xf(i.kind==="phantom"&&o<t.hit+.3,o,i),i.kind==="phantom"&&o<t.hit&&se()<.5&&Mn(l.x+(se()-.5)*1.6,Se+.3,l.z+(se()-.5)*1.6,1,.8,[.55,.2,1.2],.3,.9,-.8),i.kind==="jack"&&a<.1&&o>=.1&&ct("whoosh"),!h.finHit&&o>=t.hit){h.finHit=!0;let f=i.kind==="titan"?l.x:c.x,d=i.kind==="titan"?l.z:c.z;vn(1.5),ct("finisher"),h.flash=.08,Qi(f,Se,d,r),Qi(f,Se,d,r.map(p=>p*.55),1.6),Pc[i.kind].crack&&(Oi.k=0,Oi.position.set(f,Se+.025,d),Oi.material.uniforms.c.value.setRGB(3,.85,.12)),Mn(f,Se+.15,d,90,8,r,.06,.8),Ft.dent.value.set(f,d,.3,.28),Ft.ropes.value=1.8,Mt("c_ooh",{gain:.7}),i.kind==="jack"&&Mt("c_boo",{gain:.4,delay:.7});for(let p of ge)p!==s&&(p.daze=e.k==="quake"?2.3:1.9);$f(e.d)}o>=t.dur&&DT()}function DT(){let{F:n,a:e,v:t,k:i}=h.bf,s=e.root.position,r=t.root.position,a={};if(h.finT=0,h.move=h.bf=null,ps.visible=!1,Xf(!1),sl(),document.body.classList.remove("cine"),pi.color.set(4892415),mi.color.set(16726610),h.phase==="ring"&&Kc(),e.root.rotation.y=$i(e.root.rotation.y+e.cur[qe.pyaw]),e.cur[qe.pyaw]=0,s.y=Se,s.x=Ie(s.x,-2.6,2.6),e.mode="bossIdle",e.shot=null,e.blend(),n.vic(n.dur,t.cur,a,Wc),t.cur[qe.ppitch]=$i(t.cur[qe.ppitch]),t.root.rotation.y=$i(t.root.rotation.y+t.cur[qe.pyaw]),t.cur[qe.pyaw]=0,t.cur[qe.py]=.115,r.set(Ie(r.x,-2.7,2.7),Se,Ie(r.z,-2.6,2.6)),h.phase!=="ring"){t.play("down",1,!0),t.fade=1,e.set("victory");return}t===ge[0]?(t.play("down",1,!0),t.fade=1,t.down=1.35,t.up=!1,h.ringX=Ie(r.x,-2.7,2.7)):t.stop(),h.slam=i==="vanish"?.3:.15,h.nextSlam=h.ringTime+IT()+.6,h.nextJab=Math.max(h.nextJab,h.ringTime+1.3)}function NT(n){let e=O.root.position;h.ringTime+=n,Bn.value+=((h.warning>0?.75:.45)-Bn.value)*n*2,h.ringX+=(Ie(h.ringTarget,-2.7,2.7)-h.ringX)*Math.min(1,n*8);let t=()=>{let s=Math.atan2(h.ringX-e.x,1.75-e.z);O.root.rotation.y+=$i(s-O.root.rotation.y)*Math.min(1,n*7)};if(O.spd=0,h.type==="tag"&&(h.benchHP=h.benchHP>0?Math.min(h.ringMax,h.benchHP+n*2.4):0,h.bench2HP>0&&(h.bench2HP=Math.min(h.bench2Max*.85,h.bench2HP+n*h.bench2Max*.007))),h.pin)return _T(n);if(h.royal)return OT(n);let i=e.z>1;if(h.bossDown>0)h.bossDown-=n,i&&!h.groggy&&(e.z+=(1.75-e.z)*Math.min(1,n*6)),h.groggy&&(O.set("stagger"),Ui(e.x*.98,-.4,1,n),t()),h.bossDown<=0&&yT();else if(h.wind>0){let s=n/1.7;h.wind-=n,O.root.rotation.y*=.94,h.bossHP=Math.min(h.bossMax,h.bossHP+h.bossMax*.24*s),se()<.6&&Mn(e.x+(se()-.5)*.8,Se+se()*1.8,e.z,3,2.4,[3,1.7,.3],.07,.6,-3),h.wind<=0&&(h.nextSlam=h.ringTime+.9)}else if(O.kind==="king"&&h.type==="career"&&!h.winded&&h.stun<=0&&h.warning<=0&&h.slam<=0&&h.bossHP<=h.bossMax*.32){h.winded=!0,h.wind=1.75,O.play("roar",.9),ut("SECOND WIND!","gold"),Mt("wind",{delay:.2}),Mt("c_boo",{gain:.4,delay:.8}),ct("pyro"),Qi(e.x,Se,e.z,[3,2,.5]),h.shake=.8;for(let s of ge)s.on&&s.atk&&(s.atk=null)}else if(h.stun>0)O.mode="stagger",O.shot!==_t.getup&&Ui(Ie(e.x,-2.6,2.6),Math.min(e.z,.2),1.6,n),t();else if(h.warning>0)h.warning-=n,h.warning<=0?PT():CT(n,t);else if(h.slam>0)O.mode="bossIdle",ii.visible&&!h.chairFly&&(O.shot===_t.chairSwing&&nl(O),h.slam<.35&&ol()),e.z>1&&h.slam<.12&&(Hf(e.x,e.z),e.set(Ie(e.x*.4,-1.5,1.5),Se,-1.1),Hf(e.x,e.z),ct("vanish"),O.stop());else if(h.tagging>0){if(h.tagging-=n,Ui(.6,-1.2,5.5,n),O.root.rotation.y*=.9,O.mode="walk",h.boss2){let s=h.boss2.root.position,r=1-Math.exp(-n*6);s.x+=(2.7-s.x)*r,s.z+=(-3.86-s.z)*r,s.y=Se,h.boss2.root.rotation.y*=.8}}else e.z>1&&(e.z-=n*3),Ui(Ie(h.ringX+Math.sin(h.ringTime*1.3)*.9,-2.6,2.6),-.55+Math.sin(h.ringTime*.9)*.45,(1.45+h.challenge*.07)*(h.winded?1.25:1),n),t(),O.mode=O.spd>.5?"walk":"bossIdle",O.guard=.9,h.boss2&&h.bench2HP>0&&!O.shot&&(h.ringTime>h.nextTag||!h.tagged&&h.bossHP<h.bossMax*.5)?ST():h.ringTime>=h.nextSlam&&!O.shot?RT():h.ringTime>=h.nextJab&&!O.shot&&Math.abs(h.ringX-e.x)<2.4&&(h.nextJab=h.ringTime+(2.2-h.challenge*.05)*(h.winded?.75:1),O.play("bossPunch",1.05),h.jabAt=.33);if(h.boss2&&!(h.tagging>0)){let s=h.boss2.root.position,r=1-Math.exp(-n*6);s.x+=(2.7-s.x)*r,s.z+=(-3.86-s.z)*r,s.y=Se}if(h.jabAt>0&&(h.jabAt-=n,e.z=Math.min(.7,e.z+n*3.2),h.jabAt<=0)){let s=ge[!Pa()&&h.count>1&&se()>.5?1+(se()>.5&&h.count>2?1:0):0];s.on&&!s.atk&&s.down<=0&&(s.play("hit"),Mn(s.root.position.x,Se+1.7,s.root.position.z-.3,10,4)),$f((2.2+h.challenge*.3)*(Pa()?1.5:1)),vn(.35)}if(h.phase==="ring"){if(!Pa()&&h.stun<=0&&h.warning<=0&&h.slam<=0&&h.bossDown<=0&&!(h.wind>0)&&Math.floor(h.ringTime/.8)>Math.floor((h.ringTime-n)/.8)){h.auto=(h.auto||0)+1;let s=Math.min(h.count,5);if(s>1){let r=ge[1+h.auto%(Math.min(s,5)-1)];Vc(r,["cross","dropkick","clothesline","jab","uppercut"][h.auto%5],!1)}}Qf(n)}}var Ry=new mn,$b=new Yn;function nl(n){let e=n.root,t=n.rig.B.hand_r,i=n.rig.B.hand_l;ii.visible=!0,h.chairFly=null;let s=Cn().copy(i.p).sub(t.p);ii.quaternion.setFromUnitVectors(Cn(0,1,0),Cn().copy(t.p).sub(n.rig.B.lowerarm_r.p).normalize().add(Cn(0,.35,.25)).normalize()).premultiply(Ry.setFromAxisAngle(Cn(0,1,0),e.rotation.y)),ii.position.copy(t.p).applyAxisAngle(Cn(0,1,0),e.rotation.y).add(e.position)}function zT(n,e){ii.visible=!0,h.chairFly={v:Cn(n*3.4+1.2,4.6,e*3.4),w:Cn(9,4,6),t:0}}function ol(){ii?.visible&&!h.chairFly&&(h.chairFly={v:Cn(0,.6,-.6),w:Cn(4,1,2),t:0})}function Cy(n){let e=h.chairFly;if(!e||!ii.visible)return;e.t+=n;let t=ii.position,i=Math.abs(t.x)<4&&Math.abs(t.z)<4?Se:h.walk?0:an;t.y>i+.05||e.v.y>0?(e.v.y-=9.8*n,t.addScaledVector(e.v,n),ii.quaternion.multiply(Ry.setFromEuler($b.set(e.w.x*n,e.w.y*n,e.w.z*n)))):(e.down||(e.down=!0,e.t>.25&&ct("chair"),ii.quaternion.setFromEuler($b.set(-Pn/2,0,e.w.z))),t.y=i+.05),e.t>1.8&&(ii.visible=!1,h.chairFly=null)}var b0=()=>h.foes.filter(n=>n.st==="fight"||n.st==="groggy");function ed(n){let e=b0();if(!e.length)return null;if(n)return e[(n-1)%e.length];let t=h.ringX;return e.reduce((i,s)=>Math.abs(s.a.root.position.x-t)-(s.st==="groggy"?.6:0)<Math.abs(i.a.root.position.x-t)-(i.st==="groggy"?.6:0)?s:i)}function Py(){let n=ge[0].root.position;return h.foes.filter(e=>e.st==="groggy"&&Math.hypot(e.a.root.position.x-n.x,e.a.root.position.z-n.z)<2.3).sort((e,t)=>e.a.root.position.distanceTo(n)-t.a.root.position.distanceTo(n))[0]}function kT(){let n=Fa.find(i=>!i.on);if(!n)return;n.show(!0),n.stop(),n.ko=!1,n.toss=null,n.root.scale.setScalar(1);let e=h.sent++%2?1:-1,t=78+h.challenge*11;n.root.position.set(e*(1.2+se()),an,-5.4),n.root.rotation.y=0,h.foes.push({a:n,s:e,hp:t,max:t,st:"in",t:0,cd:.9+se()*1.4,off:(se()-.5)*1.2}),h.queue--}var Iy=(n,e)=>({t:0,x:n.root.position.x,z:n.root.position.z,s:e||Math.sign(n.root.position.x)||1});function y0(n,e){let t=n.toss,i=n.root.position;t.t+=e;let s=Math.min(1,t.t/.85);i.x=Wn(t.x,t.s*(4.95+Math.abs(t.z)*.1),s),i.z=Wn(t.z,Ie(t.z,-2.4,2),s),i.y=Wn(Se,an,s*s)+4*1.35*s*(1-s),n.root.rotation.y+=e*(s<1?7*t.s:0),s>=1&&!t.hit&&(t.hit=!0,vn(.5),Mn(i.x,an+.1,i.z,14,4)),t.t>2.2&&n.show(!1)}function v0(n,e){if(n.st="out",n.t=0,n.a.play("knockdown",1.1,!0),n.a.toss=Iy(n.a),h.outs++,h.defeated++,Ft.ropes.value=1.4,ct("whoosh"),vn(.6),e){e.atk=null,e.play("clothesline",1.3);let i=e.root.position,s=n.a.root.position;e.root.rotation.y=Math.atan2(s.x-i.x,s.z-i.z)}h.meter=Ie(h.meter+(e===ge[0]?14:5),0,100);let t=h.queue+h.foes.filter(i=>i.st!=="out").length;ut(t?"ELIMINATED! "+t+" LEFT":"RING CLEARED!","gold"),(e===ge[0]||!t)&&Mt("out"),Mt("c_ooh",{gain:.35})}function FT(){let n=ge[0].root.position,e=b0().sort((t,i)=>t.a.root.position.distanceTo(n)-i.a.root.position.distanceTo(n)).slice(0,3);return e.length?(h.meter=0,ge[0].atk=null,ge[0].play("clothesline",1),e.forEach(t=>v0(t,null)),ut("CLEAR THE RING!","red"),vn(1.4),h.flash=.12,h.slowT=.4,Qi(n.x,Se,n.z),Mt("c_awesome",{gain:.6}),!0):!1}function UT(n,e,t,i,s){if(n.st!=="fight"&&n.st!=="groggy")return;let r=n.a.root.position;n.hp-=e,Mn(r.x-i*.3,Se+1.6,r.z-s*.3,t.player?18:8,5),r.x=Ie(r.x+i*.14,-3,3),r.z=Ie(r.z+s*.14,-3,2.4),n.st==="fight"&&(n.a.play(t.mv==="jab"?"hitGut":"hit"),n.cd=Math.max(n.cd,.45),n.hp<=0&&(n.st="groggy",n.t=0,n.a.stop(),n.a.set("stagger")))}function OT(n){O.set("apron"),O.root.position.set(0,Se,-3.86),O.root.rotation.y=0,O.spd=0,Bn.value=Math.max(Bn.value,.6),h.queue>0&&h.foes.filter(t=>t.st!=="out").length<4&&h.ringTime>(h.foeAt||0)&&(h.foeAt=h.ringTime+.7,kT());for(let t of h.foes){let i=t.a,s=i.root.position;t.t+=n;let r=0;if(t.st==="in"){let a=Math.min(1,t.t/1);s.z=Wn(-5.4,-2.3,a),s.y=Wn(an,Se,ni(a*2))+Math.sin(Pn*Ie((a-.25)/.6,0,1))*.95,i.set("run"),r=4,a>=1&&(s.y=Se,t.st="fight")}else if(t.st==="fight"){let a=Math.min(h.count,5),o=ge[0],l=1e9;for(let p=0;p<a;p++){let m=ge[p];if(!m.on||m.out)continue;let y=m.root.position.distanceTo(s)+(p?.5:0);y<l&&(l=y,o=m)}let c=o.root.position,u=c.x+t.off-s.x,f=c.z-1-s.z,d=Math.hypot(u,f);if(!i.shot&&d>.15){let p=Math.min(d,1.7*n);s.x+=u/d*p,s.z+=f/d*p,r=1.7}for(let p of h.foes)if(p!==t&&(p.st==="fight"||p.st==="groggy")){let m=p.a.root.position,y=s.x-m.x,g=s.z-m.z,x=Math.hypot(y,g)||.01;x<.85&&(s.x+=y/x*n*1.6,s.z+=g/x*n*1)}if(s.x=Ie(s.x,-3,3),s.z=Ie(s.z,-3,2),i.root.rotation.y+=$i(Math.atan2(c.x-s.x,c.z-s.z)-i.root.rotation.y)*Math.min(1,n*9),t.cd-=n,t.hitAt>0){if(t.hitAt-=n,t.hitAt<=0&&c.distanceTo(s)<1.75&&o.down<=0&&(o.atk||o.play("hit"),Mn(c.x,Se+1.6,c.z-.2,8,4),vn(.2),$f((o===ge[0]?2.1:1.4)+h.challenge*.2),h.phase!=="ring"))return}else t.cd<=0&&c.distanceTo(s)<1.6&&!i.shot&&(t.cd=1.7+se()*1.5,t.hitAt=.26,i.play(["cross","clothesline","uppercut"][Math.floor(se()*3)],1));i.guard=.8,i.set(r?"walk":"idle")}else t.st==="groggy"?(i.set("stagger"),t.t>4.2&&(t.st="fight",t.hp=t.max*.4)):y0(i,n);i.update(n,r)}for(let t of h.foes)t.st==="out"&&!t.a.on&&(t.gone=!0);h.foes=h.foes.filter(t=>!t.gone);let e=Math.min(h.count,5);for(let t=1;t<e;t++){let i=ge[t],s=ed(t);if(!s||!i.on||i.down>0||(i.cd=(i.cd??se())-n,i.cd>0||i.atk||i.shot))continue;let r=i.root.position.distanceTo(s.a.root.position)<1.6;s.st==="groggy"?s.t>2&&r&&(v0(s,i),i.cd=1.4):r&&(Vc(i,["cross","clothesline","jab","uppercut"][Math.floor(se()*4)],!1,s),i.cd=1.3+se()*.8)}h.queue<=0&&!h.foes.some(t=>t.st!=="out")&&(h.royal=!1,O.play("hop",1),h.tagging=.8,h.grab=3,h.nextSlam=h.ringTime+1.8,h.nextJab=h.ringTime+1.2,ut(h.foe.name.toUpperCase()+" ENTERS!","red"),Mt(O.kind,{delay:.3}),Mt("c_boo",{gain:.5,delay:.6}),ct("bell")),Qf(n)}function BT(n){if(!h.royal)for(let e of h.foes)e.a.on&&(e.a.toss&&y0(e.a,n),e.a.update(n));if(!(h.finT&&!h.move||h.bf)&&(h.chant-=n,h.chant<=0)){h.chant=8+se()*5;let e=h.factionHP<h.ringMax*.4;Mt("c_"+fn().kind,{gain:e?.6:.42}),se()<.35&&Mt("c_"+fn().kind,{gain:.4,delay:2})}}var di={x:0,z:.75,side:1,wall:ki},GT=()=>bm[fn().kind],Na=()=>h.move||GT();function HT(n){let e=ge[0],t=Na(),i=t.quick,s=h.finT;h.finT+=n;let r=h.finT;if(ym(t,e.rig,O.rig,r,Fi,di,Se),i&&r<.24){let o=ni(r/.24),l=h.from;e.root.position.lerpVectors(l.a,Cn().copy(e.root.position),o),O.root.position.lerpVectors(l.b,Cn().copy(O.root.position),o),e.root.rotation.y=Pn+$i(l.ya-Pn)*(1-o),O.root.rotation.y=$i(l.yb)*(1-o)}for(let[o,l,c]of t.marks)if(s<o&&r>=o){let u=O.root.position;vn(l),Mn(u.x,Se+c,u.z+.3,22,5)}e.cur.set(Fi);let a=O.root.position;if(VT(n),!h.finHit&&r>=t.hit){if(h.finHit=!0,i)return xT(t,a);let o=Pc[fn().kind].c;vn(1.6),ct("finisher"),pt.comment("finisher_hit",{priority:4}),h.flash=.14,Mt("c_ooh",{gain:.7}),Mt("c_awesome",{gain:.6,delay:1.4}),Qi(a.x,Se,a.z,o),fn().kind==="gold"&&Qi(a.x,Se,a.z,o.map(l=>l*.45),1.7),Mn(a.x,Se+.15,a.z,80,9,[2.6,2.3,2],.05,.7),Mn(a.x,Se+.3,a.z,fn().kind==="vex"?90:45,7,o,.09,.7,5),Ft.dent.value.set(a.x,a.z,.3,.3),Ft.ropes.value=1.6,h.bossHP=Math.max(0,h.bossHP-h.bossMax*.16-20)}if(t===bm.volt&&r>3.42&&r<t.hit){let o=Math.cos(e.root.rotation.y),l=Math.sin(e.root.rotation.y);for(let c of["hand_l","hand_r","foot_l","foot_r"]){let u=e.rig.B[c].p;for(let f=0;f<2;f++){let d=Pt.i++%ds;Pt.p.set([e.root.position.x+u.x*o+u.z*l+(se()-.5)*.08,e.root.position.y+u.y+(se()-.5)*.08,e.root.position.z-u.x*l+u.z*o+(se()-.5)*.08],d*3),Pt.v.set([0,.1,0],d*3),Pt.c.set([.07,.42,.7],d*3),Pt.l[d]=.34+se()*.16,Pt.s[d]=.055+se()*.03,Pt.g[d]=0}}}if(i&&r>=t.dur)return bT(t,e);r>=t.dur&&(h.finT=0,sl(),document.body.classList.remove("cine"),t.att(t.dur,e.cur),e.fade=1,e.blend(),e.mode="idle",e.shot=null,O.root.position.y=Se,O.root.position.z=Ie(a.z,-2.6,2.6),t.vic(t.dur,O.cur,{}),O.cur[1]=.115,O.root.position.x=Ie(a.x,-2.6,2.6),O.from.set(O.cur),O.play("down",1,!0),h.nextSlam=h.ringTime+4,h.nextJab=h.ringTime+3.4,f0(1.7))}function VT(n){Ly(n,ge[0])}function Ly(n,e){let t=e.on;e.on=!1;let i=O.root.position;Qf(n),e.on=t}function WT(n){h.finishTime+=n;let e=h.finishTime,t=ge[0],i=O.root.position;h.won?(O.shot===_t.knockdown&&O.shotT>1.1&&O.play("down",1,!0),ge.forEach((s,r)=>{if(!s.on)return;let a=s.root.position;if(r===0)if(e<3.1)s.update(n);else{if(!h.crowned){h.crowned=!0,O.show(!1),h.boss2?.show(!1),pt.theme(fn().kind,.85);{let l=.1;br()?Mt(h.repeat?"still":"new",{delay:l}):(l+=Mt("winner",{delay:l}),Mt(fn().kind,{delay:l})),Mt("c_yeah",{gain:.8})}let o=br();Ti.visible=o,ut(o?h.repeat?"STILL CHAMPION!":"NEW WORLD CHAMPION!":"YOU WIN!","gold"),ct("win"),ct("bell"),Kc("win",o?"CHAMPION":"WINNER",fn().name.toUpperCase()),s.root.position.set(0,Se,.25),s.root.rotation.y=0,s.mode=o?"title":"victory",s.shot=null,s.fade=1,h.flash=.18}s.root.rotation.y=Math.sin(e*.4)*.2,s.update(n),gy(s)}else{let o=r<5,l=e>=3.1,c=o?(l?[[-1.15,-.5],[1.15,-.5],[-2.1,-.9],[2.1,-.9]]:[[-4.9,5.3],[4.9,5.3],[-5.4,3.6],[5.4,3.6]])[r-1]:m0[(r-5)%7];a.set(c[0],o&&l?Se:Math.abs(c[0])<4.1&&c[1]>5?0:an,c[1]),s.away=!1,s.root.rotation.y=l&&o?0:Math.atan2(-a.x,-a.z),s.set(r%2?"victory":r%3?"flex":"victory"),s.down=0,s.shot===_t.knockdown&&s.stop(),s.update(n)}}),e>3.2&&jw(),e>(br()?6.6:5.6)&&Qm()):(ge.forEach(s=>s.on&&s.update(n)),O.set("victory"),Ui(0,0,1,n),O.root.rotation.y*=.95,e>2.8&&Qm())}function Qm(){if(h.settled)return;h.settled=!0;let n=h.won,e=br(),t=h.foe,i=tl(),s=ka().foe2,r=i&&h.type==="tag"?"the champions\u2019 team":t.name;ie("rtitle").className=n?"m g":"m r",ie("rtitle").textContent=n?e?h.repeat?"STILL CHAMPION":"NEW CHAMPION":"MATCH WON":"DEFEATED",ie("rsub").textContent=i?n?{tag:yr[le.leader].name+" and partner win the tag team match",cage:fn().name+" beats "+t.name+" inside the steel",royal:fn().name+" is the last one standing"}[h.type]:{tag:"The boss team wins. Try tagging out sooner.",cage:t.name+" wins inside the steel.",royal:"Your faction was thrown out."}[h.type]:n?e?fn().name+" holds the World Championship":le.wins===gi?"Title match unlocked: The Iron King is next":fn().name+" beats "+t.name+" \u2022 "+le.wins+" / "+Xr+" wins":e?"The Iron King keeps the title. Rematch any time.":t.name+" wins. Rematch the same opponent.",ie("rstats").innerHTML=[h.type==="royal"?["Thrown out",h.outs]:i?["Match won",le[h.type]]:["Rivals beaten",h.defeated],["Faction",h.count],["Power",h.mult.toFixed(1)+"\xD7"],["Credits","+"+h.earned]].map(([a,o])=>`<div><b>${o}</b><span>${a}</span></div>`).join(""),ie("again").textContent=i?n?"PLAY AGAIN":"REMATCH":n?e?"DEFEND TITLE":le.wins===gi?"CHAMPIONSHIP":"NEXT MATCH":"REMATCH",ie("result").classList.toggle("lost",!(n&&e)),ie("result").hidden=!1,ct(n?"win":"bell"),n&&Kf().catch(_0)}var _0=n=>{console.error(n),ut("LOADING FAILED")},st=Cn(),rt=Cn(),fs=Cn(),Hr=Cn(),vr=!0;function Vr(n,e=1){let t=h.shake*h.shake*.1*e,i=h.clock*47;n.position.x+=Math.sin(i*1.3)*t,n.position.y+=Math.sin(i*1.7+1)*t,n.rotateZ(Math.sin(i*1.1)*t*.12)}var Un=(n,e,t,i,s)=>{n.fov=i,n.aspect=s,n.position.copy(e),n.lookAt(t),n.updateProjectionMatrix()};function Qb(n,e){let t=Math.min(h.count,Bs)>6?3:Math.min(h.count,Bs)>3?2:1,i=(e<1?4.8:4)+t*.95,s=Vt-h.progress;st.set(h.px*.45,(e<1?2.75:2.35)+t*.2,s+i),rt.set(h.px*.3,e<1?1.15:1.35,s-7),vr&&(fs.copy(st),Hr.copy(rt));let r=.16;fs.x+=(st.x-fs.x)*r,fs.y+=(st.y-fs.y)*.05,fs.z+=(st.z-fs.z)*(Math.abs(st.z-fs.z)>6?1:.5),Hr.x+=(rt.x-Hr.x)*r,Hr.y=rt.y,Hr.z=rt.z-0,Un(n,fs,Hr,e<1?56:46,e),Vr(n,.7)}function e0(n,e){let t=e<1,i=O.root.position;if(h.phase==="ramp"){let o=h.clock*.12;st.set(Math.sin(o)*2.2,2.75,6.2),rt.set(i.x*.55,1.55,i.z),Un(n,st,rt,t?52:40,e);return}if(h.phase==="entrance"){let o=ni(h.entrance/2.3);st.set(Wn(2.5,0,o),Wn(1.6,t?4.5:3.1,o),Wn(8.6,t?10.3:8,o)),rt.set(0,Wn(1.7,1.45,o),Wn(-1.5,-.1,o)),Un(n,st,rt,t?52:42,e);return}if(h.pin){let o=O.root.rotation.y,l=Math.cos(o),c=Math.sin(o),u=.2*l-.5*c,f=-.2*c-.5*l;st.set(Ie(i.x+(i.x>0?-2.3:2.3),-3,3),1.65,Math.min(3.1,i.z+3)),rt.set(i.x+u,.85,i.z+f),Un(n,st,rt,t?60:48,e),Vr(n);return}if(h.finT&&!Na().quick){let o=Na().cam(h.finT,{a:(h.bf?h.bf.a:ge[0]).root.position,p:st,l:rt,O:h.bf?Wc:di},t);Un(n,st,rt,o,e),Vr(n,1.3);return}if(h.phase==="finish"){let o=h.finishTime;if(!h.won)st.set(Math.sin(o*.2)*1.2,1.5,i.z+3.4),rt.set(i.x,1.75,i.z),Un(n,st,rt,t?64:56,e);else if(o>3.1){let l=o-3.1;st.set(Math.sin(l*.3)*1.5,1.15+l*.03,3.15),rt.set(0,1.9,.2),Un(n,st,rt,t?64:52,e)}else st.set(Ie(i.x+2.3,-3,3),1.75,Math.min(3.1,i.z+3.3)),rt.set(i.x+.2,.85,i.z-.5),Un(n,st,rt,t?62:50,e);Vr(n);return}if(h.move?.over&&h.finT>1){st.set(-di.side*1.2,2.2,6.4),rt.set(i.x*.8,Math.max(.6,i.y+.8),i.z),Un(n,st,rt,t?58:46,e),Vr(n);return}let s=(h.ringX+(h.royal?0:i.x))*.28;st.set(s,(t?4:3.5)+(h.royal?.5:0),(t?8.6:7.2)+(h.royal?.6:0)),rt.set(s*1.1,t?1.15:1.25,-.2),vr&&(n.userData.p=st.clone());let r=n.userData.p??=st.clone();r.lerp(st,.12);let a=h.camK||0;if(a>.01){let o=ge[0].root.position,l=(o.x+i.x)/2,c=(o.z+i.z)/2,u=h.side||1;fs.set(Ie(l+u*3.1,-3.3,3.3),1.75,Math.min(3.25,c+3.3)),Hr.set(l,1.12,c),st.lerpVectors(r,fs,a),rt.lerp(Hr,a)}else st.copy(r);Un(n,st,rt,Wn(t?50:43,t?62:46,a),e),Vr(n,.8)}function qT(n,e){let t=O.root.position;if(h.phase==="entrance")return e0(n,e);if(h.finT&&!Na().quick){let[r,a]=Na().wide;return st.set(-2.6,3,6.6),rt.set(0,r,-.1),Un(n,st,rt,a,e)}if(h.pin)return st.set(t.x-3.4,3,t.z+3.2),rt.set(t.x,.7,t.z),Un(n,st,rt,44,e);if(h.phase==="finish"&&h.won&&h.finishTime>3.1)return st.set(-2.4,3.3,7.4),rt.set(0,2,.5),Un(n,st,rt,40,e);let i=(h.ringX+t.x)/2,s=Math.sin(h.clock*.21);st.set(i*.4-5.6,3.05,.2+s*1.7),rt.set(i,1.35,.35),Un(n,st,rt,37,e),Vr(n,.6)}function XT(n,e){if(h.turn){st.set(0,1.5+Se,e<1?9.4:7.6),rt.set(0,.97+Se,0),Un(n,st,rt,34,e),n.setViewOffset(Zt,Tn,0,Tn*(e<1?.225:.2),Zt,Tn);return}let t=h.clock*.22;st.set(Math.sin(t)*.3,1.62,3.62),rt.set(0,e<1?1.42:1.5,-1.5),Un(n,st,rt,e<1?49:40,e)}function ey(n,e){let t=h.walk,i=t.cast[0].root.position,s=t.t,r=e<1,a=my[t.kind],[o,l,c,u,f]=a.cam,d=t.cast.length>1?.9:0,p=t.cast.length===2?0:i.x;if(s<1.15){let m=s/1.15;st.set(1-m*.6,1.6+m*.3,Us-(r?20:11)+m*1.6),rt.set(0,r?3.6:3.3,Us),Un(n,st,rt,r?64:52,e)}else{let m=Ie((s-1.15)/4.4,0,1),y=c+d+(r?.5:.3)+(a.dolly||0)*(1-ni(m*1.5));st.set(p+Wn(o,o*.35,m)+(a.sway?Math.sin(s*2.3)*.07+Math.sin(s*3.7)*.03:0),l+(a.sway?Math.sin(s*2.9)*.04:0),i.z-y),rt.set(p,u-(r?.1:.02),i.z),Un(n,st,rt,f+(r?8:0),e),a.sway&&n.rotateZ(Math.sin(s*1.7)*.02)}Vr(n,.6)}function KT(n,e){let t=h.walk,i=t.cast[0].root.position.z,s=t.t;st.set(-2.6+s*.2,2.5,i-6.6),rt.set(0,.35,i+.6),Un(n,st,rt,e<1?60:44,e)}function jT(n,e,t){if(h.phase==="walkout"){let i=h.walk.cast[0].root.position,s=h.walk.t>.6;kt.position.set(2.6,8.5,i.z-5.5),kt.target.position.set(0,.9,i.z),kt.angle=.42,kt.intensity=s?430:40,kt.color.set(16777215).lerp(ms.hue,.22),pi.color.copy(ms.hue),mi.color.copy(ms.hue),Ia.intensity=s?.7:.1,kt.target.updateMatrixWorld();return}if(kt.color.set(16774376),pi.color.set(4562687),mi.color.set(16726870),n){if(kt.position.set(2.4,9.2,4.6),kt.target.position.set(0,.6,0),kt.angle=.62,kt.intensity=300,Ia.intensity=.62,h.finT){let i=(h.bf?h.bf.a:ge[0]).root.position;kt.target.position.set(i.x*.6,.6+(i.y-Se)*.6,Math.min(0,i.z)*.6)}}else kt.position.set(e*.4+1.6,9.5,t+4),kt.target.position.set(e*.4,.2,t-3.2),kt.angle=.72,kt.intensity=330,Ia.intensity=.55;kt.target.updateMatrixWorld()}function gr(n,e,t,i,s,r,a){let o=it.getPixelRatio();jT(r,r?0:h.px,r?0:Vt-h.progress),Ia.position.set(n.position.x,5,n.position.z).sub(rt.set(0,0,r?0:h.walk?h.walk.cast[0].root.position.z:Vt-h.progress)),pi.position.z=mi.position.z=h.walk?7:-7,r&&(Ia.intensity=.9+(h.finT?Math.max(0,ge[0].root.position.y-Se)*.7:0));{let l=r&&n===Ra&&((h.camK||0)>.08||h.pin),c=O.root.position,u=ge[0].root.position,f=l?Math.min(n.position.distanceTo(c),n.position.distanceTo(u))+.25:0;for(let d=1;d<ge.length;d++){let p=ge[d];p.on&&(p.root.visible=!(l&&p.root.position.distanceTo(n.position)<f))}}for(let l of Ei)if(l.on){let c=l.root.position.distanceTo(n.position)*n.fov/46,u=h.phase==="menu"||h.walk?.cast.includes(l)||l===ge[0]||l===O||h.turn;l.setLod(c<(u?12:5.6)?0:c<13?1:2)}if(a){let l=ay;l.fov=n.fov,l.aspect=n.aspect,l.near=.1,l.far=120,l.updateProjectionMatrix(),l.position.set(n.position.x,-n.position.y,n.position.z),n.getWorldDirection(rt),l.up.set(0,1,0),l.lookAt(n.position.x+rt.x,-(n.position.y+rt.y),n.position.z+rt.z),l.updateMatrixWorld(),Ft.reflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),it.shadowMap.autoUpdate=!1,Ft.reflK.value=0;let c=Ct.background;it.setRenderTarget(Ft.refl),it.setScissorTest(!1),it.setClearColor(131848,1),it.clear(),it.render(Ct,l),it.shadowMap.autoUpdate=!0,Ft.reflK.value=1}else Ft.reflK.value=a===!1?0:1;Vn.viewport.set(e*o,t*o,i*o,s*o),Vn.scissor.set(e*o,t*o,i*o,s*o),Vn.scissorTest=!0,it.setRenderTarget(Vn),s0.material.uniforms.h.value=s*o,it.render(Ct,n)}function YT(){let n=new Ge,e=0;for(let t of Ei){if(!t.on||t.ghost||e>=48)continue;let i=t.root.position,s=t.rig.B.pelvis.p,r=Math.cos(t.root.rotation.y),a=Math.sin(t.root.rotation.y),o=Math.abs(i.z)<ki+.5&&Math.abs(i.x)<ki+.5?Se:i.y<-.1||Math.abs(i.x)>4.4?an:0,l=Math.max(0,i.y+s.y-o-1),c=Ie(1-l*.45,.2,1)*(s.y<.6&&i.y-o<.6?1.35:1);n.makeScale(c,1,c).setPosition(i.x+s.x*r+s.z*a,o+.014,i.z-s.x*a+s.z*r),Uc.setMatrixAt(e++,n)}Uc.count=e,Uc.instanceMatrix.needsUpdate=!0}function Dy(){YT();let n=h.warnKind==="chair"||h.warnKind==="quake",e=h.warning>0&&h.mark,t=e&&h.warning<l0&&!h.spent&&Jf();if(it.toneMappingExposure=1-.62*h.dark,Yo.visible=e&&n,Yo.visible){let s=Yo.material.uniforms,r=h.warnKind==="chair"?3.95:4.3;Yo.scale.set(r,1,h.warnKind==="chair"?3.4:6.4),Yo.position.set(h.warnKind==="chair"?Math.sign(h.warningX)*(3.6-r/2):0,Se+.02,h.warnKind==="chair"?1.6:.1),s.s.value.set(r,h.warnKind==="chair"?3.4:6.4),s.k.value=Ie(1-h.warning/h.warnMax,0,1),s.c.value.setRGB(...t?[.3,2.2,2.6]:[2.2,.18,.14])}Jo.material.uniforms.c.value.setRGB(...t?[.3,2.2,2.6]:[2.2,.18,.14]),Jo.visible=e&&!n,Jo.position.set(h.warningX,Se+.02,1.75),Jo.material.uniforms.k.value=Ie(1-h.warning/h.warnMax,0,1)*.88;for(let s of Ei)s.root.visible=s.on&&!s.ghost;ms.root.visible=h.phase==="walkout"||h.phase==="ramp"&&h.progress<8,it.info.reset(),it.setRenderTarget(Vn),Vn.scissorTest=!1,Vn.viewport.set(0,0,Vn.width,Vn.height),it.setClearColor(263436,1),it.clear();let i=h.phase==="ramp";if(wi.view&&!h.turn&&wi.clearViewOffset(),h.phase==="menu")XT(wi,Zt/Tn),gr(wi,0,0,Zt,Tn,!0,!1);else if(h.phase==="walkout")if($o){let s=Math.floor(Tn/2);ey(wi,Zt/(Tn-s)),gr(wi,0,s,Zt,Tn-s,!1,!jo),KT(Ra,Zt/s),gr(Ra,0,0,Zt,s,!1,!jo)}else ey(wi,Zt/Tn),gr(wi,0,0,Zt,Tn,!1,!jo);else if($o){let s=Math.floor(Tn/2),r=Tn-s;i?(Qb(wi,Zt/r),gr(wi,0,s,Zt,r,!1,!jo)):(qT(wi,Zt/r),gr(wi,0,s,Zt,r,!0,!1)),e0(Ra,Zt/s),gr(Ra,0,0,Zt,s,!0,!1)}else i?(Qb(wi,Zt/Tn),gr(wi,0,0,Zt,Tn,!1,!jo)):(e0(Ra,Zt/Tn),gr(Ra,0,0,Zt,Tn,!0,!1));vr=!1,Vn.scissorTest=!1,Vn.viewport.set(0,0,Vn.width,Vn.height),Nf.render(it,null,Vn,0,!1),it.setRenderTarget(null),it.setViewport(0,0,Zt,Tn),it.setScissorTest(!1),If.material.uniforms.m.value=Vn.texture,If.material.uniforms.split.value=$o&&h.phase!=="menu"?1:0,If.material.uniforms.fl.value=h.flash,If.render(it),JT()}var il=n=>{let e=ie(n);e.classList.remove("pulse"),e.offsetWidth,e.classList.add("pulse")},ty="";function JT(){let n=h.phase==="ring"||h.phase==="ramp"?h0():["GRAPPLE",!1,!1],e=h.royal?h.queue+b0().length+h.foes.filter(o=>o.st==="in").length:0,t=[h.phase,h.count,h.mult,h.progress|0,Math.ceil(h.bossHP),h.meter|0,Math.ceil(h.factionHP),h.finT>0,e,...n,h.type,Math.ceil(h.benchHP),h.tagCool>0,h.pin?h.pin.hold.toFixed(2):"",Math.ceil(h.grab*4),h.wind>0].join();if(t===ty)return;ty=t,ie("squad").querySelector("b").textContent=h.count,ie("power").querySelector("b").textContent=h.mult.toFixed(1)+"\xD7",ie("fill").style.width=h.progress/qo*100+"%";let i=h.royal?e/h.rivals:h.bossMax?h.bossHP/h.bossMax:1;ie("hp").style.width=i*100+"%",ie("hpg").style.width=i*100+"%",ie("hpn").textContent=h.royal?e+" left":Math.ceil(i*100)+"%";let s=h.royal?"THROW THEM OUT":h.foe.name.toUpperCase();ie("bossname").textContent!==s&&(ie("bossname").textContent=s),ie("fh").style.width=(h.ringMax&&h.phase!=="ramp"?h.factionHP/h.ringMax*100:100)+"%",ie("fin").style.setProperty("--m",h.meter/100),ie("fin").classList.toggle("ready",h.meter>=100),ie("meter").textContent=h.meter>=100?"READY":Math.floor(h.meter)+"%",ie("fin").disabled=h.meter<100||!["ramp","ring"].includes(h.phase)||h.finT>0;let r=ie("act");ie("actn").textContent=n[0],r.classList.toggle("hot",n[2]),r.classList.toggle("dim",!n[1]),r.style.setProperty("--m",h.pin?h.pin.hold:n[2]?1:h.grab>0&&(n[0]==="GRAPPLE"||n[0]==="SHOVE")?1-h.grab/(n[0]==="SHOVE"?2.6:5.2):0),r.dataset.k=n[0].slice(0,4);let a=ie("tag");a.hidden=!(h.type==="tag"&&h.phase==="ring"),a.hidden||(ie("tagn").textContent=h.benchHP>0?Math.ceil(h.benchHP/h.ringMax*100)+"%":"OUT",a.classList.toggle("dim",h.benchHP<=0||h.tagCool>0),a.classList.toggle("hot",h.benchHP>0&&h.factionHP<h.ringMax*.4))}async function ZT(){Xc(),Gf=new cf,Gf.setMeshoptDecoder(eb);let n=0,e=()=>{ie("loadbar").style.width=++n/(jb.length+3)*100+"%"};await Promise.all(jb.map(async i=>{Uf[i]=await fy(i),e()})),Ft=Pb(Ct,qf),ms=Db(Ct),Zi=Nb(Ct),ii=zb(Ct),Yo=kb(Ct);let t=await new la().loadAsync(Oc["crowd.webp"]?"data:image/webp;base64,"+Oc["crowd.webp"]:"assets/crowd.webp");t.anisotropy=4,t.generateMipmaps=!0,Ft.crowdMat.uniforms.map.value=t,e(),Zm=new bi({color:5988978,metalness:1,roughness:.32});for(let i=0;i<Bs;i++){let s=new Qo(["vex","volt","gold"][i<3?i:1+i%2]);i>2&&s.variant(Xw[i-3]),(i<3?Of:Ym).push(s)}ge=[...Of,...Ym],O=on=new Qo("king");for(let i=0;i<10;i++)Fa.push(new Qo(i%2?"steel":"redc"));for(let i of Ei)i.show(!1);{let i=O.parts.belt[0],s=i.geometry.clone(),r=s.attributes.position,a=new Float32Array(r.count*3),o=Cn();O.show(!0),O.root.position.set(0,0,0),O.cur.set(O.cur.fill(0)),O.root.updateMatrixWorld(!0);for(let l=0;l<r.count;l++){o.fromBufferAttribute(r,l).applyMatrix4(i.bindMatrix);let c=i.skeleton.boneInverses;o.set(0,0,0),i.getVertexPosition(l,o),a.set([o.x,o.y,o.z],l*3)}s.setAttribute("position",new Yt(a,3)),s.deleteAttribute("skinIndex"),s.deleteAttribute("skinWeight"),s.computeVertexNormals(),s.center(),Ti=new bt(s,i.material),Ti.castShadow=!0,Ti.visible=!1,Ct.add(Ti),O.show(!1)}Ft.crowdMat.visible=!1;{for(let o of Ei)o.root.visible=!1;let i=Ti;i.visible=!0,i.position.set(0,300,0),it.setSize(512,256,!1),it.setClearColor(0,0),it.clear();let s=new pn(20,2,.1,30);s.position.set(0,300.05,1.55),s.lookAt(0,300,0),kt.position.set(1.5,303,3),kt.target.position.set(0,300,0),kt.target.updateMatrixWorld(),kt.intensity=160;let r=Ct.fog;Ct.fog=null,it.render(Ct,s);let a=it.domElement.toDataURL();for(let o of document.querySelectorAll(".belt"))o.src=a;Ct.fog=r,i.visible=!1}Ft.crowdMat.visible=!0,Bf=!0;for(let i of Ei)i.show(!1);e(),Jm("vex","volt","gold"),await Kf(),e(),za(),ie("loading").hidden=!0,window.RR.ready=!0,Vf.has("cap")||requestAnimationFrame(Ny)}function za(){pt.resetComment(),h.phase="menu",h.turn=null,ie("panel").classList.remove("see"),document.body.classList.remove("turn"),sl(),ps.visible=!1,Xf(!1),h.bf=null;for(let n of[O,on])n.lift=!1,n.gear(!1);pi.color.set(4892415),mi.color.set(16726610),h.type="career",h.who=le.leader,h.paused=!1,h.walk=null,h.dark=0,h.pin=null,h.move=null,h.royal=!1,dy(),O.ghost=!1,Zi.root.visible=ii.visible=!1,ie("card").hidden=!0,h.challenge=Bc();for(let n of ge)n.guard=void 0;pt.state==="running"&&pt.theme("main",ly,{fade:.35,rise:.2}),ie("paused").hidden=ie("panel").hidden=!0,hy();for(let n of Fa)n.ko=!1;O.kind===ka().foe.kind&&py(),Yc(),h.finT=0,vr=!0,document.body.classList.remove("cine"),document.body.dataset.phase="menu",ie("menu").hidden=!1,ie("hud").hidden=!0,ie("result").hidden=!0,Ti.visible=!1;for(let n of Ei)n.stop(),n.show(!1);[[0,0,-1.1,0,"flex"],[1,-1.15,-1.95,.25,"idle"],[2,1.15,-1.95,-.25,"bossIdle"]].forEach(([n,e,t,i,s])=>{let r=ge[n];r.show(!0),r.mode=s,r.root.position.set(e,Se,t),r.root.rotation.y=i}),Bn.value=.4}var t0=0,kc=0;function Ny(n){requestAnimationFrame(Ny);let e=(n-t0)/1e3;t0=n;let t=Math.min(.05,e);document.hidden||(sA(t),g0(t),Dy(),jm+=(1/Math.max(e,.004)-jm)*.05,e>1/45?kc++:kc=Math.max(0,kc-.5),kc>45&&(kc=0,Fc>.55?(Fc=Math.max(.55,Fc-.12),Xc()):jo=!0),Vf.has("fps")&&(ie("fps").textContent=jm.toFixed(0)+" fps  "+it.info.render.calls+" calls  "+(it.info.render.triangles/1e3|0)+"k tris  q"+Fc.toFixed(2)))}var jm=60;function Yc(){let n=Pf[n0(Bc())],e=Bc();ie("wallet").textContent=le.credits+" credits",ie("layout").textContent="View: "+{auto:"Auto",duo:"Duo",single:"Single"}[le.view],ie("sound").textContent=le.mute?"Sound off":"Sound on",ie("matchtitle").textContent=le.champion?"WORLD CHAMPION":e===gi?"CHAMPIONSHIP MATCH":"ROAD TO GLORY",ie("summary").textContent=`${n.name} \u2022 ${le.wins}/10 wins \u2022 vs ${kf(e).name}`,ie("go").textContent=le.champion?"DEFEND TITLE":e===gi?"CHAMPIONSHIP":"PLAY",ie("menubelt").hidden=e<gi}var ny=(n,e)=>`<div class="sb"><span>${n}</span><i><u style="width:${Math.round(e*100)}%"></u></i></div>`,$T={roster:"FACTION ROSTER",special:"SPECIAL MATCHES",career:"ROAD TO GLORY",settings:"SETTINGS"};function La(n){let e=ie("panel");e.hidden=!1,e.dataset.view=n,e.scrollTop=0,ie("paneltitle").textContent=$T[n];let t=n==="roster"&&h.phase==="menu";e.classList.toggle("see",t),document.body.classList.toggle("turn",t),t&&(h.turn??={y:.35,held:!1},ge.forEach((i,s)=>{i.show(!s),s||(i.root.position.set(0,Se,0),i.set(pr[i.kind].pose))})),ie("panelcontent").innerHTML={roster:eA,special:QT,career:tA,settings:nA}[n]()}function QT(){return'<p>Extra matches for credits. They never change your ten-match career.</p><div id="special">'+Object.entries(qc).map(([n,e])=>{let t=h.type;h.type=n;let i=ka();return h.type=t,`<button data-match="${n}" class="plate"><span class="m g">${e.name}</span><small>${e.about}</small><b>vs ${i.foe.name}${i.foe2?" & "+i.foe2.name:""}</b><b>${sy(n)} credits \u2022 Won ${le[n]}</b></button>`}).join("")+"</div>"}function eA(){let n=yr[le.leader];return`<div id="turn" aria-label="${n.name} in 3D. Drag to turn."></div><div id="who" style="--c:#${new pe(pr[n.kind].c).getHexString()}"><h3><span class="m">${n.name.toUpperCase()}</span><em>${n.role}</em></h3>${ny("Power",n.power/1.25)}${ny("Agility",n.agility/1.25)}<dl><dt>Finisher</dt><dd>${n.fin[0]+n.fin.slice(1).toLowerCase()}</dd><dt>Entrance</dt><dd>${n.song}</dd><dt>Ring gear</dt><dd>${n.wear}</dd></dl></div><div id="roster">`+yr.map((e,t)=>`<button data-hero="${t}" class="plate ${le.leader===t?"sel":""}"><img src="${Kr[e.kind]}" alt=""><span>${e.name}</span><b>${le.leader===t?"LEADER":"SELECT"}</b></button>`).join("")+`</div><h3>TRAINING <span>${le.credits} credits</span></h3><div id="upgrade">`+[["power","POWER","+10% damage",le.power,12],["recruits","FACTION","+1 starter",le.recruits,8]].map(([e,t,i,s,r])=>`<button class="plate" data-up="${e}" ${s>=r||le.credits<Ff(e)?"disabled":""}>${t}<small>${i} \u2022 Lv ${s}</small><b>${s>=r?"MAX":Ff(e)+" credits"}</b></button>`).join("")+"</div>"}function tA(){let n=kf(Bc());return`<div id="next" class="plate" style="--c:#${new pe(pr[n.kind].c).getHexString()}">${Kr[n.kind]?`<img src="${Kr[n.kind]}" alt="">`:""}<div><small>${le.champion?"Title defence":le.wins===gi?"Championship opponent":"Next opponent"}</small><span class="m g">${n.name}</span><small>${n.role} \u2022 Finisher: ${n.fin[0]+n.fin.slice(1).toLowerCase()}</small></div></div><p>Ten matches to the top. Win nine to earn the tenth: a championship fight with The Iron King. Defeats do not advance your record.</p><div id="career">`+Array.from({length:gi},(e,t)=>`<div class="${t<le.wins?"won":t===le.wins?"next":""}"><b>${t<le.wins?"\u2713":t+1}</b><small>${kf(t).name}</small></div>`).join("")+`<div class="titlematch ${le.wins<gi?"locked":""}">${le.champion?"WORLD CHAMPION":le.wins===gi?"10 \u2022 TITLE MATCH UNLOCKED":"\u{1F512} 10 \u2022 CHAMPIONSHIP"}</div></div><p>Matches 1\u20133: Indie Circuit<br>Matches 4\u20137: Regional Arena<br>Matches 8\u20139 and the championship: World Stadium</p>`}function nA(){return'<div id="settings">'+Wf.map(([n,,e])=>`<label>${e}<output>${Math.round(le[n]*100)}</output><input type="range" min="0" max="100" step="5" value="${Math.round(le[n]*100)}" data-vol="${n}" aria-label="${e} volume"></label>`).join("")+`<button class="plate" data-set="mute" aria-pressed="${!le.mute}">All sound <b>${le.mute?"OFF":"ON"}</b></button><button class="plate" data-set="haptics" aria-pressed="${le.haptics}">Vibration <b>${le.haptics?"ON":"OFF"}</b></button></div>`}var iA=["walkout","ramp","entrance","ring","finish"];function ll(n){!iA.includes(h.phase)||h.settled||(h.paused=n,ie("paused").hidden=!n)}ie("showroster").onclick=()=>La("roster");ie("showcareer").onclick=()=>La("career");ie("showspecial").onclick=()=>La("special");ie("showsettings").onclick=ie("pausesettings").onclick=()=>{Ai(),La("settings")};ie("closepanel").onclick=()=>{let n=h.turn;ie("panel").hidden=!0,n&&h.phase==="menu"?za():Yc()};ie("panelcontent").addEventListener("input",n=>{let e=n.target.dataset.vol;e&&(le[e]=Ie(n.target.value/100,0,1),n.target.previousElementSibling.textContent=n.target.value,pt.volume(Wf.find(t=>t[0]===e)[1],le[e]))});ie("panelcontent").addEventListener("change",n=>{let e=n.target.dataset.vol;e&&(Ca(),e==="volSfx"&&ct("hit"),e==="volUi"&&ct("tap"),e==="volVoice"&&Mt("one"),e==="volCrowd"&&Mt("c_yeah",{gain:.5}))});{let n=()=>h.turn;ie("panelcontent").addEventListener("pointerdown",e=>{n()&&e.target.id==="turn"&&(n().held=!0,n().x=e.clientX,e.target.setPointerCapture?.(e.pointerId))}),ie("panelcontent").addEventListener("pointermove",e=>{n()?.held&&(n().y+=(e.clientX-n().x)*.011,n().x=e.clientX)});for(let e of["pointerup","pointercancel"])ie("panelcontent").addEventListener(e,()=>{n()&&(n().held=!1)})}document.addEventListener("click",n=>{n.target.closest("button")&&!n.target.closest("#ctl,#tag")&&ct("tap")});ie("panelcontent").onclick=n=>{let e=n.target.closest("button");if(e){if(e.dataset.match)return S0(e.dataset.match);if(e.dataset.set){let t=e.dataset.set;return le[t]=!le[t],Ai(),Ca(),t==="haptics"&&rl(1),Yc(),La("settings")}if(e.dataset.hero!==void 0)le.leader=+e.dataset.hero,Ca(),za(),La("roster");else{let t=e.dataset.up;["power","recruits"].includes(t)&&le.credits>=Ff(t)&&le[t]<(t==="power"?12:8)&&(le.credits-=Ff(t),le[t]++,Ca(),La("roster"))}}};ie("layout").onclick=()=>{le.view={auto:"duo",duo:"single",single:"auto"}[le.view],Ca(),vr=!0,Xc(),Yc()};ie("sound").onclick=()=>{le.mute=!le.mute,Ai(),Ca(),Yc()};var ti=null,td=!1,M0=()=>!h.paused&&["ramp","entrance","ring"].includes(h.phase),Jc=n=>{h.phase==="ramp"?h.tx=Ie(n,-2.85,2.85):h.phase==="ring"&&(h.ringTarget=Ie(n,-2.7,2.7))},zy=n=>ti={x:n,x0:ti?.x0??n,far:ti?.far,v:h.phase==="ramp"?h.tx:h.ringTarget,phase:h.phase};ie("c").addEventListener("pointerdown",n=>{if(Ai(),h.phase==="walkout"){!h.paused&&h.walk.t>.25&&jf();return}if(h.phase==="finish"&&h.won&&h.finishTime>3.7)return Qm();if(M0()){ti=null,zy(n.clientX);try{ie("c").setPointerCapture(n.pointerId)}catch{}}});ie("c").addEventListener("pointermove",n=>{!ti||!M0()||(ti.phase!==h.phase&&zy(n.clientX),Math.abs(n.clientX-ti.x0)>7&&(ti.far=!0),ti.far&&Jc(ti.v+(n.clientX-ti.x)/Math.min(Zt,620)*8.5))});ie("c").addEventListener("pointerup",n=>{ti&&!ti.far&&M0()&&Jc((n.clientX/Zt-.5)*7),ti=null});for(let n of["pointercancel","lostpointercapture"])ie("c").addEventListener(n,()=>ti=null);var qr={};addEventListener("keydown",n=>{let e=n.key.toLowerCase();["arrowleft","arrowright"," ","escape"].includes(e)&&!n.target.closest?.("button")&&n.preventDefault(),qr[e]=!0,!n.repeat&&(e==="escape"&&ll(!h.paused),e===" "&&h.phase!=="menu"&&(Ai(),Zf()),e==="x"&&(Ai(),jc()),e==="c"&&(Ai(),u0()),e==="t"&&(Ai(),p0()))});addEventListener("keyup",n=>qr[n.key.toLowerCase()]=!1);function sA(n){if(h.paused)return;let e=(qr.arrowright||qr.d?1:0)-(qr.arrowleft||qr.a?1:0);e&&Jc((h.phase==="ramp"?h.tx:h.ringTarget)+e*n*8),td&&jc()}var S0=n=>{Ai(),a0(n).catch(_0)};ie("go").onclick=()=>S0("career");ie("again").onclick=()=>S0(h.type);ie("act").onclick=()=>{Ai(),u0()};ie("tag").onclick=()=>{Ai(),p0()};ie("home").onclick=ie("quit").onclick=()=>{za(),Kf().then(()=>{h.phase==="menu"&&za()}).catch(_0)};ie("strike").onclick=()=>jc();ie("strike").addEventListener("pointerdown",()=>td=!0);for(let n of["pointerup","pointercancel","lostpointercapture","pointerleave"])ie("strike").addEventListener(n,()=>td=!1);ie("fin").onclick=()=>{Ai(),Zf()};ie("pause").onclick=()=>ll(!h.paused);ie("resume").onclick=()=>{Ai(),ll(!1)};addEventListener("blur",()=>{ti=null,td=!1;for(let n in qr)qr[n]=!1});addEventListener("resize",()=>{vr=!0,Xc()});document.addEventListener("visibilitychange",()=>{t0=performance.now(),document.hidden?(ll(!0),pt.suspend()):pt.resume()});document.addEventListener("ramp-save-error",()=>ut("SAVE COULD NOT COMPLETE"));ie("c").addEventListener("webglcontextlost",n=>{n.preventDefault(),ll(!0);let e=()=>{document.hidden?document.addEventListener("visibilitychange",e,{once:!0}):location.reload()};setTimeout(e,300)});window.RR={save:le,bossFinisher:Ey,actors:()=>Ei,shots:{ghosts:()=>Wr.filter(n=>n.root.visible).length,swirl:()=>ps.visible,crack:()=>Oi.visible,belt:()=>Ti.visible},G:h,hot:()=>h0()[2],sound:pt,foes:()=>h.foes.map(n=>({st:n.st,x:n.a.root.position.x,z:n.a.root.position.z})),kids:()=>[O,h.boss2,...ge].filter(Boolean).map(n=>[n.kind,n.on,!!n.ghost,...n.root.position.toArray()]),lead:()=>ge[0].root.position,step:g0,draw:Dy,start:n=>a0(n),strike:jc,finisher:Zf,menu:za,steer:Jc,info:()=>({...it.info.render,fans:Ft.fans,textures:it.info.memory.textures}),gates:()=>gs.map(n=>({z:n.z,done:n.done,left:Hc(n,!0),right:Hc(n,!1),gap:n.z-h.progress})),ready:!1};window.ringsideRamp={start:n=>a0(n),step(n){Number.isFinite(n)&&n>=0&&n<=.1&&g0(n)},strike:jc,finisher:Zf,action:u0,tag:p0,skip(){h.phase==="walkout"&&jf()},steer(n){Number.isFinite(n)&&Jc(n)},pause:ll,menu:za,get ready(){return RR.ready},get audio(){return pt.state},get state(){return{phase:h.phase==="finish"&&h.settled?h.won?"win":"lose":h.phase,paused:h.paused,progress:h.progress,px:h.px,count:h.count,mult:h.mult,meter:h.meter,bossHP:h.bossHP,bossMax:h.bossMax,ringTime:h.ringTime,ringX:h.ringX,factionHP:h.factionHP,ringMaxHP:h.ringMax,challenge:h.challenge,type:h.type,button:h0()[0],bossDown:h.bossDown,pin:h.pin?{t:h.pin.t,hold:h.pin.hold}:null,warnKind:h.warnKind,royal:h.royal,rivalsLeft:h.royal?h.queue+h.foes.filter(n=>n.st!=="out").length:0,benchHP:h.benchHP,grab:h.grab,winded:h.winded,boss:h.foe.name,bossModel:O.kind,leaderModel:ge[0].kind,warning:h.warning,warningX:h.warningX,gateChoices:h.choices,defeated:h.defeated,duo:$o,save:{...le},gates:gs.map(n=>({z:-n.z,gap:n.z-h.progress,index:n.index,done:n.done,left:Hc(n,!0),right:Hc(n,!1)})),speed:h.speed,hazards:Gs.filter(n=>!n.done).slice(0,2).map(n=>{let e=n.z-.3-h.progress,t=yn.value+Math.max(0,e)/(h.speed||8);return{kind:n.kind,gap:e,clear:Hb(n,h.px,t),blocked:Ko(n,h.px,t)}}),bossX:O.root.position.x,bossZ:O.root.position.z,rivals:xr.map(n=>({done:n.done,z:-n.z-Math.max(0,n.z-h.progress)*.62})),arena:Pf[n0(h.challenge)].name}}};ZT().catch(n=>{ie("loadmsg").textContent="Could not start: "+n.message,console.error(n)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
