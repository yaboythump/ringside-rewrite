(()=>{var N0=0,od=1,F0=2;var Kr=1,U0=2,Qa=3,ds=0,ai=1,an=2,jr=0,eo=1,Mn=2,ld=3,cd=4,Ph=5;var Yr=100,z0=101,k0=102,O0=103,B0=104,G0=200,Ih=201,H0=202,V0=203,hd=204,_l=205,W0=206,q0=207,X0=208,K0=209,j0=210,Y0=211,J0=212,Z0=213,$0=214,$c=0,Qc=1,eh=2,Da=3,th=4,nh=5,ih=6,sh=7,ud=0,Q0=1,eg=2,ps=0,fd=1,dd=2,pd=3,Ml=4,md=5,gd=6,xd=7,Yf="attached",tg="detached",bd=300,qs=301,gr=302,Sl=303,wl=304,zn=1e3,Li=1001,Na=1002,Jt=1003,to=1004;var Tl=1005;var An=1006,Lh=1007;var ms=1008;var pi=1009,yd=1010,vd=1011,no=1012,Dh=1013,$i=1014,Kn=1015,Rn=1016,Nh=1017,Fh=1018,Jr=1020,_d=35902,Md=35899,Sd=1021,wd=1022,Ui=1023,os=1026,gs=1027,Uh=1028,zh=1029,xr=1030,kh=1031;var Oh=1033,Al=33776,El=33777,Rl=33778,Cl=33779,Bh=35840,Gh=35841,Hh=35842,Vh=35843,Wh=36196,qh=37492,Xh=37496,Kh=37488,jh=37489,Pl=37490,Yh=37491,Jh=37808,Zh=37809,$h=37810,Qh=37811,eu=37812,tu=37813,nu=37814,iu=37815,su=37816,ru=37817,au=37818,ou=37819,lu=37820,cu=37821,hu=36492,uu=36494,fu=36495,du=36283,pu=36284,Il=36285,mu=36286;var kr=2300,Or=2301,Jc=2302,Jf=2303,Zf=2400,$f=2401,Qf=2402,ng=2500;var Td=0,Ll=1,io=2,ig=3200;var gu=0,sg=1,Xs="",Yt="srgb",ii="srgb-linear",Zo="linear",Ut="srgb";var Zc=7680;var rg=519,ag=512,og=513,lg=514,Ad=515,cg=516,hg=517,Ed=518,Rd=519,Cd=35044;var Pd="300 es",Di=2e3,Fa=2001;function Ub(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var zb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zb.Float16Array=Float16Array);function kb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ug(){let i=Ua("canvas");return i.style.display="block",i}var Bm={},za=null;function $o(...i){let e="THREE."+i.shift();za?za("log",e,...i):console.log(e,...i)}function fg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=fg(i);let e="THREE."+i.shift();if(za)za("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=fg(i);let e="THREE."+i.shift();if(za)za("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ni(...i){let e=i.join(" ");e in Bm||(Bm[e]=!0,Ge(...i))}function dg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pg={[$c]:$c,[eh]:ih,[th]:th,[Da]:nh,[Qc]:Qc,[ih]:eh,[sh]:sh,[nh]:Da},ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gm=1234567,Ko=Math.PI/180,Br=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Id(i,e){return(i%e+e)%e}function Ob(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Bb(i,e,t){return i!==e?(t-i)/(e-i):0}function jo(i,e,t){return(1-t)*i+t*e}function Gb(i,e,t,n){return jo(i,e,1-Math.exp(-t*n))}function Hb(i,e=1){return e-Math.abs(Id(i,e*2)-e)}function Vb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xb(i,e){return i+Math.random()*(e-i)}function Kb(i){return i*(.5-Math.random())}function jb(i){i!==void 0&&(Gm=i);let e=Gm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yb(i){return i*Ko}function Jb(i){return i*Br}function Zb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $b(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Dl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*u,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ld(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Dd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bu={DEG2RAD:Ko,RAD2DEG:Br,generateUUID:xs,clamp:ft,euclideanModulo:Id,mapLinear:Ob,inverseLerp:Bb,lerp:jo,damp:Gb,pingpong:Hb,smoothstep:Vb,smootherstep:Wb,randInt:qb,randFloat:Xb,randFloatSpread:Kb,seededRandom:jb,degToRad:Yb,radToDeg:Jb,isPowerOfTwo:Zb,ceilPowerOfTwo:$b,floorPowerOfTwo:Dl,setQuaternionFromProperEuler:Qb,normalize:Dd,denormalize:Ld},Od=class Od{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Od.prototype.isVector2=!0;var fe=Od,un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(f!==y||l!==d||c!==p||u!==m){let g=l*d+c*p+u*m+f*y;g<0&&(d=-d,p=-p,m=-m,y=-y,g=-g);let x=1-o;if(g<.9995){let v=Math.acos(g),A=Math.sin(v);x=Math.sin(x*v)/A,o=Math.sin(o*v)/A,l=l*x+d*o,c=c*x+p*o,u=u*x+m*o,f=f*x+y*o}else{l=l*x+d*o,c=c*x+p*o,u=u*x+m*o,f=f*x+y*o;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+u*f+l*p-c*d,e[t+1]=l*m+u*d+c*f-o*p,e[t+2]=c*m+u*p+o*d-l*f,e[t+3]=u*m-o*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*p*m,this._y=c*p*f-d*u*m,this._z=c*u*m+d*p*f,this._w=c*u*f-d*p*m;break;case"YXZ":this._x=d*u*f+c*p*m,this._y=c*p*f-d*u*m,this._z=c*u*m-d*p*f,this._w=c*u*f+d*p*m;break;case"ZXY":this._x=d*u*f-c*p*m,this._y=c*p*f+d*u*m,this._z=c*u*m+d*p*f,this._w=c*u*f-d*p*m;break;case"ZYX":this._x=d*u*f-c*p*m,this._y=c*p*f+d*u*m,this._z=c*u*m-d*p*f,this._w=c*u*f+d*p*m;break;case"YZX":this._x=d*u*f+c*p*m,this._y=c*p*f+d*u*m,this._z=c*u*m-d*p*f,this._w=c*u*f-d*p*m;break;case"XZY":this._x=d*u*f-c*p*m,this._y=c*p*f-d*u*m,this._z=c*u*m+d*p*f,this._w=c*u*f+d*p*m;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bd=class Bd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yf.copy(this).projectOnVector(e),this.sub(yf)}reflect(e){return this.sub(yf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bd.prototype.isVector3=!0;var D=Bd,yf=new D,Hm=new un,Gd=class Gd{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],m=n[8],y=s[0],g=s[3],x=s[6],v=s[1],A=s[4],_=s[7],R=s[2],T=s[5],b=s[8];return r[0]=a*y+o*v+l*R,r[3]=a*g+o*A+l*T,r[6]=a*x+o*_+l*b,r[1]=c*y+u*v+f*R,r[4]=c*g+u*A+f*T,r[7]=c*x+u*_+f*b,r[2]=d*y+p*v+m*R,r[5]=d*g+p*A+m*T,r[8]=d*x+p*_+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*r,p=c*r-a*l,m=t*f+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vf.makeScale(e,t)),this}rotate(e){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vf.makeRotation(-e)),this}translate(e,t){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Gd.prototype.isMatrix3=!0;var it=Gd,vf=new it,Vm=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wm=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ey(){let i={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=La(s.r),s.g=La(s.g),s.b=La(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xs?Zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ii]:{primaries:e,whitePoint:n,transfer:Zo,toXYZ:Vm,fromXYZ:Wm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Vm,fromXYZ:Wm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var gt=ey();function Fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function La(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pa,rh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pa===void 0&&(pa=Ua("canvas")),pa.width=e.width,pa.height=e.height;let s=pa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=pa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fs(t[n]/255)*255):t[n]=Fs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ty=0,ka=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_f(s[a].image)):r.push(_f(s[a]))}else r=_f(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _f(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var ny=0,Mf=new D,En=class i extends ls{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=An,a=ms,o=Ui,l=pi,c=i.DEFAULT_ANISOTROPY,u=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=xs(),this.name="",this.source=new ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mf).x}get height(){return this.source.getSize(Mf).y}get depth(){return this.source.getSize(Mf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zn:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zn:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=bd;En.DEFAULT_ANISOTROPY=1;var Hd=class Hd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,_=(p+1)/2,R=(x+1)/2,T=(u+d)/4,b=(f+y)/4,w=(m+g)/4;return A>_&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=b/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=b/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-y)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hd.prototype.isVector4=!0;var Et=Hd,ah=class extends ls{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ka(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends ah{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qo=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oh=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ch=class Ch{constructor(e,t,n,s,r,a,o,l,c,u,f,d,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,d,p,m,y,g)}set(e,t,n,s,r,a,o,l,c,u,f,d,p,m,y,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=d,x[3]=p,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ch().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ma.setFromMatrixColumn(e,0).length(),r=1/ma.setFromMatrixColumn(e,1).length(),a=1/ma.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*f,m=o*u,y=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,p=l*f,m=c*u,y=c*f;t[0]=d+y*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,p=l*f,m=c*u,y=c*f;t[0]=d-y*o,t[4]=-a*f,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,p=a*f,m=o*u,y=o*f;t[0]=l*u,t[4]=m*c-p,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=y-d*f,t[8]=m*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+m,t[10]=d-y*f}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+y,t[5]=a*u,t[9]=p*f-m,t[2]=m*f-p,t[6]=o*u,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iy,e,sy)}lookAt(e,t,n){let s=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),lr.crossVectors(n,bi),lr.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),lr.crossVectors(n,bi)),lr.normalize(),xc.crossVectors(bi,lr),s[0]=lr.x,s[4]=xc.x,s[8]=bi.x,s[1]=lr.y,s[5]=xc.y,s[9]=bi.y,s[2]=lr.z,s[6]=xc.z,s[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],m=n[2],y=n[6],g=n[10],x=n[14],v=n[3],A=n[7],_=n[11],R=n[15],T=s[0],b=s[4],w=s[8],z=s[12],C=s[1],L=s[5],U=s[9],I=s[13],E=s[2],N=s[6],O=s[10],G=s[14],X=s[3],j=s[7],J=s[11],oe=s[15];return r[0]=a*T+o*C+l*E+c*X,r[4]=a*b+o*L+l*N+c*j,r[8]=a*w+o*U+l*O+c*J,r[12]=a*z+o*I+l*G+c*oe,r[1]=u*T+f*C+d*E+p*X,r[5]=u*b+f*L+d*N+p*j,r[9]=u*w+f*U+d*O+p*J,r[13]=u*z+f*I+d*G+p*oe,r[2]=m*T+y*C+g*E+x*X,r[6]=m*b+y*L+g*N+x*j,r[10]=m*w+y*U+g*O+x*J,r[14]=m*z+y*I+g*G+x*oe,r[3]=v*T+A*C+_*E+R*X,r[7]=v*b+A*L+_*N+R*j,r[11]=v*w+A*U+_*O+R*J,r[15]=v*z+A*I+_*G+R*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],m=e[3],y=e[7],g=e[11],x=e[15],v=l*p-c*d,A=o*p-c*f,_=o*d-l*f,R=a*p-c*u,T=a*d-l*u,b=a*f-o*u;return t*(y*v-g*A+x*_)-n*(m*v-g*R+x*T)+s*(m*A-y*R+x*b)-r*(m*_-y*T+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],m=e[12],y=e[13],g=e[14],x=e[15],v=t*o-n*a,A=t*l-s*a,_=t*c-r*a,R=n*l-s*o,T=n*c-r*o,b=s*c-r*l,w=u*y-f*m,z=u*g-d*m,C=u*x-p*m,L=f*g-d*y,U=f*x-p*y,I=d*x-p*g,E=v*I-A*U+_*L+R*C-T*z+b*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/E;return e[0]=(o*I-l*U+c*L)*N,e[1]=(s*U-n*I-r*L)*N,e[2]=(y*b-g*T+x*R)*N,e[3]=(d*T-f*b-p*R)*N,e[4]=(l*C-a*I-c*z)*N,e[5]=(t*I-s*C+r*z)*N,e[6]=(g*_-m*b-x*A)*N,e[7]=(u*b-d*_+p*A)*N,e[8]=(a*U-o*C+c*w)*N,e[9]=(n*C-t*U-r*w)*N,e[10]=(m*T-y*_+x*v)*N,e[11]=(f*_-u*T-p*v)*N,e[12]=(o*z-a*L-l*w)*N,e[13]=(t*L-n*z+s*w)*N,e[14]=(y*A-m*R-g*v)*N,e[15]=(u*R-f*A+d*v)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,d=r*c,p=r*u,m=r*f,y=a*u,g=a*f,x=o*f,v=l*c,A=l*u,_=l*f,R=n.x,T=n.y,b=n.z;return s[0]=(1-(y+x))*R,s[1]=(p+_)*R,s[2]=(m-A)*R,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(d+x))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+A)*b,s[9]=(g-v)*b,s[10]=(1-(d+y))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ma.set(s[0],s[1],s[2]).length(),o=ma.set(s[4],s[5],s[6]).length(),l=ma.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xi.copy(this);let c=1/a,u=1/o,f=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=f,Xi.elements[9]*=f,Xi.elements[10]*=f,t.setFromRotationMatrix(Xi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Di,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Di)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Fa)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Di,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Di)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Fa)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ch.prototype.isMatrix4=!0;var ke=Ch,ma=new D,Xi=new ke,iy=new D(0,0,0),sy=new D(1,1,1),lr=new D,xc=new D,bi=new D,qm=new ke,Xm=new un,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xm.setFromEuler(this),this.setFromQuaternion(Xm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var el=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ry=0,Km=new D,ga=new un,Cs=new ke,bc=new D,No=new D,ay=new D,oy=new un,jm=new D(1,0,0),Ym=new D(0,1,0),Jm=new D(0,0,1),Zm={type:"added"},ly={type:"removed"},xa={type:"childadded",child:null},Sf={type:"childremoved",child:null},wf=!0,Tf=!0,fn=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Xn,n=new un,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new it}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=wf,this.matrixWorldAutoUpdate=Tf,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.multiply(ga),this}rotateOnWorldAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.premultiply(ga),this}rotateX(e){return this.rotateOnAxis(jm,e)}rotateY(e){return this.rotateOnAxis(Ym,e)}rotateZ(e){return this.rotateOnAxis(Jm,e)}translateOnAxis(e,t){return Km.copy(e).applyQuaternion(this.quaternion),this.position.add(Km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jm,e)}translateY(e){return this.translateOnAxis(Ym,e)}translateZ(e){return this.translateOnAxis(Jm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bc.copy(e):bc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(No,bc,this.up):Cs.lookAt(bc,No,this.up),this.quaternion.setFromRotationMatrix(Cs),s&&(Cs.extractRotation(s.matrixWorld),ga.setFromRotationMatrix(Cs),this.quaternion.premultiply(ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zm),xa.child=e,this.dispatchEvent(xa),xa.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ly),Sf.child=e,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zm),xa.child=e,this.dispatchEvent(xa),xa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,e,ay),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,oy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tf=e}};fn.DEFAULT_UP=new D(0,1,0);var rn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cy={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Af(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Id(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Af(a,r,e+1/3),this.g=Af(a,r,e),this.b=Af(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=mg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return gt.workingToColorSpace(qn.copy(this),e),Math.round(ft(qn.r*255,0,255))*65536+Math.round(ft(qn.g*255,0,255))*256+Math.round(ft(qn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(qn.copy(this),t);let n=qn.r,s=qn.g,r=qn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Yt){gt.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,s=qn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Dr),Ki.s===0&&(Ki.h=Dr.h),Dr.s===0&&(Dr.h=Ki.h);let n=jo(Ki.h,Dr.h,t),s=jo(Ki.s,Dr.s,t),r=jo(Ki.l,Dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Se;Se.NAMES=mg;var tl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ba=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ji=new D,Ps=new D,Ef=new D,Is=new D,ba=new D,ya=new D,$m=new D,Rf=new D,Cf=new D,Pf=new D,If=new Et,Lf=new Et,Df=new Et,Ga=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ji.subVectors(e,t),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ji.subVectors(s,t),Ps.subVectors(n,t),Ef.subVectors(e,t);let a=ji.dot(ji),o=ji.dot(Ps),l=ji.dot(Ef),c=Ps.dot(Ps),u=Ps.dot(Ef),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Is)===null?!1:Is.x>=0&&Is.y>=0&&Is.x+Is.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Is.x),l.addScaledVector(a,Is.y),l.addScaledVector(o,Is.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return If.setScalar(0),Lf.setScalar(0),Df.setScalar(0),If.fromBufferAttribute(e,t),Lf.fromBufferAttribute(e,n),Df.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(If,r.x),a.addScaledVector(Lf,r.y),a.addScaledVector(Df,r.z),a}static isFrontFacing(e,t,n,s){return ji.subVectors(n,t),Ps.subVectors(e,t),ji.cross(Ps).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ji.subVectors(this.c,this.b),Ps.subVectors(this.a,this.b),ji.cross(Ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ba.subVectors(s,n),ya.subVectors(r,n),Rf.subVectors(e,n);let l=ba.dot(Rf),c=ya.dot(Rf);if(l<=0&&c<=0)return t.copy(n);Cf.subVectors(e,s);let u=ba.dot(Cf),f=ya.dot(Cf);if(u>=0&&f<=u)return t.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ba,a);Pf.subVectors(e,r);let p=ba.dot(Pf),m=ya.dot(Pf);if(m>=0&&p<=m)return t.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ya,o);let g=u*m-p*f;if(g<=0&&f-u>=0&&p-m>=0)return $m.subVectors(r,s),o=(f-u)/(f-u+(p-m)),t.copy(s).addScaledVector($m,o);let x=1/(g+y+d);return a=y*x,o=d*x,t.copy(n).addScaledVector(ba,a).addScaledVector(ya,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yc.copy(n.boundingBox)),yc.applyMatrix4(e.matrixWorld),this.union(yc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fo),vc.subVectors(this.max,Fo),va.subVectors(e.a,Fo),_a.subVectors(e.b,Fo),Ma.subVectors(e.c,Fo),!Nf(hy,va,_a,Ma,vc)))return!1;cr.subVectors(_a,va),hr.subVectors(Ma,_a),Nr.subVectors(va,Ma);let t=[0,-cr.z,cr.y,0,-hr.z,hr.y,0,-Nr.z,Nr.y,cr.z,0,-cr.x,hr.z,0,-hr.x,Nr.z,0,-Nr.x,-cr.y,cr.x,0,-hr.y,hr.x,0,-Nr.y,Nr.x,0];return Nf(t,va,_a,Ma,vc)?(_c.crossVectors(cr,hr),t=[_c.x,_c.y,_c.z],Nf(t,va,_a,Ma,vc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ls=[new D,new D,new D,new D,new D,new D,new D,new D],Yi=new D,yc=new vi,va=new D,_a=new D,Ma=new D,cr=new D,hr=new D,Nr=new D,Fo=new D,vc=new D,_c=new D,Fr=new D,hy=[1,0,0,0,1,0,0,0,1];function Nf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fr.fromArray(i,r);let o=s.x*Math.abs(Fr.x)+s.y*Math.abs(Fr.y)+s.z*Math.abs(Fr.z),l=e.dot(Fr),c=t.dot(Fr),u=n.dot(Fr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var vn=new D,Mc=new fe,uy=0,Xt=class extends ls{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cd,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?xu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mc.fromBufferAttribute(this,t),Mc.applyMatrix3(e),this.setXY(t,Mc.x,Mc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ld(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dd(e,this.array)}};var Ha=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Va=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Kt=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},fy=new vi,Uo=new D,Ff=new D,ui=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fy.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);let t=Uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Uo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ff.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(Ff)),this.expandByPoint(Uo.copy(e.center).sub(Ff))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dy=0,Ii=new ke,Uf=new fn,Sa=new D,yi=new vi,zo=new vi,ss=new D,Sc=new D,wc=new D,Zt=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ub(e)?Va:Ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,n){return Ii.makeTranslation(e,t,n),this.applyMatrix4(Ii),this}scale(e,t,n){return Ii.makeScale(e,t,n),this.applyMatrix4(Ii),this}lookAt(e){return Uf.lookAt(e),Uf.updateMatrix(),this.applyMatrix4(Uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Sc.addVectors(this.boundingBox.min,yi.min),wc.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Sc),this.boundingBox.expandByPoint(wc)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];zo.setFromBufferAttribute(o),this.morphTargetsRelative?(Sc.addVectors(yi.min,zo.min),wc.addVectors(yi.max,zo.max),yi.expandByPoint(Sc),yi.expandByPoint(wc)):(yi.expandByPoint(zo.min),yi.expandByPoint(zo.max))}yi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ss.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ss));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ss.fromBufferAttribute(o,c),l&&(Sa.fromBufferAttribute(e,c),ss.add(Sa)),s=Math.max(s,n.distanceToSquared(ss))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new D,l[z]=new D;let u=new D,f=new D,d=new D,p=new fe,m=new fe,y=new fe,g=new D,x=new D;function v(z,C,L){c[z]=c[C]=c[L]=1,u.fromBufferAttribute(n,z),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),p.fromBufferAttribute(r,z),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,L),f.sub(u),d.sub(u),m.sub(p),y.sub(p);let U=1/(m.x*y.y-y.x*m.y);isFinite(U)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(U),x.copy(d).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(U),o[z].add(g),o[C].add(g),o[L].add(g),l[z].add(x),l[C].add(x),l[L].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let z=0,C=A.length;z<C;++z){let L=A[z],U=L.start,I=L.count;for(let E=U,N=Math.min(e.count,U+I);E<N;E+=3)v(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let _=new D,R=new D,T=new D,b=new D;function w(z){T.fromBufferAttribute(s,z),b.copy(T);let C=o[z];_.copy(C),_.sub(T.multiplyScalar(T.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(b.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(b,_).normalize()),R.crossVectors(b,C);let U=R.dot(l[z])<0?-1:1;a.setXYZW(z,_.x,_.y,_.z,U)}for(let z=0,C=n.count;z<C;++z)c[z]&&w(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,f=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ss.fromBufferAttribute(e,t),ss.normalize(),e.setXYZ(t,ss.x,ss.y,ss.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),p=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let x=0;x<u;x++)d[m++]=c[p++]}return new Xt(d,u,f)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cd,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ni=new D,dr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?xu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix4(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyNormalMatrix(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.transformDirection(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ld(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dd(e,this.data.array)}},zf=new D,py=new D,my=new it,Ji=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zf.subVectors(n,t).cross(py.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(zf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||my.getNormalMatrix(e),s=this.coplanarPoint(zf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gy=0,si=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gy++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=eo,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hd,this.blendDst=_l,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zc,this.stencilZFail=Zc,this.stencilZPass=Zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ji().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wa=class extends si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wa,ko=new D,Ta=new D,Aa=new D,Ea=new fe,Oo=new fe,gg=new ke,Tc=new D,Bo=new D,Ac=new D,e0=new fe,kf=new fe,t0=new fe,nl=class extends fn{constructor(e=new Wa){if(super(),this.isSprite=!0,this.type="Sprite",wa===void 0){wa=new Zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gr(t,5);wa.setIndex([0,1,2,0,2,3]),wa.setAttribute("position",new dr(n,3,0,!1)),wa.setAttribute("uv",new dr(n,2,3,!1))}this.geometry=wa,this.material=e,this.center=new fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ta.setFromMatrixScale(this.matrixWorld),gg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Aa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ta.multiplyScalar(-Aa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ec(Tc.set(-.5,-.5,0),Aa,a,Ta,s,r),Ec(Bo.set(.5,-.5,0),Aa,a,Ta,s,r),Ec(Ac.set(.5,.5,0),Aa,a,Ta,s,r),e0.set(0,0),kf.set(1,0),t0.set(1,1);let o=e.ray.intersectTriangle(Tc,Bo,Ac,!1,ko);if(o===null&&(Ec(Bo.set(-.5,.5,0),Aa,a,Ta,s,r),kf.set(0,1),o=e.ray.intersectTriangle(Tc,Ac,Bo,!1,ko),o===null))return;let l=e.ray.origin.distanceTo(ko);l<e.near||l>e.far||t.push({distance:l,point:ko.clone(),uv:Ga.getInterpolation(ko,Tc,Bo,Ac,e0,kf,t0,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ec(i,e,t,n,s,r){Ea.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Oo.x=r*Ea.x-s*Ea.y,Oo.y=s*Ea.x+r*Ea.y):Oo.copy(Ea),i.copy(e),i.x+=Oo.x,i.y+=Oo.y,i.applyMatrix4(gg)}var Ds=new D,Of=new D,Rc=new D,Cc=new D,Hr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ds.copy(this.origin).addScaledVector(this.direction,t),Ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Of.copy(e).add(t).multiplyScalar(.5),Rc.copy(t).sub(e).normalize(),Cc.copy(this.origin).sub(Of);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Rc),o=Cc.dot(this.direction),l=-Cc.dot(Rc),c=Cc.lengthSq(),u=Math.abs(1-a*a),f,d,p,m;if(u>0)if(f=a*l-o,d=a*o-l,m=r*u,f>=0)if(d>=-m)if(d<=m){let y=1/u;f*=y,d*=y,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Of).addScaledVector(Rc,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ds.subVectors(e.center,this.origin);let n=Ds.dot(this.direction),s=Ds.dot(Ds)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ds)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,d=e.y-a.y,p=e.z-a.z,m=t.x-a.x,y=t.y-a.y,g=t.z-a.z,x=n.x-a.x,v=n.y-a.y,A=n.z-a.z,_=Math.abs(l),R=Math.abs(c),T=Math.abs(u),b,w,z,C,L,U,I,E,N,O,G,X;if(_>=R&&_>=T?(z=l,U=f,N=m,X=x,l>=0?(b=c,w=u,C=d,L=p,I=y,E=g,O=v,G=A):(b=u,w=c,C=p,L=d,I=g,E=y,O=A,G=v)):R>=T?(z=c,U=d,N=y,X=v,c>=0?(b=u,w=l,C=p,L=f,I=g,E=m,O=A,G=x):(b=l,w=u,C=f,L=p,I=m,E=g,O=x,G=A)):(z=u,U=p,N=g,X=A,u>=0?(b=l,w=c,C=f,L=d,I=m,E=y,O=x,G=v):(b=c,w=l,C=d,L=f,I=y,E=m,O=v,G=x)),z===0)return null;let j=b/z,J=w/z,oe=1/z,ue=C-j*U,at=L-J*U,te=I-j*N,we=E-J*N,Ie=O-j*X,He=G-J*X,ve=Ie*we-He*te,Ke=ue*He-at*Ie,cn=te*at-we*ue;if(s){if(ve<0||Ke<0||cn<0)return null}else if((ve<0||Ke<0||cn<0)&&(ve>0||Ke>0||cn>0))return null;let We=ve+Ke+cn;if(We===0)return null;let St=oe*(ve*U+Ke*N+cn*X);return(We>0?St<0:St>0)?null:this.at(St/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},n0=new ke,Ur=new Hr,Pc=new ui,i0=new D,Ic=new D,Lc=new D,Dc=new D,s0=new D,r0=new D,a0=new D,Nc=new fe,Fc=new fe,Uc=new fe,Bf=new Et,zc=new Et,o0=new D,kc=new D,vt=class extends fn{constructor(e=new Zt,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){zc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Bf.fromBufferAttribute(a[c],t),o?zc.addScaledVector(Bf,f):zc.addScaledVector(Bf.sub(n),f))}n.add(zc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pc.copy(n.boundingSphere),Pc.applyMatrix4(r),Ur.copy(e.ray).recast(e.near),!(Pc.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(Pc,i0)===null||Ur.origin.distanceToSquared(i0)>(e.far-e.near)**2))&&(n0.copy(r).invert(),Ur.copy(e.ray).applyMatrix4(n0),!(n.boundingBox!==null&&Ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ur)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=a[g.materialIndex],v=Math.max(g.start,p.start),A=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,R=A;_<R;_+=3){let T=o.getX(_),b=o.getX(_+1),w=o.getX(_+2);s=Oc(this,x,e,n,c,u,f,T,b,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let v=o.getX(g),A=o.getX(g+1),_=o.getX(g+2);s=Oc(this,a,e,n,c,u,f,v,A,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=a[g.materialIndex],v=Math.max(g.start,p.start),A=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,R=A;_<R;_+=3){let T=_,b=_+1,w=_+2;s=Oc(this,x,e,n,c,u,f,T,b,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let v=g,A=g+1,_=g+2;s=Oc(this,a,e,n,c,u,f,v,A,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function xy(i,e,t,n,s,r,a,o){let l;if(e.side===ai?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ds,o),l===null)return null;kc.copy(o),kc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(kc);return c<t.near||c>t.far?null:{distance:c,point:kc.clone(),object:i}}function Oc(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ic),i.getVertexAttribute("position",l,Lc),i.getVertexAttribute("position",c,Dc);let u=xy(i,e,t,n,Ic,Lc,Dc,o0);if(u){let f=new D;Ga.getBarycoord(o0,Ic,Lc,Dc,f),s&&(i.getVertexAttribute("uv",o,Nc),i.getVertexAttribute("uv",l,Fc),i.getVertexAttribute("uv",c,Uc),u.uv=new fe().addScaledVector(Nc,f.x).addScaledVector(Fc,f.y).addScaledVector(Uc,f.z)),r&&(i.getVertexAttribute("uv1",o,Nc),i.getVertexAttribute("uv1",l,Fc),i.getVertexAttribute("uv1",c,Uc),u.uv1=new fe().addScaledVector(Nc,f.x).addScaledVector(Fc,f.y).addScaledVector(Uc,f.z)),a&&(i.getVertexAttribute("normal",o,s0),i.getVertexAttribute("normal",l,r0),i.getVertexAttribute("normal",c,a0),u.normal=new D().addScaledVector(s0,f.x).addScaledVector(r0,f.y).addScaledVector(a0,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Ga.getNormal(Ic,Lc,Dc,d.normal),u.face=d,u.barycoord=f}return u}var Go=new Et,l0=new Et,c0=new Et,h0=new Et,Ho=new Et,Bc=new D,Gf=new ui,u0=new ke,Hf=new Hr,il=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yf,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bc),this.boundingBox.expandByPoint(Bc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bc),this.boundingSphere.expandByPoint(Bc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gf.copy(this.boundingSphere),Gf.applyMatrix4(s),e.ray.intersectsSphere(Gf)!==!1&&(u0.copy(s).invert(),Hf.copy(e.ray).applyMatrix4(u0),!(this.boundingBox!==null&&Hf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hf)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ho.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ho),n.x=Ho.x,n.y=Ho.y,n.z=Ho.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;l0.fromBufferAttribute(s.attributes.skinIndex,e),c0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Go.copy(t),t.set(0,0,0,0)):(Go.set(t.x,t.y,t.z,1),t.set(0,0,0)),Go.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=c0.getComponent(r);if(a!==0){let o=l0.getComponent(r);h0.copy(Go).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(h0,a)}}return t.isVector4&&(t.w=Go.w),t.applyMatrix4(this.bindMatrixInverse)}},qa=class extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xa=class extends En{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Jt,u=Jt,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},f0=new ke,by=new ke,sl=class i{constructor(e=[],t=[]){this.uuid=xs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:by;f0.multiplyMatrices(o,t[r]),f0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xa(t,e,e,Ui,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new qa),this.bones.push(a),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},_i=class extends Xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ra=new ke,d0=new ke,Gc=[],p0=new vi,yy=new ke,Vo=new vt,Wo=new ui,cs=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ra),p0.copy(e.boundingBox).applyMatrix4(Ra),this.boundingBox.union(p0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ra),Wo.copy(e.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),e.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ra),d0.multiplyMatrices(n,Ra),Vo.matrixWorld=d0,Vo.raycast(e,Gc);for(let a=0,o=Gc.length;a<o;a++){let l=Gc[a];l.instanceId=r,l.object=this,t.push(l)}Gc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xa(new Float32Array(s*this.count),s,this.count,Uh,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zr=new ui,vy=new fe(.5,.5),Hc=new D,pr=class{constructor(e=new Ji,t=new Ji,n=new Ji,s=new Ji,r=new Ji,a=new Ji){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],p=r[7],m=r[8],y=r[9],g=r[10],x=r[11],v=r[12],A=r[13],_=r[14],R=r[15];if(s[0].setComponents(c-a,p-u,x-m,R-v).normalize(),s[1].setComponents(c+a,p+u,x+m,R+v).normalize(),s[2].setComponents(c+o,p+f,x+y,R+A).normalize(),s[3].setComponents(c-o,p-f,x-y,R-A).normalize(),n)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,p-d,x-g,R-_).normalize();else if(s[4].setComponents(c-l,p-d,x-g,R-_).normalize(),t===Di)s[5].setComponents(c+l,p+d,x+g,R+_).normalize();else if(t===Fa)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){zr.center.set(0,0,0);let t=vy.distanceTo(e.center);return zr.radius=.7071067811865476+t,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Hc.x=s.normal.x>0?e.max.x:e.min.x,Hc.y=s.normal.y>0?e.max.y:e.min.y,Hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},m0=new ke,lh=class i{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];m0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new pr),n[s].setFromProjectionMatrix(m0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new pr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ka=class extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ch=new D,hh=new D,g0=new ke,qo=new Hr,Vc=new ui,Vf=new D,x0=new D,Vr=class extends fn{constructor(e=new Zt,t=new Ka){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ch.fromBufferAttribute(t,s-1),hh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ch.distanceTo(hh);e.setAttribute("lineDistance",new Kt(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vc.copy(n.boundingSphere),Vc.applyMatrix4(s),Vc.radius+=r,e.ray.intersectsSphere(Vc)===!1)return;g0.copy(s).invert(),qo.copy(e.ray).applyMatrix4(g0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=p,g=m-1;y<g;y+=c){let x=u.getX(y),v=u.getX(y+1),A=Wc(this,e,qo,l,x,v,y);A&&t.push(A)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(p),x=Wc(this,e,qo,l,y,g,m-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let y=p,g=m-1;y<g;y+=c){let x=Wc(this,e,qo,l,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=Wc(this,e,qo,l,m-1,p,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ch.fromBufferAttribute(o,s),hh.fromBufferAttribute(o,r),t.distanceSqToSegment(ch,hh,Vf,x0)>n)return;Vf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vf);if(!(c<e.near||c>e.far))return{distance:c,point:x0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var b0=new D,y0=new D,rl=class extends Vr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)b0.fromBufferAttribute(t,s),y0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+b0.distanceTo(y0);e.setAttribute("lineDistance",new Kt(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},al=class extends Vr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ja=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},v0=new ke,ed=new Hr,qc=new ui,Xc=new D,Us=class extends fn{constructor(e=new Zt,t=new ja){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(s),qc.radius+=r,e.ray.intersectsSphere(qc)===!1)return;v0.copy(s).invert(),ed.copy(e.ray).applyMatrix4(v0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,y=p;m<y;m++){let g=c.getX(m);Xc.fromBufferAttribute(f,g),_0(Xc,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=d,y=p;m<y;m++)Xc.fromBufferAttribute(f,m),_0(Xc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _0(i,e,t,n,s,r,a){let o=ed.distanceSqToPoint(i);if(o<t){let l=new D;ed.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ol=class extends En{constructor(e=[],t=qs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zi=class extends En{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zs=class extends En{constructor(e,t,n=$i,s,r,a,o=Jt,l=Jt,c,u=os,f=1){if(u!==os&&u!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ka(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ll=class extends zs{constructor(e,t=$i,n=qs,s,r,a=Jt,o=Jt,l,c=os){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cl=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nt=class i extends Zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2));function m(y,g,x,v,A,_,R,T,b,w,z){let C=_/b,L=R/w,U=_/2,I=R/2,E=T/2,N=b+1,O=w+1,G=0,X=0,j=new D;for(let J=0;J<O;J++){let oe=J*L-I;for(let ue=0;ue<N;ue++){let at=ue*C-U;j[y]=at*v,j[g]=oe*A,j[x]=E,c.push(j.x,j.y,j.z),j[y]=0,j[g]=0,j[x]=T>0?1:-1,u.push(j.x,j.y,j.z),f.push(ue/b),f.push(1-J/w),G+=1}}for(let J=0;J<w;J++)for(let oe=0;oe<b;oe++){let ue=d+oe+N*J,at=d+oe+N*(J+1),te=d+(oe+1)+N*(J+1),we=d+(oe+1)+N*J;l.push(ue,at,we),l.push(at,te,we),X+=6}o.addGroup(p,X,z),p+=X,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hs=class i extends Zt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],m=0,y=[],g=n/2,x=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(p,2));function v(){let _=new D,R=new D,T=0,b=(t-e)/n;for(let w=0;w<=r;w++){let z=[],C=w/r,L=C*(t-e)+e;for(let U=0;U<=s;U++){let I=U/s,E=I*l+o,N=Math.sin(E),O=Math.cos(E);R.x=L*N,R.y=-C*n+g,R.z=L*O,f.push(R.x,R.y,R.z),_.set(N,b,O).normalize(),d.push(_.x,_.y,_.z),p.push(I,1-C),z.push(m++)}y.push(z)}for(let w=0;w<s;w++)for(let z=0;z<r;z++){let C=y[z][w],L=y[z+1][w],U=y[z+1][w+1],I=y[z][w+1];(e>0||z!==0)&&(u.push(C,L,I),T+=3),(t>0||z!==r-1)&&(u.push(L,U,I),T+=3)}c.addGroup(x,T,0),x+=T}function A(_){let R=m,T=new fe,b=new D,w=0,z=_===!0?e:t,C=_===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*C,0),d.push(0,C,0),p.push(.5,.5),m++;let L=m;for(let U=0;U<=s;U++){let E=U/s*l+o,N=Math.cos(E),O=Math.sin(E);b.x=z*O,b.y=g*C,b.z=z*N,f.push(b.x,b.y,b.z),d.push(0,C,0),T.x=N*.5+.5,T.y=O*.5*C+.5,p.push(T.x,T.y),m++}for(let U=0;U<s;U++){let I=R+U,E=L+U;_===!0?u.push(E,E+1,I):u.push(E+1,E,I),w+=3}c.addGroup(x,w,_===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new fe:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new ke;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ft(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ft(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hl=class extends Fi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uh=class extends hl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,p*=u,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var M0=new D,S0=new D,Wf=new Nd,qf=new Nd,Xf=new Nd,Ya=class extends Fi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(S0.subVectors(s[0],s[1]).add(s[0]),c=S0);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(M0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=M0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Wf.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,y,g),qf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,y,g),Xf.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Wf.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),qf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Xf.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Wf.calc(l),qf.calc(l),Xf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function w0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function _y(i,e){let t=1-i;return t*t*e}function My(i,e){return 2*(1-i)*i*e}function Sy(i,e){return i*i*e}function Yo(i,e,t,n){return _y(i,e)+My(i,t)+Sy(i,n)}function wy(i,e){let t=1-i;return t*t*t*e}function Ty(i,e){let t=1-i;return 3*t*t*i*e}function Ay(i,e){return 3*(1-i)*i*i*e}function Ey(i,e){return i*i*i*e}function Jo(i,e,t,n,s){return wy(i,e)+Ty(i,t)+Ay(i,n)+Ey(i,s)}var fh=class extends Fi{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jo(e,s.x,r.x,a.x,o.x),Jo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dh=class extends Fi{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jo(e,s.x,r.x,a.x,o.x),Jo(e,s.y,r.y,a.y,o.y),Jo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ph=class extends Fi{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mh=class extends Fi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gh=class extends Fi{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Yo(e,s.x,r.x,a.x),Yo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Fi{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Yo(e,s.x,r.x,a.x),Yo(e,s.y,r.y,a.y),Yo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xh=class extends Fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(w0(o,l.x,c.x,u.x,f.x),w0(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},Ry=Object.freeze({__proto__:null,ArcCurve:uh,CatmullRomCurve3:Ya,CubicBezierCurve:fh,CubicBezierCurve3:dh,EllipseCurve:hl,LineCurve:ph,LineCurve3:mh,QuadraticBezierCurve:gh,QuadraticBezierCurve3:ul,SplineCurve:xh});var dt=class i extends Zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,d=t/l,p=[],m=[],y=[],g=[];for(let x=0;x<u;x++){let v=x*d-a;for(let A=0;A<c;A++){let _=A*f-r;m.push(_,-v,0),y.push(0,0,1),g.push(A/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let A=v+c*x,_=v+c*(x+1),R=v+1+c*(x+1),T=v+1+c*x;p.push(A,_,T),p.push(_,R,T)}this.setIndex(p),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(y,3)),this.setAttribute("uv",new Kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var fl=class i extends Zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=new D,p=new D,m=new D;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let x=0;x<=s;x++){let v=x/s*r;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(p,d).normalize(),u.push(m.x,m.y,m.z),f.push(x/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,A=(s+1)*(y-1)+g,_=(s+1)*y+g;l.push(x,v,_),l.push(v,A,_)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var dl=class i extends Zt{constructor(e=new ul(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new fe,u=new D,f=[],d=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(p,2));function y(){for(let A=0;A<t;A++)g(A);g(r===!1?t:0),v(),x()}function g(A){u=e.getPointAt(A/t,u);let _=a.normals[A],R=a.binormals[A];for(let T=0;T<=s;T++){let b=T/s*Math.PI*2,w=Math.sin(b),z=-Math.cos(b);l.x=z*_.x+w*R.x,l.y=z*_.y+w*R.y,l.z=z*_.z+w*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function x(){for(let A=1;A<=t;A++)for(let _=1;_<=s;_++){let R=(s+1)*(A-1)+(_-1),T=(s+1)*A+(_-1),b=(s+1)*A+_,w=(s+1)*(A-1)+_;m.push(R,T,w),m.push(T,b,w)}}function v(){for(let A=0;A<=t;A++)for(let _=0;_<=s;_++)c.x=A/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ry[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Zr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(T0(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(T0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jn(i){let e={};for(let t=0;t<i.length;t++){let n=Zr(i[t]);for(let s in n)e[s]=n[s]}return e}function T0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Nl={clone:Zr,merge:jn},Py=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Py,this.fragmentShader=Iy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=Cy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bh=class extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fi=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ri=class extends fi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yh=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vh=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ly(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function A0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Dy(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_h=class extends us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zf,endingEnd:Zf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $f:r=e,o=2*t-n;break;case Qf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $f:a=e,l=2*n-t;break;case Qf:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,x=-d*g+2*d*y-d*m,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,A=(-1-p)*g+(1.5+p)*y+.5*m,_=p*g-p*y;for(let R=0;R!==o;++R)r[R]=x*a[u+R]+v*a[c+R]+A*a[l+R]+_*a[f+R];return r}},Mh=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},Sh=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wh=class extends us{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let d=o*2,p=e-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],x=p*d+m*2,v=f[x],A=f[x+1],_=e*d+m*2,R=u[_],T=u[_+1],b=Fy(n,t,v,R,s);r[m]=xg(b,y,A,T,g)}return r}};function xg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ny(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Fy(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=xg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ny(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var di=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Xo(e.settings)&&(n.settings={inTangents:fr(e.settings.inTangents,Array),outTangents:fr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case Or:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break;case Jf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Jc;case this.InterpolantFactoryMethodBezier:return Jf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Xo(this.settings)&&(E0(this.settings.inTangents,e),E0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Xo(this.settings)&&(R0(this.settings.inTangents,e),R0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&kb(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let m=0;m!==n;++m){let y=t[f+m];if(y!==t[d+m]||y!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function E0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function R0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Or;var ks=class extends di{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=kr;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends di{constructor(e,t,n,s){super(e,t,n,s)}};pl.prototype.ValueTypeName="color";var Os=class extends di{constructor(e,t,n,s){super(e,t,n,s)}};Os.prototype.ValueTypeName="number";var Th=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},Bs=class extends di{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Th(this.times,this.values,this.getValueSize(),e)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends di{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=kr;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends di{constructor(e,t,n,s){super(e,t,n,s)}};mr.prototype.ValueTypeName="vector";var ml=class{constructor(e="",t=-1,n=[],s=ng){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=xs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(zy(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(di.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Ly(l);l=A0(l,1,u),c=A0(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Os(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let f=u[1],d=s[f];d||(s[f]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Uy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Os;case"vector":case"vector2":case"vector3":case"vector4":return mr;case"color":return pl;case"quaternion":return Bs;case"bool":case"boolean":return ks;case"string":return Gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function zy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Uy(i.type);if(i.times===void 0){let n=[],s=[];Dy(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Xo(i.settings)&&(t.settings={inTangents:fr(i.settings.inTangents,Float32Array),outTangents:fr(i.settings.outTangents,Float32Array)}),t}var as={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(C0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!C0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function C0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ah=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bg=new Ah,fs=class{constructor(e){this.manager=e!==void 0?e:bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns={},td=class extends Error{constructor(e,t){super(e),this.response=t}},Ja=class extends fs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=as.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ns[e]!==void 0){Ns[e].push({onLoad:t,onProgress:n,onError:s});return}Ns[e]=[],Ns[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ns[e],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0,y=0,g=new ReadableStream({start(x){v();function v(){f.read().then(({done:A,value:_})=>{if(A)x.close();else{y+=_.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:p});for(let T=0,b=u.length;T<b;T++){let w=u[T];w.onProgress&&w.onProgress(R)}x.enqueue(_),v()}},A=>{x.error(A)})}}});return new Response(g)}else throw new td(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{as.add(`file:${e}`,c);let u=Ns[e];delete Ns[e];for(let f=0,d=u.length;f<d;f++){let p=u[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Ns[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ns[e];for(let f=0,d=u.length;f<d;f++){let p=u[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ca=new WeakMap,Eh=class extends fs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=as.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Ca.get(a);f===void 0&&(f=[],Ca.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Ua("img");function l(){u(),t&&t(this);let f=Ca.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}Ca.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),as.remove(`image:${e}`);let d=Ca.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(f)}Ca.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),as.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Wr=class extends fs{constructor(e){super(e)}load(e,t,n,s){let r=new En,a=new Eh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},qr=class extends fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},gl=class extends qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kf=new ke,P0=new D,I0=new D,Za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;P0.setFromMatrixPosition(e.matrixWorld),t.position.copy(P0),I0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(I0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Kf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Kf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Fa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kc=new D,jc=new un,rs=new D,xl=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kc,jc,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,jc,rs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Kc,jc,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,jc,rs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ur=new D,L0=new fe,D0=new fe,hn=class extends xl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,L0,D0),t.subVectors(D0,L0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nd=class extends Za{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Br*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xr=class extends qr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new nd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},id=class extends Za{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},bl=class extends qr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new id}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends xl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sd=class extends Za{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new sd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ws=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},yl=class extends Zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var jf=new WeakMap,vl=class extends fs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=as.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{jf.has(a)===!0?(s&&s(jf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return as.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),jf.set(l,c),as.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});as.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pa=-90,Ia=1,$a=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Pa,Ia,e,t);s.layers=this.layers,this.add(s);let r=new hn(Pa,Ia,e,t);r.layers=this.layers,this.add(r);let a=new hn(Pa,Ia,e,t);a.layers=this.layers,this.add(a);let o=new hn(Pa,Ia,e,t);o.layers=this.layers,this.add(o);let l=new hn(Pa,Ia,e,t);l.layers=this.layers,this.add(l);let c=new hn(Pa,Ia,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Rh=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ud="\\[\\]\\.:\\/",ky=new RegExp("["+Ud+"]","g"),zd="[^"+Ud+"]",Oy="[^"+Ud.replace("\\.","")+"]",By=/((?:WC+[\/:])*)/.source.replace("WC",zd),Gy=/(WCOD+)?/.source.replace("WCOD",Oy),Hy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zd),Vy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zd),Wy=new RegExp("^"+By+Gy+Hy+Vy+"$"),qy=["material","materials","bones","map"],Yc=["__proto__","constructor","prototype"],rd=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ky,"")}static parseTrackName(e){let t=Wy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yc.includes(n)||Yc.includes(t.objectIndex)||Yc.includes(s)||Yc.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=rd;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UT=new Float32Array(1);var Vd=class Vd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Vd.prototype.isMatrix2=!0;var ad=Vd;function kd(i,e,t,n){let s=Xy(n);switch(t){case Sd:return i*e;case Uh:return i*e/s.components*s.byteLength;case zh:return i*e/s.components*s.byteLength;case xr:return i*e*2/s.components*s.byteLength;case kh:return i*e*2/s.components*s.byteLength;case wd:return i*e*3/s.components*s.byteLength;case Ui:return i*e*4/s.components*s.byteLength;case Oh:return i*e*4/s.components*s.byteLength;case Al:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gh:case Vh:return Math.max(i,16)*Math.max(e,8)/4;case Bh:case Hh:return Math.max(i,8)*Math.max(e,8)/2;case Wh:case qh:case Kh:case jh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xh:case Pl:case Yh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $h:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case iu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case su:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case au:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ou:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hu:case uu:case fu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case du:case pu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Il:case mu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xy(i){switch(i){case pi:case yd:return{byteLength:1,components:1};case no:case vd:case Rn:return{byteLength:2,components:1};case Nh:case Fh:return{byteLength:2,components:4};case $i:case Dh:case Kn:return{byteLength:4,components:1};case _d:case Md:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jy(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let f=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,f);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let y=d[p],g=d[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,y=d.length;m<y;m++){let g=d[m];i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Yy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jy=`#ifdef USE_ALPHAHASH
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
#endif`,Zy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$y=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tv=`#ifdef USE_AOMAP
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
#endif`,nv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iv=`#ifdef USE_BATCHING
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
#endif`,sv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ov=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lv=`#ifdef USE_IRIDESCENCE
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
#endif`,cv=`#ifdef USE_BUMPMAP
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bv=`#define PI 3.141592653589793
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
} // validated`,yv=`vec3 transformedNormal = objectNormal;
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
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_v=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Av=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fv=`#ifdef USE_GRADIENTMAP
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
}`,Uv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ov=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bv=`#ifdef USE_ANISOTROPY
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
#endif`,Gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qv=`PhysicalMaterial material;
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
#endif`,Xv=`uniform sampler2D dfgLUT;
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
}`,Kv=`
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s_=`#if defined( USE_POINTS_UV )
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
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l_=`#if defined( USE_MORPHCOLORS )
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
#endif`,c_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`#ifdef USE_MORPHTARGETS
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
#endif`,u_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x_=`#ifdef USE_NORMALMAP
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
#endif`,b_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,__=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D_=`float getShadowMask() {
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
}`,N_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,U_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,k_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y_=`uniform sampler2D t2D;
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform float backgroundBlurriness;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`#include <common>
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
}`,t1=`#if DEPTH_PACKING == 3200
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
}`,n1=`#define DISTANCE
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
}`,i1=`#define DISTANCE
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`uniform float scale;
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#define LAMBERT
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
}`,u1=`#define LAMBERT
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
}`,f1=`#define MATCAP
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
}`,d1=`#define MATCAP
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
}`,p1=`#define NORMAL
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
}`,m1=`#define NORMAL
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
}`,g1=`#define PHONG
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
}`,x1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,v1=`#define TOON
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
}`,_1=`#define TOON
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
}`,M1=`uniform float size;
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
}`,S1=`uniform vec3 diffuse;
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
}`,w1=`#include <common>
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
}`,T1=`uniform vec3 color;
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
}`,A1=`uniform float rotation;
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
}`,E1=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Yy,alphahash_pars_fragment:Jy,alphamap_fragment:Zy,alphamap_pars_fragment:$y,alphatest_fragment:Qy,alphatest_pars_fragment:ev,aomap_fragment:tv,aomap_pars_fragment:nv,batching_pars_vertex:iv,batching_vertex:sv,begin_vertex:rv,beginnormal_vertex:av,bsdfs:ov,iridescence_fragment:lv,bumpmap_pars_fragment:cv,clipping_planes_fragment:hv,clipping_planes_pars_fragment:uv,clipping_planes_pars_vertex:fv,clipping_planes_vertex:dv,color_fragment:pv,color_pars_fragment:mv,color_pars_vertex:gv,color_vertex:xv,common:bv,defaultnormal_vertex:yv,displacementmap_pars_vertex:vv,displacementmap_vertex:_v,emissivemap_fragment:Mv,emissivemap_pars_fragment:Sv,colorspace_fragment:wv,colorspace_pars_fragment:Tv,envmap_fragment:Av,envmap_common_pars_fragment:Ev,envmap_pars_fragment:Rv,envmap_pars_vertex:Cv,envmap_physical_pars_fragment:Bv,envmap_vertex:Pv,fog_vertex:Iv,fog_pars_vertex:Lv,fog_fragment:Dv,fog_pars_fragment:Nv,gradientmap_pars_fragment:Fv,lightmap_pars_fragment:Uv,lights_lambert_fragment:zv,lights_lambert_pars_fragment:kv,lights_pars_begin:Ov,lights_toon_fragment:Gv,lights_toon_pars_fragment:Hv,lights_phong_fragment:Vv,lights_phong_pars_fragment:Wv,lights_physical_fragment:qv,lights_physical_pars_fragment:Xv,lights_fragment_begin:Kv,lights_fragment_maps:jv,lights_fragment_end:Yv,lightprobes_pars_fragment:Jv,logdepthbuf_fragment:Zv,logdepthbuf_pars_fragment:$v,logdepthbuf_pars_vertex:Qv,logdepthbuf_vertex:e_,map_fragment:t_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:s_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:a_,morphinstance_vertex:o_,morphcolor_vertex:l_,morphnormal_vertex:c_,morphtarget_pars_vertex:h_,morphtarget_vertex:u_,normal_fragment_begin:f_,normal_fragment_maps:d_,normal_pars_fragment:p_,normal_pars_vertex:m_,normal_vertex:g_,normalmap_pars_fragment:x_,clearcoat_normal_fragment_begin:b_,clearcoat_normal_fragment_maps:y_,clearcoat_pars_fragment:v_,iridescence_pars_fragment:__,opaque_fragment:M_,packing:S_,premultiplied_alpha_fragment:w_,project_vertex:T_,dithering_fragment:A_,dithering_pars_fragment:E_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:C_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:I_,shadowmap_vertex:L_,shadowmask_pars_fragment:D_,skinbase_vertex:N_,skinning_pars_vertex:F_,skinning_vertex:U_,skinnormal_vertex:z_,specularmap_fragment:k_,specularmap_pars_fragment:O_,tonemapping_fragment:B_,tonemapping_pars_fragment:G_,transmission_fragment:H_,transmission_pars_fragment:V_,uv_pars_fragment:W_,uv_pars_vertex:q_,uv_vertex:X_,worldpos_vertex:K_,background_vert:j_,background_frag:Y_,backgroundCube_vert:J_,backgroundCube_frag:Z_,cube_vert:$_,cube_frag:Q_,depth_vert:e1,depth_frag:t1,distance_vert:n1,distance_frag:i1,equirect_vert:s1,equirect_frag:r1,linedashed_vert:a1,linedashed_frag:o1,meshbasic_vert:l1,meshbasic_frag:c1,meshlambert_vert:h1,meshlambert_frag:u1,meshmatcap_vert:f1,meshmatcap_frag:d1,meshnormal_vert:p1,meshnormal_frag:m1,meshphong_vert:g1,meshphong_frag:x1,meshphysical_vert:b1,meshphysical_frag:y1,meshtoon_vert:v1,meshtoon_frag:_1,points_vert:M1,points_frag:S1,shadow_vert:w1,shadow_frag:T1,sprite_vert:A1,sprite_frag:E1},zl=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ol(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nt(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ai,blending:jr});r.uniforms.tEquirect.value=t;let a=new vt(s,r),o=t.minFilter;return t.minFilter===ms&&(t.minFilter=An),new $a(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},_u=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $a(1,10,null),this._boxMesh=new vt(new Nt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===qs||e.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=vg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mu(i,e,t){return new zl(i,{minFilter:ms,generateMipmaps:e,type:Rn,colorSpace:ii,depthBuffer:t})}function ao(i,e,t){return new Mt({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:ai,blending:jr,depthTest:!1,depthWrite:!1})}function yg(i){return ao(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vg(i){return ao(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var R1=256,_g=256,C1=512,Xd=class{constructor(e){this._cubeMapGenerator=new _u(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Dl(6/r),16),R1),o=Math.min(2*a,_g),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Mu(a,!1,!1),n.texture.minFilter=An);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=P1());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===qs||e.mapping===gr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Dl(s),_g),C1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function P1(){return ao("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},ys={basic:{uniforms:jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:jn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:jn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Se(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:jn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:jn([Ee.points,Ee.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:jn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:jn([Ee.common,Ee.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:jn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:jn([Ee.sprite,Ee.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:jn([Ee.common,Ee.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:jn([Ee.lights,Ee.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};ys.physical={uniforms:jn([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var yu={r:0,b:0,g:0},I1=new ke,Gg=new it;Gg.set(-1,0,0,0,1,0,0,0,1);function L1(i,e,t,n,s,r){let a=new Se(0),o=s===!0?0:1,l,c,u=null,f=0,d=null,p=new WeakMap,m=null;function y(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let b=T.mapping;(b===qs||b===gr||b===Sl||b===wl)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(R):T=e.get(T)}return T}function g(R){let T=R.background,b=p.get(R);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},p.set(R,b));let w=R.backgroundBlurriness;if(b.texture!==T||b.version!==T.pmremVersion||b.blurriness!==w){let z=T.image;if(!(z&&(T.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;m===null&&(m=new Xd(i)),b.renderTarget=m.fromTexture(T,w,b.renderTarget),b.texture!==T&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),T.addEventListener("dispose",b.onTextureDispose),b.texture=T),b.version=T.pmremVersion,b.blurriness=w}return b.renderTarget.texture}function x(R){let T=!1,b=y(R);b===null?A(a,o):b&&b.isColor&&(A(b,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,T){let b=y(T);b&&b.isCubeTexture?(c===void 0&&(c=new vt(new Nt(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Zr(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,z,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gg),c.material.toneMapped=gt.getTransfer(b.colorSpace)!==Ut,(u!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new vt(new dt(2,2),new Mt({name:"BackgroundMaterial",uniforms:Zr(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=gt.getTransfer(b.colorSpace)!==Ut,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,T){R.getRGB(yu,Fd(i)),t.buffers.color.setClear(yu.r,yu.g,yu.b,T,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:x,addToRenderList:v,dispose:_}}function D1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,U,I,E,N){let O=!1,G=f(L,E,I,U);r!==G&&(r=G,c(r.object)),O=p(L,E,I,N),O&&m(L,E,I,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(L,U,I,E),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function f(L,U,I,E){let N=E.wireframe===!0,O=n[U.id];O===void 0&&(O={},n[U.id]=O);let G=L.isInstancedMesh===!0?L.id:0,X=O[G];X===void 0&&(X={},O[G]=X);let j=X[I.id];j===void 0&&(j={},X[I.id]=j);let J=j[N];return J===void 0&&(J=d(l()),j[N]=J),J}function d(L){let U=[],I=[],E=[];for(let N=0;N<t;N++)U[N]=0,I[N]=0,E[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:E,object:L,attributes:{},index:null}}function p(L,U,I,E){let N=r.attributes,O=U.attributes,G=0,X=I.getAttributes();for(let j in X)if(X[j].location>=0){let oe=N[j],ue=O[j];if(ue===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor)),oe===void 0||oe.attribute!==ue||ue&&oe.data!==ue.data)return!0;G++}return r.attributesNum!==G||r.index!==E}function m(L,U,I,E){let N={},O=U.attributes,G=0,X=I.getAttributes();for(let j in X)if(X[j].location>=0){let oe=O[j];oe===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor));let ue={};ue.attribute=oe,oe&&oe.data&&(ue.data=oe.data),N[j]=ue,G++}r.attributes=N,r.attributesNum=G,r.index=E}function y(){let L=r.newAttributes;for(let U=0,I=L.length;U<I;U++)L[U]=0}function g(L){x(L,0)}function x(L,U){let I=r.newAttributes,E=r.enabledAttributes,N=r.attributeDivisors;I[L]=1,E[L]===0&&(i.enableVertexAttribArray(L),E[L]=1),N[L]!==U&&(i.vertexAttribDivisor(L,U),N[L]=U)}function v(){let L=r.newAttributes,U=r.enabledAttributes;for(let I=0,E=U.length;I<E;I++)U[I]!==L[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function A(L,U,I,E,N,O,G){G===!0?i.vertexAttribIPointer(L,U,I,N,O):i.vertexAttribPointer(L,U,I,E,N,O)}function _(L,U,I,E){y();let N=E.attributes,O=I.getAttributes(),G=U.defaultAttributeValues;for(let X in O){let j=O[X];if(j.location>=0){let J=N[X];if(J===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let oe=J.normalized,ue=J.itemSize,at=e.get(J);if(at===void 0)continue;let te=at.buffer,we=at.type,Ie=at.bytesPerElement,He=we===i.INT||we===i.UNSIGNED_INT||J.gpuType===Dh;if(J.isInterleavedBufferAttribute){let ve=J.data,Ke=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,cn=J.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let We=0;We<j.locationSize;We++)x(j.location+We,ve.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let We=0;We<j.locationSize;We++)g(j.location+We);i.bindBuffer(i.ARRAY_BUFFER,te);for(let We=0;We<j.locationSize;We++)A(j.location+We,ue/j.locationSize,we,oe,Ke*Ie,(cn+ue/j.locationSize*We)*Ie,He)}else{if(J.isInstancedBufferAttribute){for(let ve=0;ve<j.locationSize;ve++)x(j.location+ve,J.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ve=0;ve<j.locationSize;ve++)g(j.location+ve);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ve=0;ve<j.locationSize;ve++)A(j.location+ve,ue/j.locationSize,we,oe,ue*Ie,ue/j.locationSize*ve*Ie,He)}}else if(G!==void 0){let oe=G[X];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(j.location,oe);break;case 3:i.vertexAttrib3fv(j.location,oe);break;case 4:i.vertexAttrib4fv(j.location,oe);break;default:i.vertexAttrib1fv(j.location,oe)}}}}v()}function R(){z();for(let L in n){let U=n[L];for(let I in U){let E=U[I];for(let N in E){let O=E[N];for(let G in O)u(O[G].object),delete O[G];delete E[N]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let I in U){let E=U[I];for(let N in E){let O=E[N];for(let G in O)u(O[G].object),delete O[G];delete E[N]}}delete n[L.id]}function b(L){for(let U in n){let I=n[U];for(let E in I){let N=I[E];if(N[L.id]===void 0)continue;let O=N[L.id];for(let G in O)u(O[G].object),delete O[G];delete N[L.id]}}}function w(L){for(let U in n){let I=n[U],E=L.isInstancedMesh===!0?L.id:0,N=I[E];if(N!==void 0){for(let O in N){let G=N[O];for(let X in G)u(G[X].object),delete G[X];delete N[O]}delete I[E],Object.keys(I).length===0&&delete n[U]}}}function z(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function N1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Ui&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==pi&&b!==Kn&&!w&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:_,maxSamples:R,samples:T}}function U1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ji,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let v=r?0:n,A=v*4,_=x.clippingState||null;l.value=_,_=u(m,d,A,p);for(let R=0;R!==A;++R)_[R]=t[R];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,p,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=p+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let A=0,_=p;A!==y;++A,_+=4)a.copy(f[A]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Mg=256,z1=3,k1=20,Hg=256,Vg=16,O1=3,B1=new D,G1=new Se,ro=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _u(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=B1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(G1));let g=new $a(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mg,Dl(e))}_fromTexture(e,t){e.mapping===qs||e.mapping===gr?this._setSize(e.image.length===0?Mg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mu(e,!1,!1),n=Math.log2(e)-z1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=H1(),this._integrationMaterial=V1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Vg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-O1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Hg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=W1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function H1(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hg}u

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
	`)}function V1(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vg}},`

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
	`)}function W1(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k1}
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
	`)}function q1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Sl||p===wl)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new zl(m.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Sl||p===wl,y=p===qs||p===gr;if(m||y){let g=t.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new ro(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new ro(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,p){return p===Sl?d.mapping=qs:p===wl&&(d.mapping=gr),d}function l(d){let p=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function X1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ni("WebGLRenderer: "+n+" extension not supported."),s}}}function K1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,A=g.count>=65535?Va:Ha,_=new A(Math.ceil(v/3)*6,1),R=_.array;if(y!==null){let b=y.array;x=y.version;for(let w=0,z=0;w<v;w+=3){let C=b[w+0],L=b[w+1],U=b[w+2];R[z++]=C,R[z++]=L,R[z++]=L,R[z++]=U,R[z++]=U,R[z++]=C}}else{x=g.version;for(let b=0,w=0;b<v;b+=3){let z=b+0,C=b+1,L=b+2;R[w++]=z,R[w++]=C,R[w++]=C,R[w++]=L,R[w++]=L,R[w++]=z}}_.version=x;let T=r.get(m);T&&e.remove(T),r.set(m,_)}function d(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function j1(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),t.update(d,n,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let y=0;for(let g=0;g<p;g++)y+=d[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Y1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J1(i,e,t){let n=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let z=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;p===!0&&(A=1),m===!0&&(A=2),y===!0&&(A=3);let _=o.attributes.position.count*A,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*R*4*f),b=new Qo(T,_,R,f);b.type=Kn,b.needsUpdate=!0;let w=A*4;for(let C=0;C<f;C++){let L=g[C],U=x[C],I=v[C],E=_*R*4*C;for(let N=0;N<L.count;N++){let O=N*w;p===!0&&(s.fromBufferAttribute(L,N),T[E+O+0]=s.x,T[E+O+1]=s.y,T[E+O+2]=s.z,T[E+O+3]=0),m===!0&&(s.fromBufferAttribute(U,N),T[E+O+4]=s.x,T[E+O+5]=s.y,T[E+O+6]=s.z,T[E+O+7]=0),y===!0&&(s.fromBufferAttribute(I,N),T[E+O+8]=s.x,T[E+O+9]=s.y,T[E+O+10]=s.z,T[E+O+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:b,size:new fe(_,R)},n.set(o,d),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Z1(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var $1={[fd]:"LINEAR_TONE_MAPPING",[dd]:"REINHARD_TONE_MAPPING",[pd]:"CINEON_TONE_MAPPING",[Ml]:"ACES_FILMIC_TONE_MAPPING",[gd]:"AGX_TONE_MAPPING",[xd]:"NEUTRAL_TONE_MAPPING",[md]:"CUSTOM_TONE_MAPPING"};function Q1(i,e,t,n,s,r){let a=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Zt;u.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let f=new bh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new vt(u,f),p=new Hs(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,v=null,A=[],_=!1,R=performance.now();this.setSize=function(T,b){a.setSize(T,b),o!==null&&o.setSize(T,b),l!==null&&l.setSize(T,b);for(let w=0;w<A.length;w++){let z=A[w];z.setSize&&z.setSize(T,b)}},this.setEffects=function(T){A=T,_=A.length>0&&A[0].isRenderPass===!0;let b=a.width,w=a.height;A.length>0&&o===null&&(o=new xn(b,w,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(b,w,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&A.some(C=>C.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&c===null&&(c=new zs(b,w),r===!0&&(c.format=gs,c.type=Jr)),a.dispose(),a.depthTexture=z?c:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let C=0;C<A.length;C++){let L=A[C];L.setSize&&L.setSize(b,w),z&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,b){if(g||T.toneMapping===ps&&A.length===0)return!1;if(v=b,b!==null){let w=b.width,z=b.height;(a.width!==w||a.height!==z)&&this.setSize(w,z)}return _===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=ps,!0},this.hasRenderPass=function(){return _},this.end=function(T){T.toneMapping=x,g=!0;let b=performance.now(),w=(b-R)/1e3;R=b;let z=a,C=o;for(let L=0;L<A.length;L++){let U=A[L];U.enabled!==!1&&(U.render(T,C,z,w),U.needsSwap!==!1&&(z=C,C=C===o?l:o))}if(m!==T.outputColorSpace||y!==T.toneMapping){m=T.outputColorSpace,y=T.toneMapping,f.defines={},gt.getTransfer(m)===Ut&&(f.defines.SRGB_TRANSFER="");let L=$1[y];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=z.texture,T.setRenderTarget(v),T.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Wg=new En,qg=new zs(1,1),Xg=new ll(1),Kg=new Qo,jg=new oh,Yg=new ol,Sg=[],wg=[],Tg=new Float32Array(16),Ag=new Float32Array(9),Eg=new Float32Array(4);function oo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sg[s];if(r===void 0&&(r=new Float32Array(s),Sg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wu(i,e){let t=wg[e];t===void 0&&(t=new Int32Array(e),wg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function eM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2fv(this.addr,e),Pn(t,e)}}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;i.uniform3fv(this.addr,e),Pn(t,e)}}function iM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4fv(this.addr,e),Pn(t,e)}}function sM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;Eg.set(n),i.uniformMatrix2fv(this.addr,!1,Eg),Pn(t,n)}}function rM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;Ag.set(n),i.uniformMatrix3fv(this.addr,!1,Ag),Pn(t,n)}}function aM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;Tg.set(n),i.uniformMatrix4fv(this.addr,!1,Tg),Pn(t,n)}}function oM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2iv(this.addr,e),Pn(t,e)}}function cM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3iv(this.addr,e),Pn(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4iv(this.addr,e),Pn(t,e)}}function uM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2uiv(this.addr,e),Pn(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3uiv(this.addr,e),Pn(t,e)}}function pM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4uiv(this.addr,e),Pn(t,e)}}function Tu(i){return i.version===0&&(i.compareFunction=Rd,i.needsUpdate=!0),i}function mM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tu(qg):r=Wg,t.setTexture2D(e||r,s)}function gM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jg,s)}function xM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tu(Xg):r=Yg,t.setTextureCube(e||r,s)}function bM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kg,s)}function yM(i){switch(i){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return aM;case 5124:case 35670:return oM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return hM;case 5125:return uM;case 36294:return fM;case 36295:return dM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return xM;case 36289:case 36303:case 36311:case 36292:return bM}}function vM(i,e){i.uniform1fv(this.addr,e)}function _M(i,e){let t=oo(e,this.size,2);i.uniform2fv(this.addr,t)}function MM(i,e){let t=oo(e,this.size,3);i.uniform3fv(this.addr,t)}function SM(i,e){let t=oo(e,this.size,4);i.uniform4fv(this.addr,t)}function wM(i,e){let t=oo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function TM(i,e){let t=oo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function AM(i,e){let t=oo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function EM(i,e){i.uniform1iv(this.addr,e)}function RM(i,e){i.uniform2iv(this.addr,e)}function CM(i,e){i.uniform3iv(this.addr,e)}function PM(i,e){i.uniform4iv(this.addr,e)}function IM(i,e){i.uniform1uiv(this.addr,e)}function LM(i,e){i.uniform2uiv(this.addr,e)}function DM(i,e){i.uniform3uiv(this.addr,e)}function NM(i,e){i.uniform4uiv(this.addr,e)}function FM(i,e,t){let n=this.cache,s=e.length,r=wu(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Tu(qg):a=Wg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function UM(i,e,t){let n=this.cache,s=e.length,r=wu(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jg,r[a])}function zM(i,e,t){let n=this.cache,s=e.length,r=wu(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Tu(Xg):a=Yg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function kM(i,e,t){let n=this.cache,s=e.length,r=wu(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kg,r[a])}function OM(i){switch(i){case 5126:return vM;case 35664:return _M;case 35665:return MM;case 35666:return SM;case 35674:return wM;case 35675:return TM;case 35676:return AM;case 5124:case 35670:return EM;case 35667:case 35671:return RM;case 35668:case 35672:return CM;case 35669:case 35673:return PM;case 5125:return IM;case 36294:return LM;case 36295:return DM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return kM}}var Kd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yM(t.type)}},jd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OM(t.type)}},Yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Wd=/(\w+)(\])?(\[|\.)?/g;function Rg(i,e){i.seq.push(e),i.map[e.id]=e}function BM(i,e,t){let n=i.name,s=n.length;for(Wd.lastIndex=0;;){let r=Wd.exec(n),a=Wd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rg(t,c===void 0?new Kd(o,i,e):new jd(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Yd(o),Rg(t,f)),t=f}}}var so=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);BM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Cg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var GM=37297,HM=0;function VM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Pg=new it;function WM(i){gt._getMatrix(Pg,gt.workingColorSpace,i);let e=`mat3( ${Pg.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Zo:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ig(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+VM(i.getShaderSource(e),o)}else return r}function qM(i,e){let t=WM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XM={[fd]:"Linear",[dd]:"Reinhard",[pd]:"Cineon",[Ml]:"ACESFilmic",[gd]:"AgX",[xd]:"Neutral",[md]:"Custom"};function KM(i,e){let t=XM[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vu=new D;function jM(){gt.getLuminanceCoefficients(vu);let i=vu.x.toFixed(4),e=vu.y.toFixed(4),t=vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ul).join(`
`)}function JM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ZM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ul(i){return i!==""}function Lg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $M=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jd(i){return i.replace($M,QM)}function QM(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jd(t)}var eS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ng(i){return i.replace(eS,tS)}function tS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fg(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var nS={[Kr]:"SHADOWMAP_TYPE_PCF",[Qa]:"SHADOWMAP_TYPE_VSM"};function iS(i){return nS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sS={[gr]:"ENVMAP_MODE_REFRACTION"};function rS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aS={[ud]:"ENVMAP_BLENDING_MULTIPLY",[Q0]:"ENVMAP_BLENDING_MIX",[eg]:"ENVMAP_BLENDING_ADD"};function oS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":aS[i.combine]||"ENVMAP_BLENDING_NONE"}function lS(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=iS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rS(t),f=oS(t),d=YM(t),p=JM(r),m=s.createProgram(),y,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ul).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ul).join(`
`),g.length>0&&(g+=`
`)):(y=[Fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ul).join(`
`),g=[Fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ps?"#define TONE_MAPPING":"",t.toneMapping!==ps?pt.tonemapping_pars_fragment:"",t.toneMapping!==ps?KM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,qM("linearToOutputTexel",t.outputColorSpace),jM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ul).join(`
`)),a=Jd(a),a=Lg(a,t),a=Dg(a,t),o=Jd(o),o=Lg(o,t),o=Dg(o,t),a=Ng(a),o=Ng(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+y+a,A=x+g+o,_=Cg(s,s.VERTEX_SHADER,v),R=Cg(s,s.FRAGMENT_SHADER,A);s.attachShader(m,_),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(R)||"",E=L.trim(),N=U.trim(),O=I.trim(),G=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,R);else{let j=Ig(s,_,"vertex"),J=Ig(s,R,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+j+`
`+J)}else E!==""?Ge("WebGLProgram: Program Info Log:",E):(N===""||O==="")&&(X=!1);X&&(C.diagnostics={runnable:G,programLog:E,vertexShader:{log:N,prefix:y},fragmentShader:{log:O,prefix:g}})}s.deleteShader(_),s.deleteShader(R),b=new so(s,m),w=ZM(s,m)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,GM)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=R,this}var cS=0,Zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $d(e),t.set(e,n)),n}},$d=class{constructor(e){this.id=cS++,this.code=e,this.usedTimes=0}};function hS(i){return i===xr||i===Pl||i===Il}function uS(i,e,t,n,s,r){let a=new el,o=new Zd,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,w,z,C,L,U){let I=C.fog,E=L.geometry,N=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,O=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,G=e.get(b.envMap||N,O),X=d[b.type],j=n.precision;b.precision!==null&&(j=n.getMaxPrecision(b.precision),j!==b.precision&&Ge("WebGLProgram.getParameters:",b.precision,"not supported, using",j,"instead."));let J=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,oe=J!==void 0?J.length:0,ue=0;E.morphAttributes.position!==void 0&&(ue=1),E.morphAttributes.normal!==void 0&&(ue=2),E.morphAttributes.color!==void 0&&(ue=3);let at,te,we,Ie;if(X){let Ae=ys[X];at=Ae.vertexShader,te=Ae.fragmentShader}else{at=b.vertexShader,te=b.fragmentShader;let Ae=o.getVertexShaderStage(b),ut=o.getFragmentShaderStage(b);o.update(b,Ae,ut),we=Ae.id,Ie=ut.id}let He=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ke=L.isInstancedMesh===!0,cn=L.isBatchedMesh===!0,We=!!b.map,St=!!b.matcap,Ht=!!G,mt=Ht&&G.isPMREMTexture===!0,V=!!b.aoMap,Z=!!b.lightMap,ce=!!b.bumpMap&&b.wireframe===!1,_e=!!b.normalMap,Le=!!b.displacementMap,Pe=!!b.emissiveMap,ht=!!b.metalnessMap,Ze=!!b.roughnessMap,Ft=b.anisotropy>0,B=b.clearcoat>0,ei=b.diffuseRoughness>0,nn=b.dispersion>0,sn=b.retroreflectivity>0,ge=b.iridescence>0,wn=b.sheen>0,Ye=b.transmission>0,st=Ft&&!!b.anisotropyMap,P=B&&!!b.clearcoatMap,M=B&&!!b.clearcoatNormalMap,W=B&&!!b.clearcoatRoughnessMap,ie=ei&&!!b.diffuseRoughnessMap,ne=ge&&!!b.iridescenceMap,de=ge&&!!b.iridescenceThicknessMap,xe=wn&&!!b.sheenColorMap,Q=wn&&!!b.sheenRoughnessMap,ee=!!b.specularMap,pe=!!b.specularColorMap,Ne=!!b.specularIntensityMap,F=Ye&&!!b.transmissionMap,$=Ye&&!!b.thicknessMap,se=!!b.gradientMap,le=!!b.alphaMap,Me=b.alphaTest>0,Te=!!b.alphaHash,Je=!!b.extensions,re=ps;b.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(re=i.toneMapping);let ct=mt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Be={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:at,fragmentShader:te,defines:b.defines,customVertexShaderID:we,customFragmentShaderID:Ie,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:j,batching:cn,batchingColor:cn&&L._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&L.instanceColor!==null,instancingMorph:Ke&&L.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:We,matcap:St,envMap:Ht,envMapMode:Ht&&G.mapping,envMapPMREM:mt,envMapMaxLod:mt?ct.length-1:null,envMapSize:mt?ct[0].width:null,aoMap:V,lightMap:Z,bumpMap:ce,normalMap:_e,displacementMap:Le,emissiveMap:Pe,normalMapObjectSpace:_e&&b.normalMapType===sg,normalMapTangentSpace:_e&&b.normalMapType===gu,packedNormalMap:_e&&b.normalMapType===gu&&hS(b.normalMap.format),metalnessMap:ht,roughnessMap:Ze,anisotropy:Ft,anisotropyMap:st,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:ei,diffuseRoughnessMap:ie,dispersion:nn,retroreflection:sn,iridescence:ge,iridescenceMap:ne,iridescenceThicknessMap:de,sheen:wn,sheenColorMap:xe,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:pe,specularIntensityMap:Ne,transmission:Ye,transmissionMap:F,thicknessMap:$,gradientMap:se,opaque:b.transparent===!1&&b.blending===eo&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:Me,alphaHash:Te,combine:b.combine,mapUv:We&&p(b.map.channel),aoMapUv:V&&p(b.aoMap.channel),lightMapUv:Z&&p(b.lightMap.channel),bumpMapUv:ce&&p(b.bumpMap.channel),normalMapUv:_e&&p(b.normalMap.channel),displacementMapUv:Le&&p(b.displacementMap.channel),emissiveMapUv:Pe&&p(b.emissiveMap.channel),metalnessMapUv:ht&&p(b.metalnessMap.channel),roughnessMapUv:Ze&&p(b.roughnessMap.channel),anisotropyMapUv:st&&p(b.anisotropyMap.channel),clearcoatMapUv:P&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:de&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(b.sheenRoughnessMap.channel),specularMapUv:ee&&p(b.specularMap.channel),specularColorMapUv:pe&&p(b.specularColorMap.channel),specularIntensityMapUv:Ne&&p(b.specularIntensityMap.channel),transmissionMapUv:F&&p(b.transmissionMap.channel),thicknessMapUv:$&&p(b.thicknessMap.channel),alphaMapUv:le&&p(b.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(_e||Ft),vertexNormals:!!E.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!E.attributes.uv&&(We||le),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||E.attributes.normal===void 0&&_e===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ue,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:We&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===Ut,decodeVideoTextureEmissive:Pe&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===Ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===an,flipSided:b.side===ai,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Je&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&b.extensions.multiDraw===!0||cn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function y(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let z in b.defines)w.push(z),w.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(g(w,b),x(w,b)),w.push(b.customProgramCacheKey),w.join()}function g(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function x(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let w=d[b.type],z;if(w){let C=ys[w];z=Nl.clone(C.uniforms)}else z=b.uniforms;return z}function A(b,w){let z=u.get(w);return z!==void 0?++z.usedTimes:(z=new lS(i,w,b,s),c.push(z),u.set(w,z)),z}function _(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function R(b){o.remove(b)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:_,releaseShaderCache:R,programs:c,dispose:T}}function fS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ug(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,y,g,x){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},i[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=m,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=g,v.group=x),e++,v}function l(d,p,m,y,g,x,v){v.reversedDepth===!0&&(g=-g);let A=o(d,p,m,y,g,x);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):t.push(A)}function c(d,p,m,y,g,x){let v=o(d,p,m,y,g,x);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,p){t.length>1&&t.sort(d||dS),n.length>1&&n.sort(p||Ug),s.length>1&&s.sort(p||Ug)}function f(){for(let d=e,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function pS(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new zg,i.set(n,[a])):s>=r.length?(a=new zg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Se};break;case"SpotLight":t={position:new D,direction:new D,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function gS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xS=0;function bS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yS(i){let e=new mS,t=gS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ke,a=new ke;function o(c){let u=0,f=0,d=0,p=0,m=0,y=0,g=0,x=0,v=0,A=0,_=0,R=0,T=0,b=0,w=0,z=0;c.sort(bS);for(let L=0,U=c.length;L<U;L++){let I=c[L],E=I.color,N=I.intensity,O=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===xr?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=E.r*N,f+=E.g*N,d+=E.b*N;else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=G;let oe=j.getViewportCount();for(let ue=0;ue<oe;ue++)n.sunShadowMatrix[y+ue]=j.getMatrix(ue),n.sunShadowCascade[y+ue]=j._cascadeData[ue];y+=oe,m++}n.sun[p]=X,p++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=I.shadow.matrix,R++}n.directional[g]=X,g++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(E).multiplyScalar(N),X.distance=O,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[v]=X;let j=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,j.updateMatrices(I),I.castShadow&&z++),n.spotLightMatrix[v]=j.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=G,b++}v++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(E).multiplyScalar(N),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[A]=X,A++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let j=I.shadow,J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,J.shadowCameraNear=j.camera.near,J.shadowCameraFar=j.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=I.shadow.matrix,T++}n.point[x]=X,x++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(N),X.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[_]=X,_++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==x||C.spotLength!==v||C.rectAreaLength!==A||C.hemiLength!==_||C.numSunShadows!==m||C.numDirectionalShadows!==R||C.numPointShadows!==T||C.numSpotShadows!==b||C.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=g,n.spot.length=v,n.rectArea.length=A,n.point.length=x,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-z,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=z,C.sunLength=p,C.directionalLength=g,C.pointLength=x,C.spotLength=v,C.rectAreaLength=A,C.hemiLength=_,C.numSunShadows=m,C.numDirectionalShadows=R,C.numPointShadows=T,C.numSpotShadows=b,C.numSpotMaps=w,n.version=xS++)}function l(c,u){let f=0,d=0,p=0,m=0,y=0,g=0,x=u.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let _=c[v];if(_.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(x),f++}else if(_.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),d++}else if(_.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(_.width*.5,0,0),R.halfHeight.set(0,_.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(x),p++}else if(_.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function kg(i){let e=new yS(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vS(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new kg(i),e.set(s,[o])):r>=a.length?(o=new kg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var _S=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MS=`uniform sampler2D shadow_pass;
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
}`,SS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],wS=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Og=new ke,Fl=new D,qd=new D;function TS(i,e,t){let n=new pr,s=new fe,r=new fe,a=new Et,o=new yh,l=new vh,c={},u=t.maxTextureSize,f={[ds]:ai,[ai]:ds,[an]:an},d=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:_S,fragmentShader:MS}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Zt;m.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new vt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let x=this.type;this.render=function(T,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===U0&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let z=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(jr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=x!==this.type;I&&b.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(N=>N.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,N=T.length;E<N;E++){let O=T[E],G=O.shadow;if(G===void 0){Ge("WebGLShadowMap:",O,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let X=G.getFrameExtents();s.multiply(X),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,G.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=j,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Qa){if(O.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new xn(s.x,s.y,{format:xr,type:Rn,minFilter:An,magFilter:An,generateMipmaps:!1}),G.map.texture.name=O.name+".shadowMap",G.map.depthTexture=new zs(s.x,s.y,Kn),G.map.depthTexture.name=O.name+".shadowMapDepth",G.map.depthTexture.format=os,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Jt,G.map.depthTexture.magFilter=Jt}else O.isPointLight?(G.map=new zl(s.x),G.map.depthTexture=new ll(s.x,$i)):(G.map=new xn(s.x,s.y),G.map.depthTexture=new zs(s.x,s.y,$i)),G.map.depthTexture.name=O.name+".shadowMap",G.map.depthTexture.format=os,this.type===Kr?(G.map.depthTexture.compareFunction=j?Ed:Ad,G.map.depthTexture.minFilter=An,G.map.depthTexture.magFilter=An):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Jt,G.map.depthTexture.magFilter=Jt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let J=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();O.isPointLight!==!0&&G.updateMatrices(O,w);let oe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let ue=0;ue<J;ue++){let at=G.getCamera(ue);if(O.isPointLight){let te=G.camera,we=G.matrix,Ie=O.distance||te.far;Ie!==te.far&&(te.far=Ie,te.updateProjectionMatrix()),Fl.setFromMatrixPosition(O.matrixWorld),te.position.copy(Fl),qd.copy(te.position),qd.add(SS[ue]),te.up.copy(wS[ue]),te.lookAt(qd),te.updateMatrixWorld(),we.makeTranslation(-Fl.x,-Fl.y,-Fl.z),Og.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Og,te.coordinateSystem,te.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(G.map),i.clear());let te=G.getViewport(ue);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),U.viewport(a)}n=G.getFrustum(ue),_(b,w,at,O,oe,this.type)}G.isPointLightShadow!==!0&&this.type===Qa&&v(G,w),G.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(z,C,L)};function v(T,b){let w=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new xn(s.x,s.y,{format:xr,type:Rn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,w,d,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,w,p,y,null)}function A(T,b,w,z){let C=null,L=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)C=L;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let U=C.uuid,I=b.uuid,E=c[U];E===void 0&&(E={},c[U]=E);let N=E[I];N===void 0&&(N=C.clone(),E[I]=N,b.addEventListener("dispose",R)),C=N}if(C.visible=b.visible,C.wireframe=b.wireframe,z===Qa?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:f[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=w}return C}function _(T,b,w,z,C,L){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Qa)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let E=e.update(T),N=T.material;if(Array.isArray(N)){let O=E.groups;for(let G=0,X=O.length;G<X;G++){let j=O[G],J=N[j.materialIndex];if(J&&J.visible){let oe=A(T,J,z,L);T.onBeforeShadow(i,T,b,w,E,oe,j),i.renderBufferDirect(w,null,E,oe,T,j),T.onAfterShadow(i,T,b,w,E,oe,j)}}}else if(N.visible){let O=A(T,N,z,L);T.onBeforeShadow(i,T,b,w,E,O,null),i.renderBufferDirect(w,null,E,O,T,null),T.onAfterShadow(i,T,b,w,E,O,null)}}let I=T.children;for(let E=0,N=I.length;E<N;E++)_(I[E],b,w,z,C,L)}function R(T){T.target.removeEventListener("dispose",R);for(let w in c){let z=c[w],C=T.target.uuid;C in z&&(z[C].dispose(),delete z[C])}}}function AS(i,e){function t(){let F=!1,$=new Et,se=null,le=new Et(0,0,0,0);return{setMask:function(Me){se!==Me&&!F&&(i.colorMask(Me,Me,Me,Me),se=Me)},setLocked:function(Me){F=Me},setClear:function(Me,Te,Je,re,ct){ct===!0&&(Me*=re,Te*=re,Je*=re),$.set(Me,Te,Je,re),le.equals($)===!1&&(i.clearColor(Me,Te,Je,re),le.copy($))},reset:function(){F=!1,se=null,le.set(-1,0,0,0)}}}function n(){let F=!1,$=!1,se=null,le=null,Me=null;return{setReversed:function(Te){if($!==Te){let Je=e.get("EXT_clip_control");Te?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),$=Te;let re=Me;Me=null,this.setClear(re)}},getReversed:function(){return $},setTest:function(Te){Te?ve(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(Te){se!==Te&&!F&&(i.depthMask(Te),se=Te)},setFunc:function(Te){if($&&(Te=pg[Te]),le!==Te){switch(Te){case $c:i.depthFunc(i.NEVER);break;case Qc:i.depthFunc(i.ALWAYS);break;case eh:i.depthFunc(i.LESS);break;case Da:i.depthFunc(i.LEQUAL);break;case th:i.depthFunc(i.EQUAL);break;case nh:i.depthFunc(i.GEQUAL);break;case ih:i.depthFunc(i.GREATER);break;case sh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Te}},setLocked:function(Te){F=Te},setClear:function(Te){Me!==Te&&(Me=Te,$&&(Te=1-Te),i.clearDepth(Te))},reset:function(){F=!1,se=null,le=null,Me=null,$=!1}}}function s(){let F=!1,$=null,se=null,le=null,Me=null,Te=null,Je=null,re=null,ct=null;return{setTest:function(Be){F||(Be?ve(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(Be){$!==Be&&!F&&(i.stencilMask(Be),$=Be)},setFunc:function(Be,Ae,ut){(se!==Be||le!==Ae||Me!==ut)&&(i.stencilFunc(Be,Ae,ut),se=Be,le=Ae,Me=ut)},setOp:function(Be,Ae,ut){(Te!==Be||Je!==Ae||re!==ut)&&(i.stencilOp(Be,Ae,ut),Te=Be,Je=Ae,re=ut)},setLocked:function(Be){F=Be},setClear:function(Be){ct!==Be&&(i.clearStencil(Be),ct=Be)},reset:function(){F=!1,$=null,se=null,le=null,Me=null,Te=null,Je=null,re=null,ct=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},f={},d={},p=new WeakMap,m=[],y=null,g=!1,x=null,v=null,A=null,_=null,R=null,T=null,b=null,w=new Se(0,0,0),z=0,C=!1,L=null,U=null,I=null,E=null,N=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,X=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=X>=1):j.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=X>=2);let J=null,oe={},ue=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),te=new Et().fromArray(ue),we=new Et().fromArray(at);function Ie(F,$,se,le){let Me=new Uint8Array(4),Te=i.createTexture();i.bindTexture(F,Te),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<se;Je++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D($+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Te}let He={};He[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(Da),_e(!1),Le(od),ve(i.CULL_FACE),Z(jr);function ve(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Ke(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function cn(F,$){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[F]===$?!1:(i.bindFramebuffer(F,$),d[F]=$,!0)}function We(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function St(F,$){let se=m,le=!1;if(F){se=p.get($),se===void 0&&(se=[],p.set($,se));let Me=F.textures;if(se.length!==Me.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Je=Me.length;Te<Je;Te++)se[Te]=i.COLOR_ATTACHMENT0+Te;se.length=Me.length,le=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,le=!0);le&&i.drawBuffers(se)}function Ht(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let mt={[Yr]:i.FUNC_ADD,[z0]:i.FUNC_SUBTRACT,[k0]:i.FUNC_REVERSE_SUBTRACT};mt[O0]=i.MIN,mt[B0]=i.MAX;let V={[G0]:i.ZERO,[Ih]:i.ONE,[H0]:i.SRC_COLOR,[hd]:i.SRC_ALPHA,[j0]:i.SRC_ALPHA_SATURATE,[X0]:i.DST_COLOR,[W0]:i.DST_ALPHA,[V0]:i.ONE_MINUS_SRC_COLOR,[_l]:i.ONE_MINUS_SRC_ALPHA,[K0]:i.ONE_MINUS_DST_COLOR,[q0]:i.ONE_MINUS_DST_ALPHA,[Y0]:i.CONSTANT_COLOR,[J0]:i.ONE_MINUS_CONSTANT_COLOR,[Z0]:i.CONSTANT_ALPHA,[$0]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(F,$,se,le,Me,Te,Je,re,ct,Be){if(F===jr){g===!0&&(Ke(i.BLEND),g=!1);return}if(g===!1&&(ve(i.BLEND),g=!0),F!==Ph){if(F!==x||Be!==C){if((v!==Yr||R!==Yr)&&(i.blendEquation(i.FUNC_ADD),v=Yr,R=Yr),Be)switch(F){case eo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.ONE,i.ONE);break;case ld:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",F);break}else switch(F){case eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ld:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cd:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",F);break}A=null,_=null,T=null,b=null,w.set(0,0,0),z=0,x=F,C=Be}return}Me=Me||$,Te=Te||se,Je=Je||le,($!==v||Me!==R)&&(i.blendEquationSeparate(mt[$],mt[Me]),v=$,R=Me),(se!==A||le!==_||Te!==T||Je!==b)&&(i.blendFuncSeparate(V[se],V[le],V[Te],V[Je]),A=se,_=le,T=Te,b=Je),(re.equals(w)===!1||ct!==z)&&(i.blendColor(re.r,re.g,re.b,ct),w.copy(re),z=ct),x=F,C=!1}function ce(F,$){F.side===an?Ke(i.CULL_FACE):ve(i.CULL_FACE);let se=F.side===ai;$&&(se=!se),_e(se),F.blending===eo&&F.transparent===!1?Z(jr):Z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let le=F.stencilWrite;o.setTest(le),le&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ht(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(F){L!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),L=F)}function Le(F){F!==N0?(ve(i.CULL_FACE),F!==U&&(F===od?i.cullFace(i.BACK):F===F0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),U=F}function Pe(F){F!==I&&(G&&i.lineWidth(F),I=F)}function ht(F,$,se){F?(ve(i.POLYGON_OFFSET_FILL),(E!==$||N!==se)&&(E=$,N=se,a.getReversed()&&($=-$,se=-se),i.polygonOffset($,se))):Ke(i.POLYGON_OFFSET_FILL)}function Ze(F){F?ve(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function Ft(F){F===void 0&&(F=i.TEXTURE0+O-1),J!==F&&(i.activeTexture(F),J=F)}function B(F,$,se){se===void 0&&(J===null?se=i.TEXTURE0+O-1:se=J);let le=oe[se];le===void 0&&(le={type:void 0,texture:void 0},oe[se]=le),(le.type!==F||le.texture!==$)&&(J!==se&&(i.activeTexture(se),J=se),i.bindTexture(F,$||He[F]),le.type=F,le.texture=$)}function ei(){let F=oe[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function nn(){try{i.compressedTexImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function sn(){try{i.compressedTexImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function ge(){try{i.texSubImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function wn(){try{i.texSubImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function P(){try{i.texStorage2D(...arguments)}catch(F){je("WebGLState:",F)}}function M(){try{i.texStorage3D(...arguments)}catch(F){je("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function ie(){try{i.texImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function ne(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function de(F,$){f[F]!==$&&(i.pixelStorei(F,$),f[F]=$)}function xe(F){te.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),te.copy(F))}function Q(F){we.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),we.copy(F))}function ee(F,$){let se=c.get($);se===void 0&&(se=new WeakMap,c.set($,se));let le=se.get(F);le===void 0&&(le=i.getUniformBlockIndex($,F.name),i.uniformBlockBinding($,le,le),se.set(F,le))}function pe(F,$,se){let Me=c.get($).get(F);l[Me]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,se),l[Me]=se)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},J=null,oe={},d={},l={},p=new WeakMap,m=[],y=null,g=!1,x=null,v=null,A=null,_=null,R=null,T=null,b=null,w=new Se(0,0,0),z=0,C=!1,L=null,U=null,I=null,E=null,N=null,te.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Ke,bindFramebuffer:cn,getBoundFramebuffer:We,drawBuffers:St,useProgram:Ht,setBlending:Z,setMaterial:ce,setFlipSided:_e,setCullFace:Le,setLineWidth:Pe,setPolygonOffset:ht,setScissorTest:Ze,activeTexture:Ft,bindTexture:B,unbindTexture:ei,compressedTexImage2D:nn,compressedTexImage3D:sn,texImage2D:W,texImage3D:ie,pixelStorei:de,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:pe,texStorage2D:P,texStorage3D:M,texSubImage2D:ge,texSubImage3D:wn,compressedTexSubImage2D:Ye,compressedTexSubImage3D:st,scissor:xe,viewport:Q,reset:Ne}}function ES(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,u=new WeakMap,f=new Set,d,p=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,M){return g?new OffscreenCanvas(P,M):Ua("canvas")}function v(P,M,W){let ie=1,ne=st(P);if((ne.width>W||ne.height>W)&&(ie=W/Math.max(ne.width,ne.height)),ie<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let de=Math.floor(ie*ne.width),xe=Math.floor(ie*ne.height);d===void 0&&(d=x(de,xe));let Q=M?x(de,xe):d;return Q.width=de,Q.height=xe,Q.getContext("2d").drawImage(P,0,0,de,xe),Ge("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+de+"x"+xe+")."),Q}else return"data"in P&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function A(P){return P.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){i.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,M,W,ie,ne,de=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xe;ie&&(xe=e.get("EXT_texture_norm16"),xe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&xe&&(Q=xe.R16_EXT),W===i.SHORT&&xe&&(Q=xe.R16_SNORM_EXT)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),M===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&xe&&(Q=xe.RG16_EXT),W===i.SHORT&&xe&&(Q=xe.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_SHORT&&xe&&(Q=xe.RGB16_EXT),W===i.SHORT&&xe&&(Q=xe.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),M===i.RGBA){let ee=de?Zo:gt.getTransfer(ne);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=ee===Ut?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&xe&&(Q=xe.RGBA16_EXT),W===i.SHORT&&xe&&(Q=xe.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(P,M){let W;return P?M===null||M===$i||M===Jr?W=i.DEPTH24_STENCIL8:M===Kn?W=i.DEPTH32F_STENCIL8:M===no&&(W=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$i||M===Jr?W=i.DEPTH_COMPONENT24:M===Kn?W=i.DEPTH_COMPONENT32F:M===no&&(W=i.DEPTH_COMPONENT16),W}function w(P,M){return A(P)===!0||P.isFramebufferTexture&&P.minFilter!==Jt&&P.minFilter!==An?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function z(P){let M=new WeakRef(P);n.get(P).__ref=M,m.add(M),y.register(P,M,M)}function C(P){let M=n.get(P).__ref;M!==void 0&&(m.delete(M),y.unregister(M))}function L(P){I(P.target)}function U(P){E(P.target)}function I(P){P.removeEventListener("dispose",L),C(P),O(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function E(P){P.removeEventListener("dispose",U),C(P),X(P)}function N(){for(let P of m){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?E(M):I(M))}m.clear(),f.clear()}function O(P){let M=n.get(P);if(M.__webglInit===void 0)return;let W=P.source,ie=p.get(W);if(ie){let ne=ie[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&G(P),Object.keys(ie).length===0&&p.delete(W)}n.remove(P)}function G(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let W=P.source,ie=p.get(W);delete ie[M.__cacheKey],a.memory.textures--}function X(P){let M=n.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&I(W),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let de=0;de<M.__webglFramebuffer[ne].length;de++)i.deleteFramebuffer(M.__webglFramebuffer[ne][de]);else i.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[ne]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ie=P.textures;for(let ne=0,de=ie.length;ne<de;ne++){let xe=n.get(ie[ne]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(ie[ne])}n.remove(P)}let j=0;function J(){j=0}function oe(){return j}function ue(P){j=P}function at(){let P=j;return P>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function te(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function we(P,M){let W=n.get(P);if(P.isVideoTexture&&wn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ie=P.image;if(ie===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,P,M);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function Ie(P,M){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Z(W,P,M);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function He(P,M){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Z(W,P,M);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function ve(P,M){let W=n.get(P);if(P.version>0&&W.__version!==P.version){ce(W,P,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let Ke={[zn]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},cn={[Jt]:i.NEAREST,[to]:i.NEAREST_MIPMAP_NEAREST,[Tl]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Lh]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},We={[ag]:i.NEVER,[Rd]:i.ALWAYS,[og]:i.LESS,[Ad]:i.LEQUAL,[lg]:i.EQUAL,[Ed]:i.GEQUAL,[cg]:i.GREATER,[hg]:i.NOTEQUAL};function St(P,M){let W=M.magFilter,ie=M.minFilter;if(M.type===Kn&&M.format!==os&&M.format!==gs&&e.has("OES_texture_float_linear")===!1&&((W!==Jt||ie!==Jt&&ie!==to)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Jt,ie=ie!==Jt&&ie!==An&&M.mipmaps.length>0?to:Jt),i.texParameteri(P,i.TEXTURE_WRAP_S,Ke[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ke[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ke[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,cn[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,cn[ie]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,We[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Jt||M.minFilter!==Tl&&M.minFilter!==ms||M.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ht(P,M){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",L),z(M));let ie=M.source,ne=p.get(ie);ne===void 0&&(ne={},p.set(ie,ne));let de=te(M);if(de!==P.__cacheKey){ne[de]===void 0&&(ne[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[de].usedTimes++;let xe=ne[P.__cacheKey];xe!==void 0&&(ne[P.__cacheKey].usedTimes--,xe.usedTimes===0&&G(M)),P.__cacheKey=de,P.__webglTexture=ne[de].texture}return W}function mt(P,M,W){return Math.floor(Math.floor(P/W)/M)}function V(P,M,W,ie){let de=P.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,ie,M.data);else{de.sort((Ne,F)=>Ne.start-F.start);let xe=0;for(let Ne=1;Ne<de.length;Ne++){let F=de[xe],$=de[Ne],se=F.start+F.count,le=mt($.start,M.width,4),Me=mt(F.start,M.width,4);$.start<=se+1&&le===Me&&mt($.start+$.count-1,M.width,4)===le?F.count=Math.max(F.count,$.start+$.count-F.start):(++xe,de[xe]=$)}de.length=xe+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ne=0,F=de.length;Ne<F;Ne++){let $=de[Ne],se=Math.floor($.start/4),le=Math.ceil($.count/4),Me=se%M.width,Te=Math.floor(se/M.width),Je=le,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,Me,Te,Je,re,W,ie,M.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function Z(P,M,W){let ie=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=i.TEXTURE_3D);let ne=Ht(P,M),de=M.source;t.bindTexture(ie,P.__webglTexture,i.TEXTURE0+W);let xe=n.get(de);if(de.version!==xe.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let re=gt.getPrimaries(gt.workingColorSpace),ct=M.colorSpace===Xs?null:gt.getPrimaries(M.colorSpace),Be=M.colorSpace===Xs||re===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=v(M.image,!1,s.maxTextureSize);ee=Ye(M,ee);let pe=r.convert(M.format,M.colorSpace),Ne=r.convert(M.type),F=T(M.internalFormat,pe,Ne,M.normalized,M.colorSpace,M.isVideoTexture);St(ie,M);let $,se=M.mipmaps,le=M.isVideoTexture!==!0,Me=xe.__version===void 0||ne===!0,Te=de.dataReady,Je=w(M,ee);if(M.isDepthTexture)F=b(M.format===gs,M.type),Me&&(le?t.texStorage2D(i.TEXTURE_2D,1,F,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,F,ee.width,ee.height,0,pe,Ne,null));else if(M.isDataTexture)if(se.length>0){le&&Me&&t.texStorage2D(i.TEXTURE_2D,Je,F,se[0].width,se[0].height);for(let re=0,ct=se.length;re<ct;re++)$=se[re],le?Te&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,pe,Ne,$.data):t.texImage2D(i.TEXTURE_2D,re,F,$.width,$.height,0,pe,Ne,$.data);M.generateMipmaps=!1}else le?(Me&&t.texStorage2D(i.TEXTURE_2D,Je,F,ee.width,ee.height),Te&&V(M,ee,pe,Ne)):t.texImage2D(i.TEXTURE_2D,0,F,ee.width,ee.height,0,pe,Ne,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){le&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,F,se[0].width,se[0].height,ee.depth);for(let re=0,ct=se.length;re<ct;re++)if($=se[re],M.format!==Ui)if(pe!==null)if(le){if(Te)if(M.layerUpdates.size>0){let Be=kd($.width,$.height,M.format,M.type);for(let Ae of M.layerUpdates){let ut=$.data.subarray(Ae*Be/$.data.BYTES_PER_ELEMENT,(Ae+1)*Be/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Ae,$.width,$.height,1,pe,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,ee.depth,pe,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,F,$.width,$.height,ee.depth,0,$.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,ee.depth,pe,Ne,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,F,$.width,$.height,ee.depth,0,pe,Ne,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{le&&Me&&t.texStorage2D(i.TEXTURE_2D,Je,F,se[0].width,se[0].height);for(let re=0,ct=se.length;re<ct;re++)$=se[re],M.format!==Ui?pe!==null?le?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,pe,$.data):t.compressedTexImage2D(i.TEXTURE_2D,re,F,$.width,$.height,0,$.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Te&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,pe,Ne,$.data):t.texImage2D(i.TEXTURE_2D,re,F,$.width,$.height,0,pe,Ne,$.data)}else if(M.isDataArrayTexture)if(le){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,F,ee.width,ee.height,ee.depth),Te)if(M.layerUpdates.size>0){let re=kd(ee.width,ee.height,M.format,M.type);for(let ct of M.layerUpdates){let Be=ee.data.subarray(ct*re/ee.data.BYTES_PER_ELEMENT,(ct+1)*re/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,ee.width,ee.height,1,pe,Ne,Be)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ne,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ee.width,ee.height,ee.depth,0,pe,Ne,ee.data);else if(M.isData3DTexture)le?(Me&&t.texStorage3D(i.TEXTURE_3D,Je,F,ee.width,ee.height,ee.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ne,ee.data)):t.texImage3D(i.TEXTURE_3D,0,F,ee.width,ee.height,ee.depth,0,pe,Ne,ee.data);else if(M.isFramebufferTexture){if(Me)if(le)t.texStorage2D(i.TEXTURE_2D,Je,F,ee.width,ee.height);else{let re=ee.width,ct=ee.height;for(let Be=0;Be<Je;Be++)t.texImage2D(i.TEXTURE_2D,Be,F,re,ct,0,pe,Ne,null),re>>=1,ct>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==re){re.appendChild(ee),f.add(M),re.onpaint=ut=>{let yn=ut.changedElements;for(let Wi of f)yn.includes(Wi.image)&&(Wi.needsUpdate=!0)},re.requestPaint();return}let ct;try{ct=re.getElementImageDefaultSize(ee)}catch(ut){if(ut.name!=="InvalidStateError")throw ut;re.requestPaint();return}let Be=Math.ceil(ct.width),Ae=Math.ceil(ct.height);if(Be===0||Ae===0)return;(Me||P.__width!==Be||P.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Be,P.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:Be,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(le&&Me){let re=st(se[0]);t.texStorage2D(i.TEXTURE_2D,Je,F,re.width,re.height)}for(let re=0,ct=se.length;re<ct;re++)$=se[re],le?Te&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,pe,Ne,$):t.texImage2D(i.TEXTURE_2D,re,F,pe,Ne,$);M.generateMipmaps=!1}else if(le){if(Me){let re=st(ee);t.texStorage2D(i.TEXTURE_2D,Je,F,re.width,re.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ne,ee)}else t.texImage2D(i.TEXTURE_2D,0,F,pe,Ne,ee);A(M)&&M.mipmapsAutoUpdate===!0&&_(ie),xe.__version=de.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ce(P,M,W){if(M.image.length!==6)return;let ie=Ht(P,M),ne=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let de=n.get(ne);if(ne.version!==de.__version||ie===!0){t.activeTexture(i.TEXTURE0+W);let xe=gt.getPrimaries(gt.workingColorSpace),Q=M.colorSpace===Xs?null:gt.getPrimaries(M.colorSpace),ee=M.colorSpace===Xs||xe===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let pe=M.isCompressedTexture||M.image[0].isCompressedTexture,Ne=M.image[0]&&M.image[0].isDataTexture,F=[];for(let Ae=0;Ae<6;Ae++)!pe&&!Ne?F[Ae]=v(M.image[Ae],!0,s.maxCubemapSize):F[Ae]=Ne?M.image[Ae].image:M.image[Ae],F[Ae]=Ye(M,F[Ae]);let $=F[0],se=r.convert(M.format,M.colorSpace),le=r.convert(M.type),Me=T(M.internalFormat,se,le,M.normalized,M.colorSpace),Te=M.isVideoTexture!==!0,Je=de.__version===void 0||ie===!0,re=ne.dataReady,ct=w(M,$);St(i.TEXTURE_CUBE_MAP,M);let Be;if(M.isDepthTexture){if(Me=b(M.format===gs,M.type),Je)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,$.width,$.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,$.width,$.height,0,se,le,null)}else if(pe){Te&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Me,$.width,$.height);for(let Ae=0;Ae<6;Ae++){Be=F[Ae].mipmaps;for(let ut=0;ut<Be.length;ut++){let yn=Be[ut];M.format!==Ui?se!==null?Te?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,0,0,yn.width,yn.height,se,yn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,Me,yn.width,yn.height,0,yn.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,0,0,yn.width,yn.height,se,le,yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,Me,yn.width,yn.height,0,se,le,yn.data)}}}else{if(Be=M.mipmaps,Te&&Je){Be.length>0&&ct++;let Ae=st(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Me,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ne){Te?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,F[Ae].width,F[Ae].height,se,le,F[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,F[Ae].width,F[Ae].height,0,se,le,F[Ae].data);for(let ut=0;ut<Be.length;ut++){let Wi=Be[ut].image[Ae].image;Te?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,0,0,Wi.width,Wi.height,se,le,Wi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,Me,Wi.width,Wi.height,0,se,le,Wi.data)}}else{Te?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,se,le,F[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,se,le,F[Ae]);for(let ut=0;ut<Be.length;ut++){let yn=Be[ut];Te?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,0,0,se,le,yn.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,Me,se,le,yn.image[Ae])}}}A(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),de.__version=ne.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function _e(P,M,W,ie,ne,de){let xe=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),ee=T(W.internalFormat,xe,Q,W.normalized,W.colorSpace),pe=n.get(M),Ne=n.get(W);if(Ne.__renderTarget=M,!pe.__hasExternalTextures){let F=Math.max(1,M.width>>de),$=Math.max(1,M.height>>de);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,de,ee,F,$,M.depth,0,xe,Q,null):t.texImage2D(ne,de,ee,F,$,0,xe,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ge(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ne,Ne.__webglTexture,0,sn(M)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ne,Ne.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(P,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){let ie=M.depthTexture,ne=ie&&ie.isDepthTexture?ie.type:null,de=b(M.stencilBuffer,ne),xe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,sn(M),de,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,sn(M),de,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,de,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,P)}else{let ie=M.textures;for(let ne=0;ne<ie.length;ne++){let de=ie[ne],xe=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),ee=T(de.internalFormat,xe,Q,de.normalized,de.colorSpace);ge(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,sn(M),ee,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,sn(M),ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(P,M,W){let ie=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(M.depthTexture);ne.__renderTarget=M;let de=ie?M.depthTexture.image[0]:M.depthTexture.image;(!ne.__webglTexture||de.width!==M.width||de.height!==M.height)&&(de.width=M.width,de.height=M.height,M.depthTexture.needsUpdate=!0),ie?ve(M.depthTexture,0):we(M.depthTexture,0);let xe=ne.__webglTexture,Q=sn(M),ee=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,pe=M.depthTexture.format===gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===os)ge(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,xe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,xe,0);else if(M.depthTexture.format===gs)ge(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,xe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(P){let M=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let ie=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",ne)};ie.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=ie}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let ie=0;ie<6;ie++)Pe(M.__webglFramebuffer[ie],P,ie);else P.texture.mipmaps.length>0?Pe(M.__webglFramebuffer[0],P,0):Pe(M.__webglFramebuffer,P,0);else if(W){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=i.createRenderbuffer(),Le(M.__webglDepthbuffer[ie],P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Le(M.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(P,M,W){let ie=n.get(P);M!==void 0&&_e(ie.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ht(P)}function Ft(P){let M=P.texture,W=n.get(P),ie=n.get(M);P.addEventListener("dispose",U),z(P);let ne=P.textures,de=P.isWebGLCubeRenderTarget===!0,xe=ne.length>1;if(xe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=M.version,a.memory.textures++),de){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let ee=0;ee<M.mipmaps.length;ee++)W.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(xe)for(let Q=0,ee=ne.length;Q<ee;Q++){let pe=n.get(ne[Q]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ge(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let ee=ne[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let pe=r.convert(ee.format,ee.colorSpace),Ne=r.convert(ee.type),F=T(ee.internalFormat,pe,Ne,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),$=sn(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,F,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),St(i.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)_e(W.__webglFramebuffer[Q][ee],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else _e(W.__webglFramebuffer[Q],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let Q=0,ee=ne.length;Q<ee;Q++){let pe=ne[Q],Ne=n.get(pe),F=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Ne.__webglTexture),St(F,pe),_e(W.__webglFramebuffer,P,pe,i.COLOR_ATTACHMENT0+Q,F,0),A(pe)&&_(F)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ie.__webglTexture),St(Q,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)_e(W.__webglFramebuffer[ee],P,M,i.COLOR_ATTACHMENT0,Q,ee);else _e(W.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,Q,0);A(M)?_(Q):M.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ht(P)}function B(P){let M=P.textures;for(let W=0,ie=M.length;W<ie;W++){let ne=M[W];if(A(ne)&&ne.mipmapsAutoUpdate===!0){let de=R(P),xe=n.get(ne).__webglTexture;t.bindTexture(de,xe),_(de),t.unbindTexture()}}}let ei=[];function nn(P){if(P.samples>0){if(ge(P)===!1){let M=P.textures,W=P.width,ie=P.height,ne=i.COLOR_BUFFER_BIT,de=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(P),Q=M.length>1;if(Q)for(let pe=0;pe<M.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<M.length;pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let Ne=n.get(M[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,W,ie,0,0,W,ie,ne,i.NEAREST),l===!0&&(ei.length=0,ei.push(i.COLOR_ATTACHMENT0+pe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ei.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ei))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let pe=0;pe<M.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let Ne=n.get(M[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function sn(P){return Math.min(s.maxSamples,P.samples)}function ge(P){let M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function wn(P){let M=a.render.frame;u.get(P)!==M&&(u.set(P,M),P.update())}function Ye(P,M){let W=P.colorSpace,ie=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==ii&&W!==Xs&&(gt.getTransfer(W)===Ut?(ie!==Ui||ne!==pi)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",W)),M}function st(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=J,this.getTextureUnits=oe,this.setTextureUnits=ue,this.setTexture2D=we,this.setTexture2DArray=Ie,this.setTexture3D=He,this.setTextureCube=ve,this.rebindTextures=Ze,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ge,this.dispose=N}function RS(i,e){function t(n,s=Xs){let r,a=gt.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Nh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_d)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Md)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yd)return i.BYTE;if(n===vd)return i.SHORT;if(n===no)return i.UNSIGNED_SHORT;if(n===Dh)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Sd)return i.ALPHA;if(n===wd)return i.RGB;if(n===Ui)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===Uh)return i.RED;if(n===zh)return i.RED_INTEGER;if(n===xr)return i.RG;if(n===kh)return i.RG_INTEGER;if(n===Oh)return i.RGBA_INTEGER;if(n===Al||n===El||n===Rl||n===Cl)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bh||n===Gh||n===Hh||n===Vh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wh||n===qh||n===Xh||n===Kh||n===jh||n===Pl||n===Yh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wh||n===qh)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kh)return r.COMPRESSED_R11_EAC;if(n===jh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pl)return r.COMPRESSED_RG11_EAC;if(n===Yh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jh||n===Zh||n===$h||n===Qh||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===au||n===ou||n===lu||n===cu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$h)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===iu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===su)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ru)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===au)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ou)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hu||n===uu||n===fu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hu)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===du||n===pu||n===Il||n===mu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===du)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var CS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PS=`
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

}`,Qd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:CS,fragmentShader:PS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new dt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ep=class extends ls{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new Qd,x={},v=t.getContextAttributes(),A=null,_=null,R=[],T=[],b=new fe,w=null,z=null,C=new hn;C.viewport=new Et;let L=new hn;L.viewport=new Et;let U=[C,L],I=new Rh,E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let we=R[te];return we===void 0&&(we=new Oa,R[te]=we),we.getTargetRaySpace()},this.getControllerGrip=function(te){let we=R[te];return we===void 0&&(we=new Oa,R[te]=we),we.getGripSpace()},this.getHand=function(te){let we=R[te];return we===void 0&&(we=new Oa,R[te]=we),we.getHandSpace()};function O(te){let we=T.indexOf(te.inputSource);if(we===-1)return;let Ie=R[we];Ie!==void 0&&(Ie.update(te.inputSource,te.frame,c||a),Ie.dispatchEvent({type:te.type,data:te.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",X);for(let te=0;te<R.length;te++){let we=T[te];we!==null&&(T[te]=null,R[te].disconnect(we))}E=null,N=null,g.reset();for(let te in x)delete x[te];if(e.setRenderTarget(A),p=null,d=null,f=null,s=null,_=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),z!==null){let te=z.camera;te.fov=z.fov,te.zoom=z.zoom,te.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,He=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=v.stencil?gs:os,He=v.stencil?Jr:$i);let Ke={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new xn(d.textureWidth,d.textureHeight,{format:Ui,type:pi,depthTexture:new zs(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new xn(p.framebufferWidth,p.framebufferHeight,{format:Ui,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(te){for(let we=0;we<te.removed.length;we++){let Ie=te.removed[we],He=T.indexOf(Ie);He>=0&&(T[He]=null,R[He].disconnect(Ie))}for(let we=0;we<te.added.length;we++){let Ie=te.added[we],He=T.indexOf(Ie);if(He===-1){for(let Ke=0;Ke<R.length;Ke++)if(Ke>=T.length){T.push(Ie),He=Ke;break}else if(T[Ke]===null){T[Ke]=Ie,He=Ke;break}if(He===-1)break}let ve=R[He];ve&&ve.connect(Ie)}}function j(te,we){we===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(we.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let we=te.near,Ie=te.far;g.texture!==null&&(g.depthNear>0&&(we=g.depthNear),g.depthFar>0&&(Ie=g.depthFar)),I.near=L.near=C.near=we,I.far=L.far=C.far=Ie,(E!==I.near||N!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),E=I.near,N=I.far),I.layers.mask=te.layers.mask|6,C.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let He=te.parent,ve=I.cameras;j(I,He);for(let Ke=0;Ke<ve.length;Ke++)j(ve[Ke],He);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),z===null&&te.isPerspectiveCamera&&(z={camera:te,fov:te.fov,zoom:te.zoom}),J(te,I,He)};function J(te,we,Ie){Ie===null?te.matrix.copy(we.matrixWorld):(te.matrix.copy(Ie.matrixWorld),te.matrix.invert(),te.matrix.multiply(we.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(we.projectionMatrix),te.projectionMatrixInverse.copy(we.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Br*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(te){return x[te]};let oe=null;function ue(te,we){if(u=we.getViewerPose(c||a),m=we,u!==null){let Ie=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let He=!1;Ie.length!==I.cameras.length&&(I.cameras.length=0,He=!0);for(let We=0;We<Ie.length;We++){let St=Ie[We],Ht=null;if(p!==null)Ht=p.getViewport(St);else{let V=f.getViewSubImage(d,St);Ht=V.viewport,We===0&&(e.setRenderTargetTextures(_,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(_))}let mt=U[We];mt===void 0&&(mt=new hn,mt.layers.enable(We),mt.viewport=new Et,U[We]=mt),mt.matrix.fromArray(St.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(St.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),We===0&&(I.matrix.copy(mt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),He===!0&&I.cameras.push(mt)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let We=f.getDepthInformation(Ie[0]);We&&We.isValid&&We.texture&&g.init(We,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let We=0;We<Ie.length;We++){let St=Ie[We].camera;if(St){let Ht=x[St];Ht||(Ht=new cl,x[St]=Ht);let mt=f.getCameraImage(St);Ht.sourceTexture=mt}}}}for(let Ie=0;Ie<R.length;Ie++){let He=T[Ie],ve=R[Ie];He!==null&&ve!==void 0&&ve.update(He,we,c||a)}oe&&oe(te,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),m=null}let at=new Bg;at.setAnimationLoop(ue),this.setAnimationLoop=function(te){oe=te},this.dispose=function(){}}},IS=new ke,Jg=new it;Jg.set(-1,0,0,0,1,0,0,0,1);function LS(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Fd(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,v,A,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&p(g,x,_)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,v,A):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===ai&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===ai&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=e.get(x),A=v.envMap,_=v.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(IS.makeRotationFromEuler(_)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jg),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,A){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=A*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ai&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let v=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function DS(i,e,t,n){let s={},r={};function a(v,A){let _=A.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,A){let _=s[v.id];_===void 0&&(m(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",g));let R=A.program;n.updateUBOMapping(v,R);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let A=i.createBuffer(),_=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,_,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],_=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,b=_.length;T<b;T++){let w=_[T];if(Array.isArray(w))for(let z=0,C=w.length;z<C;z++)u(w[z],T,z,R);else u(w,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,A,_,R){if(d(v,A,_,R)===!0){let T=v.__offset,b=v.value;if(Array.isArray(b)){let w=0;for(let z=0;z<b.length;z++){let C=b[z],L=y(C,!0);f(C,v.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function f(v,A,_){typeof v=="number"||typeof v=="boolean"?A[_]=v:v.isMatrix3?(A[_]=v.elements[0],A[_+1]=v.elements[1],A[_+2]=v.elements[2],A[_+3]=0,A[_+4]=v.elements[3],A[_+5]=v.elements[4],A[_+6]=v.elements[5],A[_+7]=0,A[_+8]=v.elements[6],A[_+9]=v.elements[7],A[_+10]=v.elements[8],A[_+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-_),_):v.toArray(A,_)}function d(v,A,_,R){let T=v.value,b=A+"_"+_;if(Array.isArray(T)){R[b]===void 0&&(R[b]=[]);let w=R[b],z=!1;for(let C=0;C<T.length;C++)p(T[C],w,C)===!0&&(z=!0);return z}return p(T,R,b)}function p(v,A,_){if(A[_]===void 0)return typeof v=="number"||typeof v=="boolean"?A[_]=v:ArrayBuffer.isView(v)?A[_]=v.slice():A[_]=v.clone(),!0;{let R=A[_];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(v){let A=v.uniforms,_=0,R=16;for(let b=0,w=A.length;b<w;b++){let z=Array.isArray(A[b])?A[b]:[A[b]];for(let C=0,L=z.length;C<L;C++){let U=z[C],I=Array.isArray(U.value)?U.value:[U.value],E=Array.isArray(A[b])||Array.isArray(U.value),N=_;for(let G=0,X=I.length;G<X;G++){let j=I[G],J=y(j,E),oe=_%R,ue=oe%J.boundary,at=oe+ue;_+=ue,at!==0&&R-at<J.storage&&(_+=R-at),G===0&&(N=_),_+=J.storage}let O=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new O((_-N)/Float32Array.BYTES_PER_ELEMENT),U.__offset=N}}let T=_%R;return T>0&&(_+=R-T),v.__size=_,v.__cache={},this}function y(v,A){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let A=v.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}var NS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bs=null;function FS(){return bs===null&&(bs=new Xa(NS,16,16,xr,Rn),bs.name="DFG_LUT",bs.minFilter=An,bs.magFilter=An,bs.wrapS=Li,bs.wrapT=Li,bs.generateMipmaps=!1,bs.needsUpdate=!0),bs}var Su=class{constructor(e={}){let{canvas:t=ug(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=pi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=p,g=new Set([Oh,kh,zh]),x=new Set([pi,$i,no,Jr,Nh,Fh]),v=new Uint32Array(4),A=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,b=[],w=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,U=null,I=null,E=null,N=null;this._outputColorSpace=Yt;let O=0,G=0,X=null,j=-1,J=null,oe=new Et,ue=new Et,at=null,te=new Se(0),we=0,Ie=t.width,He=t.height,ve=1,Ke=null,cn=null,We=new Et(0,0,Ie,He),St=new Et(0,0,Ie,He),Ht=!1,mt=new pr,V=new lh,Z=!1,ce=!1,_e=new ke,Le=new D,Pe=new Et,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function Ft(){return X===null?ve:1}let B=n;function ei(S,k){return t.getContext(S,k)}let nn,sn,ge,wn,Ye,st,P,M,W,ie,ne,de,xe,Q,ee,pe,Ne,F,$,se,le,Me,Te;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),B===null){let k="webgl2";if(B=ei(k,S),B===null)throw ei(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(S){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),je("WebGLRenderer: "+S.message),S}function Je(){nn=new X1(B),nn.init(),le=new RS(B,nn),sn=new F1(B,nn,e,le),ge=new AS(B,nn),sn.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),I=B.createFramebuffer(),E=B.createFramebuffer(),N=B.createFramebuffer(),wn=new Y1(B),Ye=new fS,st=new ES(B,nn,ge,Ye,sn,le,wn),P=new q1(C),M=new jy(B),Me=new D1(B,M),W=new K1(B,M,wn,Me),ie=new Z1(B,W,M,Me,wn),F=new J1(B,sn,st),ee=new U1(Ye),ne=new uS(C,P,nn,sn,Me,ee),de=new LS(C,Ye),xe=new pS,Q=new vS(nn),Ne=new L1(C,P,ge,ie,m,l),pe=new TS(C,ie,sn),Te=new DS(B,wn,sn,ge),$=new N1(B,nn,wn),se=new j1(B,nn,wn),wn.programs=ne.programs,C.capabilities=sn,C.extensions=nn,C.properties=Ye,C.renderLists=xe,C.shadowMap=pe,C.state=ge,C.info=wn}y!==pi&&(z=new Q1(y,t.width,t.height,o,s,r));let re=new ep(C,B);this.xr=re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=nn.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=nn.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(S){S===void 0||S===ve||(ve=S,this.setSize(Ie,He,!1))},this.getSize=function(S){return S.set(Ie,He)},this.setSize=function(S,k,Y=!0){if(re.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=S,He=k,t.width=Math.floor(S*ve),t.height=Math.floor(k*ve),Y===!0&&(t.style.width=S+"px",t.style.height=k+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(Ie*ve,He*ve).floor()},this.setDrawingBufferSize=function(S,k,Y){Ie=S,He=k,ve=Y,t.width=Math.floor(S*Y),t.height=Math.floor(k*Y),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,S,k)},this.setEffects=function(S){if(y===pi){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let k=0;k<S.length;k++)if(S[k].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(oe)},this.getViewport=function(S){return S.copy(We)},this.setViewport=function(S,k,Y,q){S.isVector4?We.set(S.x,S.y,S.z,S.w):We.set(S,k,Y,q),ge.viewport(oe.copy(We).multiplyScalar(Ft()).round())},this.getScissor=function(S){return S.copy(St)},this.setScissor=function(S,k,Y,q){S.isVector4?St.set(S.x,S.y,S.z,S.w):St.set(S,k,Y,q),ge.scissor(ue.copy(St).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(S){ge.setScissorTest(Ht=S)},this.setOpaqueSort=function(S){Ke=S},this.setTransparentSort=function(S){cn=S},this.getClearColor=function(S){return S.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,Y=!0){let q=0;if(S){let K=!1;if(X!==null){let be=X.texture.format;K=g.has(be)}if(K){let be=X.texture.type,Fe=x.has(be),ye=Ne.getClearColor(),Ce=Ne.getClearAlpha(),Ve=ye.r,$e=ye.g,wt=ye.b;Fe?(v[0]=Ve,v[1]=$e,v[2]=wt,v[3]=Ce,B.clearBufferuiv(B.COLOR,0,v)):(A[0]=Ve,A[1]=$e,A[2]=wt,A[3]=Ce,B.clearBufferiv(B.COLOR,0,A))}else q|=B.COLOR_BUFFER_BIT}k&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),z!==null&&z.dispose(),Ne.dispose(),xe.dispose(),Q.dispose(),st.dispose(),Ye.dispose(),P.dispose(),ie.dispose(),W.dispose(),Me.dispose(),Te.dispose(),ne.dispose(),re.dispose(),re.removeEventListener("sessionstart",Pm),re.removeEventListener("sessionend",Im),Pr.stop()};function ct(S){S.preventDefault(),$o("WebGLRenderer: Context Lost."),L=!0}function Be(){$o("WebGLRenderer: Context Restored."),L=!1;let S=wn.autoReset,k=pe.enabled,Y=pe.autoUpdate,q=pe.needsUpdate,K=pe.type;Je(),wn.autoReset=S,pe.enabled=k,pe.autoUpdate=Y,pe.needsUpdate=q,pe.type=K}function Ae(S){je("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ut(S){let k=S.target;k.removeEventListener("dispose",ut),yn(k)}function yn(S){Wi(S),Ye.remove(S)}function Wi(S){let k=Ye.get(S).programs;k!==void 0&&(k.forEach(function(Y){ne.releaseProgram(Y)}),(S.isShaderMaterial||S.isNodeMaterial)&&ne.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,Y,q,K,be){k===null&&(k=ht);let Fe=K.isMesh&&K.matrixWorld.determinantAffine()<0,ye=Db(S,k,Y,q,K);ge.setMaterial(q,Fe);let Ce=Y.index,Ve=1;if(q.wireframe===!0){if(Ce=W.getWireframeAttribute(Y),Ce===void 0)return;Ve=2}let $e=Y.drawRange,wt=Y.attributes.position,Oe=$e.start*Ve,yt=($e.start+$e.count)*Ve;be!==null&&(Oe=Math.max(Oe,be.start*Ve),yt=Math.min(yt,(be.start+be.count)*Ve)),Ce!==null?(Oe=Math.max(Oe,0),yt=Math.min(yt,Ce.count)):wt!=null&&(Oe=Math.max(Oe,0),yt=Math.min(yt,wt.count));let mn=yt-Oe;if(mn<0||mn===1/0)return;Me.setup(K,q,ye,Y,Ce);let jt,Wt=$;if(Ce!==null&&(jt=M.get(Ce),Wt=se,Wt.setIndex(jt)),K.isMesh)q.wireframe===!0?(ge.setLineWidth(q.wireframeLinewidth*Ft()),Wt.setMode(B.LINES)):Wt.setMode(B.TRIANGLES);else if(K.isLine){let Hn=q.linewidth;Hn===void 0&&(Hn=1),ge.setLineWidth(Hn*Ft()),K.isLineSegments?Wt.setMode(B.LINES):K.isLineLoop?Wt.setMode(B.LINE_LOOP):Wt.setMode(B.LINE_STRIP)}else K.isPoints?Wt.setMode(B.POINTS):K.isSprite&&Wt.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(nn.get("WEBGL_multi_draw"))Wt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Hn=K._multiDrawStarts,Ue=K._multiDrawCounts,ti=K._multiDrawCount,Dt=Ce?M.get(Ce).bytesPerElement:1,Ir=Ye.get(q).currentProgram.getUniforms();for(let Vn=0;Vn<ti;Vn++)Ir.setValue(B,"_gl_DrawID",Vn),Wt.render(Hn[Vn]/Dt,Ue[Vn])}else if(K.isInstancedMesh)Wt.renderInstances(Oe,mn,K.count);else if(Y.isInstancedBufferGeometry){let Hn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ue=Math.min(Y.instanceCount,Hn);Wt.renderInstances(Oe,mn,Ue)}else Wt.render(Oe,mn)};function Cm(S,k,Y,q){U!==null&&S.isNodeMaterial&&U.setObject(q,S),Z===!0&&ee.setState(S,Y,!1),S.transparent===!0&&S.side===an&&S.forceSinglePass===!1?(S.side=ai,S.needsUpdate=!0,Do(S,k,q),S.side=ds,S.needsUpdate=!0,Do(S,k,q),S.side=an):Do(S,k,q)}this.compile=function(S,k,Y=null){Y===null&&(Y=S),U!==null&&U.renderStart(S,k,Y),T=Q.get(Y),T.init(k),w.push(T),Y.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),S!==Y&&S.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),ce=this.localClippingEnabled,Z=ee.init(this.clippingPlanes,ce),Z===!0&&ee.setGlobalState(this.clippingPlanes,k),U!==null&&pe.render(T.state.shadowsArray,Y,k);let q=new Set;return S.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let be=K.material;if(be)if(Array.isArray(be))for(let Fe=0;Fe<be.length;Fe++){let ye=be[Fe];Cm(ye,Y,k,K),q.add(ye)}else Cm(be,Y,k,K),q.add(be)}),T=w.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(S,k,Y=null){let q=this.compile(S,k,Y);return new Promise(K=>{function be(){if(q.forEach(function(Fe){let Ce=Ye.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&q.delete(Fe)}),q.size===0){K(S);return}setTimeout(be,10)}nn.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let xf=null;function Ib(S){xf&&xf(S)}function Pm(){Pr.stop()}function Im(){Pr.start()}let Pr=new Bg;Pr.setAnimationLoop(Ib),typeof self<"u"&&Pr.setContext(self),this.setAnimationLoop=function(S){xf=S,re.setAnimationLoop(S),S===null?Pr.stop():Pr.start()},re.addEventListener("sessionstart",Pm),re.addEventListener("sessionend",Im),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(S,k);let Y=re.enabled===!0&&re.isPresenting===!0,q=z!==null&&(X===null||Y)&&z.begin(C,X);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(k),k=re.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,k,X),T=Q.get(S,w.length),T.init(k),T.state.textureUnits=st.getTextureUnits(),w.push(T),_e.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?V.setFromArrayCamera(k):mt.setFromProjectionMatrix(_e,Di,k.reversedDepth),ce=this.localClippingEnabled,Z=ee.init(this.clippingPlanes,ce),R=xe.get(S,b.length),R.init(),b.push(R),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Fe=C.xr.getDepthSensingMesh();Fe!==null&&bf(Fe,k,-1/0,C.sortObjects)}bf(S,k,0,C.sortObjects),R.finish(),U!==null&&U.updateLights(T.state.lightsArray),C.sortObjects===!0&&R.sort(Ke,cn),Ze=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ze&&Ne.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),Z===!0&&ee.beginShadows();let K=T.state.shadowsArray;if(pe.render(K,S,k),Z===!0&&ee.endShadows(),(q&&z.hasRenderPass())===!1){let Fe=R.opaque,ye=R.transmissive;if(T.setupLights(),k.isArrayCamera){let Ce=k.cameras;if(ye.length>0)for(let Ve=0,$e=Ce.length;Ve<$e;Ve++){let wt=Ce[Ve];Dm(Fe,ye,S,wt)}Ze&&Ne.render(S);for(let Ve=0,$e=Ce.length;Ve<$e;Ve++){let wt=Ce[Ve];Lm(R,S,wt,wt.viewport)}}else ye.length>0&&Dm(Fe,ye,S,k),Ze&&Ne.render(S),Lm(R,S,k)}X!==null&&G===0&&(st.updateMultisampleRenderTarget(X),st.updateRenderTargetMipmap(X)),q&&z.end(C),S.isScene===!0&&S.onAfterRender(C,S,k),Me.resetDefaultState(),j=-1,J=null,w.pop(),w.length>0?(T=w[w.length-1],st.setTextureUnits(T.state.textureUnits),Z===!0&&ee.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?R=b[b.length-1]:R=null,U!==null&&U.renderEnd()};function bf(S,k,Y,q){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Fe=k.isArrayCamera?V:mt;if(!S.frustumCulled||S.intersectsFrustum(Fe)){q&&Pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_e);let ye=ie.update(S),Ce=S.material;Ce.visible&&R.push(S,ye,Ce,Y,Pe.z,null,k)}}else if(S.isMesh||S.isLine||S.isPoints){let Fe=k.isArrayCamera?V:mt;if(!S.frustumCulled||S.intersectsFrustum(Fe)){let ye=ie.update(S),Ce=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pe.copy(S.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Pe.copy(ye.boundingSphere.center)),Pe.applyMatrix4(S.matrixWorld).applyMatrix4(_e)),Array.isArray(Ce)){let Ve=ye.groups;for(let $e=0,wt=Ve.length;$e<wt;$e++){let Oe=Ve[$e],yt=Ce[Oe.materialIndex];yt&&yt.visible&&R.push(S,ye,yt,Y,Pe.z,Oe,k)}}else Ce.visible&&R.push(S,ye,Ce,Y,Pe.z,null,k)}}}let be=S.children;for(let Fe=0,ye=be.length;Fe<ye;Fe++)bf(be[Fe],k,Y,q)}function Lm(S,k,Y,q){let{opaque:K,transmissive:be,transparent:Fe}=S;T.setupLightsView(Y),Z===!0&&ee.setGlobalState(C.clippingPlanes,Y),q&&ge.viewport(oe.copy(q)),K.length>0&&mc(K,k,Y),be.length>0&&mc(be,k,Y),Fe.length>0&&mc(Fe,k,Y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Dm(S,k,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Oe=nn.has("EXT_color_buffer_half_float")||nn.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new xn(1,1,{generateMipmaps:!0,type:Oe?Rn:pi,minFilter:ms,samples:Math.max(4,sn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let be=T.state.transmissionRenderTarget[q.id],Fe=q.viewport||oe;be.setSize(Fe.z*C.transmissionResolutionScale,Fe.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),Ce=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(be),C.getClearColor(te),we=C.getClearAlpha(),we<1&&C.setClearColor(16777215,.5),C.clear(),Ze&&Ne.render(Y);let $e=C.toneMapping;C.toneMapping=ps;let wt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),Z===!0&&ee.setGlobalState(C.clippingPlanes,q),mc(S,Y,q),st.updateMultisampleRenderTarget(be),st.updateRenderTargetMipmap(be),nn.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let yt=0,mn=k.length;yt<mn;yt++){let jt=k[yt],{object:Wt,geometry:Hn,material:Ue,group:ti}=jt;if(Ue.side===an&&Wt.layers.test(q.layers)){let Dt=Ue.side;Ue.side=ai,Ue.needsUpdate=!0,Nm(Wt,Y,q,Hn,Ue,ti),Ue.side=Dt,Ue.needsUpdate=!0,Oe=!0}}Oe===!0&&(st.updateMultisampleRenderTarget(be),st.updateRenderTargetMipmap(be))}C.setRenderTarget(ye,Ce,Ve),C.setClearColor(te,we),wt!==void 0&&(q.viewport=wt),C.toneMapping=$e}function mc(S,k,Y){let q=k.isScene===!0?k.overrideMaterial:null;for(let K=0,be=S.length;K<be;K++){let Fe=S[K],{object:ye,geometry:Ce,group:Ve}=Fe,$e=Fe.material;$e.allowOverride===!0&&q!==null&&($e=q),ye.layers.test(Y.layers)&&Nm(ye,k,Y,Ce,$e,Ve)}}function Nm(S,k,Y,q,K,be){U!==null&&K.isNodeMaterial&&U.setObject(S,K),S.onBeforeRender(C,k,Y,q,K,be),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),K.onBeforeRender(C,k,Y,q,S,be),K.transparent===!0&&K.side===an&&K.forceSinglePass===!1?(K.side=ai,K.needsUpdate=!0,C.renderBufferDirect(Y,k,q,K,S,be),K.side=ds,K.needsUpdate=!0,C.renderBufferDirect(Y,k,q,K,S,be),K.side=an):C.renderBufferDirect(Y,k,q,K,S,be),S.onAfterRender(C,k,Y,q,K,be)}function Fm(S){let k=0;for(let Y of S)Y.texture!==null&&k++;return k}function Do(S,k,Y){k.isScene!==!0&&(k=ht);let q=Ye.get(S),K=T.state.lights,be=T.state.shadowsArray,Fe=K.state.version,ye=ne.getParameters(S,K.state,be,k,Y,T.state.lightProbeGridArray),Ce=ne.getProgramCacheKey(ye),Ve=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let $e=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=P.get(S.envMap||q.environment,$e),q.envMapRotation=q.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Ve===void 0&&(S.addEventListener("dispose",ut),Ve=new Map,q.programs=Ve,q.programVariants=new Map);let wt=Ve.get(Ce);if(wt!==void 0){if(q.currentProgram===wt&&q.lightsStateVersion===Fe)return zm(S,ye),wt}else ye.uniforms=ne.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,Y,ye),S.onBeforeCompile(ye,C),wt=ne.acquireProgram(ye,Ce),Ve.set(Ce,wt),q.uniforms=ye.uniforms;let Oe=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Oe.clippingPlanes=ee.uniform),zm(S,ye),q.needsLights=Fb(S),q.lightsStateVersion=Fe,q.needsLights&&(Oe.ambientLightColor.value=K.state.ambient,Oe.sunLights.value=K.state.sun,Oe.sunLightShadows.value=K.state.sunShadow,Oe.directionalLights.value=K.state.directional,Oe.directionalLightShadows.value=K.state.directionalShadow,Oe.spotLights.value=K.state.spot,Oe.spotLightShadows.value=K.state.spotShadow,Oe.rectAreaLights.value=K.state.rectArea,Oe.ltc_1.value=K.state.rectAreaLTC1,Oe.ltc_2.value=K.state.rectAreaLTC2,Oe.pointLights.value=K.state.point,Oe.pointLightShadows.value=K.state.pointShadow,Oe.hemisphereLights.value=K.state.hemi,Oe.sunShadowMatrix.value=K.state.sunShadowMatrix,Oe.sunShadowCascade.value=K.state.sunShadowCascade,Oe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Oe.spotLightMatrix.value=K.state.spotLightMatrix,Oe.spotLightMap.value=K.state.spotLightMap,Oe.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=Fm(T.state.lightProbeGridArray),q.currentProgram=wt,q.uniformsList=null,wt}function Lb(S,k,Y,q,K){let be=Ye.get(S),Fe=be.currentProgram.id+","+q+","+K,ye=be.programVariants.get(Fe);return ye===void 0?(ye=Do(S,k,Y),be.programVariants.set(Fe,ye)):(be.currentProgram=ye,be.uniformsList=null,be.outputColorSpace=q,be.toneMapping=K),ye}function Um(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=so.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function zm(S,k){let Y=Ye.get(S);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Db(S,k,Y,q,K){k.isScene!==!0&&(k=ht),st.resetTextureUnits();let be=k.fog,Fe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,ye=X===null?C.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:gt.workingColorSpace,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ve=P.get(q.envMap||Fe,Ce),$e=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,wt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Oe=!!Y.morphAttributes.position,yt=!!Y.morphAttributes.normal,mn=!!Y.morphAttributes.color,jt=ps;q.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(jt=C.toneMapping);let Wt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Hn=Wt!==void 0?Wt.length:0,Ue=Ye.get(q),ti=T.state.lights;if(Z===!0&&(ce===!0||S!==J)){let Qt=S===J&&q.id===j;ee.setState(q,S,Qt)}let Dt=!1,Ir=!1;q.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==ti.state.version||K.isBatchedMesh&&Ue.batching===!1||!K.isBatchedMesh&&Ue.batching===!0||K.isBatchedMesh&&Ue.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ue.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ue.instancing===!1||!K.isInstancedMesh&&Ue.instancing===!0||K.isSkinnedMesh&&Ue.skinning===!1||!K.isSkinnedMesh&&Ue.skinning===!0||K.isInstancedMesh&&Ue.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ue.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ue.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ue.instancingMorph===!1&&K.morphTexture!==null||Ue.envMap!==Ve||q.fog===!0&&Ue.fog!==be||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ee.numPlanes||Ue.numIntersection!==ee.numIntersection)||Ue.vertexAlphas!==$e||Ue.vertexTangents!==wt||Ue.morphTargets!==Oe||Ue.morphNormals!==yt||Ue.morphColors!==mn||Ue.morphTargetsCount!==Hn||Ue.numLightProbeGrids!==Fm(T.state.lightProbeGridArray)?Dt=!0:(Ue.outputColorSpace!==ye||Ue.toneMapping!==jt)&&(Ir=!0):(Dt=!0,Ue.__version=q.version);let Vn=Ue.currentProgram;(Dt===!0||Ir===!0)&&(Vn=Ir===!0?Lb(q,k,K,ye,jt):Do(q,k,K),U&&q.isNodeMaterial&&U.onUpdateProgram(q,Vn,Ue));let gc=!1,or=!1,Lr=!1,It=Vn.getUniforms(),Nn=Ue.uniforms;if(ge.useProgram(Vn.program)&&(gc=!0,or=!0,Lr=!0),q.id!==j&&(j=q.id,or=!0),gc||J!==S){ge.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),It.setValue(B,"projectionMatrix",S.projectionMatrix),It.setValue(B,"viewMatrix",S.matrixWorldInverse);let Tn=It.map.cameraPosition;Tn!==void 0&&Tn.setValue(B,Le.setFromMatrixPosition(S.matrixWorld)),sn.logarithmicDepthBuffer&&It.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&It.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),J!==S&&(J=S,or=!0,Lr=!0)}if(Ue.needsLights&&(ti.state.sunShadowMap.length>0&&It.setValue(B,"sunShadowMap",ti.state.sunShadowMap,st),ti.state.directionalShadowMap.length>0&&It.setValue(B,"directionalShadowMap",ti.state.directionalShadowMap,st),ti.state.spotShadowMap.length>0&&It.setValue(B,"spotShadowMap",ti.state.spotShadowMap,st),ti.state.pointShadowMap.length>0&&It.setValue(B,"pointShadowMap",ti.state.pointShadowMap,st)),K.isSkinnedMesh){It.setOptional(B,K,"bindMatrix"),It.setOptional(B,K,"bindMatrixInverse");let Qt=K.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),It.setValue(B,"boneTexture",Qt.boneTexture,st))}K.isBatchedMesh&&(It.setOptional(B,K,"batchingTexture"),It.setValue(B,"batchingTexture",K._matricesTexture,st),It.setOptional(B,K,"batchingIdTexture"),It.setValue(B,"batchingIdTexture",K._indirectTexture,st),It.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&It.setValue(B,"batchingColorTexture",K._colorsTexture,st));let qi=Y.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&F.update(K,Y,Vn),(or||Ue.receiveShadow!==K.receiveShadow)&&(Ue.receiveShadow=K.receiveShadow,It.setValue(B,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Nn.envMapIntensity.value=k.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=FS()),or){if(It.setValue(B,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&Nb(Nn,Lr),be&&q.fog===!0&&de.refreshFogUniforms(Nn,be),de.refreshMaterialUniforms(Nn,q,ve,He,T.state.transmissionRenderTarget[S.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Qt=_,Tn=0;for(let is of T.state.lightProbeGridArray)is.texture!==null&&(Qt.textures[Tn]=is.texture,Qt.min[Tn]=is.boundingBox.min,Qt.max[Tn]=is.boundingBox.max,Qt.resolution[Tn]=is.resolution,Qt.intensity[Tn]=is.intensity,Tn++);for(let is in Qt)Qt[is].length=Tn;Nn.probesSH.value=Qt.textures,Nn.probesMin.value=Qt.min,Nn.probesMax.value=Qt.max,Nn.probesResolution.value=Qt.resolution,Nn.probesIntensity.value=Qt.intensity}so.upload(B,Um(Ue),Nn,st)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(so.upload(B,Um(Ue),Nn,st),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&It.setValue(B,"center",K.center),It.setValue(B,"modelViewMatrix",K.modelViewMatrix),It.setValue(B,"normalMatrix",K.normalMatrix),It.setValue(B,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let Qt=q.uniformsGroups;for(let Tn=0,is=Qt.length;Tn<is;Tn++){let Om=Qt[Tn];Te.update(Om,Vn),Te.bind(Om,Vn)}}return Vn}function Nb(S,k){S.ambientLightColor.needsUpdate=k,S.sunLights.needsUpdate=k,S.sunLightShadows.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Fb(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(S,k,Y){let q=Ye.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ye.get(S.texture).__webglTexture=k,Ye.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let Y=Ye.get(S);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,Y=0){X=S,O=k,G=Y;let q=null,K=!1,be=!1;if(S){let ye=Ye.get(S);if(ye.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(B.FRAMEBUFFER,ye.__webglFramebuffer),oe.copy(S.viewport),ue.copy(S.scissor),at=S.scissorTest,ge.viewport(oe),ge.scissor(ue),ge.setScissorTest(at),j=-1;return}else if(ye.__webglFramebuffer===void 0)st.setupRenderTarget(S);else if(ye.__hasExternalTextures)st.rebindTextures(S,Ye.get(S.texture).__webglTexture,Ye.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let $e=S.depthTexture;if(ye.__boundDepthTexture!==$e){if($e!==null&&Ye.has($e)&&(S.width!==$e.image.width||S.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(S)}}let Ce=S.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(be=!0);let Ve=Ye.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ve[k])?q=Ve[k][Y]:q=Ve[k],K=!0):S.samples>0&&st.useMultisampledRTT(S)===!1?q=Ye.get(S).__webglMultisampledFramebuffer:Array.isArray(Ve)?q=Ve[Y]:q=Ve,oe.copy(S.viewport),ue.copy(S.scissor),at=S.scissorTest}else oe.copy(We).multiplyScalar(ve).round(),ue.copy(St).multiplyScalar(ve).round(),at=Ht;if(Y!==0&&(q=I),ge.bindFramebuffer(B.FRAMEBUFFER,q)&&ge.drawBuffers(S,q),ge.viewport(oe),ge.scissor(ue),ge.setScissorTest(at),K){let ye=Ye.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,Y)}else if(be){let ye=k;for(let Ce=0;Ce<S.textures.length;Ce++){let Ve=Ye.get(S.textures[Ce]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ce,Ve.__webglTexture,Y,ye)}}else if(S!==null&&Y!==0){let ye=Ye.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,Y)}j=-1};function km(S){let k=Ye.get(S);return(k.__readFormat!==S.format||k.__readType!==S.type)&&(k.__readFormat=S.format,k.__readType=S.type,k.__formatReadable=sn.textureFormatReadable(S.format),k.__typeReadable=sn.textureTypeReadable(S.type)),k}this.readRenderTargetPixels=function(S,k,Y,q,K,be,Fe,ye=0){if(!(S&&S.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ye.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Ve=ge.getBoundFramebuffer(B.READ_FRAMEBUFFER);ge.bindFramebuffer(B.READ_FRAMEBUFFER,Ce);try{let $e=S.textures[ye],wt=$e.format,Oe=$e.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);let yt=km($e);if(yt.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-q&&Y>=0&&Y<=S.height-K&&B.readPixels(k,Y,q,K,le.convert(wt),le.convert(Oe),be)}finally{ge.bindFramebuffer(B.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(S,k,Y,q,K,be,Fe,ye=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ye.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(k>=0&&k<=S.width-q&&Y>=0&&Y<=S.height-K){let Ve=ge.getBoundFramebuffer(B.READ_FRAMEBUFFER);ge.bindFramebuffer(B.READ_FRAMEBUFFER,Ce);let $e=S.textures[ye],wt=$e.format,Oe=$e.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);let yt=km($e);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,mn),B.bufferData(B.PIXEL_PACK_BUFFER,be.byteLength,B.STREAM_READ),B.readPixels(k,Y,q,K,le.convert(wt),le.convert(Oe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(B.READ_FRAMEBUFFER,Ve);let jt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await dg(B,jt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,mn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,be),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(mn),B.deleteSync(jt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,Y=0){let q=Math.pow(2,-Y),K=Math.floor(S.image.width*q),be=Math.floor(S.image.height*q),Fe=k!==null?k.x:0,ye=k!==null?k.y:0;st.setTexture2D(S,0),ge.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Fe,ye,K,be),ge.unbindTexture()},this.copyTextureToTexture=function(S,k,Y=null,q=null,K=0,be=0){let Fe,ye,Ce,Ve,$e,wt,Oe,yt,mn,jt=S.isCompressedTexture?S.mipmaps[be]:S.image;if(Y!==null)Fe=Y.max.x-Y.min.x,ye=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,$e=Y.min.y,wt=Y.isBox3?Y.min.z:0;else{let It=Math.pow(2,-K);Fe=Math.floor(S.width*It),ye=Math.floor(S.height*It),S.isDataArrayTexture?Ce=jt.depth:S.isData3DTexture?Ce=Math.floor(jt.depth*It):Ce=1,Ve=0,$e=0,wt=0}q!==null?(Oe=q.x,yt=q.y,mn=q.z):(Oe=0,yt=0,mn=0);let Wt=le.convert(k.format),Hn=le.convert(k.type),Ue;k.isData3DTexture?(st.setTexture3D(k,0),Ue=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(st.setTexture2DArray(k,0),Ue=B.TEXTURE_2D_ARRAY):(st.setTexture2D(k,0),Ue=B.TEXTURE_2D),ge.activeTexture(B.TEXTURE0),ge.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),ge.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ge.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let ti=ge.getParameter(B.UNPACK_ROW_LENGTH),Dt=ge.getParameter(B.UNPACK_IMAGE_HEIGHT),Ir=ge.getParameter(B.UNPACK_SKIP_PIXELS),Vn=ge.getParameter(B.UNPACK_SKIP_ROWS),gc=ge.getParameter(B.UNPACK_SKIP_IMAGES);ge.pixelStorei(B.UNPACK_ROW_LENGTH,jt.width),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,jt.height),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),ge.pixelStorei(B.UNPACK_SKIP_ROWS,$e),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,wt);let or=S.isDataArrayTexture||S.isData3DTexture,Lr=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let It=Ye.get(S),Nn=Ye.get(k),qi=Ye.get(It.__renderTarget),Qt=Ye.get(Nn.__renderTarget);ge.bindFramebuffer(B.READ_FRAMEBUFFER,qi.__webglFramebuffer),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Tn=0;Tn<Ce;Tn++)or&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.get(S).__webglTexture,K,wt+Tn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.get(k).__webglTexture,be,mn+Tn)),B.blitFramebuffer(Ve,$e,Ve+Fe,$e+ye,Oe,yt,Oe+Fe,yt+ye,B.DEPTH_BUFFER_BIT,B.NEAREST);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||S.isRenderTargetTexture||Ye.has(S)){let It=Ye.get(S),Nn=Ye.get(k);ge.bindFramebuffer(B.READ_FRAMEBUFFER,E),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,N);for(let qi=0;qi<Ce;qi++)or?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.__webglTexture,K,wt+qi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,It.__webglTexture,K),Lr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nn.__webglTexture,be,mn+qi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nn.__webglTexture,be),K!==0?B.blitFramebuffer(Ve,$e,Ve+Fe,$e+ye,Oe,yt,Oe+Fe,yt+ye,B.COLOR_BUFFER_BIT,B.NEAREST):Lr?B.copyTexSubImage3D(Ue,be,Oe,yt,mn+qi,Ve,$e,Fe,ye):B.copyTexSubImage2D(Ue,be,Oe,yt,Ve,$e,Fe,ye);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Lr?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Ue,be,Oe,yt,mn,Fe,ye,Ce,Wt,Hn,jt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Ue,be,Oe,yt,mn,jt.width,jt.height,Ce,Wt,jt.data):B.texSubImage3D(Ue,be,Oe,yt,mn,Fe,ye,Ce,Wt,Hn,jt):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,be,Oe,yt,Fe,ye,Wt,Hn,jt.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,be,Oe,yt,jt.width,jt.height,Wt,jt.data):B.texSubImage2D(B.TEXTURE_2D,be,Oe,yt,Fe,ye,Wt,Hn,jt);ge.pixelStorei(B.UNPACK_ROW_LENGTH,ti),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Dt),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,Ir),ge.pixelStorei(B.UNPACK_SKIP_ROWS,Vn),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,gc),be===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Ue),ge.unbindTexture()},this.initRenderTarget=function(S){Ye.get(S).__webglFramebuffer===void 0&&st.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?st.setTextureCube(S,0):S.isData3DTexture?st.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?st.setTexture2DArray(S,0):st.setTexture2D(S,0),ge.unbindTexture()},this.resetState=function(){O=0,G=0,X=null,ge.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function $g(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Zt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let f=i[u],d=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Zg(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let p=[];for(let y=0;y<a[u].length;++y)p.push(a[u][y][d]);let m=Zg(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Zg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Kn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Xt(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let d=0,p=u.count;d<p;d++)for(let m=0;m<t;m++){let y=u.getComponent(d,m);o.setComponent(d+f,m,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var US=new Float64Array(1),EE=new Int32Array(US.buffer);function tp(i,e){if(e===Td)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===io||e===Ll){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===io)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Au(i){let e=new Map,t=new Map,n=i.clone();return Qg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Qg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Qg(i.children[n],e.children[n],t)}var Eu=class extends fs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lp(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new Ru(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ru(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Mp(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ws.extractUrlBase(e);a=Ws.resolveURL(c,this.path)}else a=Ws.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ja(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sx){try{a[xt.KHR_BINARY_GLTF]=new Sp(e)}catch(f){s&&s(f);return}r=JSON.parse(a[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Pp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(f){case xt.KHR_MATERIALS_UNLIT:a[f]=new ap;break;case xt.KHR_DRACO_MESH_COMPRESSION:a[f]=new wp(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:a[f]=new Tp;break;case xt.KHR_MESH_QUANTIZATION:a[f]=new Ap;break;default:d.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function zS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function dn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},rp=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Se(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],ii);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Vs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new bl(u),c.distance=f;break;case"spot":c=new Xr(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),vs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},ap=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return _n}extendParams(e,t,n){let s=[];e.color=new Se(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ii),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Yt))}return Promise.all(s)}},op=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=dn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},lp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return dn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=dn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(r,r)}return Promise.all(s)}},cp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return dn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=dn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},hp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return dn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=dn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},up=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return dn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=dn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},fp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return dn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=dn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ii)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Yt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},dp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return dn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=dn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},pp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return dn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=dn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(r[0],r[1],r[2],ii),Promise.all(s)}},mp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return dn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=dn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},gp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return dn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=dn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(r[0],r[1],r[2],ii),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Yt)),Promise.all(s)}},xp=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return dn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=dn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},bp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return dn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=dn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},yp=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},vp=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},_p=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ru=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(p),u,f,d,s.mode,s.filter),p})})}else return null}},Mp=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==zi.TRIANGLES&&c.mode!==zi.TRIANGLE_STRIP&&c.mode!==zi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],d=c[0].count,p=[];for(let m of f){let y=new ke,g=new D,x=new un,v=new D(1,1,1),A=new cs(m.geometry,m.material,d);for(let R=0;R<d;R++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,R),l.SCALE&&v.fromBufferAttribute(l.SCALE,R),A.setMatrixAt(R,y.compose(g,x,v));let _=null;for(let R in l)if(R==="_COLOR_0"){let T=l[R];A.instanceColor=new _i(T.array,T.itemSize,T.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(_===null){let b=A.geometry;_=new Zt,_.name=b.name;for(let w in b.attributes)_.setAttribute(w,b.attributes[w]);for(let w in b.morphAttributes)_.morphAttributes[w]=b.morphAttributes[w];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let w of b.groups)_.addGroup(w.start,w.count,w.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),A.geometry=_}let T=l[R];_.setAttribute(R,new _i(T.array,T.itemSize,T.normalized))}fn.prototype.copy.call(A,m),this.parser.assignFinalMaterial(A),p.push(A)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},sx="glTF",Ol=12,ex={JSON:1313821514,BIN:5130562},Sp=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ol),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ol,r=new DataView(e,Ol),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===ex.JSON){let c=new Uint8Array(e,Ol+a,o);this.content=n.decode(c)}else if(l===ex.BIN){let c=Ol+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},wp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let f=Rp[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=Rp[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],p=lo[d.componentType];c[f]=p.name,l[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,d){s.decodeDracoFile(u,function(p){for(let m in p.attributes){let y=p.attributes[m],g=l[m];g!==void 0&&(y.normalized=g)}f(p)},o,c,ii,d)})})}},Tp=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ap=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},Cu=class extends us{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,f=(n-t)/u,d=f*f,p=d*f,m=e*c,y=m-c,g=-2*p+3*d,x=p-d,v=1-g,A=x-d+f;for(let _=0;_!==o;_++){let R=a[y+_+o],T=a[y+_+l]*u,b=a[m+_+o],w=a[m+_]*u;r[_]=v*R+A*T+g*b+x*w}return r}},kS=new un,Ep=class extends Cu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return kS.fromArray(r).normalize().toArray(r),r}},zi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},lo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tx={9728:Jt,9729:An,9984:to,9985:Lh,9986:Tl,9987:ms},nx={33071:Li,33648:Na,10497:zn},np={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},br={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},OS={CUBICSPLINE:void 0,LINEAR:Or,STEP:kr},ip={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function BS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new fi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ds})),i.DefaultMaterial}function $r(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function GS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(d)}if(s){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function HS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function VS(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+sp(t.attributes):e=i.indices+":"+sp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+sp(i.targets[n]);return e}function sp(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Cp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function WS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var qS=new ke,Pp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Wr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new vl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ja(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return $r(r,o,s),vs(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ws.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=np[s.type],o=lo[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Xt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=np[s.type],c=lo[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,y,g;if(p&&p!==f){let x=Math.floor(d/p),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,A=t.cache.get(v);A||(y=new c(o,x*p,s.count*p/u),A=new Gr(y,p/u),t.cache.add(v,A)),g=new dr(A,l,d%p/u,m)}else o===null?y=new c(s.count*l):y=new c(o,d,s.count*l),g=new Xt(y,l,m);if(s.sparse!==void 0){let x=np.SCALAR,v=lo[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,R=new v(a[1],A,s.sparse.count*x),T=new c(a[2],_,s.sparse.count*l);o!==null&&(g=new Xt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,w=R.length;b<w;b++){let z=R[b];if(g.setX(z,T[b*l]),l>=2&&g.setY(z,T[b*l+1]),l>=3&&g.setZ(z,T[b*l+2]),l>=4&&g.setW(z,T[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=tx[d.magFilter]||An,u.minFilter=tx[d.minFilter]||ms,u.wrapS=nx[d.wrapS]||zn,u.wrapT=nx[d.wrapT]||zn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Jt&&u.minFilter!==An,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,m){t.parse(d,p,m)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(p,m){let y=p;t.isImageBitmapLoader===!0&&(y=function(g){let x=new En(g);x.needsUpdate=!0,p(x)}),t.load(Ws.resolveURL(d,r.path),y,void 0,m)})})}let f=u.then(function(d){return c===!0&&o.revokeObjectURL(l),vs(d,a),d.userData.mimeType=a.mimeType||WS(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ja,si.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ka,si.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return fi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[xt.KHR_MATERIALS_UNLIT]){let f=s[xt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Se(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ii),o.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,Yt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=an);let u=r.alphaMode||ip.OPAQUE;if(u===ip.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===ip.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==_n&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new fe(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==_n&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==_n){let f=r.emissiveFactor;o.emissive=new Se().setRGB(f[0],f[1],f[2],ii)}return r.emissiveTexture!==void 0&&a!==_n&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Yt)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),vs(f,r),t.associations.set(f,{materials:e}),r.extensions&&$r(s,f,r),f})}createUniqueName(e){let t=qt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return ix(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=VS(c),f=s[u];if(f)a.push(f.promise);else{let d;c.extensions&&c.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ix(new Zt,c,t),c.mode===zi.TRIANGLE_STRIP?d=d.then(p=>tp(p,Ll)):c.mode===zi.TRIANGLE_FAN&&(d=d.then(p=>tp(p,io))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?BS(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let p=0,m=u.length;p<m;p++){let y=u[p],g=a[p],x,v=c[p];if(g.mode===zi.TRIANGLES||g.mode===zi.TRIANGLE_STRIP||g.mode===zi.TRIANGLE_FAN||g.mode===void 0){let A=r.isSkinnedMesh===!0,_=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");A&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=A&&_?new il(y,v):new vt(y,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===zi.LINES)x=new rl(y,v);else if(g.mode===zi.LINE_STRIP)x=new Vr(y,v);else if(g.mode===zi.LINE_LOOP)x=new al(y,v);else if(g.mode===zi.POINTS)x=new Us(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&HS(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),vs(x,r),g.extensions&&$r(s,x,g),t.assignFinalMaterial(x),f.push(x)}for(let p=0,m=f.length;p<m;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&$r(s,f[0],r),f[0];let d=new rn;r.extensions&&$r(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,m=f.length;p<m;p++)d.add(f[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hn(bu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Hs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let f=a[c];if(f){o.push(f);let d=new ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new sl(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let f=0,d=s.channels.length;f<d;f++){let p=s.channels[f],m=s.samplers[p.sampler],y=p.target,g=y.node,x=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",v)),c.push(m),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let d=f[0],p=f[1],m=f[2],y=f[3],g=f[4],x=[];for(let A=0,_=d.length;A<_;A++){let R=d[A],T=p[A],b=m[A],w=y[A],z=g[A];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let C=n._createAnimationTracks(R,T,b,w,z);if(C)for(let L=0;L<C.length;L++)x.push(C[L])}let v=new ml(r,void 0,x);return vs(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],f=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,qS)});for(let p=0,m=f.length;p<m;p++)u.add(f[p]);if(u.userData.pivot!==void 0&&f.length>0){let p=u.userData.pivot,m=f[0];u.pivot=new D().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new qa:c.length>1?u=new rn:c.length===1?u=c[0]:u=new fn,u!==c[0])for(let f=0,d=c.length;f<d;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=a),vs(u,r),r.extensions&&$r(n,u,r),r.matrix!==void 0){let f=new ke;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new rn;n.name&&(r.name=s.createUniqueName(n.name)),vs(r,n),n.extensions&&$r(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++){let d=l[u];d.parent!==null?r.add(Au(d)):r.add(d)}let c=u=>{let f=new Map;for(let[d,p]of s.associations)(d instanceof si||d instanceof En)&&f.set(d,p);return u.traverse(d=>{let p=s.associations.get(d);p!=null&&f.set(d,p)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}br[r.path]===br.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(br[r.path]){case br.weights:u=Os;break;case br.rotation:u=Bs;break;case br.translation:case br.scale:u=mr;break;default:switch(n.itemSize){case 1:u=Os;break;case 2:case 3:default:u=mr;break}break}let f=s.interpolation!==void 0?OS[s.interpolation]:Or,d=this._getArrayFromAccessor(n);for(let p=0,m=l.length;p<m;p++){let y=new u(l[p]+"."+br[r.path],t.array,d,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Cp(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Bs?Ep:Cu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function XS(i,e,t){let n=e.attributes,s=new vi;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let u=Cp(lo[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){let y=Cp(lo[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new ui;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function ix(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Rp[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return gt.workingColorSpace!==ii&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),vs(i,e),XS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?GS(i,e.targets,t):i})}var rx=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(x){r=x.instance,r.exports.__wasm_call_ctors()});function o(x){for(var v=new Uint8Array(x.length),A=0;A<x.length;++A){var _=x.charCodeAt(A);v[A]=_>96?_-97:_>64?_-39:_+4}for(var R=0,A=0;A<x.length;++A)v[R++]=v[A]<60?n[v[A]]:(v[A]-60)*64+v[++A];return v.buffer.slice(0,R)}function l(x,v,A,_,R,T,b){var w=x.exports.sbrk,z=_+3&-4,C=w(z*R),L=w(T.length),U=new Uint8Array(x.exports.memory.buffer);U.set(T,L);var I=v(C,_,R,L,T.length);if(I==0&&b&&b(C,z,R),A.set(U.subarray(C,C+_*R)),w(C-w(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function p(x){var v={object:new Worker(x),pending:0,requests:{}};return v.object.onmessage=function(A){var _=A.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function m(x){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),A=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(A),R=f.length;R<x;++R)f[R]=p(_);for(var R=x;R<f.length;++R)f[R].object.postMessage({});f.length=x,URL.revokeObjectURL(_)}function y(x,v,A,_,R){for(var T=f[0],b=1;b<f.length;++b)f[b].pending<T.pending&&(T=f[b]);return new Promise(function(w,z){var C=new Uint8Array(A),L=++d;T.pending+=x,T.requests[L]={resolve:w,reject:z},T.object.postMessage({id:L,count:x,size:v,source:C,mode:_,filter:R},[C.buffer])})}function g(x){var v=x.data;self.ready.then(function(A){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);l(A,A.exports[v.mode],_,v.count,v.size,v.source,A.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(R){self.postMessage({id:v.id,count:v.count,action:"reject",value:R})}})}return{ready:a,supported:!0,useWorkers:function(x){m(x)},decodeVertexBuffer:function(x,v,A,_,R){l(r,r.exports.meshopt_decodeVertexBuffer,x,v,A,_,r.exports[c[R]])},decodeIndexBuffer:function(x,v,A,_){l(r,r.exports.meshopt_decodeIndexBuffer,x,v,A,_)},decodeIndexSequence:function(x,v,A,_){l(r,r.exports.meshopt_decodeIndexSequence,x,v,A,_)},decodeGltfBuffer:function(x,v,A,_,R,T){l(r,r.exports[u[R]],x,v,A,_,r.exports[c[T]])},decodeGltfBufferAsync:function(x,v,A,_,R){return f.length>0?y(x,v,A,u[_],c[R]):a.then(function(){var T=new Uint8Array(x*v);return l(r,r.exports[u[_]],T,x,v,A,r.exports[c[R]]),T})}}})();var Pu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},KS=new Hs(-1,1,1,-1,0,1),Ip=class extends Zt{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},jS=new Ip,co=class{constructor(e){this._mesh=new vt(jS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,KS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Iu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ax={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ho=class i extends Pu{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new Se(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(r,a,{type:Rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new xn(r,a,{type:Rn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new xn(r,a,{type:Rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=ax;this.highPassUniforms=Nl.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new fe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Nl.clone(Iu.uniforms),this.blendMaterial=new Mt({uniforms:this.copyUniforms,vertexShader:Iu.vertexShader,fragmentShader:Iu.fragmentShader,premultipliedAlpha:!0,blending:Mn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Se,this._oldClearAlpha=1,this._basic=new _n,this._fsQuad=new co(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new fe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Mt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ho.BlurDirectionX=new fe(1,0);ho.BlurDirectionY=new fe(0,1);var px="px py pz pyaw ppitch proll sx sy sz hx hy hz lx ly lz le lf lw rx ry rz re rf rw lax lay laz lap law lak rax ray raz rap raw rak air".split(" "),oi=px.length,ot=Object.fromEntries(px.map((i,e)=>[i,e])),ox={bx:["lx","rx"],by:["ly","ry"],bz:["lz","rz"],be:["le","re"],bf:["lf","rf"],bw:["lw","rw"],fx:["lax","rax"],fy:["lay","ray"],fz:["laz","raz"],fp:["lap","rap"],fw:["law","raw"],fk:["lak","rak"]},Lp=Fu({py:.925,sx:.16,sy:-.18,pyaw:-.22,hx:-.1,hy:.36,lx:-.02,ly:-.1,lz:.66,lf:.9,rx:-.16,ry:-.12,rz:.5,rf:.9,lax:.05,laz:.2,law:.05,rax:.1,raz:-.18,raw:.45,rap:.1,ray:.015,fk:.22});function Fu(i,e){let t=new Float32Array(oi);e?t.set(e):t[ot.py]=1;for(let[n,s]of Object.entries(i))if(n!=="t")if(ox[n])for(let r of ox[n])t[ot[r]]=s;else if(n in ot)t[ot[n]]=s;else throw Error("pose key "+n);return t}function qe(i,{base:e=Lp,loop:t=!1}={}){let n=e,s=i.map(o=>{let l=Fu(o,o.hold?n:e);return n=l,{t:o.t,p:l}}),r=s.length,a=s.map((o,l)=>{let c=new Float32Array(oi);if(l===0||l===r-1)return c;let u=s[l-1],f=s[l+1],d=o.t-u.t,p=f.t-o.t;for(let m=0;m<oi;m++){let y=(o.p[m]-u.p[m])/d,g=(f.p[m]-o.p[m])/p;c[m]=y*g<=0?0:2*y*g/(y+g)}return c});return{dur:s[r-1].t,loop:t,sample(o,l){t&&(o%=this.dur),o=Math.min(Math.max(o,0),this.dur);let c=0;for(;c<r-2&&o>s[c+1].t;)c++;let u=s[c],f=s[c+1]||u,d=Math.max(1e-5,f.t-u.t),p=(o-u.t)/d,m=p*p,y=m*p,g=2*y-3*m+1,x=(y-2*m+p)*d,v=3*m-2*y,A=(y-m)*d;for(let _=0;_<oi;_++)l[_]=u.p[_]*g+a[c][_]*x+f.p[_]*v+(a[c+1]||a[c])[_]*A;return l}}}var Yn=()=>new D,vr=()=>new un,Lu=Yn(),Du=Yn(),_s=Yn(),Qr=Yn(),Bl=Yn(),lx=Yn(),qE=Yn(),Qi=Yn(),cx=vr(),Ms=vr(),Gl=vr(),hx=new ke,Hl=new Xn,YS=new D(1,0,0),ux=new D(0,1,0),fx=new D(0,0,1),ea=Yn(),dx=Yn(),uo=Yn();function yr(i,e,t){return ea.copy(i).normalize(),uo.copy(e).addScaledVector(ea,-e.dot(ea)),uo.lengthSq()<1e-8&&uo.set(0,0,1).addScaledVector(ea,-ea.z),uo.normalize(),dx.crossVectors(uo,ea),hx.makeBasis(ea,dx,uo),t.setFromRotationMatrix(hx)}var Nu=class{constructor(e){this.root=e,this.bones={},e.updateMatrixWorld(!0);let t=new ke().copy(e.matrixWorld).invert();this.list=[],e.traverse(s=>{if(s.isBone){this.bones[s.name]=s;let r=Yn().setFromMatrixPosition(s.matrixWorld).applyMatrix4(t),a={o:s,name:s.name,rest:r,parent:s.parent?.isBone?this.list.find(o=>o.o===s.parent):null,off:s.position.clone(),w:vr(),p:Yn()};s.userData.b=a,this.list.push(a)}}),this.B=Object.fromEntries(this.list.map(s=>[s.name,s]));let n=this.B;this.hip=n.pelvis.rest.y,this.reach={l:{w:0,p:Yn()},r:{w:0,p:Yn()}},this.side={};for(let s of"lr"){let r=n["upperarm_"+s].rest,a=n["lowerarm_"+s].rest,o=n["hand_"+s].rest,l=n["thigh_"+s].rest,c=n["calf_"+s].rest,u=n["foot_"+s].rest,f={};f.u0=a.clone().sub(r),f.f0=o.clone().sub(a),f.la=f.u0.length(),f.lb=f.f0.length();let d=o.clone().sub(r).normalize();f.ap=a.clone().sub(r),f.ap.addScaledVector(d,-f.ap.dot(d)).normalize(),f.ua=yr(f.u0,f.ap,vr()).invert(),f.fa=yr(f.f0,f.ap,vr()).invert(),f.t0=c.clone().sub(l),f.c0=u.clone().sub(c),f.lt=f.t0.length(),f.lc=f.c0.length(),f.ut=yr(f.t0,fx,vr()).invert(),f.uc=yr(f.c0,fx,vr()).invert(),f.palm=n["pinky_01_"+s].rest.clone().sub(n["index_01_"+s].rest).normalize(),f.sg=s==="l"?1:-1,f.fing=[];for(let m of["index","middle","ring","pinky"])for(let y of[1,2,3]){let g=n[`${m}_0${y}_${s}`];g&&f.fing.push([g,y])}f.th=[1,2,3].map(m=>n[`thumb_0${m}_${s}`]).filter(Boolean);let p=n["middle_01_"+s].rest.clone().sub(o).normalize();f.curl=f.palm.clone().multiplyScalar(1).normalize(),f.nrm=Yn().crossVectors(p,f.palm).normalize(),f.hd=p,this.side[s]=f}this.leg=this.side.l.lt+this.side.l.lc,this.arm=this.side.l.la+this.side.l.lb}set(e){let t=e.parent;t?(cx.copy(t.w).invert().multiply(e.w),e.o.quaternion.copy(cx)):e.o.quaternion.copy(e.w)}fwd(e){let t=e.parent;t&&e.p.copy(e.off).applyQuaternion(t.w).add(t.p)}apply(e){let t=this.B,n=this.leg,s=t.pelvis;s.p.set(e[0]*n,e[1]*this.hip,e[2]*n),s.w.setFromEuler(Hl.set(e[4],e[3],e[5],"YXZ")),s.o.position.copy(s.p),this.set(s);let r=[["spine_01",.3],["spine_02",.35],["spine_03",.35]];for(let[l,c]of r){let u=t[l];this.fwd(u),u.w.copy(u.parent.w).multiply(Ms.setFromEuler(Hl.set(e[6]*c,e[7]*c,e[8]*c,"YXZ"))),this.set(u)}for(let[l,c]of[["neck_01",.45],["head",.55]]){let u=t[l];this.fwd(u),u.w.copy(u.parent.w).multiply(Ms.setFromEuler(Hl.set(e[9]*c,e[10]*c,e[11]*c,"YXZ"))),this.set(u)}let a=t.spine_03;for(let l of"lr"){let c=this.side[l],u=l==="l"?12:18,f=c.sg,d=t["clavicle_"+l],p=t["upperarm_"+l],m=t["lowerarm_"+l],y=t["hand_"+l],g=this.reach[l],x=Math.max(0,e[u+1]),v=Math.max(0,e[u+2]);this.fwd(d),d.w.copy(a.w).multiply(Ms.setFromEuler(Hl.set(0,-f*.28*v*v,f*.42*x*x))),this.set(d),this.fwd(p),Qr.set(e[u]*f,e[u+1],e[u+2]).multiplyScalar(this.arm).applyQuaternion(a.w).applyAxisAngle(ux,-(e[3]+e[7])*(1-e[36])*.92).add(p.p),g.w>0&&Qr.lerp(g.p,g.w),Qi.set(f*.55,-.85,-.45),x>.4&&Qi.lerp(lx.set(f*1,-.1,-.25),Math.min(1,(x-.4)*2)),Qi.applyQuaternion(a.w),this.ik(p,m,Qr,Qi,c.la,c.lb,e[u+3]*f),p.w.copy(yr(Lu,Qi,Ms)).multiply(c.ua),this.set(p),this.fwd(m),m.w.copy(yr(Du,Qi,Ms)).multiply(c.fa),Gl.setFromAxisAngle(Bl.copy(Du).normalize(),e[u+5]*.5*f),m.w.premultiply(Gl),this.set(m),this.fwd(y),y.w.copy(m.w),y.w.premultiply(Gl);let A=e[u+4];y.w.multiply(Ms.setFromAxisAngle(c.curl,-.25*A*0)),this.set(y);for(let[_,R]of c.fing)_.o.quaternion.setFromAxisAngle(c.curl,f*(.12+A*(R===1?1.25:R===2?1.55:1)));c.th[0]&&c.th[0].o.quaternion.setFromAxisAngle(c.hd,f*A*.5),c.th[1]&&c.th[1].o.quaternion.setFromAxisAngle(c.nrm,f*A*.75),c.th[2]&&c.th[2].o.quaternion.setFromAxisAngle(c.nrm,f*A*.7)}let o=e[36];Gl.setFromAxisAngle(ux,e[3]);for(let l of"lr"){let c=this.side[l],u=l==="l"?24:30,f=c.sg,d=t["thigh_"+l],p=t["calf_"+l],m=t["foot_"+l],y=t["ball_"+l];this.fwd(d),Qr.set(m.rest.x*.62+e[u]*f*n,m.rest.y+e[u+1]*n,m.rest.z+e[u+2]*n),o>0&&(Bl.copy(Qr).sub(lx.set(0,this.hip,0)).applyQuaternion(s.w).add(s.p),Qr.lerp(Bl,o)),Qi.set(f*(e[u+5]+e[u+4]*.5),0,1).applyQuaternion(Gl),o>0&&(Bl.set(f*e[u+5],0,1).applyQuaternion(s.w),Qi.lerp(Bl,o)),this.ik(d,p,Qr,Qi,c.lt,c.lc,0),d.w.copy(yr(Lu,Qi,Ms)).multiply(c.ut),this.set(d),this.fwd(p),p.w.copy(yr(Du,Qi,Ms)).multiply(c.uc),this.set(p),this.fwd(m),m.w.setFromEuler(Hl.set(e[u+3],e[u+4]*f+(1-o)*0,0,"YXZ")),o>0&&(Ms.copy(s.w).multiply(m.w),m.w.slerp(Ms,o)),this.set(m),y&&y.o.quaternion.setFromAxisAngle(YS,o>.5?0:-Math.min(.7,Math.max(0,e[u+3])))}}ik(e,t,n,s,r,a,o){_s.copy(n).sub(e.p);let l=_s.length();_s.normalize(),l=Math.min(Math.max(l,Math.abs(r-a)*1.02),(r+a)*.9985),s.addScaledVector(_s,-s.dot(_s)),s.lengthSq()<1e-6&&s.set(0,0,1).addScaledVector(_s,-_s.z),s.normalize(),o&&s.applyAxisAngle(_s,o);let c=(r*r-a*a+l*l)/(2*l),u=Math.sqrt(Math.max(0,r*r-c*c));Lu.copy(_s).multiplyScalar(c).addScaledVector(s,u),Du.copy(_s).multiplyScalar(l).sub(Lu)}},mx=Math.PI*2;function _r(i,e,t=1,n=.34){e.set(Lp);let s=Math.sin(i),r=Math.cos(i*2),a=u=>{u=(u/mx%1+1)%1;let f=.36;if(u<f){let m=u/f;return[.42-1.02*m,0+.1*Math.max(0,m-.55),.05+Math.max(0,m-.45)*1.5-.25*Math.max(0,.25-m)*4*.3]}let d=(u-f)/(1-f);return[-.6+1.02*(d*d*(3-2*d)),.05+.46*Math.sin(Math.PI*Math.min(1,d*1.05))**1.2*(1-.35*d),.85*(1-d)-.12*d]},o=a(i),l=a(i+Math.PI);e[ot.py]=.945+.035*r*-1*t,e[ot.pyaw]=.2*Math.cos(i)*-1,e[ot.proll]=.05*Math.cos(i),e[ot.sx]=n,e[ot.sy]=.42*Math.cos(i),e[ot.hx]=-n*.8,e[ot.hy]=-.22*Math.cos(i),e[ot.pz]=0;for(let[u,f]of[[24,o],[30,l]])e[u]=0,e[u+1]=f[1],e[u+2]=f[0],e[u+3]=f[2],e[u+4]=0,e[u+5]=.06;let c=(u,f)=>{e[u]=.02-.1*Math.max(0,f),e[u+1]=-.62+.46*Math.max(0,f)-.02*Math.max(0,-f),e[u+2]=.18+.46*f,e[u+3]=0,e[u+4]=.75,e[u+5]=0};return c(12,Math.cos(i)*-1),c(18,Math.cos(i)),e}function Uu(i,e,t=1,n=1){e.set(Lp);let s=o=>{o=(o/mx%1+1)%1;let l=.6;if(o<l){let u=o/l;return[n*(.26-.52*u),.03*Math.max(0,u-.7),.45*Math.max(0,u-.7)/.3*.6]}let c=(o-l)/(1-l);return[n*(-.26+.52*c*c*(3-2*c)),.03+.12*Math.sin(Math.PI*c),.25*(1-c)-.15*c]},r=s(i),a=s(i+Math.PI);e[ot.py]=.965-.012*Math.cos(i*2),e[ot.pyaw]=-.1*Math.cos(i),e[ot.proll]=.06*Math.cos(i),e[ot.sy]=.2*Math.cos(i),e[ot.hy]=-.1*Math.cos(i),e[ot.sx]=.12;for(let[o,l]of[[24,r],[30,a]])e[o]=.1,e[o+1]=l[1],e[o+2]=l[0],e[o+3]=l[2],e[o+4]=.18,e[o+5]=.2;for(let[o,l]of[[12,-Math.cos(i)],[18,Math.cos(i)]])e[o]=e[o]*t+.18*(1-t),e[o+1]=e[o+1]*t+-.86*(1-t),e[o+2]=e[o+2]*t+(.12+.22*l)*(1-t),e[o+4]=.8;return e}var JS=Fu({py:.985,bx:.16,by:-.9,bz:.14,bf:.55,fx:.06,fk:.12,fw:.2}),In={pyaw:0,sy:0,py:.115,ppitch:-1.52,air:1,sx:.05,hx:.18,bx:.62,by:-.5,bz:.1,bf:.35,fx:.13,fy:.02,fz:.02,fp:.55,fw:.35,fk:.5,laz:.16,lay:.1},Tt={idle:qe([{t:0},{t:.55,py:.905,sx:.19,ly:-.07,ry:-.15,hx:-.12,lz:.68},{t:1.1}],{loop:!0}),bossIdle:qe([{t:0,py:.95,sx:.1,pyaw:0,sy:0,hy:0,bx:.34,by:-.52,bz:.36,bf:.7,fx:.16,laz:.08,raz:-.06,fw:.3},{t:.8,py:.93,sx:.16,pyaw:0,sy:.08,hy:-.05,hz:.06,bx:.38,by:-.46,bz:.38,bf:.95,fx:.16,laz:.08,raz:-.06,fw:.3},{t:1.6,py:.95,sx:.1,pyaw:0,sy:0,hy:0,bx:.34,by:-.52,bz:.36,bf:.7,fx:.16,laz:.08,raz:-.06,fw:.3}],{loop:!0}),jab:qe([{t:0},{t:.08,sy:-.4,pyaw:-.35,lz:.45,py:.9},{t:.17,sy:.38,pyaw:.1,lx:-.1,ly:.06,lz:1,lw:-.8,pz:.1,hy:-.15,laz:.36},{t:.24,sy:.3,pyaw:.05,lx:-.08,ly:.04,lz:.92,lw:-.6,pz:.09,laz:.34},{t:.46}]),cross:qe([{t:0},{t:.12,sy:-.55,pyaw:-.45,rx:.06,ry:-.18,rz:.18,py:.9,pz:-.05},{t:.24,sy:.75,pyaw:.55,rx:-.18,ry:.08,rz:1,rw:-.8,pz:.2,sx:.26,hy:-.55,rap:.7,ray:.06,laz:.34,py:.9},{t:.32,sy:.7,pyaw:.5,rx:-.18,ry:.03,rz:.95,rw:-.6,pz:.2,sx:.28,hy:-.5,rap:.7,ray:.06,laz:.34,py:.9},{t:.58}]),clothesline:qe([{t:0},{t:.14,sy:-.7,pyaw:-.5,rx:.85,ry:.08,rz:-.15,rf:1,py:.9,pz:-.06,re:1.2},{t:.28,sy:.55,pyaw:.45,rx:.45,ry:.2,rz:.86,rf:1,re:1.2,pz:.3,py:.93,sx:.1,laz:.46,rap:.8,ray:.1,hy:-.4},{t:.4,sy:1.05,pyaw:.75,rx:-.45,ry:.1,rz:.72,rf:1,re:1,pz:.34,py:.9,sx:.24,laz:.46,rap:.8,ray:.08,hy:-.7},{t:.68}]),uppercut:qe([{t:0},{t:.14,py:.8,sx:.42,sy:-.5,pyaw:-.4,rx:.1,ry:-.72,rz:.25,rf:1,fk:.35},{t:.28,py:1,sx:-.16,sy:.6,pyaw:.5,rx:-.25,ry:.62,rz:.66,rf:1,rw:1.2,pz:.16,hx:-.25,rap:.8,ray:.1,laz:.3},{t:.38,py:.99,sx:-.14,sy:.6,pyaw:.5,rx:-.25,ry:.68,rz:.56,rf:1,rw:1.2,pz:.16,hx:-.25,rap:.8,ray:.1,laz:.3},{t:.66}]),dropkick:qe([{t:0},{t:.16,py:.78,sx:.45,by:-.5,bz:-.3,fk:.3,fz:.02},{t:.34,py:1.08,ppitch:-.75,air:1,sx:.35,fz:.62,fy:.62,fx:-.05,fp:-.2,bx:.5,by:.1,bz:.3,pz:.1},{t:.46,py:1.1,ppitch:-1.35,air:1,sx:.18,fz:.15,fy:.02,fx:-.05,fp:-.3,bx:.62,by:.12,bz:.1,pz:.3},{t:.56,py:1.02,ppitch:-1.42,air:1,sx:.15,fz:.12,fy:.02,fx:-.04,fp:-.3,bx:.62,by:0,bz:0,pz:.28},{t:.78,py:.14,ppitch:-1.45,air:1,sx:.2,fz:.35,fy:.35,fx:.06,bx:.7,by:-.35,bz:-.12,hx:.4,pz:0},{t:1,py:.32,ppitch:-1,air:.6,sx:.7,fz:.3,fy:.25,bx:.5,by:-.6,bz:-.2,pz:-.2},{t:1.22,py:.72,ppitch:.1,air:0,sx:.5,bz:.3,by:-.4},{t:1.45}]),hit:qe([{t:0},{t:.07,sx:-.3,hx:-.45,sy:.35,hy:.5,py:.94,pz:-.1,bx:.35,by:-.25,bz:.35,bf:.3},{t:.18,sx:-.18,hx:-.2,sy:.25,hy:.3,py:.9,pz:-.14,bx:.35,by:-.35,bz:.35,bf:.4,raz:-.34},{t:.42}]),hitGut:qe([{t:0},{t:.08,sx:.75,hx:.3,py:.86,pz:-.1,bx:0,by:-.55,bz:.45,bf:.3},{t:.24,sx:.6,hx:.1,py:.85,pz:-.1,bx:0,by:-.55,bz:.42,bf:.4},{t:.5}]),stagger:qe([{t:0,py:.86,sx:.42,hx:.3,pyaw:0,bx:.22,by:-.88,bz:.2,bf:.2,fk:.3,hz:.15,fx:.12},{t:.5,py:.88,sx:.34,sz:.14,hx:.35,pyaw:.1,bx:.26,by:-.88,bz:.16,bf:.2,fk:.3,hz:-.2,px:.05,fx:.12},{t:1,py:.86,sx:.42,hx:.3,pyaw:0,bx:.22,by:-.88,bz:.2,bf:.2,fk:.3,hz:.15,fx:.12}],{loop:!0}),knockdown:qe([{t:0},{t:.08,sx:-.35,hx:-.5,bx:.5,by:.1,bz:.45,bf:.2,py:.97},{t:.26,py:.92,ppitch:-.75,air:.8,sx:-.12,hx:-.2,bx:.7,by:.35,bz:.3,bf:.2,fz:.3,fy:.16,laz:.5,lay:.35},{t:.46,...In,py:.2,ppitch:-1.45,bx:.75,by:.15,bz:.1,laz:.4,lay:.4,raz:.2,ray:.2,hx:.35},{t:.58,...In,py:.17,laz:.3,lay:.25,raz:.12,ray:.08},{t:.76,...In},{t:1.2,...In}]),down:qe([{t:0,...In},{t:1.2,...In,sx:.09,hx:.22,hy:.1},{t:2.4,...In}],{loop:!0}),getup:qe([{t:0,...In},{t:.35,py:.3,ppitch:-.75,air:.8,sx:.7,bx:.45,by:-.72,bz:-.25,fz:.35,fy:.22,hx:.2},{t:.7,py:.52,ppitch:.35,air:0,sx:.55,laz:.3,raz:-.35,rap:.9,ray:.05,lx:-.05,ly:-.55,lz:.5,rx:.1,ry:-.8,rz:.2,fk:.2},{t:1.05}]),windup:qe([{t:0,pyaw:0,sy:0,hy:0},{t:.35,py:1,pyaw:0,sy:0,hy:0,sx:-.26,hx:.05,bx:-.12,by:.92,bz:.05,bf:1,be:.2,fx:.16,laz:.12,raz:-.12},{t:.75,py:1.01,pyaw:0,sy:0,hy:0,sx:-.34,hx:.12,bx:-.14,by:.9,bz:-.06,bf:1,be:.2,fx:.16,laz:.12,raz:-.12}]),slam:qe([{t:0,py:1.01,pyaw:0,sy:0,hy:0,sx:-.34,bx:-.14,by:.9,bz:-.06,bf:1,fx:.16},{t:.1,py:.84,pyaw:0,sy:0,hy:0,ppitch:.25,sx:.55,bx:-.14,by:.25,bz:.88,bf:1,fx:.18,laz:.3,raz:-.2,pz:.14,fk:.4},{t:.18,py:.66,pyaw:0,sy:0,hy:0,ppitch:.45,sx:.95,bx:-.14,by:-.6,bz:.72,bf:1,fx:.2,laz:.3,raz:-.2,pz:.14,fk:.5,hx:-.5},{t:.42,py:.68,pyaw:0,sy:0,hy:0,ppitch:.42,sx:.9,bx:-.14,by:-.62,bz:.7,bf:1,fx:.2,laz:.3,raz:-.2,pz:.14,fk:.5,hx:-.5},{t:.85,pyaw:0,sy:0,hy:0}]),bossPunch:qe([{t:0,pyaw:0,sy:0,hy:0},{t:.2,sy:-.8,pyaw:-.35,rx:.62,ry:.12,rz:-.15,rf:1,py:.94,re:1},{t:.34,sy:.75,pyaw:.4,rx:-.05,ry:0,rz:.98,rf:1,pz:.18,py:.9,sx:.28,hy:-.4,laz:.36},{t:.46,sy:1,pyaw:.55,rx:-.45,ry:-.1,rz:.75,rf:1,pz:.18,py:.89,sx:.32,hy:-.6,laz:.36},{t:.8,pyaw:0,sy:0,hy:0}]),roar:qe([{t:0},{t:.3,py:.92,sx:.3,bx:.3,by:-.5,bz:.3,bf:1,pyaw:0,sy:0,hy:0},{t:.65,py:.99,sx:-.35,hx:-.35,bx:.62,by:-.05,bz:.12,bf:1,pyaw:0,sy:0,hy:0,fx:.14,be:-.6},{t:1.2,py:.98,sx:-.38,hx:-.4,bx:.66,by:-.02,bz:.08,bf:1,pyaw:0,sy:0,hy:0,fx:.14,be:-.6},{t:1.6}]),victory:qe([{t:0,py:.99,sx:-.1,hx:-.18,pyaw:0,sy:0,hy:0,bx:.34,by:.86,bz:.1,bf:.95,fx:.1,laz:.02,raz:-.02,fk:.1},{t:.4,py:.96,sx:-.16,hx:-.28,pyaw:0,sy:.12,hy:0,bx:.3,by:.93,bz:.06,bf:1,fx:.1,laz:.02,raz:-.02,fk:.1},{t:.8,py:.99,sx:-.1,hx:-.18,pyaw:0,sy:0,hy:0,bx:.34,by:.86,bz:.1,bf:.95,fx:.1,laz:.02,raz:-.02,fk:.1},{t:1.2,py:.96,sx:-.16,hx:-.28,pyaw:0,sy:-.12,hy:0,bx:.3,by:.93,bz:.06,bf:1,fx:.1,laz:.02,raz:-.02,fk:.1},{t:1.6,py:.99,sx:-.1,hx:-.18,pyaw:0,sy:0,hy:0,bx:.34,by:.86,bz:.1,bf:.95,fx:.1,laz:.02,raz:-.02,fk:.1}],{loop:!0}),flex:qe([{t:0,py:.985,pyaw:0,sy:0,hy:0,sx:.05,bx:.42,by:.3,bz:.12,bf:1,be:-.9,bw:.8,fx:.08,laz:.05,raz:-.05},{t:.7,py:.965,pyaw:0,sy:.08,hy:.25,sx:.12,bx:.34,by:.36,bz:.12,bf:1,be:-.9,bw:.9,fx:.08,laz:.05,raz:-.05},{t:1.4,py:.985,pyaw:0,sy:0,hy:0,sx:.05,bx:.42,by:.3,bz:.12,bf:1,be:-.9,bw:.8,fx:.08,laz:.05,raz:-.05}],{loop:!0}),title:qe([{t:0,py:.99,pyaw:0,sy:0,hy:0,sx:-.12,hx:-.3,bx:-.06,by:.94,bz:.18,bf:1,fx:.1,laz:.05,raz:-.05},{t:.6,py:.965,pyaw:0,sy:.07,hy:0,sx:-.18,hx:-.36,bx:-.06,by:.96,bz:.12,bf:1,fx:.1,laz:.05,raz:-.05},{t:1.2,py:.99,pyaw:0,sy:0,hy:0,sx:-.12,hx:-.3,bx:-.06,by:.94,bz:.18,bf:1,fx:.1,laz:.05,raz:-.05}],{loop:!0}),fanClap:qe([{t:0,py:.99,pyaw:0,sy:0,hy:0,sx:.05,bx:-.1,by:-.12,bz:.55,bf:.1,laz:0,raz:0},{t:.25,py:.98,pyaw:0,sy:0,hy:0,sx:.05,bx:-.36,by:-.08,bz:.55,bf:.1,laz:0,raz:0},{t:.5,py:.99,pyaw:0,sy:0,hy:0,sx:.05,bx:-.1,by:-.12,bz:.55,bf:.1,laz:0,raz:0}],{loop:!0,base:JS})},on={pyaw:0,sy:0,hy:0},Vl={dur:5.2,att:qe([{t:0},{t:.22,...on,py:.92,air:0,sx:-.15,raz:.1,ray:.42,rap:.4,rak:.1,by:-.3,bz:.4},{t:.36,...on,py:.96,sx:-.32,raz:.62,ray:.8,rap:.5,rak:0,laz:0,by:-.35,bz:.2,bx:.3},{t:.6,...on,py:.9,sx:.15,fx:.12},{t:.95,...on,py:.86,sx:.62,ppitch:.25,bx:.1,by:-.55,bz:.62,bf:.7,fx:.22,laz:.05,raz:-.05,fk:.4,hx:-.3},{t:1.3,...on,py:.72,sx:.62,ppitch:.35,bx:.08,by:-.55,bz:.62,bf:.8,fx:.26,laz:.05,raz:-.05,fk:.5,hx:-.35,pz:-.05},{t:1.62,...on,py:.93,sx:.05,ppitch:0,bx:.05,by:.15,bz:.8,bf:.8,fx:.24,laz:.05,raz:-.05,fk:.4,hx:-.2},{t:1.9,...on,py:.99,sx:-.16,bx:.05,by:.62,bz:.62,bf:.8,fx:.22,laz:.05,raz:-.05,fk:.3,hx:-.3},{t:2.55,...on,py:1,sx:-.2,bx:.05,by:.64,bz:.58,bf:.8,fx:.22,laz:.05,raz:-.05,fk:.3,hx:-.35},{t:2.78,...on,py:.86,sx:.35,ppitch:.15,bx:.05,by:.05,bz:.9,bf:.7,fx:.22,laz:.26,raz:-.18,fk:.4},{t:2.95,...on,py:.6,sx:.75,ppitch:.45,bx:.1,by:-.55,bz:.75,bf:.5,fx:.24,laz:.34,raz:-.24,fk:.5,hx:-.4,pz:.1},{t:3.35,...on,py:.6,sx:.72,ppitch:.45,bx:.1,by:-.58,bz:.72,bf:.5,fx:.24,laz:.34,raz:-.24,fk:.5,hx:-.45,pz:.1},{t:3.95,...on,py:.95,sx:.05,bx:.25,by:-.6,bz:.25,bf:1,fx:.14},{t:4.4,...on,py:.98,sx:-.25,hx:-.35,bx:.62,by:.25,bz:.12,bf:1,fx:.14,be:-.7},{t:5.2,...on,py:.98,sx:-.26,hx:-.35,bx:.6,by:.3,bz:.12,bf:1,fx:.14,be:-.7}]),vic:qe([{t:0},{t:.34},{t:.44,...on,py:.86,sx:.8,hx:.35,pz:-.06,bx:0,by:-.6,bz:.35,bf:.3},{t:.75,...on,py:.86,ppitch:.45,sx:.75,hx:.35,bx:.1,by:-.65,bz:.35,bf:.3,fx:.1},{t:1.15,...on,py:.88,ppitch:1.05,sx:.45,hx:.25,bx:.45,by:-.35,bz:.5,bf:.4,fx:.12,fk:.3},{t:1.34,...on,py:.92,ppitch:1.25,sx:.45,hx:.2,bx:.5,by:-.1,bz:.5,bf:.3,air:.3,fx:.1},{t:1.62,...on,py:1,ppitch:.2,sx:.75,hx:.3,bx:.6,by:.2,bz:.4,bf:.2,air:1,fx:.12,fz:.55,fy:.45,fk:.6},{t:1.9,...on,py:1,ppitch:-.1,sx:.12,hx:-.1,bx:.72,by:.42,bz:.1,bf:.1,air:1,fx:.1,fz:.72,fy:.42,fk:.5},{t:2.5,...on,py:1,ppitch:-.22,sx:-.12,hx:-.35,bx:.7,by:.55,bz:.05,bf:.1,air:1,fx:.1,fz:.72,fy:.42,fk:.5},{t:2.78,...on,py:1,ppitch:-1.05,sx:.25,hx:.25,bx:.75,by:.45,bz:.1,bf:.1,air:1,fx:.1,fz:.62,fy:.5,fk:.4},{t:2.95,...on,py:1,ppitch:-1.62,sx:.22,hx:.45,bx:.8,by:0,bz:-.1,bf:.1,air:1,fx:.14,fz:.55,fy:.62,fk:.4},{t:3.12,...on,py:1,ppitch:-1.55,sx:.05,hx:.15,bx:.75,by:-.1,bz:-.14,bf:.1,air:1,fx:.16,fz:.35,fy:.3,fk:.4},{t:3.45,...In,py:1,laz:.1,lay:.06},{t:5.2,...In,py:1}]),path:[[0,1.45,null],[.6,1.35,null],[1.15,1.05,1.08],[1.34,.95,1.16],[1.62,.62,1.62],[1.9,.3,1.98],[2.5,.24,2.02],[2.78,.92,1.35],[2.95,1.45,.24],[3.05,1.48,.36],[3.2,1.52,.18],[3.45,1.52,.15],[5.2,1.52,.15]]};Tt.pin=qe([{t:0,py:.5,ppitch:.55,sx:.55,sy:0,hy:0,pyaw:0,hx:-.5,laz:-.34,raz:-.4,fp:1.1,ray:.06,lay:.06,fx:.1,bx:.1,by:-.62,bz:.66,bf:.1,fk:.3},{t:.5,py:.47,ppitch:.62,sx:.62,sy:0,hy:0,pyaw:0,hx:-.4,laz:-.34,raz:-.4,fp:1.1,ray:.06,lay:.06,fx:.1,bx:.1,by:-.66,bz:.62,bf:.1,fk:.3},{t:1,py:.5,ppitch:.55,sx:.55,sy:0,hy:0,pyaw:0,hx:-.5,laz:-.34,raz:-.4,fp:1.1,ray:.06,lay:.06,fx:.1,bx:.1,by:-.62,bz:.66,bf:.1,fk:.3}],{loop:!0});var zt={pyaw:0,sy:0,hy:0};Tt.counter=qe([{t:0},{t:.09,...zt,py:.93,sx:-.15,raz:.12,ray:.45,rap:.4,rak:.1,by:-.3,bz:.4,law:.4},{t:.2,...zt,py:.97,sx:-.4,hx:.1,raz:.6,ray:.88,rap:.4,rak:0,laz:0,by:-.3,bz:.15,bx:.4,law:.4},{t:.34,...zt,py:.96,sx:-.34,raz:.55,ray:.8,rap:.4,rak:0,laz:0,by:-.3,bz:.2,bx:.4,law:.4},{t:.62}]);Tt.hop=qe([{t:0,...zt,py:.8,sx:.4,by:-.6,bz:-.3},{t:.14,...zt,py:1,air:1,sx:.2,bx:.5,by:.2,bz:.1,fy:.28,fz:.12,fk:.4},{t:.48,...zt,py:1,air:1,sx:.3,bx:.5,by:.1,bz:.2,fy:.34,fz:.16,fk:.4},{t:.62,...zt,py:.8,sx:.45,bx:.3,by:-.5,bz:.2},{t:.85}]);Tt.kickout=qe([{t:0,...In},{t:.1,...In,py:.3,sx:.75,hx:.4,bx:.4,by:.1,bz:.75,bf:.6,fy:.4,fz:.3,fk:.6},{t:.26,...In,py:.24,sx:.45,bx:.6,by:.2,bz:.6,bf:.5,fy:.5,fz:.1,fk:.6},{t:.6,...In}]);Tt.thrownOff=qe([{t:0,py:.55,...zt,ppitch:.5,sx:.5,bx:.4,by:.2,bz:.5},{t:.18,py:.72,...zt,ppitch:-.4,air:.5,sx:-.2,hx:-.3,bx:.6,by:.3,bz:.3,fz:.3,fy:.1},{t:.42,...In,py:.2,ppitch:-1.1,sx:.4,fz:.3,fy:.2,fk:.5},{t:.85,py:.55,...zt,ppitch:.2,sx:.5,by:-.7,bz:.3,laz:.25,raz:-.35,rap:.9},{t:1.15}]);var Mr={bf:1,...zt};Tt.chairWind=qe([{t:0,...Mr},{t:.16,...Mr,py:.7,sx:.95,ppitch:.3,hx:-.4,rx:.1,ry:-.75,rz:.35,lx:.2,ly:-.6,lz:.3,fk:.5,fx:.14},{t:.42,...Mr,py:.94,sx:-.05,sy:-.85,pyaw:-.45,hy:.8,rx:.46,ry:.42,rz:-.05,lx:-.42,ly:.28,lz:.42,laz:.2,raz:-.2,rap:.4,fx:.1},{t:.95,...Mr,py:.9,sx:0,sy:-1,pyaw:-.55,hy:.95,rx:.5,ry:.46,rz:-.12,lx:-.48,ly:.32,lz:.36,laz:.2,raz:-.2,rap:.4,fx:.1}]);Tt.chairSwing=qe([{t:0,...Mr,py:.9,sy:-1,pyaw:-.55,hy:.95,rx:.5,ry:.46,rz:-.12,lx:-.48,ly:.32,lz:.36,laz:.2,raz:-.2,fx:.1},{t:.09,...Mr,py:.86,sx:.2,sy:.1,pyaw:.1,rx:0,ry:.12,rz:.92,lx:-.12,ly:.08,lz:.88,laz:.34,raz:-.1,fx:.12,pz:.12},{t:.19,...Mr,py:.85,sx:.28,sy:1,pyaw:.6,hy:-.6,rx:-.42,ry:.05,rz:.72,lx:.36,ly:.05,lz:.62,laz:.36,rap:.7,fx:.12,pz:.16},{t:.42,...Mr,py:.86,sx:.3,sy:1.1,pyaw:.6,hy:-.6,rx:-.48,ry:-.05,rz:.62,lx:.4,ly:-.05,lz:.52,laz:.36,rap:.7,fx:.12,pz:.16},{t:.85,...zt}]);Tt.quakeUp=qe([{t:0,...zt},{t:.4,...zt,py:.7,sx:.65,ppitch:.15,hx:-.5,bx:.3,by:-.5,bz:-.45,bf:1,fx:.18,fk:.6},{t:.74,...zt,py:.66,sx:.7,ppitch:.15,hx:-.5,bx:.3,by:-.45,bz:-.5,bf:1,fx:.18,fk:.6},{t:.84,...zt,py:1,sx:-.2,hx:-.2,bx:.35,by:.85,bz:.05,bf:1,air:.9,fx:.1,fk:.3},{t:1.05,...zt,py:1,sx:-.05,bx:.35,by:.85,bz:.1,bf:1,air:1,fx:.12,fy:.26,fz:.1,fk:.6}]);Tt.quakeLand=qe([{t:0,...zt,py:.98,sx:0,bx:.35,by:.8,bz:.1,bf:1,fx:.16,fk:.5},{t:.08,...zt,py:.6,sx:.75,ppitch:.2,hx:-.6,bx:.45,by:-.55,bz:.3,bf:1,fx:.26,fk:.8},{t:.4,...zt,py:.62,sx:.7,ppitch:.2,hx:-.5,bx:.45,by:-.55,bz:.3,bf:1,fx:.26,fk:.8},{t:.85,...zt}]);Tt.fold=qe([{t:0,...zt},{t:.22,...zt,py:.82,sx:.8,hx:.4,bx:-.3,by:-.05,bz:.35,bf:.5,fx:.04},{t:.5,...zt,py:.8,sx:.85,hx:.4,bx:-.3,by:-.05,bz:.35,bf:.5,fx:.04}]);Tt.spread=qe([{t:0,py:.99,...zt,sx:-.14,hx:.18,bx:.8,by:-.2,bz:.12,bf:.1,fx:.05},{t:.9,py:.975,...zt,sx:-.2,hx:.1,bx:.84,by:-.1,bz:.1,bf:.1,fx:.05},{t:1.8,py:.99,...zt,sx:-.14,hx:.18,bx:.8,by:-.2,bz:.12,bf:.1,fx:.05}],{loop:!0});Tt.apron=qe([{t:0,py:.97,...zt,sx:.12,rx:.12,ry:.1,rz:.75,rf:.2,lx:.16,ly:-.45,lz:.35,lf:.8,fx:.06},{t:.6,py:.95,...zt,sx:.18,hy:.15,rx:.12,ry:.18,rz:.78,rf:.2,lx:.16,ly:-.45,lz:.35,lf:.8,fx:.06},{t:1.2,py:.97,...zt,sx:.12,rx:.12,ry:.1,rz:.75,rf:.2,lx:.16,ly:-.45,lz:.35,lf:.8,fx:.06}],{loop:!0});var $t=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),bt=(i,e,t)=>i+(e-i)*t,zu=new D,mi=Math.PI,wr=new Float32Array(oi),Rt={pyaw:0,sy:0,hy:0},Ys={...In,...Rt},gx=(i,e,t)=>{for(let n=24;n<36;n++)i[n]=bt(i[n],e[n],t);i[ot.py]=bt(i[ot.py],e[ot.py],t),i[ot.pyaw]=bt(i[ot.pyaw],e[ot.pyaw],t),i[ot.proll]=bt(i[ot.proll],e[ot.proll],t)},ZS=(i,e)=>{let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[t],s=i[t+1],r=$t((e-n[0])/(s[0]-n[0]));return n.map((a,o)=>o&&a!=null?bt(a,s[o]??a,r):a)},xx=1.5,ta=3.13,na=-3.13,es=2.3,fo=2.68,Sr=3.42,Ks=4.1,$S=qe([{t:0,...Rt,py:.7,sx:.75,bx:.5,by:-.3,bz:.1,fx:.05,laz:.05,raz:-.05,fk:.5,hx:-.3},{t:.3,...Rt,py:.97,sx:-.08,hx:-.1,bx:.5,by:.7,bz:.06,bf:.9,fx:.05,laz:.05,raz:-.05,fk:.2},{t:.52,...Rt,py:.98,sx:-.1,hx:-.1,bx:.46,by:.78,bz:.04,bf:.9,fx:.05,laz:.05,raz:-.05,fk:.2},{t:.74,...Rt,py:.66,ppitch:.3,sx:.6,hx:-.6,bx:.35,by:-.55,bz:-.45,fx:.05,laz:.05,raz:-.05,fk:.45}]),QS=qe([{t:0,...Rt,py:.66,ppitch:.3,sx:.6,hx:-.6,bx:.35,by:-.55,bz:-.45,fx:.05,laz:.05,raz:-.05,fk:.45},{t:.12,...Rt,py:1,ppitch:.75,sx:-.1,hx:-.5,bx:.42,by:.6,bz:.45,bf:.2,air:.8,fx:.06,fy:.02,fz:-.1,fp:.8},{t:.32,...Rt,py:1,ppitch:1.25,sx:.7,hx:-.45,bx:.3,by:-.35,bz:.45,bf:.8,air:1,fx:.14,fy:.52,fz:.22,fp:.5,fk:.5},{t:.54,...Rt,py:.75,ppitch:1.42,sx:-.22,hx:-.55,bx:.85,by:.4,bz:.2,bf:0,air:1,fx:.16,fy:.05,fz:-.14,fp:.9,fk:.2},{t:.68,...Rt,py:.42,ppitch:1.5,sx:-.05,hx:-.3,bx:.85,by:.25,bz:.12,bf:.1,air:1,fx:.18,fy:.04,fz:-.05,fp:.9,fk:.2},{t:.84,...Rt,py:.52,ppitch:1.42,sx:.2,hx:-.35,bx:.6,by:-.2,bz:.3,bf:.4,air:1,fx:.16,fy:.14,fz:.04,fp:.7,fk:.3},{t:1.04,...Rt,py:.4,ppitch:1.45,sx:.1,hx:-.25,bx:.6,by:-.25,bz:.3,bf:.4,air:1,fx:.16,fy:.1,fz:0,fp:.8,fk:.3},{t:1.5,...Rt,py:.58,ppitch:.75,sx:.55,hx:-.5,bx:.25,by:-.75,bz:.35,bf:.3,air:0,fx:.12,laz:.25,raz:-.45,rap:1,ray:.05,fk:.3},{t:2,...Rt,py:.98,sx:-.22,hx:-.3,bx:.4,by:.8,bz:.06,bf:1,air:0,fx:.14,laz:.04,raz:-.04},{t:2.55,...Rt,py:.98,sx:-.24,hx:-.32,bx:.42,by:.82,bz:.06,bf:1,air:0,fx:.14,laz:.04,raz:-.04}]),ew=qe([{t:0,...Ys},{t:.07,...Ys,py:.1,sx:.75,hx:.5,bx:.5,by:.1,bz:.6,bf:.1,fy:.22,fz:.34},{t:.3,...Ys,py:.115,sx:.3,hx:.3,bx:.6,by:-.1,bz:.35,fy:.15,fz:.25},{t:.75,...Ys},{t:3,...Ys}]),tw={still:!0,dur:6.65,hit:Ks,slow:[[fo+.18,fo+.55,.7],[Sr+.14,Ks-.14,.38],[Ks-.02,Ks+.1,.22]],marks:[[.46,.55,1.35]],wide:[2.05,42],chest(i){return[i.x,i.z-2.02-.42]},place(i,e,t){let[n,s]=this.chest(e),r=ta-e.x,a=na-e.z,o=0,l=Math.hypot(r,a);r/=l,a/=l;let c=ta-r*.95,u=na-a*.95,f=Math.atan2(r,a)+2*mi,d=n-ta,p=s-na,m=Math.hypot(d,p),y=Math.atan2(d,p)+2*mi,g=n-d/m*.4,x=s-p/m*.4;if(i<1.12)return Object.assign(t,{x:e.x,z:e.z,y:o,yaw:mi});if(i<es){let _=(i-1.12)/(es-1.12),R=_*_*(1.6-.6*_);return Object.assign(t,{x:bt(e.x,c,R),z:bt(e.z,u,R),y:o,yaw:bt(mi,f,$t(_*3.2))})}if(i<Sr){let _=Math.min(1,(i-es)/(fo-es));return o=xx*_+.75*4*_*(1-_)*.55,Object.assign(t,{x:bt(c,ta,$t(_)),z:bt(u,na,$t(_)),y:o,yaw:bt(f,y<f?y:y-2*mi,$t(_))})}let v=Math.min(1,(i-Sr)/(Ks-Sr)),A=$t((i-Ks-.5)/.5);return o=xx*(1-v)+4*.62*v*(1-v),Object.assign(t,{x:bt(ta,g,v)+-d/m*A*.55,z:bt(na,x,v)+-p/m*A*.55,y:o,yaw:y<f?y:y-2*mi})},att(i,e){if(i<1.12){Tt.dropkick.sample(i*1.18,e);return}if(i<es){Tt.dropkick.sample(1.32,e);let t=$t((i-1.12)/.16);_r(i*11.5,wr,1,.42);for(let n=0;n<oi;n++)e[n]=bt(e[n],wr[n],t);return}if(i<Sr){let t=$t((i-es)/.14);if($S.sample(Math.max(0,i-fo),e),i<fo){let n=(i-es)/(fo-es),s=Math.sin(mi*n);e[ot.air]=.9*s,e[ot.lay]=e[ot.ray]=.42*s,e[ot.laz]+=.18*s,e[ot.raz]+=.18*s}if(t<1){_r(es*11.5,wr,1,.42);for(let n=0;n<oi;n++)e[n]=bt(wr[n],e[n],t)}return}QS.sample(i-Sr,e)},vic(i,e,t){let n=i-.4;i<.4?Tt.idle.sample(0,e):i<Ks-.03?n<1.2?Tt.knockdown.sample(n,e):Tt.down.sample(n-1.2,e):ew.sample(i-Ks+.03,e),t.z=bt(1.45,2.02,$t((i-.38)/.42)),t.x=0,t.h=null},cam(i,e,t){let{a:n,p:s,l:r,O:a}=e,[o,l]=this.chest(a);if(i<1.25)return s.set(a.x-2.9,1.75,a.z+.55),r.set(a.x,1.45,a.z-.95),t?62:46;if(i<es+.1)return s.set(-1.6,1.55,2.7),r.set(n.x,n.y+1.05,n.z),t?56:40;if(i<Sr+.1){let u=$t((i-es)/1.1);return s.set(bt(-.2,.35,u),bt(1.5,1,u),bt(1.4,.55,u)),r.set(ta-.15,3.15,na+.1),t?62:46}if(i<Ks-.06){let u=$t((i-Sr)/.68);return s.set(bt(.9,-.7,u),bt(1.3,1.75,u),bt(-.1,1.1,u)),r.set(bt(ta,n.x,.75),bt(2.75,n.y+.65,.8*u+.2),bt(na,n.z,.75)),t?72:58}if(i<5.15)return s.set(o-1.75,2.35,l+2.05),r.set(o+.1,.75,l+.05),t?64:50;let c=$t((i-5.15)/1.3);return s.set(n.x-1.5+c*.4,1,Math.min(3.1,n.z+2.9)),r.set(n.x,1.75,n.z),t?60:48}},bx=-1.55,ku=-.25,Wl=.72,Mi=2.45,js=3.18,nw=qe([{t:0},{t:.14,sy:-.55,pyaw:-.4,rx:.15,ry:-.55,rz:-.05,rf:1,py:.88,sx:.25},{t:.28,sy:.65,pyaw:.45,rx:-.18,ry:-.42,rz:.85,rf:1,py:.84,sx:.42,pz:.16,hy:-.4,laz:.36},{t:.4,sy:.6,pyaw:.4,rx:-.18,ry:-.42,rz:.8,rf:1,py:.85,sx:.42,pz:.16,hy:-.4,laz:.36},{t:.8,...Rt,py:.7,ppitch:.4,sx:.72,hx:-.5,bx:.1,by:-.5,bz:.7,bf:.6,fx:.2,laz:.16,raz:-.22,fk:.45},{t:1,...Rt,py:.66,ppitch:.36,sx:.66,hx:-.45,bx:.05,by:-.35,bz:.62,bf:.7,fx:.22,laz:.14,raz:-.2,fk:.5},{t:1.42,...Rt,py:.95,ppitch:0,sx:0,hx:-.05,bx:.05,by:.05,bz:.5,bf:.8,fx:.18,laz:.06,raz:-.06,fk:.35},{t:1.62,...Rt,py:.98,sx:-.1,hx:-.1,sz:-.1,hz:-.22,bx:.05,by:.1,bz:.45,bf:.8,fx:.18,laz:.06,raz:-.06,fk:.35},{t:2.35,...Rt,py:.96,sx:.02,hx:0,sz:-.08,hz:-.22,bx:.05,by:.1,bz:.45,bf:.8,fx:.14,fk:.3},{t:2.92,...Rt,py:.95,sx:.24,hx:-.2,sz:-.06,hz:-.2,bx:.05,by:.1,bz:.5,bf:.8,fx:.12,fk:.3},{t:3.06,...Rt,py:.8,ppitch:.7,sx:.2,hx:-.4,bx:.1,by:-.05,bz:.85,bf:.6,air:.5,fx:.14,fz:-.15,fy:.1,fp:.8},{t:js,...Rt,py:.52,ppitch:1.36,sx:.18,hx:-.55,bx:.25,by:-.15,bz:.75,bf:.6,air:1,fx:.18,fy:.03,fz:-.05,fp:.9},{t:3.34,...Rt,py:.58,ppitch:1.32,sx:.18,hx:-.55,bx:.25,by:-.15,bz:.7,bf:.6,air:1,fx:.18,fy:.08,fz:0,fp:.9},{t:3.75,...Rt,py:.47,ppitch:1.32,sx:.15,hx:-.5,bx:.3,by:-.25,bz:.65,bf:.6,air:1,fx:.18,fy:.03,fz:-.03,fp:.9},{t:4.25,...Rt,py:.56,ppitch:.6,sx:.55,hx:-.45,bx:.22,by:-.75,bz:.35,bf:.8,air:0,fx:.3,laz:.24,raz:-.4,rap:1,ray:.05,fk:.4},{t:4.8,...Rt,py:.97,sx:-.1,hx:-.2,bx:.42,by:.3,bz:.12,bf:1,be:-.9,bw:.8,air:0,fx:.3,laz:.02,raz:-.02},{t:5.7,...Rt,py:.96,sx:-.06,hx:-.18,bx:.36,by:.36,bz:.12,bf:1,be:-.9,bw:.9,air:0,fx:.3,laz:.02,raz:-.02}]),iw=qe([{t:0},{t:.26},{t:.36,...Rt,py:.86,sx:.8,hx:.35,pz:-.06,bx:0,by:-.6,bz:.35,bf:.3},{t:.8,...Rt,py:.86,ppitch:.4,sx:.7,hx:.3,bx:.15,by:-.55,bz:.4,bf:.3,fx:.1},{t:1.05,...Rt,py:.92,ppitch:.85,sx:.55,hx:.2,bx:.5,by:-.2,bz:.5,bf:.2,air:.4,fx:.1,fy:.05},{t:1.42,...Rt,py:1,ppitch:1.42,sx:.62,hx:.35,bx:.35,by:.05,bz:.8,bf:.1,air:1,fx:.08,fy:.22,fz:.34,fk:.2,fp:.3},{t:2.35,...Rt,py:1,ppitch:1.4,sx:.7,hx:.4,bx:.3,by:.1,bz:.85,bf:.1,air:1,fx:.08,fy:.24,fz:.36,fk:.2,fp:.3},{t:2.9,...Rt,py:1,ppitch:1.32,sx:.62,hx:.35,bx:.4,by:.15,bz:.8,bf:.1,air:1,fx:.1,fy:.24,fz:.38,fk:.2,fp:.3},{t:3.05,...Rt,py:1,ppitch:-.1,sx:.25,hx:.3,bx:.75,by:.35,bz:.35,bf:.1,air:1,fx:.14,fy:.3,fz:.42,fk:.4},{t:js,...Ys,py:1,ppitch:-1.55,sx:.2,hx:.45,bx:.85,by:.1,bz:.05,fx:.2,fy:.3,fz:.4},{t:3.4,...Ys,py:1,sx:.12,hx:.3,bx:.75,fx:.24,fy:.12,fz:.18},{t:3.8,...Ys,py:1,fx:.24},{t:5.7,...Ys,py:1,fx:.24}]),yx=[[0,0,1.45,null],[.8,-.06,1.12,null],[1.05,-.24,.78,1.12],[1.42,-.37,.14,1.82],[2.9,-.37,.14,1.82],[3.05,-.06,.45,1.2],[js,.18,.1,.22],[3.3,.18,.1,.3],[3.48,.18,.1,.16],[5.7,.18,.1,.16]],sw={dur:5.7,hit:js,slow:[[1.32,1.62,.6],[2.95,js-.02,.4],[js-.02,js+.1,.22]],marks:[[.28,.45,1.25]],wide:[1.75,38],grip:[.8,1.05,2.94,3.06],hands:{l:[.1,-.26,.17],r:[.1,-.42,-.12]},place(i,e,t){if(i<1.55)return Object.assign(t,{x:e.x,y:0,z:e.z,yaw:mi});if(i<Mi){let s=$t((i-1.55)/(Mi-1.55));return Object.assign(t,{x:bt(e.x,bx,s),y:0,z:bt(e.z,ku,s),yaw:bt(mi,mi/2,s)})}let n=Math.min(1,(i-Mi)/(js-Mi));return Object.assign(t,{x:bt(bx,Wl,n*(.45+.55*n)),y:0,z:ku,yaw:mi/2})},att(i,e){nw.sample(i,e),i>1.55&&i<Mi+.05&&(Uu(-(i-1.55)*9,wr,1,1),gx(e,wr,$t((i-1.55)/.12)*(1-$t((i-Mi+.08)/.12)))),i>Mi-.05&&i<3.06&&(_r((i-Mi)*13,wr,1,.2),gx(e,wr,$t((i-Mi+.05)/.14)*(1-$t((i-2.94)/.12))))},vic(i,e,t){iw.sample(i,e);let[,n,s]=ZS(yx,i);if(t.x=n,t.z=s,t.h=rw(i),i>Mi&&i<2.95){let r=Math.sin((i-Mi)*26)*.02*$t((i-Mi)/.1);t.h.a+=r,t.h.b+=r,e[ot.sx]+=r*3}},cam(i,e,t){let{a:n,p:s,l:r,O:a}=e;if(i<.75)return s.set(a.x+2.9,1.7,a.z+.7),r.set(a.x,1.45,a.z-.7),t?62:46;if(i<1.6){let l=$t((i-.75)/.85);return s.set(a.x+bt(2.5,2,l),bt(1.3,1,l),a.z+bt(1,1.7,l)),r.set(a.x,bt(1.3,2,l),a.z-.3),t?64:50}if(i<Mi){let l=i-1.6;return s.set(n.x+1.5-l*.4,1,2.95),r.set(n.x+.1,1.85,n.z),t?66:52}if(i<js-.03)return s.set(n.x+1.35,1.15,2.85),r.set(n.x+.35,1.65,n.z),t?66:54;if(i<4.3)return s.set(Wl+1.3,1.35,2.6),r.set(Wl+.35,.75,ku),t?64:46;let o=$t((i-4.3)/1.2);return s.set(Wl+1.9-o*.5,.95,2.5),r.set(Wl+.1,1.75,ku),t?60:48}};function rw(i){let e=yx,t=0;for(;t<e.length-2&&i>e[t+1][0];)t++;let n=e[t],s=e[t+1];return{a:n[3],b:s[3],e:$t((i-n[0])/(s[0]-n[0]))}}var aw={dur:Vl.dur,hit:2.95,slow:[[1.7,2.55,.45],[2.93,3.05,.22]],marks:[],wide:[1.75,36],grip:[.85,1.1,2.86,2.98],hands:{l:[-.2,.1,-.06],r:[.2,.1,-.06]},place(i,e,t){return Object.assign(t,{x:e.x,y:0,z:e.z,yaw:mi})},att(i,e){Vl.att.sample(i,e)},vic(i,e,t){Vl.vic.sample(i,e);let n=Vl.path,s=0;for(;s<n.length-2&&i>n[s+1][0];)s++;let r=n[s],a=n[s+1],o=$t((i-r[0])/(a[0]-r[0]));t.x=0,t.z=bt(r[1],a[1],o),t.h={a:r[2],b:a[2],e:o}},cam(i,e,t){let{p:n,l:s,O:r}=e,a=r.x,o=r.z-.7;if(i<.62)return n.set(a+2.9,1.75,o+1.5),s.set(a,1.5,o),t?60:44;if(i<1.62){let c=$t((i-.62)/1);return n.set(a+bt(2.9,2.1,c),bt(1.6,1.05,c),o+bt(1.5,2.6,c)),s.set(a,bt(1.35,2.05,c),o),t?62:48}if(i<2.62){let c=i-1.62;return n.set(a-1.9+c*.7,.95,o+2.75),s.set(a,2.35,o+.1),t?72:60}if(i<3.75)return n.set(a+2.9,1.35,o+1.1),s.set(a,1,o-.35),t?68:52;let l=$t((i-3.75)/1.3);return n.set(a+1.1-l*.7,1.2,o-2),s.set(a,1.95,o+.7),t?56:46}},vx={vex:aw,volt:tw,gold:sw},ql={},ia={},sa={};function _x(i,e,t,n,s,r,a){let o=e.root;i.place(n,r,ql),o.position.set(ql.x,a+ql.y,ql.z),o.rotation.y=ql.yaw,o.updateMatrixWorld(!0),i.still?Object.assign(ia,{x:r.x,z:r.z,yaw:mi}):i.place(Math.min(n,i.hit),r,ia),i.vic(n,s,sa,r);let l=s[1]*t.hip,c=l;if(sa.h){let{a:m,b:y,e:g}=sa.h;c=bt(m??l,y??l,g)}let u=Math.sin(ia.yaw),f=Math.cos(ia.yaw);t.root.position.set(ia.x+f*sa.x+u*sa.z,a+c-l,ia.z-u*sa.x+f*sa.z),t.root.rotation.y=ia.yaw+mi,t.apply(s),t.root.updateMatrixWorld(!0),i.att(n,s,r);let d=i.grip,p=d?$t((n-d[0])/(d[1]-d[0]))*(1-$t((n-d[2])/(d[3]-d[2]))):0;for(let m of"lr"){let y=e.reach[m];p>0&&i.hands[m]&&(y.w=p,zu.set(...i.hands[m]).applyQuaternion(t.B.pelvis.w).add(t.B.pelvis.p),t.root.localToWorld(zu),o.worldToLocal(zu),y.p.copy(zu))}e.apply(s),e.reach.l.w=e.reach.r.w=0}var Qe={pyaw:0,sy:0,hy:0},wi={...In,...Qe},Ss=Math.PI,n3=new Float32Array(oi),Ou=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),Xl=(i,e,t)=>i+(e-i)*t,ow=(i,e,t)=>{let n=0;for(;n<i.length-2&&e>i[n+1][0];)n++;let s=i[n],r=i[n+1],a=Ou((e-s[0])/(r[0]-s[0]));t.x=Xl(s[1],r[1],a),t.z=Xl(s[2],r[2],a),t.h={a:s[3],b:r[3],e:a}},Dp=(i,e,t,n)=>({slow:[],marks:[],quick:!0,place(s,r,a){return Object.assign(a,{x:r.x,y:0,z:r.z,yaw:Ss})},att(s,r){i.sample(s,r)},vic(s,r,a){e.sample(s,r),ow(t,s,a)},...n}),Sx=(i,e={})=>[{t:i,...wi,py:1,...e},{t:9,...wi,py:1,...e}],lw=Dp(qe([{t:0},{t:.2,...Qe,py:.8,sx:.62,ppitch:.2,bx:.12,by:-.45,bz:.62,bf:.5,fx:.18,laz:.16,raz:-.12,fk:.4},{t:.42,...Qe,py:.74,sx:.6,ppitch:.25,bx:.12,by:-.42,bz:.55,bf:.6,fx:.22,laz:.12,raz:-.1,fk:.5},{t:.74,...Qe,py:.97,sx:-.16,hx:-.1,bx:.14,by:-.05,bz:.52,bf:.6,fx:.18,laz:.06,raz:-.06,fk:.3},{t:.92,...Qe,py:.99,sx:-.2,hx:-.15,bx:.14,by:.05,bz:.5,bf:.6,fx:.18,laz:.06,raz:-.06,fk:.3},{t:1.1,...Qe,py:.66,sx:.85,ppitch:.35,hx:-.4,bx:.14,by:-.55,bz:.62,bf:.4,fx:.22,laz:.24,raz:-.18,fk:.5},{t:1.35,...Qe,py:.7,sx:.75,ppitch:.3,hx:-.4,bx:.14,by:-.55,bz:.55,bf:.4,fx:.22,laz:.24,raz:-.18,fk:.5},{t:1.75,...Qe,py:.96,sx:.05,by:-.5,bz:.3,bf:1},{t:2.05}]),qe([{t:0},{t:.22,...Qe,py:.92,sx:.35,hx:.2,bx:.45,by:-.1,bz:.55,bf:.3},{t:.44,...Qe,py:.95,ppitch:-.25,sx:.25,bx:.5,by:.1,bz:.45,bf:.2,air:.5,fy:.1,fz:.12},{t:.74,...Qe,pyaw:1.45,py:1,ppitch:-1.35,sx:.55,hx:.35,bx:.55,by:.2,bz:.35,bf:.2,air:1,fx:.1,fy:.26,fz:.4,fk:.3},{t:.92,...Qe,pyaw:1.4,py:1,ppitch:-1.45,sx:.45,hx:.3,bx:.62,by:.3,bz:.35,bf:.2,air:1,fx:.1,fy:.24,fz:.38,fk:.3},{t:1.1,...wi,py:1,sx:.2,hx:.4,bx:.8,by:.1,bz:.1,fy:.22,fz:.32,fk:.4},...Sx(1.45)]),[[0,0,1.2,null],[.22,0,.95,null],[.44,0,.72,1],[.74,.02,.5,1.28],[.92,.02,.5,1.38],[1.1,0,1.05,.24],[1.2,0,1.08,.32],[1.35,0,1.08,.16],[9,0,1.08,.16]],{name:"BODY SLAM",dur:2.05,hit:1.1,grip:[.18,.36,.98,1.1],hands:{l:[-.1,-.3,-.1],r:[.12,.38,-.12]},slow:[[1.08,1.18,.35]]}),cw=Dp(qe([{t:0},{t:.16,...Qe,py:.86,sx:.4,bx:-.02,by:-.05,bz:.85,bf:.6},{t:.34,...Qe,pyaw:-.7,sy:-.5,hy:.6,py:.8,sx:.4,bx:-.05,by:-.15,bz:.75,bf:.8,fk:.4},{t:.52,...Qe,pyaw:2.6,py:1.05,sx:.1,bx:.05,by:.1,bz:.75,bf:.8,air:1,fx:.02,fy:.22,fz:-.05,fk:.3},{t:.72,...Qe,pyaw:6,sy:.2,py:1.08,sx:.05,bx:.1,by:.3,bz:.8,bf:.7,air:1,fx:.02,fy:.16,fz:.05,fk:.2},{t:.86,...Qe,pyaw:6.75,sy:.5,py:.86,sx:.45,hy:-.3,rx:-.35,ry:.15,rz:.8,lx:.3,ly:-.2,lz:.5,bf:.6,fx:.12,laz:.26,raz:-.22,fk:.4},{t:1.2,...Qe,pyaw:6.5,sy:.3,py:.86,sx:.4,bx:.1,by:-.3,bz:.5,bf:.8,laz:.24,raz:-.2,fk:.4},{t:1.7,pyaw:6.063}]),qe([{t:0},{t:.18,...Qe,py:.92,sx:.45,hx:.2,bx:.1,by:-.1,bz:.8,bf:.3},{t:.5,...Qe,py:.94,sx:.3,sz:.2,hx:.1,bx:.1,by:.05,bz:.85,bf:.3,laz:.2,raz:-.1},{t:.66,...Qe,py:1,ppitch:-.55,sx:-.25,hx:-.4,bx:.5,by:.55,bz:.35,bf:.1,air:.9,fz:.2,fy:.1},{t:.8,...Qe,py:1,ppitch:-3,sx:.45,hx:.3,bx:.7,by:.35,bz:.35,bf:.1,air:1,fy:.32,fz:.35,fk:.4},{t:.93,...Qe,py:1,ppitch:-5.4,sx:.55,hx:.3,bx:.8,by:.25,bz:.25,bf:.1,air:1,fy:.36,fz:.4,fk:.5},{t:1.06,...wi,py:1,ppitch:-1.52-2*Ss,sx:.25,hx:.45,bx:.85,by:.15,bz:.05,fy:.28,fz:.36,fk:.5},{t:1.4,...wi,ppitch:-1.52-2*Ss,py:1},{t:9,...wi,ppitch:-1.52-2*Ss,py:1}]),[[0,0,1.2,null],[.18,0,1,null],[.5,0,1,1.02],[.66,0,1.05,1.3],[.8,0,1.3,1.62],[.93,0,1.52,1.05],[1.06,0,1.66,.22],[1.18,0,1.7,.34],[1.34,0,1.72,.16],[9,0,1.72,.16]],{name:"WHIRLWIND",dur:1.75,hit:1.06,grip:[.1,.18,.6,.7],hands:{l:[-.24,.34,.1],r:[.24,.34,.1]},slow:[[.6,.92,.55]],spin:6.283}),hw=Dp(qe([{t:0},{t:.18,...Qe,sy:.35,py:.95,sx:.12,rx:-.08,ry:.16,rz:.92,rf:.7,lx:.2,ly:-.7,lz:.1,lf:1,laz:.26,raz:-.2},{t:.46,...Qe,sy:.25,py:.88,sx:.18,rx:-.06,ry:.16,rz:.82,rf:.7,lx:.2,ly:-.7,lz:.1,lf:1,laz:.2,raz:-.18,fk:.4},{t:.82,...Qe,sy:.18,py:1,sx:-.12,hx:-.35,rx:.02,ry:.74,rz:.56,rf:.7,lx:.25,ly:-.72,lz:0,lf:1,laz:.1,raz:-.1},{t:1.16,...Qe,sy:.2,py:1,sx:-.16,hx:-.4,rx:.02,ry:.76,rz:.54,rf:.7,lx:.25,ly:-.72,lz:0,lf:1,laz:.1,raz:-.1},{t:1.36,...Qe,sy:.35,py:.62,sx:.95,ppitch:.35,hx:-.4,rx:-.05,ry:-.55,rz:.72,rf:.4,lx:.3,ly:-.5,lz:-.2,lf:1,laz:.4,raz:-.25,rap:.8,fk:.4},{t:1.62,...Qe,sy:.35,py:.64,sx:.9,ppitch:.35,hx:-.4,rx:-.05,ry:-.55,rz:.7,rf:.4,lx:.3,ly:-.5,lz:-.2,lf:1,laz:.4,raz:-.25,rap:.8,fk:.4},{t:2,...Qe,py:.96,sx:0,by:-.5,bz:.3,bf:1},{t:2.3}]),qe([{t:0},{t:.2,...Qe,py:.98,sx:-.05,hx:-.35,bx:-.16,by:.22,bz:.4,bf:.7},{t:.48,...Qe,py:.98,sx:0,hx:-.4,bx:-.16,by:.24,bz:.38,bf:.8},{t:.84,...Qe,py:1,ppitch:-.08,sx:.05,hx:-.35,bx:-.16,by:.26,bz:.36,bf:.8,air:1,fx:.03,fy:.08,fz:.1,fk:.2},{t:1,...Qe,py:1,ppitch:-.1,sx:.1,hx:-.35,bx:-.16,by:.26,bz:.36,bf:.8,air:1,fx:.03,fy:.22,fz:-.12,fk:.2},{t:1.16,...Qe,py:1,ppitch:-.14,sx:.1,hx:-.35,bx:-.16,by:.26,bz:.36,bf:.8,air:1,fx:.04,fy:.12,fz:.22,fk:.2},{t:1.36,...wi,py:1,sx:.2,hx:.45,bx:.8,by:.1,bz:.1,fy:.3,fz:.4,fk:.5},...Sx(1.7)]),[[0,0,1.2,null],[.2,0,1,null],[.48,0,.95,null],[.84,0,.7,1.62],[1.16,0,.68,1.66],[1.36,0,1.32,.22],[1.48,0,1.36,.34],[1.64,0,1.36,.16],[9,0,1.36,.16]],{name:"GOLD LIFT",dur:2.3,hit:1.36,grip:[.12,.22,1.28,1.38],hands:{r:[0,.5,.16]},slow:[[.86,1.14,.6],[1.34,1.44,.35]]}),uw=qe([{t:0},{t:.16,...Qe,py:.84,sx:.45,bx:0,by:-.05,bz:.85,bf:.7},{t:.4,...Qe,sy:-.75,pyaw:-.5,hy:.4,py:.8,sx:.35,rx:.3,ry:-.1,rz:.6,lx:-.35,ly:-.1,lz:.6,bf:.9,fx:.18,fk:.5},{t:.62,...Qe,sy:.95,pyaw:.8,hy:-.2,py:.86,sx:.4,rx:-.45,ry:.05,rz:.75,lx:.55,ly:.05,lz:.55,bf:.2,fx:.2,laz:.25,raz:-.25,rap:.6,fk:.4},{t:.95,...Qe,sy:.8,pyaw:.7,py:.88,sx:.32,rx:-.4,ry:0,rz:.7,lx:.5,ly:0,lz:.5,bf:.3,fx:.2,laz:.25,raz:-.25,rap:.6,fk:.4},{t:1.5,...Qe,py:.96,sx:-.05,bx:.4,by:.3,bz:.1,bf:1,be:-.7},{t:2.2,...Qe,py:.96,sx:-.05,bx:.4,by:.3,bz:.1,bf:1,be:-.7},{t:2.45}]),fw=i=>{for(let e=12;e<18;e++){let t=i[e];i[e]=i[e+6],i[e+6]=t}for(let e=24;e<30;e++){let t=i[e];i[e]=i[e+6],i[e+6]=t}for(let e of[3,5,7,8,10,11,0])i[e]*=-1},dw=qe([{t:0,...Qe,py:.94,sx:-.05,hx:-.3,bx:.35,by:.62,bz:.55,bf:.1},{t:.08,...Qe,py:.95,sx:-.18,hx:.3,bx:.62,by:.7,bz:.42,bf:0,laz:.12},{t:.24,...Qe,py:.93,sx:-.3,hx:-.4,bx:.7,by:.35,bz:.2,bf:.1,pz:-.06,laz:.15,raz:-.15},{t:.44,...Qe,py:.7,ppitch:-.8,air:.8,sx:.1,bx:.7,by:.2,bz:.2,fz:.3,fy:.12},{t:.66,...wi,py:.17,bx:.75},{t:.9,...wi},{t:9,...wi}]),pw=qe([{t:0,...Qe,py:.94,sx:.2,bx:.4,by:.4,bz:.7,bf:.2},{t:.2,...Qe,py:1,ppitch:1.5,air:1,sx:.35,bx:.6,by:.3,bz:.6,fz:-.15,fk:.2},{t:.46,...Qe,py:1,ppitch:3.4,air:1,sx:.4,bx:.7,by:.4,bz:.3,fy:.3,fz:.3,fk:.4},{t:.74,...wi,py:1,ppitch:2*Ss-1.52,sx:.25,hx:.4,bx:.8,by:.1,fy:.24,fz:.35},{t:1.05,...wi,py:1,ppitch:2*Ss-1.52},{t:9,...wi,py:1,ppitch:2*Ss-1.52}]),Si=1,Mx=i=>({quick:!0,name:i?"OVER THE TOP!":"INTO THE STEEL!",dur:i?2.45:2.3,hit:i?1.72:Si,slow:i?[[1,1.5,.45]]:[[Si-.02,Si+.12,.3]],marks:i?[[Si,.6,1.2]]:[],grip:[.1,.18,.5,.6],hands:{l:[-.24,.3,.1],r:[.24,.3,.1]},over:i,place(e,t,n){return Object.assign(n,{x:t.x,y:0,z:t.z,yaw:Ss})},att(e,t,n){uw.sample(e,t),n.side>0&&fw(t)},vic(e,t,n,s){let r=s.side,a=s.wall-r*(i?.35:.42)-s.x,o=Ou((e-.36)/.2),l=Math.min(1,Math.max(0,(e-.42)/(Si-.42)));if(n.h=null,n.z=Xl(Xl(1.2,1,Ou(e/.2)),.55,l),e<.42)Tt.hitGut.sample(Math.min(.2,e*.8),t),t[ot.py]=.92;else if(e<Si)_r((e-.42)*13,t,1,.3);else if(!i)dw.sample(e-Si,t);else{pw.sample(e-Si,t);let u=e-Si,f=Math.min(1,u/.74),d=Math.max(0,Math.sin(Math.min(1,Math.max(0,(u-.74)/.26))*Ss))*.12,p=Xl(1.05,-1.09,f)+4*1.55*f*(1-f)+d;n.h={a:p,b:p,e:0}}let c=i&&e>Si?r*(1.75*Math.min(1,(e-Si)/.74)):e>Si?-r*.55*Ou((e-Si-.2)/.5):0;n.x=-(a*l+c),t[ot.pyaw]+=r*Ss/2*o}}),Np={vex:lw,volt:cw,gold:hw,cage:Mx(!1),over:Mx(!0)};var Fp={vex:[.12,2.921],volt:[3.161,2.707],gold:[5.988,2.824],king:[8.931,3.117],jack:[12.168,2.763],titan:[15.051,3.09],phantom:[18.261,2.776],i_vex:[21.158,3.282],i_volt:[24.559,3.275],i_gold:[27.955,3.204],i_king:[31.279,3.572],i_jack:[34.971,2.953],i_titan:[38.044,3.65],i_phantom:[41.814,2.654],title:[44.588,3.149],cage:[47.857,3.23],tag:[51.207,2.929],royal:[54.256,2.878],winner:[57.254,2.481],new:[59.854,3.164],still:[63.139,3.184],reversal:[66.443,2.125],tagin:[68.688,2.202],out:[71.01,2.228],wind:[73.357,2.741],one:[76.219,1.882],two:[78.221,1.833],three:[80.174,1.87],c_vex:[82.164,3.206],c_volt:[85.49,3.171],c_gold:[88.781,3.257],c_awesome:[92.158,3.205],c_one:[95.483,2.491],c_two:[98.095,2.543],c_three:[100.758,2.741],c_ooh:[103.619,2.871],c_boo:[106.61,3.461],c_yeah:[110.191,2.886],bed:[113.298,6]};var rt,ws,Ti,Up,po,zp,kp,wx=!1,mw=.25,ra={},Bu={},mo=null,Kl="",gw=(i,e,t)=>Math.min(t,Math.max(e,i)),gi=(...i)=>i.join(""),Ex={vex:{bpm:138,root:40,lead:"saw",drive:14,bass:gi("0.00.00.3.0.5.3.","0.00.00.3.0.a.7.","0.00.00.3.0.5.3.","8.8.8.8.a.a.a.a."),top:gi("................","................","c---f---a---7---","8-------a-------"),drums:["x.....x.x.......","....x.......x...","x.x.x.x.x.x.x.x."]},volt:{bpm:150,root:45,lead:"square",drive:2,bass:gi("0.0.0.0.0.0.0.0.","8.8.8.8.8.8.8.8.","3.3.3.3.3.3.3.3.","a.a.a.a.a.a.a.a."),top:gi("c..f..c..7..c.f.","c..f..c..8..c.f.","f..c..f..7..c.7.","a..e..a..e..a.c."),drums:["x...x...x...x...","....x.......x...","..x...x...x...x."]},gold:{bpm:94,root:38,lead:"brass",drive:3,bass:gi("0-----0...3-5---","0-----0...3-5---","8-----8...7-----","5-----5...7-----"),top:gi("0..0..3.....5.3.","0..0..3.....7.5.","8..8..7.....5.7.","5..5..3.....7..."),drums:["x.....x...x.....","....x.......x..x","x.xxx.x.x.xxx.x."]},king:{bpm:88,root:36,lead:"brass",drive:2,choir:!0,bass:gi("0---0-0-7---7-7-","8---8-8-3---3-3-","5---5-5-0---0-0-","7---7-7-7---7-7-"),top:gi("0---3---7-----7.","8---7---3-------","5---8---c-----a.","b---7---b-------"),drums:["x...x.x.x...x.x.","....x.......x.xx","................"]},jack:{bpm:168,root:42,lead:"saw",drive:18,bass:gi("0000000000005555","3333333333337777","0000000000005555","aaaa7777aaaa7777"),top:gi("................","................","7.7.7.5.3.5.7...","a.a.a.7.5.7.a..."),drums:["x.x...x.x.x...x.","....x.......x...","x.x.x.x.x.x.x.x."]},titan:{bpm:70,root:33,lead:"saw",drive:26,bass:gi("0-----0-----1---","0-----0-----6-5-","0-----0-----1---","8-----7-----6-5-"),top:gi("................","................","c-------d-------","c-------7-------"),drums:["x.....x...x.....","........x.......","x...x...x...x..."]},phantom:{bpm:104,root:41,lead:"bell",drive:2,choir:!0,bass:gi("0-------0-------","1-------1-------","8-------8-------","7-------b-------"),top:gi("c.f.j.f.c.f.j.f.","d.g.k.g.d.g.k.g.","c.f.k.f.c.f.k.f.","b.e.j.e.b.e.h.e."),drums:["x.........x.....","............x...","..x...x...x...x."]}},go=i=>440*2**((i-69)/12),Tx=i=>i==="."||i==="-"?null:parseInt(i,36);async function Ax(i){let e=Ex[i],t=60/e.bpm/4,n=t*64,s=rt.sampleRate,r=1.2,a=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new a(2,Math.ceil((n+r)*s),s),l=o.createDynamicsCompressor();l.threshold.value=-14,l.ratio.value=5,l.connect(o.destination);let c=o.createBuffer(1,s,s),u=c.getChannelData(0),f=1;for(let C=0;C<s;C++)f=f*16807%2147483647,u[C]=f/10737418235e-1-1;let d=(C,L,U,I,E)=>{let N=o.createGain();return N.gain.setValueAtTime(1e-4,L),N.gain.linearRampToValueAtTime(I,L+U),N.gain.setValueAtTime(I,L+Math.max(U,E*.7)),N.gain.linearRampToValueAtTime(1e-4,L+E),C.connect(N),N},p=o.createWaveShaper(),m=new Float32Array(1024);for(let C=0;C<1024;C++)m[C]=Math.tanh((C/511.5-1)*e.drive);p.curve=m,p.oversample="2x";let y=o.createBiquadFilter();y.type="lowpass",y.frequency.value=e.drive>8?3600:2200;let g=o.createGain();g.gain.value=e.drive>8?.2:.26,p.connect(y).connect(g).connect(l);let x=(C,L)=>{for(let U=0;U<C.length;U++){let I=Tx(C[U]);if(I===null)continue;let E=1;for(;C[U+E]==="-";)E++;L(I,U*t,E*t)}},v=(C,L,U,I,E=0)=>{let N=o.createOscillator();return N.type=C,N.frequency.value=L,N.detune.value=E,N.start(U),N.stop(U+I+.02),N};if(x(e.bass,(C,L,U)=>{let I=e.root+C;for(let[E,N]of e.drive>8?[[0,.5],[7,.36],[12,.3]]:[[0,.55],[12,.2]])for(let O of[-6,6])d(v("sawtooth",go(I+E),L,U,O),L,.006,N*.5,U*.96).connect(p);d(v("sine",go(I<40?I:I-12),L,U),L,.008,.34,U*.96).connect(l)}),x(e.top,(C,L,U)=>{let I=e.root+24+C+(e.lead==="brass"?-12:0),E=o.createStereoPanner?.()||o.createGain();if(E.pan&&(E.pan.value=Math.sin(L*3)*.25),E.connect(l),e.lead==="bell"){for(let[O,G,X]of[[1,.2,1.1],[2.76,.07,.5],[5.4,.03,.25]]){let j=o.createGain();j.gain.setValueAtTime(G,L),j.gain.exponentialRampToValueAtTime(4e-4,L+X),v("sine",go(I)*O,L,X).connect(j).connect(E)}return}let N=o.createBiquadFilter();N.type="lowpass",N.Q.value=1.5,N.frequency.setValueAtTime(e.lead==="brass"?500:2600,L),N.frequency.linearRampToValueAtTime(e.lead==="brass"?2600:3400,L+.07),N.frequency.linearRampToValueAtTime(1300,L+U);for(let O of e.lead==="brass"?[-9,0,9]:[-7,7])d(v(e.lead==="square"?"square":"sawtooth",go(I),L,U,O),L,e.lead==="brass"?.035:.01,e.lead==="square"?.05:.075,Math.max(.12,U*.95)).connect(N);N.connect(E),e.lead==="brass"&&d(v("sawtooth",go(I-5),L,U,4),L,.035,.05,Math.max(.12,U*.95)).connect(N)}),e.choir)for(let C=0;C<4;C++){let L=Tx(e.bass[C*16]),U=C*16*t,I=16*t;for(let E of[0,e.lead==="bell"?6:7,12])for(let N of[-12,0,11]){let O=o.createBiquadFilter();O.type="bandpass",O.frequency.value=720,O.Q.value=1.6,d(v("sawtooth",go(e.root+24+L+E),U,I,N),U,.22,.055,I).connect(O).connect(l)}}let A=(C,L,U,I,E)=>{let N=o.createBufferSource(),O=o.createBiquadFilter(),G=o.createGain();N.buffer=c,O.type=U,O.frequency.value=L,G.gain.setValueAtTime(I,C),G.gain.exponentialRampToValueAtTime(8e-4,C+E),N.connect(O).connect(G).connect(l),N.start(C,C*7.3%.6),N.stop(C+E+.02)};for(let C=0;C<4;C++)for(let L=0;L<16;L++){let U=(C*16+L)*t;if(e.drums[0][L]==="x"){let I=o.createOscillator(),E=o.createGain();I.frequency.setValueAtTime(150,U),I.frequency.exponentialRampToValueAtTime(44,U+.11),E.gain.setValueAtTime(.95,U),E.gain.exponentialRampToValueAtTime(.001,U+.3),I.connect(E).connect(l),I.start(U),I.stop(U+.32),A(U,2400,"highpass",.1,.02)}e.drums[1][L]==="x"&&(A(U,1500,"highpass",.42,.19),A(U,260,"bandpass",.5,.1)),e.drums[2][L]==="x"&&A(U,7800,"highpass",L%4?.08:.13,.05)}A(0,5200,"highpass",.26,1.1);let _=await new Promise((C,L)=>{o.oncomplete=I=>C(I.renderedBuffer),o.startRendering()?.catch?.(L)}),R=Math.round(n*s),T=rt.createBuffer(2,R,s),b=0,w=0;for(let C=0;C<2;C++){let L=_.getChannelData(C),U=T.getChannelData(C);U.set(L.subarray(0,R));for(let I=R;I<L.length&&I-R<R;I++)U[I-R]+=L[I];for(let I=0;I<R;I++)b+=U[I]*U[I],w=Math.max(w,Math.abs(U[I]))}let z=Math.min(.17/Math.sqrt(b/R/2),.95/w);for(let C=0;C<2;C++){let L=T.getChannelData(C);for(let U=0;U<R;U++)L[U]*=z}return T}var Sn={get state(){return rt?.state},get context(){return rt},themes:Object.keys(Ex),render:i=>Ax(i),start(i){if(!rt)try{rt=new(window.AudioContext||window.webkitAudioContext),ws=rt.createGain(),ws.gain.value=wx?0:.8;let e=rt.createDynamicsCompressor();e.threshold.value=-8,e.ratio.value=8,e.attack.value=.002,e.release.value=.16;let t=rt.createWaveShaper(),n=new Float32Array(4097);for(let a=0;a<4097;a++){let o=(a/2048-1)*4;n[a]=Math.abs(o)<.7?o:Math.sign(o)*(.7+.27*Math.tanh((Math.abs(o)-.7)/.27))}t.curve=n;let s=rt.createGain();s.gain.value=.25,ws.connect(e).connect(s).connect(t).connect(rt.destination),Ti=rt.createGain(),Ti.gain.value=0,Ti.connect(ws),Up=rt.createGain(),Up.connect(ws),po=rt.createGain(),po.gain.value=.12,po.connect(ws),kp=rt.createBuffer(1,rt.sampleRate*2,rt.sampleRate);let r=kp.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;Promise.resolve(i()).then(a=>new Promise((o,l)=>{rt.decodeAudioData(a,o,l)?.catch?.(()=>{})})).then(a=>{zp=a;let[o,l]=Fp.bed,c=rt.createBufferSource();c.buffer=a,c.loop=!0,c.loopStart=o,c.loopEnd=o+l,c.connect(po),c.start(0,o)}).catch(a=>console.warn("voices unavailable",a))}catch{rt=null}},resume(){rt&&rt.state!=="running"&&rt.resume().catch(()=>{})},suspend(){rt?.suspend().catch(()=>{})},mute(i){wx=i,ws&&(ws.gain.value=i?0:.8)},crowd(i){if(mw=i,!po)return;let e=po.gain,t=.05+gw(i,0,1.2)*.34;e.value+=(t-e.value)*.06},say(i,{gain:e=1,delay:t=0,rate:n=1}={}){let s=Fp[i];if(!s)return 0;if(zp&&rt.state==="running"){let r=rt.createBufferSource(),a=rt.createGain();if(r.buffer=zp,r.playbackRate.value=n,a.gain.value=e,r.connect(a).connect(Up),r.start(rt.currentTime+t,s[0],s[1]),!i.startsWith("c_")&&Ti){let o=rt.currentTime+t,l=Ti.level||0;Ti.gain.setTargetAtTime(l*.42,o,.05),Ti.gain.setTargetAtTime(l,o+s[1]-1,.25)}}return(s[1]-1.15)/n},prepare(i){return!rt||ra[i]||Bu[i]?Bu[i]:Bu[i]=Ax(i).then(e=>{let t=Object.keys(ra);t.length>2&&delete ra[t.find(n=>n!==Kl)],ra[i]=e}).catch(e=>console.warn("theme",e)).finally(()=>delete Bu[i])},theme(i,e=.8){if(!rt)return;if(i===Kl&&mo){Ti.level=e,Ti.gain.setTargetAtTime(e,rt.currentTime,.3);return}this.quiet(.12),Kl=i;let t=()=>{if(Kl!==i||!ra[i]||mo)return;let n=rt.createBufferSource(),s=rt.createGain();n.buffer=ra[i],n.loop=!0,n.connect(s).connect(Ti),n.start(),mo={s:n,g:s},Ti.level=e,Ti.gain.cancelScheduledValues(rt.currentTime),Ti.gain.setValueAtTime(e,rt.currentTime)};ra[i]?t():this.prepare(i)?.then(t)},quiet(i=.5){if(Kl="",!mo)return;let{s:e,g:t}=mo,n=rt.currentTime;t.gain.setValueAtTime(1,n),t.gain.linearRampToValueAtTime(1e-4,n+i),e.stop(n+i+.05),mo=null},fx(i){if(!rt||rt.state!=="running")return;let e=rt.currentTime,t=(s,r,a,o,l,c=0)=>{let u=rt.createOscillator(),f=rt.createGain(),d=e+c;u.type=o,u.frequency.setValueAtTime(s,d),u.frequency.exponentialRampToValueAtTime(r,d+a),f.gain.setValueAtTime(l,d),f.gain.exponentialRampToValueAtTime(.001,d+a),u.connect(f).connect(ws),u.start(d),u.stop(d+a+.02)},n=(s,r,a,o,l=0,c=.7)=>{let u=rt.createBufferSource(),f=rt.createGain(),d=rt.createBiquadFilter(),p=e+l;u.buffer=kp,d.type=s,d.frequency.value=r,d.Q.value=c,f.gain.setValueAtTime(a,p),f.gain.exponentialRampToValueAtTime(.001,p+o),u.connect(d).connect(f).connect(ws),u.start(p,Math.random()),u.stop(p+o+.05)};switch(i){case"bell":for(let s of[0,.22,.44])for(let[r,a,o]of[[1,.2,1.1],[2.4,.09,.7],[3.9,.05,.4]])t(760*r,752*r,o,"sine",a,s);break;case"hit":t(150,36,.16,"sine",.7),n("lowpass",2600,.4,.12);break;case"big":t(95,24,.55,"sine",1),n("lowpass",1800,.8,.4),t(210,60,.12,"triangle",.4);break;case"gate":t(520,1050,.18,"sine",.2);break;case"warn":t(130,190,.25,"sawtooth",.12);break;case"win":t(740,1174,.5,"triangle",.25);break;case"chair":for(let[s,r]of[[410,.3],[987,.22],[1720,.16],[2630,.1]])t(s,s*.97,.42,"square",r*.5);n("bandpass",2400,.9,.1),t(120,40,.2,"sine",.8);break;case"cage":for(let[s,r]of[[182,.3],[301,.22],[544,.16],[903,.1]])t(s,s*.98,.7,"triangle",r);for(let s=0;s<6;s++)n("bandpass",3200+s*300,.3/(s+1),.09,s*.055,4);break;case"whoosh":n("bandpass",900,.5,.35,0,1.2);break;case"vanish":t(900,90,.6,"sine",.22),n("highpass",3e3,.25,.6);break;case"appear":t(80,640,.28,"sawtooth",.1),n("bandpass",1200,.4,.3);break;case"pyro":n("lowpass",1300,1,.8),n("highpass",4200,.35,1.2,.05),t(70,28,.6,"sine",.9);break;case"counter":t(340,1360,.14,"square",.1),t(1360,2040,.22,"triangle",.18,.09),n("highpass",5e3,.2,.15);break;case"slap":n("bandpass",2100,1,.07),t(260,120,.06,"triangle",.3)}}};var jl=new D;function ki(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;jl.copy(e),jl[n]=0,jl.normalize();let c=.5*a/(a+o),u=1-jl.angleTo(i)/l;return Math.sign(jl[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Gu=class i extends Nt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,u=new D(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=f.length/6,y=new D,g=.5/a;for(let x=0,v=0;x<f.length;x+=3,v+=2)switch(l.fromArray(f,x),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[x+0]=u.x*Math.sign(l.x)+c.x*r,f[x+1]=u.y*Math.sign(l.y)+c.y*r,f[x+2]=u.z*Math.sign(l.z)+c.z*r,d[x+0]=c.x,d[x+1]=c.y,d[x+2]=c.z,Math.floor(x/m)){case 0:y.set(1,0,0),p[v+0]=ki(y,c,"z","y",r,n),p[v+1]=1-ki(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),p[v+0]=1-ki(y,c,"z","y",r,n),p[v+1]=1-ki(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),p[v+0]=1-ki(y,c,"x","z",r,e),p[v+1]=ki(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),p[v+0]=1-ki(y,c,"x","z",r,e),p[v+1]=1-ki(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),p[v+0]=1-ki(y,c,"x","y",r,e),p[v+1]=1-ki(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),p[v+0]=ki(y,c,"x","y",r,e),p[v+1]=1-ki(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var De=.45,en=-.8,Ei=3.6,Ot=261,bo=256,Yl=4.25,gn={value:0},kn={value:.25},xo=new Se(659492),Wu=[{name:"Indie Circuit",rows:5,fog:1248276,beams:[[2,.85,.25],[2,.26,.34],[1.5,1.2,.85]]},{name:"Regional Arena",rows:10,fog:1051426,beams:[[.75,.42,2.1],[2,.28,.42],[1.5,1.35,1.1]]},{name:"World Stadium",rows:17,fog:659492,beams:[[.35,.75,2],[2,.28,.42],[1.5,1.35,1.1]]}],Op='"Lilita One",Impact,sans-serif',yo=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n};function Ai(i,e,t,{srgb:n=!0,rep:s,an:r=8}={}){let a=new Zi(yo(i,e,t));return n&&(a.colorSpace=Yt),s&&(a.wrapS=a.wrapT=zn,a.repeat.set(...s)),a.anisotropy=r,a}var Rx=7,he=()=>(Rx=Rx*16807%2147483647)/2147483647;function Vt(i,e,t,n,s,{fill:r=["#ffffff","#dfe5ee","#8b94a6","#f4f7fb","#aab3c4"],stroke:a="#0a0c12",lw:o=.12,align:l="center",skew:c=-.12,max:u}={}){if(i.save(),i.translate(t,n),i.transform(1,0,c,1,0,0),i.font=`${s}px ${Op}`,i.textAlign=l,i.textBaseline="middle",u){let d=i.measureText(e).width;d>u&&i.scale(u/d,1)}i.lineJoin="round",i.lineWidth=s*o,i.strokeStyle=a,i.strokeText(e,0,0);let f=i.createLinearGradient(0,-s*.5,0,s*.5);r.forEach((d,p)=>f.addColorStop([0,.32,.5,.54,1][p]??1,d)),i.fillStyle=f,i.fillText(e,0,0),i.restore()}var Zl=["#ffb3ab","#ff3b46","#b80f26","#ff4a52","#8d0a1d"],Oi=["#fff6cf","#ffd768","#b9791b","#ffe08a","#a9660f"];function Cx(i,e,t,n){Vt(i,"RINGSIDE",e,t-n*.42,n),Vt(i,"RAMP",e+n*.1,t+n*.5,n*1.28,{fill:Zl,stroke:"#12030a"})}function Bp(i,e,t,n=2,s){let r=yo(i,e,t),a=r.getContext("2d"),o=a.getImageData(0,0,i,e),l=o.data,c=new Float32Array(i*e);for(let f=0;f<i*e;f++)c[f]=l[f*4]/255;for(let f=0;f<e;f++)for(let d=0;d<i;d++){let p=f*i+d,m=(c[f*i+(d+1)%i]-c[f*i+(d+i-1)%i])*n,y=(c[(f+1)%e*i+d]-c[(f+e-1)%e*i+d])*n,g=1/Math.hypot(m,y,1);l[p*4]=(-m*g*.5+.5)*255,l[p*4+1]=(y*g*.5+.5)*255,l[p*4+2]=(g*.5+.5)*255,l[p*4+3]=255}a.putImageData(o,0,0);let u=new Zi(r);return u.wrapS=u.wrapT=zn,s&&u.repeat.set(...s),u.anisotropy=8,u}var Vu=(i,e,t,n,s=9e3)=>{for(let r=0;r<s;r++){let a=he()*255|0;i.fillStyle=`rgba(${a},${a},${a},${n})`,i.fillRect(he()*e,he()*t,1+he()*2,1+he()*2)}},kt=i=>new fi(i),Zs=(i,e=1)=>new _n({color:new Se(i).multiplyScalar(e)}),Xe=(i,e,t,n=.03,s=2)=>new Gu(i,e,t,s,Math.min(n,i/2.01,e/2.01,t/2.01)),Bt=(i,e,t,n,s=0,r=0,a=0)=>i.applyMatrix4(new ke().compose(new D(e,t,n),new un().setFromEuler(new Xn(s,r,a)),new D(1,1,1))),_t=i=>$g(i.map(e=>e.index?e.toNonIndexed():e)),Jn=(i,e,t=14)=>new hs(i,i,e,t);function Jl(i,e,t,n=5){let s=new D().subVectors(e,i),r=new hs(t,t,s.length(),n,1,!0);return r.applyQuaternion(new un().setFromUnitVectors(new D(0,1,0),s.clone().normalize())),r.translate((i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2)}function li(i,e=.42){let t=(a,o,l)=>new D(a,o,l),n=[],s=Math.round(i/.62),r=e/2;for(let[a,o]of[[r,r],[r,-r],[-r,r],[-r,-r]])n.push(Jl(t(-i/2,a,o),t(i/2,a,o),.028,6));for(let a=0;a<s;a++){let o=-i/2+i*a/s,l=-i/2+i*(a+1)/s,c=a%2?1:-1;n.push(Jl(t(o,r*c,r),t(l,-r*c,r),.014,4),Jl(t(o,r*c,-r),t(l,-r*c,-r),.014,4),Jl(t(o,r,r*c),t(l,r,-r*c),.014,4),Jl(t(o,-r,r*c),t(l,-r,-r*c),.014,4))}return _t(n)}var Px="varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",Ix="float fg=1.-exp(-pow(distance(vW,cameraPosition)*.0125,2.));";function Js(i,{rep:e=[1,1],speed:t=0,gain:n=1.6,px:s=[200,40]}={}){return new Mt({uniforms:{map:{value:i},t:gn,rep:{value:new fe(...e)},sp:{value:t},gain:{value:n},px:{value:new fe(...s)},fog:{value:xo}},vertexShader:Px,fragmentShader:`uniform sampler2D map;uniform float t,sp,gain;uniform vec2 rep,px;uniform vec3 fog;varying vec2 vUv;varying vec3 vW;void main(){vec2 u=vUv*rep+vec2(t*sp,0.);vec3 c=texture2D(map,u).rgb;vec2 q=fract(vUv*px)-.5;float fw=length(fwidth(vUv*px));float dots=smoothstep(.52,.28,length(q));c*=mix(mix(.35,1.35,dots),.8,clamp(fw*1.3,0.,1.));c*=gain;${Ix}gl_FragColor=vec4(mix(c,fog,fg*.55),1.);}`})}var Hu=(i,e,t,n,s,r,a)=>{let o=i.createLinearGradient(0,0,0,t);o.addColorStop(0,n),o.addColorStop(1,s),i.fillStyle=o,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.35,i.fillStyle=a;for(let l=-2;l<14;l++)i.beginPath(),i.moveTo(l*e/10,t),i.lineTo(l*e/10+e/22,t),i.lineTo(l*e/10+e/22+t*.6,0),i.lineTo(l*e/10+t*.6,0),i.fill();i.restore()};function Lx(i,e){let t=[],n=(V,Z,ce,_e)=>{let Le=Ai(V,Z,ce,_e);return t.push(Pe=>{ce(Le.image.getContext("2d"),V,Z,Pe),Le.needsUpdate=!0}),Le},s={},r=(V,Z,ce={})=>{let _e=new vt(V,Z);return ce.p&&_e.position.set(...ce.p),ce.r&&_e.rotation.set(...ce.r),_e.castShadow=!!ce.c,_e.receiveShadow=ce.rs!==!1,ce.refl&&_e.layers.enable(1),_e.matrixAutoUpdate=!1,_e.updateMatrix(),i.add(_e),_e},a=Bp(256,256,(V,Z,ce)=>{V.fillStyle="#555",V.fillRect(0,0,Z,ce),V.strokeStyle="#eee",V.lineWidth=9,V.lineCap="round";for(let _e=0;_e<8;_e++)for(let Le=0;Le<8;Le++){let Pe=(Le+_e)%2?.78:-.78,ht=Le*32+16,Ze=_e*32+16;V.beginPath(),V.moveTo(ht-Math.cos(Pe)*10,Ze-Math.sin(Pe)*10),V.lineTo(ht+Math.cos(Pe)*10,Ze+Math.sin(Pe)*10),V.stroke()}},2.2),o=Ai(512,512,(V,Z,ce)=>{V.fillStyle="#8a8a8a",V.fillRect(0,0,Z,ce),Vu(V,Z,ce,.1,16e3);for(let _e=0;_e<260;_e++){V.strokeStyle=`rgba(${he()>.5?"240,240,240":"30,30,30"},${he()*.16})`,V.lineWidth=.5+he()*2,V.beginPath();let Le=he()*Z,Pe=he()*ce,ht=he()*6.3,Ze=20+he()*120;V.moveTo(Le,Pe),V.lineTo(Le+Math.cos(ht)*Ze,Pe+Math.sin(ht)*Ze),V.stroke()}},{srgb:!1,rep:[1,1]});o.wrapS=o.wrapT=zn;let l=kt({color:10134192,metalness:1,roughness:.38,roughnessMap:o}),c=kt({color:2830138,metalness:.95,roughness:.45}),u=kt({color:789777,roughness:.7}),f=kt({color:1711141,roughness:.88});s.steel=l,r(new dt(90,Ot+110),kt({color:1119003,roughness:.62,metalness:.1,roughnessMap:o}),{p:[0,en,Ot/2-8],r:[-Math.PI/2,0,0]});let d=Ot+3-Ei-1.2,p=(Ot+3+Ei+1.2)/2;s.refl=new xn(512,384,{type:Rn}),s.reflM={value:new ke},s.reflK={value:1};let m=Ai(1024,1024,(V,Z,ce)=>{V.fillStyle="#15171f",V.fillRect(0,0,Z,ce),Vu(V,Z,ce,.035,14e3);for(let _e=0;_e<120;_e++){V.strokeStyle=`rgba(190,200,220,${he()*.05})`,V.beginPath();let Le=he()*Z,Pe=he()*ce;V.moveTo(Le,Pe),V.lineTo(Le+he()*60-30,Pe+he()*160-80),V.stroke()}V.strokeStyle="#05060a",V.lineWidth=7;for(let _e of[0,Z/4,Z/2,Z*3/4,Z])V.beginPath(),V.moveTo(_e,0),V.lineTo(_e,ce),V.stroke();for(let _e of[0,ce/2,ce])V.beginPath(),V.moveTo(0,_e),V.lineTo(Z,_e),V.stroke()},{rep:[1,d/8]}),y=kt({map:m,roughness:.3,metalness:.35,roughnessMap:o.clone(),envMapIntensity:.7});y.roughnessMap.repeat.set(3,d/3),y.onBeforeCompile=V=>{V.uniforms.rT={value:s.refl.texture},V.uniforms.rM=s.reflM,V.uniforms.rK=s.reflK,V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 rM;varying vec4 vR;varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wq=modelMatrix*vec4(position,1.);vWp=wq.xyz;vR=rM*wq;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D rT;uniform float rK;varying vec4 vR;varying vec3 vWp;`).replace("#include <opaque_fragment>",`vec2 ru=vR.xy/vR.w;ru+=normal.xz*.0;float rr=roughnessFactor;vec2 o=vec2(.0035,.007)*(.5+rr*2.);vec3 rc=texture2D(rT,ru).rgb*.3+(texture2D(rT,ru+o).rgb+texture2D(rT,ru-o).rgb+texture2D(rT,ru+o*vec2(-1.,1.)).rgb+texture2D(rT,ru+o*vec2(1.,-1.)).rgb)*.175;float fr=.10+.62*pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);outgoingLight+=min(rc,vec3(6.))*fr*rK*(1.-rr*.8);
#include <opaque_fragment>`)},r(new dt(Yl*2,d,1,1),y,{p:[0,0,p],r:[-Math.PI/2,0,0]});let g=kt({color:7173252,metalness:.95,roughness:.42,normalMap:a.clone()});g.normalMap.repeat.set(1,d);for(let V of[-1,1]){r(new dt(.55,d),g,{p:[V*(Yl+.36),.012,p],r:[-Math.PI/2,0,0]}),r(Xe(.1,.11,d,.03,1),c,{p:[V*(Yl+.02),.02,p]}),r(new Nt(.035,.03,d),Zs(V<0?2476287:16722504,5),{p:[V*(Yl+.02),.088,p],refl:1,rs:!1});let Z=Ai(1024,64,(ce,_e,Le)=>{Hu(ce,_e,Le,"#16020a","#4b0716",0,"#ff2a48"),Vt(ce,"RINGSIDE RAMP",_e*.26,Le*.53,46),Vt(ce,"MAIN EVENT",_e*.76,Le*.53,46,{fill:Oi})},{rep:[1,1]});Z.wrapS=zn,r(new dt(d,.74),Js(Z,{rep:[d/9*(V>0,1),1],speed:.03,gain:1.2,px:[d*12,10]}),{p:[V*(Yl+.66),-.42,p],r:[0,V*Math.PI/2,0],rs:!1})}s.chev=r(new dt(2.6,d),new Mt({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{t:gn,L:{value:d},fog:{value:xo}},vertexShader:Px,fragmentShader:"uniform float t,L;varying vec2 vUv;varying vec3 vW;void main(){float x=abs(vUv.x-.5)*2.;float z=vUv.y*L;float c=fract((z-x*1.15)/5.5);float w=fwidth((z-x*1.15)/5.5);float b=smoothstep(.0,w+.004,c)*smoothstep(.050+w,.05,c)+.55*smoothstep(.085,.085+w,c)*smoothstep(.105+w,.105,c);b*=smoothstep(1.,.93,x);float run=.25+.75*pow(.5+.5*sin(z*.35-t*7.),4.);float f=exp(-distance(vW,cameraPosition)*.035);gl_FragColor=vec4(vec3(1.,.10,.16)*b*run*2.4*f,1.);}"}),{p:[0,.006,p],r:[-Math.PI/2,0,0],rs:!1});let x=Ai(2048,128,(V,Z,ce)=>{Hu(V,Z,ce,"#05070f","#101a35",0,"#2d62ff"),Vt(V,"RINGSIDE RAMP",Z*.14,ce*.53,88,{fill:Zl}),Vt(V,"WORLD CHAMPIONSHIP",Z*.43,ce*.53,80,{fill:Oi}),Vt(V,"STEEL SYNDICATE",Z*.71,ce*.53,74),Vt(V,"10 / 10",Z*.92,ce*.53,84,{fill:["#d8fbff","#4fe3ff","#0b86b4","#77ecff","#075f86"]})});x.wrapS=zn;let v=kt({color:1316382,roughness:.38,metalness:.1}),A=[],_=[],R=(V,Z,ce,_e)=>{let Le=new ke().makeRotationY(_e).setPosition(V,0,Z);A.push(Xe(ce,.14,.3,.06).applyMatrix4(new ke().makeTranslation(0,en+1.18,0).premultiply(Le)),Xe(ce,.16,.34,.04).applyMatrix4(new ke().makeTranslation(0,en+.08,0).premultiply(Le)),Xe(ce,1,.16,.02).applyMatrix4(new ke().makeTranslation(0,en+.62,-.03).premultiply(Le)));let Pe=new dt(ce,.84).applyMatrix4(new ke().makeTranslation(0,en+.63,.056).premultiply(Le)),ht=Pe.attributes.uv;for(let Ze=0;Ze<ht.count;Ze++)ht.setX(Ze,ht.getX(Ze)*ce);_.push(Pe);for(let Ze=0;Ze<=ce/3;Ze++)A.push(Xe(.09,1.12,.36,.03).applyMatrix4(new ke().makeTranslation(-ce/2+Math.min(ce,Ze*3),en+.6,0).premultiply(Le)))},T=6.1,b=7.2;R(-T,(Ot+3+b)/2,Ot+3-b,Math.PI/2),R(T,(Ot+3+b)/2,Ot+3-b,-Math.PI/2),R(-b,0,b*2,Math.PI/2),R(b,0,b*2,-Math.PI/2),R(0,-b,b*2,0),r(_t(A),v),r(_t(_),Js(x,{rep:[1/9,1],speed:.018,gain:1.5,px:[16,13]}),{refl:1,rs:!1});let w=17,z=[[],[],[]],C=V=>V<5?0:V<10?1:2,L=[],U=[],I=[],E=[],N=V=>[V<2?V*.95:1.9+(V-2)*1.02,V<2?0:.35+(V-2)*.55],O=-16,G=Ot+8;for(let V of[-1,1])for(let Z=0;Z<w;Z++){let[ce,_e]=N(Z),Le=V*(b+1.1+ce+0),Pe=en+_e;Z>1&&(z[C(Z)].push(new Nt(1.02,.55,G-O).translate(Le,Pe-.275,(O+G)/2)),Z===2&&E.push(new Nt(.03,.03,G-O).translate(Le-V*.51,Pe+.01,(O+G)/2)));let ht=(Z<2,O);for(let Ze=ht;Ze<G;Ze+=.74){if(Math.abs((Ze+400)%13.3-6.6)<.62)continue;let B=Le+(he()-.5)*.12;Ze<-8&&Z<0||(Z>1&&Z<9&&Ze<70&&U.push([B+V*.22,Pe,Ze,V>0?-Math.PI/2:Math.PI/2,Z]),he()<.93&&I.push([B,Pe,Ze+(he()-.5)*.14,V>0?-1:1,0,Z]))}}for(let V of[-1,1])for(let Z=b+1.2;Z<G;Z+=.74)Math.abs((Z+400)%13.3-6.6)>.5&&he()<.95&&I.push([V*(T+.75),en,Z,-V,0,0]);for(let V=0;V<12;V++){let[Z,ce]=N(V),_e=-(b+1.1+Z),Le=en+ce;V>1&&z[C(V)].push(new Nt(34,.55,1.02).translate(0,Le-.275,_e));for(let Pe=-b-.4;Pe<b+.6;Pe+=.74)he()<.94&&I.push([Pe,Le,_e,0,1,V])}let X=z.map(V=>r(_t(V),f));I.sort((V,Z)=>V[5]-Z[5]),U.sort((V,Z)=>V[4]-Z[4]),r(_t(E),Zs(3108351,1.6),{rs:!1});let j=_t([Xe(.52,.07,.46,.03,1).translate(0,.44,0),Xe(.52,.5,.07,.03,1).applyMatrix4(new ke().makeRotationX(-.14).setPosition(0,.72,-.24)),new Nt(.05,.42,.36).translate(-.22,.21,0),new Nt(.05,.42,.36).translate(.22,.21,0)]),J=new cs(j,kt({color:5902368,roughness:.55}),U.length),oe=new ke;U.forEach((V,Z)=>{oe.makeRotationY(V[3]).setPosition(V[0],V[1],V[2]),J.setMatrixAt(Z,oe)}),J.receiveShadow=!1,i.add(J),J.frustumCulled=!1;let ue=new yl,at=new dt(2.04,2.55).translate(0,1.275,0);ue.index=at.index,ue.attributes.position=at.attributes.position,ue.attributes.uv=at.attributes.uv;let te=new Float32Array(I.length*3),we=new Float32Array(I.length*4),Ie=new Float32Array(I.length*2);I.forEach((V,Z)=>{te.set(V.slice(0,3),Z*3),we.set([Math.floor(he()*6),he(),.88+he()*.14,he()],Z*4),Ie.set([V[3],V[4]],Z*2)}),ue.setAttribute("off",new _i(te,3)),ue.setAttribute("inf",new _i(we,4)),ue.setAttribute("face",new _i(Ie,2)),ue.instanceCount=I.length,s.crowdMat=new Mt({alphaToCoverage:!0,uniforms:{map:{value:null},t:gn,ex:kn,fog:{value:xo},hue:{value:new Se(.55,.7,1.35)},focus:{value:new D}},vertexShader:"attribute vec3 off;attribute vec4 inf;attribute vec2 face;uniform float t,ex;varying vec2 vUv;varying vec3 vW;varying float vS;varying float vD;void main(){vec3 c=cameraPosition-off;vec2 d=normalize(c.xz);vec2 f=normalize(face);float cr=f.x*d.y-f.y*d.x;float dt=dot(f,d);float side=(dt>.86)?0.:1.;float up=step(1.-ex,inf.w);float fr=floor(mod(t*(up>.5?2.6:3.4)+inf.y*2.,2.));float col=side*4.+up*2.+fr;vec2 u=uv;if(cr>0.)u.x=1.-u.x;vUv=vec2((col+u.x)/8.,1.-(inf.x+1.-u.y)/6.);vec3 r=vec3(d.y,0.,-d.x);vec3 p=off+r*position.x*inf.z+vec3(0.,position.y*inf.z+up*abs(sin(t*7.+inf.y*6.28))*.10*ex,0.);vW=p;vS=.75+.5*inf.y;vD=inf.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform sampler2D map;uniform vec3 fog,hue,focus;uniform float t;varying vec2 vUv;varying vec3 vW;varying float vS,vD;void main(){vec4 c=texture2D(map,vUv);float a=clamp((c.a-.5)/max(fwidth(c.a),.0001)+.5,0.,1.);if(a<.02)discard;c.rgb=pow(c.rgb,vec3(2.2));float sweep=pow(.5+.5*sin(vW.z*.16+vW.x*.22-t*1.3),6.);float sweep2=pow(.5+.5*sin(vW.z*.13-vW.x*.25+t*1.05+2.),6.);float near=exp(-pow(max(0.,abs(vW.x)-6.)*.11,2.));vec3 l=vec3(.16,.19,.30)+near*vec3(.42,.40,.46)+sweep*vec3(.15,.45,1.25)+sweep2*vec3(1.2,.16,.26);l*=mix(.55,1.,smoothstep(-.8,1.6,vW.y)*.6+.4);vec3 o=c.rgb*l*vS;${Ix}gl_FragColor=vec4(mix(o,fog,fg*.85),a);}`});let He=new vt(ue,s.crowdMat);He.frustumCulled=!1,i.add(He),s.fans=I.length;{let Z=new Zt,ce=new Float32Array(210),_e=new Float32Array(70);for(let Pe=0;Pe<70;Pe++){let ht=I[Math.floor(he()*I.filter(Ze=>Ze[5]<5).length)];ce.set([ht[0],ht[1]+1.7,ht[2]],Pe*3),_e[Pe]=he()*40}Z.setAttribute("position",new Xt(ce,3)),Z.setAttribute("ph",new Xt(_e,1));let Le=new Us(Z,new Mt({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{t:gn},vertexShader:"attribute float ph;uniform float t;varying float k;void main(){k=smoothstep(.985,1.,sin(t*(1.6+fract(ph)*1.2)+ph*7.));vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=min(90.,900./-v.z)*k;gl_Position=projectionMatrix*v;}",fragmentShader:"varying float k;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);float s=exp(-d*14.)+exp(-abs(p.x)*60.)*exp(-abs(p.y)*9.)*.6+exp(-abs(p.y)*60.)*exp(-abs(p.x)*9.)*.6;if(k<.01)discard;gl_FragColor=vec4(vec3(.85,.93,1.)*s*2.4*k,1.);}"}));Le.frustumCulled=!1,i.add(Le)}{let V=en+N(w-1)[1]+2.3,Z=b+1.1+N(w-1)[0]+.6,ce=G-O,_e=n(2048,96,(Pe,ht,Ze,Ft)=>{Hu(Pe,ht,Ze,"#22040c","#5a0a1b",0,"#ff4257"),Vt(Pe,"ROAD TO GLORY",ht*.17,Ze*.54,72),Vt(Pe,Ft?Ft.boss+"  VS  "+Ft.hero:"MAIN EVENT",ht*.6,Ze*.54,70,{fill:Oi,max:900})});_e.wrapS=zn;for(let Pe of[-1,1])L.push(r(new dt(ce,1.3),Js(_e,{rep:[ce/28,1],speed:.02*Pe,gain:1.5,px:[ce*7,9]}),{p:[Pe*Z,V,(O+G)/2],r:[0,-Pe*Math.PI/2,0],refl:1,rs:!1}));let Le=kt({color:724245,roughness:.95});for(let Pe of[-1,1])L.push(r(new dt(ce,14),Le,{p:[Pe*(Z+.3),V+4,(O+G)/2],r:[0,-Pe*Math.PI/2,0]}));r(new dt(70,30),Le,{p:[0,10,-22]})}let ve=-19.2,Ke=[];s.tron=Js(e,{gain:1.35,px:[260,146]}),r(new dt(17,9.55),s.tron,{p:[0,9.2,ve+.32],refl:1,rs:!1});for(let V of[-1,1]){Ke.push(Bt(li(12,.6),V*9.1,8.2,ve+.2,0,0,Math.PI/2));let Z=n(256,1024,(ce,_e,Le,Pe)=>{let ht=ce.createLinearGradient(0,0,0,Le);ht.addColorStop(0,"#3a0612"),ht.addColorStop(.5,"#c10f2b"),ht.addColorStop(1,"#2a040c"),ce.fillStyle=ht,ce.fillRect(0,0,_e,Le),ce.save(),ce.translate(_e/2,Le/2),ce.rotate(-Math.PI/2),Vt(ce,Pe?V<0?Pe.hero:Pe.boss:"MAIN EVENT",0,6,170,{fill:Oi,max:900}),ce.restore()});r(new dt(2.6,9.55),Js(Z,{gain:1.2,px:[40,146]}),{p:[V*11.2,9.2,ve+.5],r:[0,-V*.25,0],refl:1,rs:!1})}Ke.push(Bt(li(24,.6),0,14.5,ve+.2),Bt(li(24,.6),0,4.1,ve+.2));let cn=[],We=[],St=[],Ht=(V,Z,ce)=>{cn.push(Xe(.26,.34,.26,.06,1).translate(V,Z-.42,ce),Xe(.34,.1,.2,.03,1).translate(V,Z-.2,ce)),We.push(Jn(.105,.03,12).translate(V,Z-.6,ce))};for(let V=14;V<Ot+4;V+=V<77?9:14){Ke.push(Bt(li(17),0,7.6,V));for(let Z=0;Z<7;Z++){let ce=-7.2+Z*2.4;Ht(ce,7.6,V),Z%2===0&&St.push([ce,7,V,Z%4===0?0:1,he()*6])}}for(let V of[-1,1])Ke.push(Bt(li(Ot-4),V*8.3,7.6,(Ot+14)/2-2,0,Math.PI/2,0));for(let V of[-1,1]){Ke.push(Bt(li(11,.5),0,7.4,V*5),Bt(li(10,.5),V*5.4,7.4,0,0,Math.PI/2,0),Bt(li(10,.5),V*2.4,7.4,0,0,Math.PI/2,0));for(let Z=0;Z<8;Z++)Ht(-4.9+Z*1.4,7.4,V*5),Ht(V*5.4,7.4,-4.2+Z*1.2);for(let Z=0;Z<3;Z++)St.push([-4+Z*4,6.8,V*5,2,he()*6])}r(_t(Ke),kt({color:4870238,metalness:.95,roughness:.4})),r(_t(cn),kt({color:526605,roughness:.5,metalness:.4})),r(_t(We),Zs(16773852,7),{rs:!1});{let V=Js(e,{gain:1.2,px:[130,73]});r(new dt(5.2,2.9),V,{p:[0,9.7,2.7],r:[.14,0,0],rs:!1,refl:1});for(let Z of[-1,1])r(new dt(5.2,2.9),V,{p:[Z*2.7,9.7,0],r:[0,Z*Math.PI/2,0],rs:!1});r(_t([Xe(5.7,.3,5.7,.08).translate(0,11.35,0),Xe(5.7,.3,5.7,.08).translate(0,8.05,0)]),c)}{let V=new hs(.1,.95,9,20,1,!0).translate(0,-4.5,0),Z=new cs(V,new Mt({transparent:!0,depthWrite:!1,side:an,blending:Mn,uniforms:{t:gn},vertexShader:"varying vec2 vUv;varying vec3 vN,vV,vC;void main(){vUv=uv;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);vV=normalize(cameraPosition-w.xyz);vC=instanceColor;gl_Position=projectionMatrix*viewMatrix*w;}".replace("vC=instanceColor","vC=instanceColor"),fragmentShader:"varying vec2 vUv;varying vec3 vN,vV,vC;void main(){float e=pow(abs(dot(vN,vV)),2.4);float l=pow(vUv.y,1.7);gl_FragColor=vec4(vC*e*l*.42,1.);}"}),St.length),ce=[new Se(.35,.75,2),new Se(2,.28,.42),new Se(1.5,1.35,1.1)];St.forEach((Ze,Ft)=>Z.setColorAt(Ft,ce[Ze[3]])),s.beamColors=Ze=>{St.forEach((Ft,B)=>Z.setColorAt(B,new Se(...Ze[Ft[3]]))),Z.instanceColor.needsUpdate=!0},Z.frustumCulled=!1,Z.layers.enable(1),i.add(Z);let _e=new Xn,Le=new un,Pe=new D(1,1,1),ht=new D;s.beams=Ze=>{St.forEach((Ft,B)=>{let ei=Ft[3]===2?.18:.5;_e.set(Math.sin(Ze*.9+Ft[4])*ei+(Ft[3]===2?-Math.sign(Ft[2])*0:.15),0,Math.cos(Ze*.7+Ft[4]*1.7)*ei*.8),Z.setMatrixAt(B,oe.compose(ht.set(Ft[0],Ft[1],Ft[2]),Le.setFromEuler(_e),Pe))}),Z.instanceMatrix.needsUpdate=!0}}xw(s,r,{plate:a,scuff:o,steel:l,darkSteel:c,rubber:u});let mt=L.map(V=>V.position.clone());return s.setMatch=V=>t.forEach(Z=>Z(V)),s.setVenue=V=>{let Z=Wu[V],ce=N(w-1),_e=N(Z.rows-1);ue.instanceCount=s.fans=I.filter(Le=>Le[5]<Z.rows).length,J.count=U.filter(Le=>Le[4]<Z.rows).length,X.forEach((Le,Pe)=>Le.visible=Pe<=V),L.forEach((Le,Pe)=>{Le.position.copy(mt[Pe]),Le.position.x-=Math.sign(mt[Pe].x)*(ce[0]-_e[0]),Le.position.y-=ce[1]-_e[1],Le.updateMatrix()}),xo.set(Z.fog),i.fog.color.set(Z.fog),s.beamColors(Z.beams)},s}function xw(i,e,{plate:t,scuff:n,steel:s,darkSteel:r,rubber:a}){let o=Ei,l=o+.45,c=Ai(2048,2048,(E,N,O)=>{let G=E.createRadialGradient(N/2,O/2,80,N/2,O/2,N*.72);G.addColorStop(0,"#c9ccd4"),G.addColorStop(.6,"#b3b7c2"),G.addColorStop(1,"#8e93a2"),E.fillStyle=G,E.fillRect(0,0,N,O),E.save(),E.translate(N/2,O/2),E.globalAlpha=.9,E.lineWidth=22,E.strokeStyle="#a01226",E.beginPath(),E.arc(0,0,640,0,7),E.stroke(),E.lineWidth=7,E.strokeStyle="#2a2e3a",E.beginPath(),E.arc(0,0,598,0,7),E.stroke();for(let X=0;X<48;X++)E.save(),E.rotate(X*Math.PI/24),E.fillStyle=X%2?"#a01226":"#2a2e3a",E.fillRect(-7,-585,14,X%4?26:52),E.restore();E.globalAlpha=.92,E.scale(1.55,1.55),Cx(E,0,0,190),E.restore();for(let X=0;X<4;X++)E.save(),E.translate(N/2,O/2),E.rotate(X*Math.PI/2),Vt(E,"WORLD CHAMPIONSHIP",0,N*.405,104,{fill:["#3a3f4d","#23262f","#14161c","#2b2f3a","#0d0e13"],stroke:"#c9ccd4",lw:.02}),E.restore();E.strokeStyle="rgba(40,44,56,.35)",E.lineWidth=4;for(let X of[N*.335,N*.665])E.beginPath(),E.moveTo(X,0),E.lineTo(X,O),E.stroke();Vu(E,N,O,.05,4e4);for(let X=0;X<420;X++){E.strokeStyle=`rgba(30,30,40,${he()*.14})`,E.lineWidth=1+he()*5,E.beginPath();let j=N*(.15+he()*.7),J=O*(.15+he()*.7),oe=he()*6.3;E.moveTo(j,J),E.quadraticCurveTo(j+he()*60-30,J+he()*60-30,j+Math.cos(oe)*110,J+Math.sin(oe)*110),E.stroke()}for(let X=0;X<26;X++){let j=N*(.2+he()*.6),J=O*(.2+he()*.6),oe=20+he()*70,ue=E.createRadialGradient(j,J,0,j,J,oe);ue.addColorStop(0,"rgba(60,50,60,.16)"),ue.addColorStop(1,"rgba(60,50,60,0)"),E.fillStyle=ue,E.fillRect(j-oe,J-oe,oe*2,oe*2)}}),u=Bp(256,256,(E,N,O)=>{E.fillStyle="#808080",E.fillRect(0,0,N,O);for(let G=0;G<N;G+=4)E.fillStyle="rgba(255,255,255,.22)",E.fillRect(G,0,2,O),E.fillStyle="rgba(0,0,0,.22)",E.fillRect(0,G,N,2);Vu(E,N,O,.1,2500)},1.2,[26,26]);i.dent={value:new Et(0,0,0,0)};let f=new fi({map:c,color:11843780,normalMap:u,normalScale:new fe(.5,.5),roughness:.82,envMapIntensity:.6});f.onBeforeCompile=E=>{E.uniforms.dent=i.dent,E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 dent;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position.xz,dent.xy);transformed.y-=dent.z*exp(-dd*dd*1.1)+dent.w*sin(dd*5.)*exp(-dd*.8)*.35;`)};let d=new dt(l*2,l*2,40,40).rotateX(-Math.PI/2);i.canvas=e(d,f,{p:[0,De,0]}),e(_t([[0,l,0],[0,-l,0],[l,0,1],[-l,0,1]].map(([E,N,O])=>Bt(Xe(l*2+.1,.17,.12,.05),E,De-.07,N,0,O*Math.PI/2,0))),kt({color:9179170,roughness:.45}));let p=Ai(2048,336,(E,N,O)=>{let G=E.createLinearGradient(0,0,0,O);G.addColorStop(0,"#1a1c26"),G.addColorStop(1,"#050609"),E.fillStyle=G,E.fillRect(0,0,N,O),E.save(),E.globalAlpha=.9,E.fillStyle="#a10f24";for(let X of[0,1])E.save(),X&&(E.translate(N,0),E.scale(-1,1)),E.beginPath(),E.moveTo(0,0),E.lineTo(330,0),E.lineTo(210,O),E.lineTo(0,O),E.fill(),E.fillStyle="#e03048",E.beginPath(),E.moveTo(350,0),E.lineTo(385,0),E.lineTo(265,O),E.lineTo(230,O),E.fill(),E.fillStyle="#a10f24",E.restore();E.restore(),Cx(E,N/2,O*.5,128),Vt(E,"MAIN EVENT",N*.23,O*.5,84,{fill:Oi}),Vt(E,"MAIN EVENT",N*.77,O*.5,84,{fill:Oi}),E.fillStyle="#d8b04a",E.fillRect(0,O-12,N,7)}),m=kt({map:p,roughness:.72,side:an});for(let E=0;E<4;E++){let N=new dt(l*2,1.1,150,6),O=N.attributes.position;for(let X=0;X<O.count;X++){let j=O.getX(X),J=(.55-O.getY(X))/1.1;O.setZ(X,(Math.sin(j*5.2+Math.sin(j*1.7)*2)*.045+Math.sin(j*13.1)*.012)*J+J*.05)}N.computeVertexNormals();let G=E*Math.PI/2;e(N,m,{p:[Math.sin(G)*(l+.02),De-.7,Math.cos(G)*(l+.02)],r:[0,G,0]})}let y=o+.18,g=[],x=[[],[],[]],v=[],A=[12784682,15330288,12784682],_=[.52,.93,1.34];for(let E of[-1,1])for(let N of[-1,1])g.push(Jn(.085,2.9,20).translate(E*y,en+1.45,N*y),Jn(.11,.06,20).translate(E*y,en+2.92,N*y),Xe(.34,.05,.34,.02).translate(E*y,en+.03,N*y)),_.forEach((O,G)=>{let X=Math.atan2(-E,-N);x[G].push(Bt(Xe(.3,.34,.17,.07,3),E*(o-.1),De+O,N*(o-.1),0,X,0)),v.push(Bt(Jn(.022,.36,8),E*(o+.02),De+O,N*(o+.02),Math.PI/2,X,0,0),Bt(new fl(.05,.014,8,16),E*(o-.02),De+O,N*(o-.02),0,X+Math.PI/2,0))});e(_t(g),s,{c:1}),e(_t(v),s);let R=Ai(256,288,(E,N,O)=>{E.fillStyle="#b1112a",E.fillRect(0,0,N,O);let G=E.createLinearGradient(0,0,N,0);G.addColorStop(0,"rgba(0,0,0,.35)"),G.addColorStop(.5,"rgba(255,255,255,.12)"),G.addColorStop(1,"rgba(0,0,0,.35)"),E.fillStyle=G,E.fillRect(0,0,N,O),Vt(E,"RR",N/2,O/2,150)});x.forEach((E,N)=>e(_t(E),kt({map:R,color:16777215,roughness:.38}),{c:1}));let T=Bp(64,64,(E,N,O)=>{E.fillStyle="#777",E.fillRect(0,0,N,O),E.strokeStyle="#ddd",E.lineWidth=9;for(let G=-4;G<8;G++)E.beginPath(),E.moveTo(G*16,0),E.lineTo(G*16+32,O),E.stroke()},1.5,[60,2]);i.ropes={value:0},_.forEach((E,N)=>{let O=[];for(let X=0;X<4;X++){let j=X*Math.PI/2,J=[];for(let oe=0;oe<=12;oe++){let ue=oe/12*2-1,at=1-ue*ue;J.push(new D(ue*(o-.16),De+E-at*.035,o-0-at*.03).applyAxisAngle(new D(0,1,0),j))}O.push(new dl(new Ya(J),24,.03,8,!1))}let G=kt({color:A[N],roughness:.33,normalMap:T});G.onBeforeCompile=X=>{X.uniforms.rw=i.ropes,X.uniforms.t=gn,X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
uniform float rw,t;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ax=min(abs(position.x),abs(position.z));float kk=1.-pow(ax/3.6,2.);transformed.y+=kk*rw*sin(t*46.+${N}.)*.06;`)},e(_t(O),G,{c:1})});let b=kt({color:11844552,metalness:1,roughness:.36,normalMap:t.clone(),roughnessMap:n});b.normalMap.repeat.set(3,2);let w=(E,N,O)=>{let G=new ke().makeRotationY(O).setPosition(E,en,N),X=[],j=[];for(let J=0;J<3;J++){let oe=.32*(J+1),ue=1.05-.35*J;j.push(Xe(1.25,oe-.03,ue,.02).translate(0,(oe-.03)/2,-ue/2+1.05-.35*J)),X.push(Xe(1.3,.035,.38,.012,1).translate(0,oe-.012,1.05-.35*J-.19))}for(let[J,oe]of[[j,kt({color:7107458,metalness:1,roughness:.42,roughnessMap:n})],[X,b]])e(_t(J).applyMatrix4(G),oe,{c:1})};w(l-1.1,l+.1,0),w(-l-.1,-l+1.1,-Math.PI/2),e(_t([Xe(3.2,.22,.55,.03).translate(0,.11,l+.62),Xe(3.2,.4,.42,.03).translate(0,.2,l+.24)]),b,{c:1}),e(_t([new Nt(3.1,.02,.02).translate(0,.215,l+.9),new Nt(3.1,.02,.02).translate(0,.395,l+.455)]),Zs(16722504,4),{rs:!1,refl:1});let z=[Xe(3.4,.09,1,.03).translate(0,.86,0),Xe(3.3,.8,.08,.03).translate(0,.42,.38),Xe(.08,.8,.9,.02).translate(-1.6,.42,0),Xe(.08,.8,.9,.02).translate(1.6,.42,0)],C=[],L=[];for(let E of[-.9,.2,1.1])C.push(Bt(Xe(.52,.32,.04,.015),E,1.12,.05,-.12,Math.PI,0),Jn(.02,.18,8).translate(E,.96,.05)),L.push(Bt(new dt(.47,.27),E,1.12,.025,.12,Math.PI,0));let U=new ke().makeRotationY(-Math.PI/2).setPosition(-l-1.75,en,1);e(_t(z).applyMatrix4(U),kt({color:1316382,roughness:.35,metalness:.3}),{c:1}),e(_t(C).applyMatrix4(U),a),e(_t(L).applyMatrix4(U),Zs(4892927,1.6),{rs:!1});let I=Ai(512,128,(E,N,O)=>{Hu(E,N,O,"#20040b","#6a0c20",0,"#ff4257"),Vt(E,"RINGSIDE RAMP",N/2,O/2,62)});e(new dt(3.1,.62).translate(0,.44,.43).applyMatrix4(U),Js(I,{gain:1.3,px:[60,12]}),{rs:!1})}var bw=(i,e,t,n)=>{i.save(),i.translate(e,t),i.scale(n,n);for(let[s,r,a]of[[-34,.8,.75],[34,.8,.75],[0,1,1]])i.save(),i.globalAlpha*=a,i.translate(s,(1-r)*18),i.scale(r,r),i.beginPath(),i.arc(0,-30,15,0,7),i.fill(),i.beginPath(),i.moveTo(-30,34),i.quadraticCurveTo(-32,-8,-13,-12),i.lineTo(13,-12),i.quadraticCurveTo(32,-8,30,34),i.fill(),i.restore();i.restore()},yw=(i,e,t,n)=>{i.save(),i.translate(e,t),i.scale(n,n),i.beginPath(),[[8,-46],[-26,6],[-4,6],[-12,46],[26,-10],[4,-10]].forEach(([s,r],a)=>a?i.lineTo(s,r):i.moveTo(s,r)),i.fill(),i.restore()},vw=(()=>{let i;return()=>i||(i=_t([-1,1].flatMap(e=>[Xe(.2,2.75,.26,.05).translate(e*2,1.37,0),Xe(.42,.3,.55,.06).translate(e*2,.15,0),Xe(.3,.16,.34,.05).translate(e*2,2.76,0)]).concat([Xe(4.1,.13,.2,.04).translate(0,2.8,0)])))})(),_w=(()=>{let i;return()=>i||(i=_t([-1,1].flatMap(e=>[new Nt(.045,2.4,.02).translate(e*2,1.45,.14),new Nt(.02,2.4,.045).translate(e*1.89,1.45,0)]).concat([new Nt(3.7,.03,.02).translate(0,2.8,.11),new Nt(3.7,.02,.04).translate(0,.03,0)])))})();function Gp(i,e,t,n){let s=i==="lose"||i==="weak"?new Se(1.5,.1,.09):i==="recruit"?new Se(.1,.78,1.25):new Se(1.35,.72,.1),r=new rn,a=Ai(768,512,(p,m,y)=>{p.clearRect(0,0,m,y),p.shadowColor="#fff",p.fillStyle="#fff",(i==="recruit"||i==="lose"?bw:yw)(p,m/2,92,1.35),p.font=`230px ${Op}`,p.textAlign="center",p.textBaseline="middle",p.shadowBlur=20,p.fillText(e,m/2,278),p.shadowBlur=10,p.font=`74px ${Op}`,p.fillText(t,m/2,438)},{an:8}),o={map:{value:a},t:gn,c:{value:s},k:{value:0},off:{value:0},seed:{value:he()*9}},l=new Mt({transparent:!0,depthWrite:!1,side:an,uniforms:o,blending:Ph,blendSrc:Ih,blendDst:_l,vertexShader:"uniform float k;varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec3 p=position;p.z+=k*sin(uv.x*9.+uv.y*7.)*.7;p.xy*=1.+k*.35;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D map;uniform vec3 c;uniform float t,k,off,seed;varying vec2 vUv;varying vec3 vW;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  vec2 hex(vec2 p,out float e){vec2 r=vec2(1.,1.732),a=mod(p,r)-r*.5,b=mod(p-r*.5,r)-r*.5;vec2 g=dot(a,a)<dot(b,b)?a:b;vec2 q=abs(g);e=.5-max(dot(q,normalize(r)),q.x);return p-g;}
  void main(){vec2 p=vUv*vec2(3.7,2.6);float e;vec2 id=hex(p*4.6,e);float n=h(id+seed);float line=smoothstep(.07,.0,e);float pulse=pow(.5+.5*sin(t*2.2+n*6.28),3.);float edge=pow(max(abs(vUv.x-.5),abs(vUv.y-.5))*2.,7.);float scan=.82+.18*sin(vUv.y*210.-t*9.);float sweep=exp(-pow((fract(vUv.y*.8-t*.35+seed)-.5)*9.,2.));float tx=texture2D(map,vUv).a;float sh=texture2D(map,vUv+vec2(.008,-.012)).a;
  float body=.13+.10*pulse*n+line*.32+edge*.9+sweep*.20+(1.-vUv.y)*.12;vec3 col=c*body*scan;float a=.30+edge*.25+sh*.35;col*=1.-smoothstep(.02,.5,sh)*.55;col=mix(col,vec3(1.)+c*.28,smoothstep(.35,.75,tx)*(.93+.07*scan));a=max(a,smoothstep(.35,.75,tx)*.98);float dis=smoothstep(k*1.25-.12,k*1.25+.02,n+.001);float burn=smoothstep(.0,.2,k)*(1.-dis)*.0+exp(-pow((n-k*1.2)*9.,2.))*step(.01,k)*2.;col=(col+c*burn*2.)*dis;a*=dis;float f=(1.-off);gl_FragColor=vec4(col*f,a*f);}`}),c=new vt(new dt(3.75,2.62),l);c.position.y=1.43,c.renderOrder=3,c.layers.enable(1);let u=new vt(vw(),n);u.castShadow=!0;let f=new vt(_w(),new _n({color:s.clone().multiplyScalar(4.2)}));f.layers.enable(1);let d=new vt(new dt(4.6,3.4).rotateX(-Math.PI/2),new Mt({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{c:{value:s},off:o.off},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float off;varying vec2 vUv;void main(){vec2 p=(vUv-.5)*2.;gl_FragColor=vec4(c*exp(-p.y*p.y*5.-pow(abs(p.x),6.)*2.)*smoothstep(1.,.8,abs(p.x))*.55*(1.-off),1.);}"}));return d.position.y=.012,r.add(c,u,f,d),r.userData={u:o,map:a,panel:c,fr:u,st:f,dispose(){a.dispose(),l.dispose()}},r}var qu={vex:{c:16720960,sub:"THE ALL-ROUNDER",pose:"flex"},volt:{c:2275583,sub:"THE HIGH FLYER",pose:"victory"},gold:{c:16758062,sub:"THE POWERHOUSE",pose:"flex"},king:{c:16762954,sub:"WORLD CHAMPION",pose:"flex"},jack:{c:8257354,sub:"THE WRONG SIDE OF TOWN",pose:"bossIdle"},titan:{c:16738846,sub:"350 POUNDS OF TROUBLE",pose:"victory"},phantom:{c:10112511,sub:"PARTS UNKNOWN",pose:"spread"}},$s=Ot+7.2;function Dx(i){let e=new rn,t=$s,n=(b,w,z=0,C=0,L=0,U=0)=>{let I=new vt(b,w);return I.position.set(z,C,L),I.rotation.y=U,e.add(I),I};i.add(e);let s=kt({color:724244,roughness:.55,metalness:.4}),r=kt({color:5923186,roughness:.38,metalness:.95}),a=new Se(1,1,1),o={value:0};n(Xe(17,.1,8,.03,1),kt({color:1382175,roughness:.32,metalness:.35}),0,-.052,t-1.2).receiveShadow=!0,n(new Nt(17,1,8),s,0,-.6,t-1.2);let l=22,c=11.5,u=1.8,f=3.7;n(_t([new Nt(l/2-u,c,.5).translate(-(l/2+u)/2,c/2,0),new Nt(l/2-u,c,.5).translate((l/2+u)/2,c/2,0),new Nt(u*2,c-f,.5).translate(0,(c+f)/2,0)]),s,0,0,t);let d={c:{value:a},t:gn,lit:o},p="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";n(new dt(u*2,f),new Mt({uniforms:d,vertexShader:p,fragmentShader:"uniform vec3 c;uniform float t,lit;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){float s=n(u*vec2(3.,2.)+vec2(t*.3,-t*.5))*.6+n(u*vec2(7.,5.)-vec2(t*.5,t*.9))*.4;float r=pow(.5+.5*sin(atan(u.y-.55,u.x-.5)*16.+t*.8),3.);float g=exp(-length((u-vec2(.5,.45))*vec2(1.5,1.))*2.6);vec3 o=c*(.10+s*.55+r*.45)*g*1.25+vec3(1.,.97,.9)*pow(g,5.)*1.3;gl_FragColor=vec4(o*(.12+lit),1.);}"}),0,f/2,t+.18,On);let m=[Bt(li(5.2,.5),0,f+.45,0),Bt(li(f+.7,.5),-u-.35,(f+.7)/2,0,0,0,On/2),Bt(li(f+.7,.5),u+.35,(f+.7)/2,0,0,0,On/2),Bt(li(l-1,.6),0,c-.2,-.2),Bt(li(c,.6),-l/2+.4,c/2,-.2,0,0,On/2),Bt(li(c,.6),l/2-.4,c/2,-.2,0,0,On/2)];n(_t(m),r,0,0,t-.6);let y=new Mt({uniforms:d,vertexShader:p,fragmentShader:"uniform vec3 c;uniform float t,lit;varying vec2 u;void main(){gl_FragColor=vec4((c*1.9+.18)*(.10+lit*(.8+.2*sin(t*9.+u.y*20.))),1.);}"}),g=[];for(let b of[-1,1]){g.push(new Nt(.07,f,.07).translate(b*(u+.03),f/2,0));for(let w=0;w<4;w++)g.push(new Nt(.1,8.4-w*1.3,.08).translate(b*(3.2+w*.42),(8.4-w*1.3)/2+.3,.3));g.push(new Nt(.05,.05,6.2).translate(b*3.6,.03,-2.4))}g.push(new Nt(u*2,.07,.07).translate(0,f,0));for(let b=0;b<4;b++)g.push(new Nt(6.6,.05,.05).translate(0,.025,-.8-b*1.3));n(_t(g),y,0,0,t-.75);let x=Ai(1024,384,()=>{}),v=Js(x,{gain:0,px:[190,71]});n(new dt(12.6,4.72),v,0,f+1.05+2.36,t-.45,On);let A=new Mt({uniforms:d,side:an,vertexShader:p,fragmentShader:"uniform vec3 c;uniform float t,lit;varying vec2 u;void main(){float a=fract(u.y*3.-abs(u.x-.5)*1.4+t*.9);float b=smoothstep(.0,.06,a)*smoothstep(.42,.3,a);vec2 q=fract(u*vec2(26.,64.))-.5;float d=smoothstep(.5,.2,length(q));gl_FragColor=vec4((c*(.05+b*.9)+b*.10)*(.4+d)*(.08+lit),1.);}"});for(let b of[-1,1])n(new dt(3.4,8.4),A,b*7.9,4.6,t-.5,On-b*0);let _=new hs(.55,.06,9,18,1,!0).translate(0,4.5,0),R=new Mt({transparent:!0,depthWrite:!1,side:an,blending:Mn,uniforms:d,vertexShader:"varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 c;uniform float lit;varying vec2 u;varying vec3 n,v;void main(){float e=pow(abs(dot(n,v)),2.);gl_FragColor=vec4((c+.15)*e*pow(1.-u.y,1.6)*.30*lit,1.);}"}),T=[];for(let b of[-1,1])for(let w=0;w<3;w++){let z=n(_,R,b*(3.4+w*2),.1,t-.9);z.userData=[b,w],T.push(z)}return{root:e,set(b,w,z){let C=qu[b];a.set(C.c);let L=x.image.getContext("2d"),U=1024,I=384,E=L.createLinearGradient(0,0,0,I),N="#"+new Se(C.c).getHexString();E.addColorStop(0,"#05060b"),E.addColorStop(.55,N),E.addColorStop(1,"#05060b"),L.fillStyle=E,L.fillRect(0,0,U,I),L.save(),L.globalAlpha=.28,L.fillStyle="#000";for(let O=-3;O<16;O++)L.beginPath(),L.moveTo(O*90,I),L.lineTo(O*90+44,I),L.lineTo(O*90+200,0),L.lineTo(O*90+156,0),L.fill();L.restore(),Vt(L,w,U/2,I*.44,190,{max:900}),Vt(L,z||C.sub,U/2,I*.8,70,{fill:Oi,max:820}),x.needsUpdate=!0},step(b,w){o.value=w,v.uniforms.gain.value=1.05*w;for(let z of T){let[C,L]=z.userData;z.rotation.set(-.35+Math.sin(b*1.1+L)*.16,0,-C*(.18+.3*Math.sin(b*1.5+L*1.1)))}},hue:a}}var On=Math.PI;function Nx(i){let e=new rn;i.add(e),e.visible=!1;let t=Ei+.34,n=3.15,s=Ai(256,256,(p,m,y)=>{p.clearRect(0,0,m,y),p.lineCap="round";for(let[g,x,v]of[["#0b0d12",26,3],["#aab2c2",16,0],["#f4f7ff",5,-3]]){p.strokeStyle=g,p.lineWidth=x;for(let A of[-1,1])for(let _=-1;_<3;_++)p.beginPath(),p.moveTo(m/2+_*m-m,A>0?-y/2:y*1.5),p.lineTo(m/2+_*m+m,A>0?y*1.5:-y/2),p.stroke();p.translate(0,v)}},{an:8});s.wrapS=s.wrapT=zn;let r=p=>new fi({map:s,transparent:!0,opacity:p,side:an,metalness:.75,roughness:.35,depthWrite:!1}),a=()=>{let p=new dt(t*2,n).translate(0,n/2,0),m=p.attributes.uv;for(let y=0;y<m.count;y++)m.setXY(y,m.getX(y)*t*2/.24,m.getY(y)*n/.24);return p},o=r(.11),l=r(.45),c=r(.85);for(let[p,m,y,g]of[[0,-t,0,c],[0,t,0,o],[-t,0,On/2,l],[t,0,On/2,c]]){let x=new vt(a(),g);x.position.set(p,0,m),x.rotation.y=y,x.renderOrder=4,e.add(x)}let u=[],f=(p,m,y,g,x=0,v=0)=>u.push(Bt(Jn(.034,p,10),m,y,g,0,x,v));for(let p of[-t,t])for(let m of[-t,t])f(n,p,n/2,m);for(let p of[.03,n])f(t*2,0,p,-t,0,On/2),f(t*2,0,p,t,0,On/2),u.push(Bt(Jn(.034,t*2,10),-t,p,0,On/2),Bt(Jn(.034,t*2,10),t,p,0,On/2));for(let p of[-t/3,t/3])f(n,p,n/2,-t),u.push(Bt(Jn(.026,n,8),-t,n/2,p),Bt(Jn(.026,n,8),t,n/2,p));u.push(Bt(Jn(.026,t*2,8),0,n*.5,-t,0,0,On/2),Bt(Jn(.026,t*2,8),t,n*.5,0,On/2),Bt(Jn(.026,t*2,8),-t,n*.5,0,On/2));let d=new vt(_t(u),kt({color:12042189,metalness:1,roughness:.3}));return d.castShadow=!0,e.add(d),{root:e,S:t,shake:0,step(p,m){this.shake*=Math.exp(-p*5),e.position.x=Math.sin(m*52)*this.shake*.05,e.rotation.z=Math.sin(m*41)*this.shake*.006}}}function Fx(i){let e=[],t=(l,c,u=.014)=>{let f=new D().subVectors(c,l),d=new hs(u,u,f.length(),8);d.applyQuaternion(new un().setFromUnitVectors(new D(0,1,0),f.clone().normalize())),e.push(d.translate((l.x+c.x)/2,(l.y+c.y)/2,(l.z+c.z)/2))},n=(l,c,u)=>new D(l,c,u);for(let l of[-.21,.21])t(n(l,-.1,0),n(l,.86,0)),t(n(l*.86,-.08,.05),n(l*.86,.62,.05));for(let l of[-.08,.12,.86])t(n(-.21,l,0),n(.21,l,0));t(n(-.18,-.06,.05),n(.18,-.06,.05));let s=kt({color:10134452,metalness:1,roughness:.32}),r=new rn,a=new vt(_t(e),s),o=new vt(_t([Xe(.4,.38,.03,.012,1).translate(0,.3,.03),Xe(.42,.24,.022,.01,1).translate(0,.72,0)]),kt({color:3093567,metalness:.85,roughness:.42}));return a.castShadow=o.castShadow=!0,r.add(a,o),r.visible=!1,i.add(r),r}function Ux(i){let e={t:gn,k:{value:0},s:{value:new fe(1,1)},c:{value:new Se(2.2,.18,.14)}},t=new vt(new dt(1,1).rotateX(-On/2),new Mt({transparent:!0,depthWrite:!1,blending:Mn,polygonOffset:!0,polygonOffsetFactor:-3,uniforms:e,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,k;uniform vec2 s;uniform vec3 c;varying vec2 u;void main(){vec2 p=(u-.5)*s,d=s*.5-abs(p);float e=min(d.x,d.y);float b=exp(-e*e*160.)*1.5+smoothstep(.0,.5,e)*.10;float st=smoothstep(.46,.5,abs(fract((p.x+p.y)*1.1-t*.8)-.5)*1.02)*0.+step(.62,fract((p.x+p.y)*.9-t*.7))*.22;float w=step(1.-k,1.-abs(u.x-.5)*2.)*.0+k*.22;gl_FragColor=vec4(c*(b+st+w)*(.75+.25*sin(t*22.)),1.);}"}));return t.visible=!1,i.add(t),t}var Qs=2.4,Mw=22,Sw=12,zx=11,ww={rail:1.3,twin:1.3,case:1.02,fire:1.25,spear:.95},Tw=.95,kx={rail:"BARRICADE!",twin:"FIND THE GAP!",case:"ROAD CASE!",fire:"FIRE!",spear:"HERE HE COMES!"},Vp=i=>i[Math.floor(he()*i.length)],Aw=()=>Vp([-1,0,1]);function Ox(i){let e=[],t=[],n=[],s="",r=0,a=(o,l)=>{let c=l<1?["rail"]:l<3&&i<3?["rail","case","spear"]:l<6&&i<3?["rail","twin","case","spear"]:["twin","case","spear","fire","twin"],u=Vp(c);for(let f=0;u===s&&f<6;f++)u=Vp(c);s=u,t.push({kind:u,z:o,i:l,lane:u==="rail"&&l<1?0:Aw(),dir:he()>.5?1:-1,ph:he()*6.283,rate:1.5+i*.06+l*.05,wide:i>=5&&l>=5,x:0,done:!1})};for(let o=0;o<zx;o++){let l=Sw+o*Mw,c=o%3===2&&o<zx-1,u=2+Math.floor(he()*3),f=o%2===1||o===4||o===8,d=he()<.62?{type:"recruit",v:u+1}:{type:"power",v:1.2},p=he()<.6?{type:"lose",v:3+Math.floor(i/3)}:{type:"weak",v:.7},m=f?[d,p]:[{type:"recruit",v:u},{type:"power",v:1.3}];if(he()<.5&&m.reverse(),e.push({z:l,index:o,left:m[0],right:m[1],shuffle:o>=(i<2?6:3)&&f,flip:!1,x:1,next:0,done:!1,k:0}),c)for(let y of[8.6,13.2,17.8])a(l+y,o);else a(l+10.4,o),n.push({z:l+17.6,n:Ew(r,i),done:!1,i:r++,t:0,members:[],charge:0})}return{gates:e,hazards:t,waves:n}}var Ew=(i,e)=>Math.round(4+i*2+e*(.35+i*.1)),qp=i=>i.type==="recruit"?["+"+i.v,"RECRUITS"]:i.type==="lose"?["\u2212"+i.v,"RECRUITS"]:[+i.v+"X","POWER"],Bx=i=>i.type==="recruit"||i.type==="power",Gx=(i,e)=>Math.sin(e*i.rate+i.ph)*2.75,Wp=(i,e,t)=>{let n=Math.floor(t/Tw+i.ph),s=((n*i.dir+e)%3+3)%3;return s===0||i.wide&&s===1};function vo(i,e,t){let n=ww[i.kind];return i.kind==="rail"?Math.abs(e-i.lane*Qs)<n:i.kind==="twin"?[-1,0,1].some(s=>s!==i.lane&&Math.abs(e-s*Qs)<n):i.kind==="case"?Math.abs(e-Gx(i,t))<n:i.kind==="fire"?[-1,0,1].some(s=>Wp(i,s,t)&&Math.abs(e-s*Qs)<n):Math.abs(e-i.x)<n}function Hx(i,e,t){let n=e,s=1e9;for(let r=-2.8;r<=2.81;r+=.2){if(vo(i,r-.2,t)||vo(i,r+.2,t)||vo(i,r,t))continue;let a=Math.abs(r-e);a<s&&(s=a,n=r)}return n}var Hp;function Rw(){if(Hp)return Hp;let i=kt({color:9410728,metalness:.95,roughness:.35}),e=kt({color:1053210,metalness:.35,roughness:.42}),t=kt({color:12062502,roughness:.4,metalness:.15}),n=Zs(16722492,5),s=Zs(16753956,5),r=2.45,a={steel:_t([Xe(r,.09,.09,.03,1).translate(0,1.12,0),Xe(r,.09,.09,.03,1).translate(0,.16,0),...[-1,1].flatMap(f=>[Xe(.1,1.12,.1,.03,1).translate(f*r*.48,.58,0),Xe(.12,.07,.95,.03,1).translate(f*r*.42,.05,0)])]),pad:_t([Xe(r-.22,.72,.16,.06,1).translate(0,.64,0)]),lamp:_t([Xe(r-.3,.07,.03,.01,1).translate(0,.92,.1),Xe(r-.3,.07,.03,.01,1).translate(0,.36,.1),Xe(r+.1,.02,.1,.005,1).translate(0,.02,.55)])},o={dark:Xe(1.75,1.35,1.15,.05,1).translate(0,.86,0),steel:_t([...[-1,1].flatMap(f=>[Xe(.07,1.42,.07,.02,1).translate(f*.87,.86,.57),Xe(.07,1.42,.07,.02,1).translate(f*.87,.86,-.57)]),Xe(1.82,.07,.07,.02,1).translate(0,1.55,.57),Xe(1.82,.07,.07,.02,1).translate(0,.18,.57),Xe(1.82,.05,.05,.02,1).translate(0,1.12,.585),Xe(.34,.12,.05,.02,1).translate(0,.86,.6)].concat([-1,1].flatMap(f=>[-1,1].map(d=>Jn(.1,.08,10).rotateZ(Math.PI/2).translate(f*.7,.1,d*.4))))),lamp:_t([Xe(1.5,.06,.03,.01,1).translate(0,1.36,.6),Xe(1.5,.06,.03,.01,1).translate(0,.36,.6)])},l=_t([Xe(2.1,.05,.75,.02,1).translate(0,.025,0)]),c=_t([Xe(2.2,.02,.05,.005,1).translate(0,.055,.4),Xe(2.2,.02,.05,.005,1).translate(0,.055,-.4)]),u=new dt(2.3,2.9).translate(0,1.42,0);return Hp={steel:i,dark:e,red:t,lamp:n,amber:s,rail:a,cs:o,grate:l,ring:c,flame:u}}var Ts=(i,e,t=!0)=>{let n=new vt(i,e);return n.castShadow=t,n};function Cw(){return new Mt({transparent:!0,depthWrite:!1,side:an,blending:Mn,uniforms:{t:gn,k:{value:0},s:{value:he()*9}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,k,s;varying vec2 u;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec2 p=vec2(u.x*6.+s,u.y*4.-t*7.);float q=n(p)*.6+n(p*2.1)*.4,x=abs(u.x-.5)*2.;float jets=.6+.4*cos(u.x*18.85);float y=u.y/max(k,.02);float b=smoothstep(1.,.15,y+q*.55-.12)*smoothstep(1.,.62,x+q*.25)*jets*step(.01,k);vec3 c=mix(vec3(1.5,.16,.02),vec3(3.,1.5,.35),smoothstep(.25,.9,b));gl_FragColor=vec4(c*b*1.25,1.);}`})}function Vx(i){let e=Rw(),t=new rn;i.root=t,i.bits=[],t.position.z=Ot-i.z;let n=s=>{let r=new rn;r.add(Ts(e.rail.steel,e.steel),Ts(e.rail.pad,i.i%2?e.dark:e.red),Ts(e.rail.lamp,e.lamp,!1)),r.children[2].layers.enable(1),r.position.x=s,t.add(r),i.bits.push({g:r,l:s/Qs})};if(i.kind==="rail")n(i.lane*Qs);else if(i.kind==="twin")for(let s of[-1,0,1])s!==i.lane&&n(s*Qs);else if(i.kind==="case"){let s=new rn;s.add(Ts(e.cs.dark,e.dark),Ts(e.cs.steel,e.steel),Ts(e.cs.lamp,e.amber,!1)),s.children[2].layers.enable(1),t.add(s),i.bits.push({g:s})}else if(i.kind==="fire")for(let s of[-1,0,1]){let r=new rn,a=Cw(),o=Zs(16742940,1);r.add(Ts(e.grate,e.dark,!1),Ts(e.ring,o,!1),Ts(e.flame,a,!1)),r.children[2].renderOrder=4,r.position.x=s*Qs,t.add(r),i.bits.push({g:r,l:s,m:a,lamp:o,k:0})}else{let s=Ts(new dt(1.7,15).rotateX(-Math.PI/2).translate(0,.03,-6),new _n({color:new Se(2.2,.12,.1),transparent:!0,opacity:.42,depthWrite:!1,blending:Mn}),!1);s.visible=!1,t.add(s)}return t.visible=!1,t}function Wx(i){for(let e of i.bits)e.m?.dispose(),e.lamp?.dispose()}function qx(i,e,t,n){let s=e<46&&e>-7;if(i.root.visible=s,!s)return;let r=i.bits[0]?.g;if(i.kind==="case"&&!i.smashed){let a=Gx(i,t);r.rotation.y=(a-r.position.x)/Math.max(n,.001)*.03,r.position.x=a}if(i.kind==="fire")for(let a of i.bits){let o=Wp(i,a.l,t),l=Wp(i,a.l,t+.35);a.k+=((o?1:0)-a.k)*Math.min(1,n*(o?16:9)),a.m.uniforms.k.value=a.k,a.lamp.color.setRGB(1,.34,.05).multiplyScalar(o?7:l?3+3*Math.sin(t*40):.5)}if(i.smashed){i.fly=(i.fly||0)+n;for(let a of i.bits)if(a.hit){let o=i.fly;a.g.position.y=Math.max(0,3.6*o-6*o*o),a.g.position.z=-Math.min(o,1.1)*4.2,a.g.position.x+=a.vx*n*(o<1?1:0),a.g.rotation.x=-Math.min(o*5,Pw/2*3),a.g.rotation.z=Math.min(o,1)*a.vx*.4}}}var Pw=Math.PI;function Xx(i,e){if(i.smashed=!0,i.kind==="fire"||i.kind==="spear")return;let t=i.bits[0];for(let n of i.bits)Math.abs(n.g.position.x-e)<Math.abs(t.g.position.x-e)&&(t=n);t.hit=!0,t.vx=(Math.sign(t.g.position.x-e)||1)*1.6}function Kx(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=new Zi(i);t.colorSpace=Yt;let n=new nl(new Wa({map:t,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}));n.scale.set(2.3,1.15,1),n.renderOrder=6,n.visible=!1;let s="";return n.set=(r,a)=>{let o=r+"|"+a;o!==s&&(s=o,e.clearRect(0,0,256,128),Vt(e,String(r),128,70,104,{fill:a?["#ffd0c8","#ff3b30","#8d0a12"]:["#ffffff","#cfd6e4","#6d7688"]}),t.needsUpdate=!0)},n}var ae=i=>document.getElementById(i),ze=(i,e,t)=>Math.min(t,Math.max(e,i)),Hi=i=>(i=ze(i,0,1),i*i*(3-2*i)),Qn=(i,e,t)=>i+(e-i)*t,Gn=Math.PI,rf=new URLSearchParams(location.search),Un=(...i)=>new D(...i),tc=window.RR_ASSETS||{},nb=i=>{let e=atob(tc[i]),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer};try{window.createImageBitmap=void 0}catch{}var Ju="ringside-ramp-v1",Ao=window.RampNative,Rr=10,xi=Rr-1,me={wins:0,champion:!1,credits:0,leader:0,power:0,recruits:0,mute:!1,view:"auto",tag:0,cage:0,royal:0};function Lw(){try{let i=JSON.parse(Ao?Ao.getItem(Ju):localStorage.getItem(Ju));if(!i)return;for(let e of Object.keys(me))typeof i[e]==typeof me[e]&&(me[e]=i[e]);me.wins=ze(Math.floor(me.wins)||0,0,Rr),me.credits=ze(Math.floor(me.credits)||0,0,999999),me.leader=ze(Math.floor(me.leader)||0,0,2),me.power=ze(Math.floor(me.power)||0,0,12),me.recruits=ze(Math.floor(me.recruits)||0,0,8);for(let e of["tag","cage","royal"])me[e]=ze(Math.floor(me[e])||0,0,9999);["auto","duo","single"].includes(me.view)||(me.view="auto"),me.champion=me.champion&&me.wins===Rr,me.wins===Rr&&!me.champion&&(me.wins=xi)}catch{}}function nc(){try{let i=JSON.stringify(me);Ao?Ao.setItem(Ju,i):localStorage.setItem(Ju,i)}catch{}}Lw();var Cr=[{name:"Crimson Vex",kind:"vex",role:"All-rounder",power:1,agility:1,fin:"CRIMSON DRIVER"},{name:"Volt Ace",kind:"volt",role:"High flyer",power:.91,agility:1.25,fin:"VOLTAGE DROP"},{name:"Gold Rush",kind:"gold",role:"Powerhouse",power:1.2,agility:.9,fin:"GOLD STANDARD"}],ha=[{name:"The Iron King",kind:"king"},{name:"Gutter Jack",kind:"jack"},{name:"Titan Maul",kind:"titan"},{name:"The Phantom",kind:"phantom"}],rm=i=>i>=xi?ha[0]:ha[1+i%3],am=i=>i<3?0:i<7?1:2,Zu=()=>Math.min(me.wins,xi),pn=()=>Cr[h.who],ir=()=>h.type==="career"&&h.challenge>=xi,oc={tag:{name:"TAG TEAM",about:"You and a partner against two bosses. Tag out before you go down; whoever is resting recovers.",pay:150},cage:{name:"STEEL CAGE",about:"One on one with no way out and no faction. Every grapple sends the boss into the steel.",pay:130},royal:{name:"BATTLE ROYAL",about:"Build a faction on the ramp, then throw every rival over the top rope. The boss comes in last.",pay:170}},fa=()=>{let i=h.type;if(i==="career"){let e=Zu();return{c:e,foe:rm(e)}}return{c:Math.min(me.wins,8),foe:ha[1+me[i]%3],foe2:i==="tag"?ha[0]:null}},la=()=>h.type==="tag"||h.type==="cage",Eo=()=>h.type!=="career",ib=i=>oc[i].pay+Math.min(me.wins,8)*12,sb=i=>Eo()?oc[h.type].name:i>=xi?"CHAMPIONSHIP":`MATCH ${i+1} / ${Rr}`,$u=i=>65+me[i]*45,et=new Su({canvas:ae("c"),antialias:!1,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:rf.has("cap")});et.toneMapping=Ml;et.toneMappingExposure=1;et.shadowMap.enabled=!0;et.shadowMap.type=Kr;et.autoClear=!1;et.info.autoReset=!1;var Pt=new Ba;Pt.fog=new tl(xo,.0125);var Bi=new hn(50,1,.1,220),aa=new hn(45,1,.1,220),rb=new hn;rb.layers.set(1);var Lt=new Xr(16773599,900,40,.5,.55,1.6);Lt.castShadow=!0;Lt.shadow.mapSize.set(1536,1536);Lt.shadow.bias=-3e-4;Lt.shadow.normalBias=.012;Lt.shadow.radius=3;Pt.add(Lt,Lt.target);var lc=new Vs(4892415,2.6),cc=new Vs(16726610,2.4),ca=new Vs(14673663,.75);lc.position.set(-6,4,-7);cc.position.set(6,4,-7);ca.position.set(0,5,9);Pt.add(lc,cc,ca,new gl(9413336,2759204,.55));Pt.traverse(i=>{i.isLight&&i.layers.enable(1)});{let i=new Ba;i.background=new Se(.012,.016,.03);let e=(n,s,r,a,o,l,c)=>{let u=new vt(new dt(l,c),new _n({color:new Se(n).multiplyScalar(s),side:an}));u.position.set(r,a,o),u.lookAt(0,0,0),i.add(u)};for(let n=-2;n<3;n++)e(16773340,9,n*3.2,8,-2,1.5,1),e(16773340,7,n*3.2,8,3,1.5,1);e(3116287,3.2,-9,2,-3,2.2,5),e(16720964,3.2,9,2,-3,2.2,5),e(9417983,1,0,3,10,9,1.6),e(16732256,1.1,0,3,-10,9,3);let t=new ro(et);Pt.environment=t.fromScene(i,.03).texture,Pt.environmentIntensity=.42}var Bn,ju,Ql=.9,_o=!1,Xu=new co(new Mt({uniforms:{m:{value:null},split:{value:0},t:gn,fl:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D m;uniform float split,t,fl;varying vec2 u;void main(){vec3 c=texture2D(m,u).rgb;vec2 q=u;if(split>.5)q.y=fract(u.y*2.);vec2 d=q-.5;c*=1.-dot(d,d)*.62;c+=fl*vec3(1.,.95,.88);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
gl_FragColor.rgb=mix(vec3(dot(gl_FragColor.rgb,vec3(.3,.59,.11))),gl_FragColor.rgb,1.10);
#include <colorspace_fragment>
}`})),tn=1,Fn=1,wo=!1;function hc(){tn=innerWidth,Fn=innerHeight;let i=rf.get("view")||me.view;wo=i==="duo"||i!=="single"&&Math.min(tn,Fn)>=560,document.body.classList.toggle("duo",wo);let e=Math.min(devicePixelRatio||1,2)*Ql;et.setPixelRatio(e),et.setSize(tn,Fn,!1);let t=Math.round(tn*e),n=Math.round(Fn*e);Bn?.dispose(),Bn=new xn(t,n,{type:Rn,samples:4}),ju?.dispose(),ju=new ho(new fe(t/2,n/2),.24,.42,2.1),ju.setSize(t/1.5,n/1.5)}var jx=["vex","volt","gold","king","redc","steel"],Qu={},Dw={vex:2.03,volt:1.98,gold:2.04,king:2.26,jack:1.98,titan:2.35,phantom:2.05},oa=new Float32Array(oi),Pi=[],ab=(i,e)=>t=>{let n=t.image,s=yo(1024,1024,c=>c.drawImage(n,0,0,1024,1024)),r=s.getContext("2d"),a=r.getImageData(0,0,1024,1024),o=a.data;for(let c=0;c<o.length;c+=4){let u=o[c],f=o[c+1],d=o[c+2],p=Math.max(u,f,d),m=Math.min(u,f,d),y=(p-m)/(p||1),g=0;if(i==="volt"?d>u*1.35&&y>.25?g=1:u>200&&f>170&&d<120&&(g=2):u>95&&f>u*.62&&d<f*.62&&y>.5&&(g=1),g){let x=p/(g===2?255:i==="volt"?150:225),v=g===2?e[1]:e[0];o[c]=Math.min(255,v[0]*x),o[c+1]=Math.min(255,v[1]*x),o[c+2]=Math.min(255,v[2]*x)}}r.putImageData(a,0,0);let l=new Zi(s);return l.colorSpace=Yt,l.flipY=t.flipY,l.wrapS=t.wrapS,l.wrapT=t.wrapT,l.anisotropy=4,l},Xp=(i,e,t)=>({map:ab("volt",i),hair:e,tone:t}),Kp=(i,e,t)=>({map:ab("gold",i),hair:e,tone:t}),Nw=(()=>{let i=Kp([[214,222,235]],16777215,16049884),e=Xp([[116,40,168],[255,120,220]],5913130,15784136),t=Kp([[226,52,60]],16777215,16777215),n=Xp([[30,142,60],[240,250,240]],14200944,16777215),s=Kp([[70,170,240]],16777215,16771548),r=Xp([[214,96,16],[30,30,34]],2759188,14466212);return[e,i,n,t,r,s,e,i,n].map((a,o)=>a)})(),To=class{constructor(e){this.kind=e,this.root=Au(Qu[e]),this.parts={},this.root.traverse(t=>{t.isMesh&&(t.frustumCulled=!1,t.layers.enable(1),(this.parts[t.name]??=[]).push(t))}),Pt.add(this.root),this.rig=new Nu(this.root),this.cur=new Float32Array(oi),this.from=new Float32Array(oi),this.fade=1,this.mode="idle",this.t=he()*2,this.ph=he()*6,this.shot=null,this.shotT=0,this.lod=-1,this.on=!0,this.setLod(0),Pi.push(this)}setLod(e){if(e!==this.lod){this.lod=e;for(let[t,n]of Object.entries(this.parts)){let s=t.match(/_lod(\d)$/),a=(s?+s[1]:0)===e&&!(this.noBelt&&t.startsWith("belt"));for(let o of n)o.visible=a,o.castShadow=a&&!t.startsWith("hair")}}}dispose(){Pt.remove(this.root),Pi.splice(Pi.indexOf(this),1);for(let e of Object.values(this.parts))for(let t of e){t.geometry.dispose(),t.skeleton.dispose();let n=t.material;for(let s of["map","normalMap","roughnessMap","metalnessMap","aoMap"])n[s]?.dispose();n.dispose()}}belt(e){this.noBelt=!e;let t=this.lod;this.lod=-1,this.setLod(t)}show(e){this.on=e,this.root.visible=e,e||(this.shot=null,this.mode="idle",this.fade=1)}variant(e){for(let[t,n]of Object.entries(this.parts))for(let s of n){let r=t.startsWith("hair");s.material=(e.cache??={})[r?"h":"b"]??=(()=>{let a=s.material.clone();return r?a.color.set(e.hair):(a.map=e.map(s.material.map),a.color.set(e.tone||16777215)),a})()}}blend(){this.from.set(this.cur),this.fade=0}set(e){this.mode!==e&&(this.mode=e,this.shot||this.blend(),Tt[e]&&!Tt[e].loop&&(this.t=0))}play(e,t=1,n=!1){this.shot=Tt[e],this.shotT=0,this.rate=t,this.hold=n,this.blend()}stop(){this.shot&&(this.shot=null,this.blend())}update(e,t=0){if(!this.on)return;this.t+=e,this.fade=Math.min(1,this.fade+e/.11),this.shot&&(this.shotT+=e*this.rate,this.shotT>=this.shot.dur&&!this.hold&&(this.shot=null,this.blend())),this.shot?this.shot.sample(this.shotT,oa):this.mode==="run"?(this.ph+=e*t*2.05,_r(this.ph,oa)):this.mode==="walk"?(this.ph+=e*Math.max(1.2,Math.abs(t))*3,Uu(this.ph,oa,this.guard??1,t<0?-1:1)):Tt[this.mode].sample(this.t,oa);let n=Hi(this.fade);for(let s=0;s<oi;s++)this.cur[s]=this.from[s]+(oa[s]-this.from[s])*n;this.rig.apply(this.cur)}},om=20,Es=12,h={type:"career",who:me.leader,foe:ha[1],boss2:null,phase:"load",challenge:0,choices:0,warnMax:1.05,defeatedBy:"",paused:!1,progress:0,px:0,tx:0,count:3,mult:1,meter:0,bossHP:0,bossMax:0,ringTime:0,clock:0,factionHP:0,ringMax:0,ringStart:0,ringX:0,ringTarget:0,cool:0,warning:0,warningX:0,stun:0,hold:0,entrance:0,slam:0,nextSlam:0,nextJab:0,finT:0,won:!1,finishTime:0,defeated:0,slow:1,shake:0,flash:0,combo:0,lunger:0,credits:0},sr,Gi,hi,Mo,Re=[],ef=[],$p=[],da=[],Zn,H,As,ns=[],nr=[],Rs=[],Gt;var Fw=i=>{if(i===0)return[0,0];let e=Math.ceil((Math.sqrt(8*i+1)-1)/2-1e-4),t=0,n=1,s=i-1;for(;s>=n+1;)s-=n+1,n++;return[(s-n/2)*1.18,n*1.22]},lt=(i,e="")=>{let t=ae("toast");t.textContent=i,t.className=e,t.offsetWidth,t.classList.add("pop")},Vi=()=>{try{Ao?.activateAudio()}catch{}Sn.mute(me.mute),Sn.start(()=>tc["voice.mp3"]?nb("voice.mp3"):fetch("assets/voice.mp3").then(i=>i.arrayBuffer())),Sn.resume(),h.phase==="menu"&&Sn.theme(pn().kind,.3)},Ct=i=>Sn.fx(i),At=(i,e)=>Sn.say(i,e),uc=i=>{if(i>=.3)try{Ao?.haptic()}catch{}},tr=700,ln={p:new Float32Array(tr*3),v:new Float32Array(tr*3),c:new Float32Array(tr*3),l:new Float32Array(tr),s:new Float32Array(tr),i:0,g:new Float32Array(tr)},Io=new Zt;Io.setAttribute("position",new Xt(ln.p,3));Io.setAttribute("col",new Xt(ln.c,3));Io.setAttribute("l",new Xt(ln.l,1));Io.setAttribute("s",new Xt(ln.s,1));var lm=new Us(Io,new Mt({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{h:{value:800}},vertexShader:"attribute vec3 col;attribute float l,s;uniform float h;varying vec3 c;varying float a;void main(){c=col;a=clamp(l*2.5,0.,1.);vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=l>0.?min(h*.2,s*h/-v.z):0.;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(c*a*(exp(-d*d*5.)),1.);}"}));lm.frustumCulled=!1;Pt.add(lm);function Dn(i,e,t,n,s=5,r=[3,2.1,1.1],a=.05,o=.55,l=9){for(let c=0;c<n;c++){let u=ln.i++%tr,f=he()*6.283,d=he()*2-.6,p=s*(.3+he()*.7);ln.p.set([i,e,t],u*3),ln.v.set([Math.cos(f)*p*.8,d*p*.8+s*.25,Math.sin(f)*p*.8],u*3),ln.c.set(r,u*3),ln.l[u]=o*(.5+he()*.6),ln.s[u]=a*(.5+he()),ln.g[u]=l}}function Uw(){for(let i=0;i<5;i++){let e=ln.i++%tr;ln.p.set([(he()-.5)*9,7+he()*2,(he()-.5)*9],e*3),ln.v.set([(he()-.5)*2,-1.2-he(),(he()-.5)*2],e*3),ln.c.set([[1.6,1.1,.2],[1.5,.15,.25],[1.2,1.3,1.5],[.2,.9,1.6]][i%4],e*3),ln.l[e]=4.5,ln.s[e]=.075,ln.g[e]=.15}}function zw(i){for(let e=0;e<tr;e++)if(!(ln.l[e]<=0)){ln.l[e]-=i;for(let t=0;t<3;t++)ln.p[e*3+t]+=ln.v[e*3+t]*i;ln.v[e*3+1]-=ln.g[e]*i}for(let e of["position","col","l","s"])Io.attributes[e].needsUpdate=!0;Ri.k+=i*2.2,Ri.visible=Ri.k<1,Ri.visible&&(Ri.scale.setScalar(.4+Ri.k*3.4),Ri.material.uniforms.k.value=Ri.k)}var Ri=new vt(new dt(2,2).rotateX(-Gn/2),new Mt({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{k:{value:0},c:{value:new Se(2.4,1.7,1)}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;uniform vec3 c;varying vec2 u;void main(){float d=length(u);gl_FragColor=vec4(c*exp(-pow((d-.85)*9.,2.))*(1.-k),1.);}"}));Ri.k=1;Pt.add(Ri);function ua(i,e,t,n=[2.4,1.7,1]){Ri.position.set(i,e+.03,t),Ri.k=0,Ri.material.uniforms.c.value.setRGB(...n)}var ec=new cs(new dt(1.7,1.7).rotateX(-Gn/2),new Mt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float d=dot(u,u);gl_FragColor=vec4(0.,0.,.01,.62*exp(-d*4.2)*smoothstep(1.,.6,d));}"}),48);ec.frustumCulled=!1;Pt.add(ec);var So=new vt(new dt(3,3).rotateX(-Gn/2),new Mt({transparent:!0,depthWrite:!1,blending:Mn,polygonOffset:!0,polygonOffsetFactor:-3,uniforms:{t:gn,k:{value:0},c:{value:new Se(2.2,.18,.14)}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,k;uniform vec3 c;varying vec2 u;void main(){float d=length(u);float a=atan(u.y,u.x);float r=exp(-pow((d-.88)*22.,2.))*1.8+exp(-pow((d-k)*20.,2.))*1.4+smoothstep(.9,.3,d)*.22+step(.94,sin(a*24.+t*5.))*step(.70,d)*step(d,.82)*1.1;gl_FragColor=vec4(c*r*(.75+.25*sin(t*24.)),1.);}"}));So.visible=!1;Pt.add(So);function bn(i=.5){h.shake=Math.max(h.shake,i),Ct(i>.8?"big":"hit"),uc(i)}var ob=yo(1024,576,()=>{}),af=new Zi(ob);af.colorSpace=Yt;af.anisotropy=8;var Yu={},Ro={},tf=!1;function Yx(i,e,t,n,s){tf=!0;let r=Pi.map(f=>f.on),a=[],o=Ow(i);a.push(o.root.position.clone(),o.root.rotation.y),o.setLod(0);for(let f of Pi)f.root.visible=f===o;o.root.position.set(0,300,0),o.root.rotation.y=s.yaw||0,o.shot=null,o.fade=1,o.from.fill(0),Tt[e].sample(s.t||0,o.cur),o.rig.apply(o.cur);let l=Pt.fog;Pt.fog=null,et.setPixelRatio(1),et.setSize(t,n,!1),et.setRenderTarget(null),et.setClearColor(0,0),et.setViewport(0,0,t,n),et.setScissorTest(!1),et.clear();let c=new hn(24,t/n,.1,30);c.position.set(s.x||0,300+s.y,s.z),c.lookAt(s.lx||0,300+s.ly,0),Lt.position.set(2.4,305,4),Lt.target.position.set(0,301,0),Lt.target.updateMatrixWorld(),Lt.intensity=300,et.render(Pt,c);let u=yo(t,n,f=>f.drawImage(et.domElement,0,0));return Pt.fog=l,o.root.position.copy(a[0]),o.root.rotation.y=a[1],Pi.forEach((f,d)=>f.root.visible=r[d]),u}function kw(i){let e=Dw[i],t=Cr.some(n=>n.kind===i);Yu[i]??=Yx(i,t?"flex":"bossIdle",640,660,{x:t?.35:-.3,y:e*.785,z:e*2.12,ly:e*.705}),Ro[i]??=Yx(i,"bossIdle",160,160,{x:.12,y:e*.893,z:e*.9,ly:e*.893}).toDataURL()}function Qp(...i){let e=Gt.crowdMat.visible;Gt.crowdMat.visible=!1,i.forEach(kw),Gt.crowdMat.visible=e,tf&&(tf=!1,hc())}var Ow=i=>H?.kind===i?H:h.boss2?.kind===i?h.boss2:i==="king"?Zn:ef.find(e=>e.kind===i);function lb(i="versus",e="",t=""){let n=ob.getContext("2d"),s=1024,r=576,a=n.createLinearGradient(0,0,s,r);a.addColorStop(0,"#2b0410"),a.addColorStop(.5,"#0a0b14"),a.addColorStop(1,"#33230a"),n.globalAlpha=1,n.fillStyle=a,n.fillRect(0,0,s,r),n.save(),n.translate(s/2,r/2);for(let c=0;c<40;c++)n.rotate(Gn/20),n.fillStyle=c%2?"rgba(255,60,80,.10)":"rgba(255,200,90,.08)",n.beginPath(),n.moveTo(0,0),n.lineTo(900,-34),n.lineTo(900,34),n.fill();n.restore();let o=pn(),l=h.foe;if(i==="versus"){n.drawImage(Yu[o.kind],-70,20,540,560),n.drawImage(Yu[l.kind],540,-6,580,600);let c=n.createLinearGradient(0,r*.55,0,r);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,.88)"),n.fillStyle=c,n.fillRect(0,0,s,r),Vt(n,"VS",s/2,r*.46,190,{fill:Oi}),Vt(n,o.name.toUpperCase(),s*.25,r*.86,78,{fill:Zl,max:430}),Vt(n,l.name.toUpperCase(),s*.75,r*.86,78,{fill:Oi,max:450}),Vt(n,ir()?"WORLD CHAMPIONSHIP":sb(h.challenge),s/2,50,58)}else{let c=Yu[i==="win"?o.kind:l.kind];n.drawImage(c,s*.42,-20,620,640),Vt(n,e,s*.3,r*.4,150,{fill:i==="win"?Oi:Zl,max:540}),Vt(n,t,s*.3,r*.66,78,{max:540})}af.needsUpdate=!0}var em,ic=[];function cb(){for(let i of ns)Pt.remove(i.root),i.l.userData.dispose(),i.r.userData.dispose();for(let i of Rs)Pt.remove(i.root),Wx(i),i.actor?.show(!1);for(let i of ic)i.visible=!1;ns=[],nr=[],Rs=[]}function Bw(){cb(),{gates:ns,waves:nr,hazards:Rs}=Ox(h.challenge);for(let i of ns)i.root=new rn,i.l=Gp(i.left.type,...qp(i.left),em),i.r=Gp(i.right.type,...qp(i.right),em),i.l.position.x=-2.12,i.r.position.x=2.12,i.root.add(i.l,i.r),i.root.position.z=Ot-i.z,Pt.add(i.root);for(let i of Rs)Pt.add(Vx(i));for(;ic.length<2;){let i=Kx();ic.push(i),Pt.add(i)}for(let i of da)i.show(!1)}var Gw=.68,hb=.42,Hw=1.1,Vw=1.25,Jx=null,nf;async function ub(i){let e=tc[i+".glb"]?await nf.parseAsync(nb(i+".glb"),""):await nf.loadAsync("assets/"+i+".glb"),t=Math.min(8,et.capabilities.getMaxAnisotropy());return e.scene.traverse(n=>{if(n.isMesh){n.receiveShadow=!0;let s=n.material;if(s.name==="hair")s.alphaToCoverage=!0,s.envMapIntensity=.6;else{s.envMapIntensity=1;for(let r of["map","normalMap","roughnessMap"])s[r]&&(s[r].anisotropy=t);s.normalScale?.set(1.15,1.15)}}}),e.scene}var Ww=async i=>{if(H.kind===i)return;let e=H;if(i==="king")H=Zn;else{let t=await ub(i);Qu[i]=t,H=new To(i),delete Qu[i]}H.show(!1),e.show(!1),e!==Zn&&e.dispose()};function fb(){h.boss2&&(H===Zn&&([H,h.boss2]=[h.boss2,H]),h.boss2.show(!1),h.boss2=null)}function of(){return Jx??=(async()=>{fb();let i=fa();await Ww(i.foe.kind),Qp(Cr[me.leader].kind,i.foe.kind),i.foe2&&Qp(i.foe2.kind)})().finally(()=>Jx=null)}var jp=!1;async function cm(i="career"){if(jp)return;jp=!0;let e=h.phase==="finish"&&!h.won&&i===h.type;h.type=i,h.who=me.leader,document.body.classList.add("busy"),Sn.prepare(Cr[h.who].kind);try{do await of();while(H.kind!==fa().foe.kind);qw(e)}finally{jp=!1,document.body.classList.remove("busy")}}function db(){let i=fa(),e=h.challenge=i.c;h.foe=i.foe,h.who=me.leader;let t=am(e),n=i.foe,s=pn(),r=ir();Re=[0,1,2].map(a=>ef[(me.leader+a)%3]).concat($p),Gt.setVenue(t),Gt.setMatch({hero:s.name.toUpperCase(),boss:n.name.toUpperCase(),title:r}),ae("bossname").textContent=n.name.toUpperCase(),ae("match").innerHTML=Eo()?oc[h.type].name.replace(" ","<br>"):r?"TITLE<br>MATCH":`MATCH<br>${e+1} / ${Rr}`,ae("pk").src=Ro[n.kind],ae("pv").src=Ro[s.kind],lb()}function qw(i){db();let e=fa();for(let t of Re)t.show(!1);document.body.classList.remove("cine");for(let t of Re)t.e0=null,t.toss=null,t.away=t.up=t.out=!1,t.root.scale.setScalar(1);for(let t of da)t.ko=!1,t.show(!1);ar=!0,Object.assign(h,{paused:!1,progress:0,px:0,tx:0,count:la()?h.type==="tag"?2:1:3+me.recruits,mult:la()?2:1,meter:0,choices:0,bossMax:0,bossHP:0,factionHP:0,ringMax:0,earned:0,settled:!1,crowned:!1,koByFin:!1,roared:!1,wound:!1,jabAt:0,ringTime:0,cool:0,warning:0,stun:0,hold:0,entrance:0,slam:0,finT:0,move:null,won:!1,finishTime:0,defeated:0,slow:1,slowT:0,shake:0,flash:0,combo:0,ringX:0,ringTarget:0,pin:null,speed:0,sq:0,clean:0,kicked:!1,bossDown:0,groggy:!1,grab:0,atkN:0,warnKind:"slam",spent:!1,jumped:!1,mark:!1,wind:0,winded:!1,dark:0,chant:4,foes:[],queue:0,royal:!1,sent:0,outs:0,benchHP:0,bench2HP:0,bench2Max:0,tagCool:0,nextTag:15,hot:0,tagged:!1,thrown:!1,chairFly:null}),h.bossMax=h.bossHP=Math.round((1080+h.challenge*150+(ir()?350:0))*({tag:.75,cage:.95,royal:.85}[h.type]||1)),Bw(),H.ghost=!1,H.show(!0),H.stop(),H.belt(!0),H.mode="bossIdle",H.root.position.set(0,De,-1.6),H.root.rotation.set(0,0,0),As.visible=hi.visible=!1,Gi.root.visible=!1,e.foe2&&(h.boss2=Zn,Zn.belt(!0),Zn.show(!0),Zn.stop(),Zn.root.position.set(2.7,De,-3.86),Zn.root.rotation.set(0,0,0),Zn.mode="apron",h.bench2HP=h.bench2Max=h.bossMax),Re.forEach((t,n)=>{t.stop(),t.show(n<Math.min(h.count,Es)),t.at=null,t.down=0,t.atk=null,t.mode="run",t.root.rotation.set(0,Gn,0)}),kn.value=.35,ae("menu").hidden=ae("panel").hidden=ae("paused").hidden=!0,ae("result").hidden=!0,i?pb():Xw()}function Xw(){h.phase="walkout",document.body.dataset.phase="walkout",ae("hud").hidden=!0,ae("hint").hidden=!0;for(let i of ns)i.root.visible=!1;for(let i of Rs)i.root.visible=!1;h.walk={i:-1,t:0,cast:[]},lf()}function lf(){let i=h.walk;for(let r of i.cast)r.show(!1),r.stop(),r.guard=void 0;if(hi.visible=!1,i.i++,i.t=0,i.pyro=0,ar=!0,i.i>1)return pb();let e=i.i===1,t=e?pn().kind:H.kind;i.kind=t,i.ours=e,i.cast=e?Re.slice(0,h.type==="tag"?2:h.type==="cage"?1:3):[H,...h.boss2?[h.boss2]:[]],i.cast.forEach((r,a)=>{r.show(!0),r.stop(),r.mode="walk",r.guard=0,r.root.position.set(a?a%2?1.25:-1.25:0,0,$s+.9+(a?1:0)),!e&&i.cast.length>1&&r.root.position.set(a?.95:-.95,0,$s+1),e&&i.cast.length===2&&r.root.position.set(a?.95:-.95,0,$s+1),r.root.rotation.set(0,Gn,0)});let n=(e?Cr:ha).filter(r=>i.cast.some(a=>a.kind===r.kind)&&(i.cast.length===2||r.kind===t)).map(r=>r.name.toUpperCase());sr.set(t,n.join(" & "),i.cast.length===2?"TAG TEAM":void 0),ae("card").hidden=!1,ae("cname").textContent=n.join(" & "),ae("cname").className=e?"m r":"m g",ae("csub").textContent=i.cast.length===2?"Tag team partners":qu[t].sub.toLowerCase().replace(/^./,r=>r.toUpperCase()),Sn.theme(t,.62);let s=.5;s+=At("i_"+t,{delay:s}),At(t,{delay:s+.05}),e?(At("c_yeah",{gain:.5,delay:1.1}),At("c_"+t,{gain:.45,delay:3.6})):At("c_boo",{gain:.35,delay:1.6}),kn.value=e?.85:.55}function Zx(i){let e=sr.hue,t=[e.r*3+.7,e.g*3+.6,e.b*3+.5];for(let n of[-1,1])for(let s=0;s<(i?3:1);s++)Dn(n*(2.6+s*1.5),.2,$s-1.4,i?60:36,i?11:8,t,.075,1,7);Ct("pyro"),h.shake=Math.max(h.shake,.5),uc(.5),h.flash=.1}function Kw(i){let e=h.walk,t=e.t+=i,n=$s-5.2;h.dark=t<.5?1:Math.max(0,1-(t-.5)/.5)*.8+.22,sr.step(gn.value,Hi((t-.35)/.4)),e.pyro===0&&t>.75&&(e.pyro=1,Zx(!0)),e.cast.forEach((s,r)=>{let a=s.root.position,o=t>.8&&a.z>n+(r&&e.cast.length>2?1.5:0);o?(a.z-=i*1.95,s.set("walk")):t<=.8?s.set("idle"):s.posed||(s.set(s.kind===e.kind||e.cast.length===2?qu[s.kind].pose:r%2?"victory":"flex"),e.pyro===1&&(e.pyro=2,Zx(!1),kn.value=1,At(e.ours?"c_yeah":"c_ooh",{gain:.45}))),s.update(i,o?1.95:0)}),H.on&&H.kind==="jack"&&_m(H),t>5.6&&lf()}function pb(){ae("card").hidden=!0,h.walk=null,h.dark=0,sr.step(gn.value,.35),Lt.color.set(16773599),lc.color.set(4892415),cc.color.set(16726610);for(let i of ns)i.root.visible=!0;H.show(!0),H.stop(),H.guard=void 0,H.mode="bossIdle",H.root.position.set(0,De,h.type==="royal"?-3.86:-1.6),H.root.rotation.set(0,0,0),h.boss2&&(Zn.show(!0),Zn.root.position.set(2.7,De,-3.86),Zn.root.rotation.set(0,0,0),Zn.set("apron")),Re.forEach((i,e)=>{i.stop(),i.guard=void 0,i.show(e<Math.min(h.count,Es)),i.at=null,i.mode="run",i.root.rotation.set(0,Gn,0)}),ar=!0,ae("hud").hidden=!1,kn.value=.4,Sn.theme(pn().kind,.42),la()?(h.progress=bo,Re.forEach((i,e)=>i.at=[e?.9:0,9.5+e]),mb()):(h.phase="ramp",document.body.dataset.phase="ramp",ae("hint").hidden=!1,lt(sb(h.challenge),"gold"),Ct("bell"))}function mb(){h.phase="entrance",h.entrance=0,Re.forEach((e,t)=>{t>=h.count?(e.stop(),e.show(!1)):e.shot&&e.stop()}),document.body.dataset.phase="entrance",lt(Eo()?oc[h.type].name:"ENTER THE RING","red"),Ct("bell"),kn.value=.7;let i=ir()?"title":Eo()?h.type:"";i&&At(i,{delay:.35}),h.type==="cage"&&(Gi.root.visible=!0)}var sc=(i,e)=>e!==i.flip?i.left:i.right;function jw(i){i.done=!0,h.choices++,ae("hint").hidden=!0;let e=h.px<0,t=sc(i,e),n=t===i.left;i.pick=n?i.l:i.r,i.other=n?i.r:i.l;let s=e?-2.12:2.12,r=Bx(t);if(t.type==="recruit"){let a=h.count;h.count=Math.min(om,h.count+t.v);for(let o=a;o<Math.min(h.count,Es);o++){let l=Re[o];l.show(!0),l.mode="run",l.at=[s+(he()-.5)*1.5,Ot-i.z+.4+he()]}lt(h.count>a?"+"+(h.count-a)+" RECRUITS":"FACTION FULL","cyan"),Co("squad")}else if(t.type==="lose"){let a=gb(t.v);lt(a?"TRAP! \u2212"+a:"TRAP!","red")}else h.mult=ze(h.mult*t.v,.5,4),lt((r?"":"TRAP! ")+h.mult.toFixed(1)+"X POWER",r?"gold":"red"),Co("power");Dn(s,1.3,Ot-i.z,60,6,r?t.type==="recruit"?[.4,2.2,3.4]:[3.2,1.9,.4]:[3.6,.4,.3],.06,.7,3),h.flash=.1,r?h.meter=ze(h.meter+8,0,100):bn(.6),Ct(r?"gate":"warn"),uc(.3)}function gb(i){let e=Math.min(i,h.count-1);return h.count-=e,e&&Co("squad"),e}function Yw(i){if(i.done=!0,ae("hint").hidden=!0,vo(i,h.px,gn.value)&&!(i.kind==="spear"&&!i.actor)){h.clean=0;let e=gb(1+(h.count>=8)+(h.count>=14)+Math.floor(h.challenge/4));Xx(i,h.px),h.hold=Math.max(h.hold,.28),bn(1),Ct(i.kind==="fire"?"pyro":i.kind==="spear"?"slap":"cage"),Dn(h.px,1.1,Ot-i.z+.3,50,6,i.kind==="fire"?[3.4,1.2,.2]:[2.6,2.4,2.2]),Re[0].play("hit",1.2),lt(e?"OUCH! \u2212"+e:"OUCH!","red")}else if(h.meter=ze(h.meter+6,0,100),Ct("whoosh"),++h.clean%4===0){let e=h.count;h.count=Math.min(om,h.count+2);for(let t=e;t<Math.min(h.count,Es);t++){let n=Re[t];n.show(!0),n.mode="run",n.at=[h.px+(he()-.5)*2,Ot-h.progress+3]}lt(h.count>e?"CLEAN RUN! +"+(h.count-e):"CLEAN RUN!","gold"),Co("squad")}}function Jw(i){for(let t of Rs){let n=t.z-h.progress;if(qx(t,n,gn.value,i),h.challenge<2&&!t.said&&!t.done&&n<17&&(t.said=!0,lt(kx[t.kind],"red")),t.kind!=="spear")continue;if(!t.actor&&!t.done&&n<24){let a=da.find(o=>!o.on);a&&(a.show(!0),a.stop(),a.ko=!1,a.mode="run",t.actor=a,t.x=t.lane*Qs)}let s=t.actor;if(!s||t.gone)continue;if(n<-6){t.gone=!0,s.show(!1);continue}!t.done&&n>7?t.x+=ze(h.px-t.x,-i*4.2,i*4.2):t.set||(t.set=!0,Ct("warn")),s.root.scale.setScalar(ze((24.4-n)/1.2,.05,1)),s.root.position.set(t.x,0,Ot-t.z-n*.62),s.root.rotation.y=0,s.set("run"),s.update(i,8.5);let r=t.root.children[0];r&&(r.position.x=t.x,r.visible=t.set&&!t.done)}let e=Rs.some(t=>{let n=t.z-h.progress;return n>-1.4&&n<4.5});h.sq+=((e?1:0)-h.sq)*Math.min(1,i*9)}var Zw=()=>h.count*h.mult*(1+me.power*.1)*pn().power,xb=i=>Math.max(0,Math.ceil((i.n-Zw()*Gw)*(.55+h.challenge*.02))),bb=()=>{let i=nr.find(e=>!e.done);return i&&h.speed>0&&(i.z-1.5-h.progress)/h.speed<1.5?i:null},yb=i=>(i.z-1.5-h.progress)/h.speed;function $w(){let i=bb();return!i||i.charge||h.hold>0?!1:(i.charge=yb(i)<hb?1:-1,i.charge>0?(lt("PERFECT CHARGE!","cyan"),Ct("counter"),h.meter=ze(h.meter+12,0,100),h.shake=Math.max(h.shake,.5)):(lt("TOO EARLY!","red"),Ct("whoosh")),Co("act"),uc(.4),i.charge>0)}function Qw(i){i.done=!0,i.t=0,h.hold=.95;let e=xb(i);i.charge>0&&(e=Math.floor(e*.3)),i.slam&&(e=0),e=Math.min(e,Math.ceil(h.count*.5),i.i<2?h.count-1:h.count),h.count=Math.max(0,h.count-e),h.meter=ze(h.meter+12,0,100),h.defeated+=i.n;let t=["clothesline","dropkick","uppercut","cross"];Re.filter(n=>n.on).slice(0,5).forEach((n,s)=>{n.play(t[(s+i.i)%4],s===0?1.05:.95+he()*.2)}),i.loss=e}function cf(i,e){if(!["ramp","ring"].includes(h.phase))return;h.won=i;let t=ir(),n=Eo();h.repeat=me.champion,h.earned=n?i?ib(h.type):15:i?85+h.challenge*12+(t?220:0):12+h.defeated*2,me.credits+=h.earned,i&&(n?me[h.type]++:t?(me.champion=!0,me.wins=Rr):me.wins=Math.min(xi,me.wins+1)),nc(),ae("hint").hidden=!0,h.phase="finish",h.finishTime=0,h.warning=0,h.pin=null,h.royal=!1,h.bossDown=0,H.ghost=!1,df(),document.body.classList.remove("cine"),document.body.dataset.phase="finish",kn.value=1;for(let s of Re)s.atk=null;if(i)h.finishTime=e?2:2.75,Ct("bell");else{lt(h.count<=0?"FACTION WIPED OUT":"YOU LOSE");for(let s of Re)s.on&&!s.toss&&s.play("knockdown",1,!0);for(let s of h.foes)s.a.set("victory");At("c_boo",{gain:.6}),Sn.theme(H.kind,.5),(h.type!=="royal"||H.root.position.z>-3)&&H.set("victory")}}function fc(){if(h.phase!=="ring"||h.paused||h.cool>0||h.finT||h.pin||h.bossDown>0&&!h.royal)return!1;Vi(),h.cool=.42/pn().agility;let i=["jab","cross","uppercut","dropkick","clothesline"][(h.combo+1)%5];if(h.royal){let e=pf(0);return!e||Math.abs(e.a.root.position.x-Re[0].root.position.x)>2.4?!1:(h.combo++,rc(Re[0],i,!0,e,1.15),!0)}return H.ghost?!1:Math.abs(h.ringX-H.root.position.x)>2.9?(lt("MOVE CLOSER"),!1):(h.combo++,rc(Re[h.lunger=0],i,!0),!0)}var rr=i=>Math.atan2(Math.sin(i),Math.cos(i)),hm=()=>(4.4+(la()?9:h.count)*.55)*h.mult*(1+me.power*.1)*pn().power,um=.42,vb=.35;function hf(i=h.warnKind){let e=h.ringX,t=h.warningX;return i==="chair"?e*Math.sign(t)>-.35:i==="quake"?Math.abs(e)<2.15:Math.abs(e-t)<1.3}var fm=()=>h.bossDown>0&&!h.groggy&&!h.kicked&&h.bossHP<=h.bossMax*vb;function dm(){if(h.phase==="ramp"){let i=bb(),e=!!i&&!i.charge;return["CHARGE",e,e&&yb(i)<hb]}return h.pin?["HOLD!",!0,!0]:h.royal?Ab()?["THROW OUT",!0,!0]:["SHOVE",h.grab<=0,!1]:h.groggy?["THROW OUT",!0,!0]:h.bossDown>0?fm()?["PIN!",!0,!0]:["GRAPPLE",!1,!1]:h.warning>0?H.ghost?["WAIT...",!1,!1]:[h.warnKind==="quake"?"JUMP":"COUNTER",!h.spent,!h.spent&&h.warning<um&&hf()]:["GRAPPLE",h.grab<=0&&h.slam<=0&&!(h.wind>0),!1]}function pm(){if(h.phase==="ramp"&&!h.paused)return $w();if(h.phase!=="ring"||h.paused||h.finT)return!1;if(h.pin)return h.pin.hold=Math.min(1,h.pin.hold+.14),Co("act"),uc(.3),!0;if(h.royal){let i=Ab();if(i)return wm(i,Re[0]),!0;if(h.grab>0)return!1;let e=pf(0);return e?(h.grab=2.6,Re[0].atk=null,rc(Re[0],"clothesline",!0,e,2.6),!0):!1}return h.groggy?(h.groggy=!1,h.bossDown=0,_b("over")):h.bossDown>0?fm()?rT():!1:h.warning>0?eT():tT()}function eT(){if(H.ghost||h.spent)return!1;if(h.warning>um)return h.spent=!0,lt("TOO SOON"),!1;if(!hf())return!1;let i=Re[0],e=H.root.position;if(h.warnKind==="quake")return h.jumped=!0,h.spent=!0,i.atk=null,i.play("hop",.95),Ct("whoosh"),!0;let t=h.warnKind==="chair";h.warning=0,h.wound=!1,h.spent=!0,h.slam=0,i.atk=null,i.down=0;let n=e.x-i.root.position.x,s=e.z-i.root.position.z,r=Math.hypot(n,s)||1,a=1.25;r>a&&(i.root.position.x+=n*(1-a/r),i.root.position.z+=s*(1-a/r)),i.root.rotation.y=Math.atan2(n,s),i.play("counter",1.15),Ct("counter"),t&&(Ct("chair"),xT(n/r,s/r)),At("reversal",{delay:.12}),At("c_ooh",{gain:.6}),lt("COUNTER!","cyan"),h.slowT=.45,h.camHold=!0,h.side=Math.abs(n)>.15?Math.sign(n):i.root.position.x>0?-1:1,h.flash=.12,h.meter=ze(h.meter+22,0,100),bn(1),Dn(e.x-n/r*.3,De+1.7,e.z-s/r*.3,60,8,[.5,2.4,3.2]);let o=hm()*2.4;return h.bossHP=Math.max(0,h.bossHP-o),H.play("knockdown",1,!0),h.nextSlam=h.ringTime+3.6,h.nextJab=h.ringTime+3,h.bossHP<=0?gm():mm(1.9),!0}function tT(){return h.grab>0||h.wind>0||h.slam>0||H.ghost||h.tagging>0?!1:Math.abs(h.ringX-H.root.position.x)>2.4?(lt("MOVE CLOSER"),!1):_b(h.type==="cage"?"cage":pn().kind)}function _b(i){let e=Np[i],t=Re[0],n=t.root.position,s=H.root.position;h.move=e,h.finT=1e-4,h.finHit=!1,h.grab=6.5,h.jabAt=0,h.warning=0,h.wound=!1,t.atk=null,t.down=0,t.stop(),H.stop();for(let r of Re)r.atk=null;return h.from={a:n.clone(),b:s.clone(),ya:t.root.rotation.y,yb:H.root.rotation.y},ci.side=Math.abs(s.x)>.4?Math.sign(s.x):he()>.5?1:-1,ci.wall=ci.side*Ei,ci.x=ze(s.x,-1.7,1.7),ci.z=ze(s.z+1.2,.35,1.5),h.side=i==="cage"||i==="over"?-ci.side:ci.x>0?-1:1,h.camHold=!0,Ct("slap"),!0}function nT(i,e){let t=i===Np.cage;if(h.shake=1,t&&(Ct("cage"),Gi.shake=1.4,Gt.ropes.value=1.4),i.over){bn(1),lt("OVER THE TOP!","gold"),At("c_yeah",{gain:.8});return}bn(1),ua(e.x,De,e.z),Dn(e.x,De+(t?1.3:.2),e.z,60,7),t||Gt.dent.value.set(e.x,e.z,.24,.2),lt(i.name,"gold"),At("c_ooh",{gain:.5}),h.meter=ze(h.meter+14,0,100),h.bossHP=Math.max(0,h.bossHP-hm()*(t?4.2:3.2)*(h.hot>0?1.5:1))}function iT(i,e){let t=H.root.position,n={};if(h.finT=0,h.move=null,i.att(i.dur,e.cur,ci),e.cur[ot.pyaw]-=i.spin||0,e.mode="idle",e.shot=null,e.blend(),i.over){H.play("down",1,!0),H.fade=1,h.outs++,cf(!0,!0);return}i.vic(i.dur,H.cur,n,ci),H.cur[ot.ppitch]=rr(H.cur[ot.ppitch]),H.root.rotation.y=rr(H.root.rotation.y+H.cur[ot.pyaw]),H.cur[ot.pyaw]=0,H.cur[ot.py]=.115,t.y=De,t.x=ze(t.x,-2.7,2.7),t.z=ze(t.z,-2.6,2.6),H.play("down",1,!0),h.ringX=ze(e.root.position.x,-2.7,2.7),h.nextSlam=Math.max(h.nextSlam,h.ringTime+2.6),h.nextJab=h.ringTime+2.4,mm(1.5)}function mm(i){if(h.kicked=!1,h.warning=0,h.wound=!1,h.jabAt=0,h.jumped=!1,h.bossHP<=0)return gm();h.bossDown=i,fm()&&lt("PIN HIM?","cyan")}function gm(){h.kicked=!1,h.warning=0,h.wound=!1,h.jabAt=0,h.slam=0,df(),h.bossHP=0,bn(1);let i=H.root.position;h.type==="royal"?(h.groggy=!0,h.bossDown=6,H.stop(),H.set("stagger"),lt("THROW HIM OUT!","gold")):(h.bossDown=5,H.shot!==Tt.down&&H.shot!==Tt.knockdown&&H.play("knockdown",1,!0),ua(i.x,De,i.z),lt("PIN HIM!","gold")),At("c_yeah",{gain:.5})}function sT(){h.bossDown=0,h.kicked=!1,h.groggy=!1,h.stun=1,h.bossHP<=0&&(h.bossHP=Math.round(h.bossMax*.14),lt("HE'S UP!","red"));let i=H.root.position;h.type!=="royal"&&H.play("getup",.95),h.nextSlam=Math.max(Math.min(h.nextSlam,h.ringTime+1.5),h.ringTime+1.2),h.nextJab=Math.max(h.nextJab,h.ringTime+1.1)}var Ku=[.78,-.95],Yp=[.62,1.34,2.06];function rT(){let i=Re[0],e=h.bossHP/h.bossMax/vb,t=H.kind==="king"&&h.type==="career"&&!h.winded;i.atk=null,i.down=0,i.stop(),h.pin={t:0,hold:1,drain:e>0?.3+e*1:0,saved:t},h.bossDown=9,H.shot!==Tt.down&&H.play("down",1,!0);for(let n of Re)n!==i&&(n.atk=null);return!0}function aT(i){let e=h.pin,t=Re[0],n=H.root.position,s=H.root.rotation.y,r=Math.cos(s),a=Math.sin(s),o=e.t,l=t.root.position,c=1-Math.exp(-i*11);e.t+=i,l.x+=(n.x+r*Ku[0]+a*Ku[1]-l.x)*c,l.z+=(n.z-a*Ku[0]+r*Ku[1]-l.z)*c,l.y=De,t.root.rotation.y+=rr(s-Gn/2-t.root.rotation.y)*c,t.set(e.t<.16?"walk":"pin"),t.update(i,2),o>.3&&(e.hold=Math.max(0,e.hold-e.drain*i)),kn.value=Math.min(1,.6+e.t*.2),Yp.forEach((f,d)=>{o<f&&e.t>=f&&!(d===2&&e.saved)&&(lt(["1","2","3!"][d],"count"),At(["one","two","three"][d],{gain:.9}),At(["c_one","c_two","c_three"][d],{gain:.8}),bn(.5),Gt.dent.value.set(n.x+.8,n.z+.3,.06,.05))});let u=Re[0].on;if(t.on=!1,ff(i),t.on=u,e.t>=Yp[2]&&!e.saved)return h.koByFin=!0,cf(!0);(e.hold<=0||e.saved&&e.t>=Yp[2]-.12)&&oT()}function oT(){let i=Re[0],e=h.pin.saved;h.pin=null,h.kicked=!0,H.play("kickout",1),H.hold=!0,i.stop(),i.play("thrownOff",1),i.root.position.x=ze(i.root.position.x,-2.7,2.7),h.ringX=h.ringTarget=i.root.position.x,lt("KICK OUT!","red"),bn(.7),At("c_ooh",{gain:.8}),h.bossDown=.55,e&&(h.bossHP=Math.max(h.bossHP,1))}function xm(){if(h.type!=="tag"||h.phase!=="ring"||h.paused||h.finT||h.pin||h.tagCool>0||h.benchHP<=0||Re[0].down>0)return!1;let i=h.factionHP<h.ringMax*.4;return Mb(),h.meter=ze(h.meter+8,0,100),i?(h.hot=5,lt("HOT TAG!","gold"),At("c_yeah",{gain:.7})):lt("TAG!","cyan"),At("tagin"),!0}function Mb(){[Re[0],Re[1]]=[Re[1],Re[0]],[h.factionHP,h.benchHP]=[h.benchHP,h.factionHP],h.who=Cr.findIndex(t=>t.kind===Re[0].kind),ae("pv").src=Ro[pn().kind];let[i,e]=Re;i.atk=e.atk=null,i.down=e.down=0,i.stop(),e.stop(),i.play("hop",1.1),Ct("slap"),h.tagCool=2.5,h.ringX=ze(i.root.position.x,-2.7,2.7)}function lT(){[H,h.boss2]=[h.boss2,H],[h.bossHP,h.bench2HP]=[h.bench2HP,h.bossHP],[h.bossMax,h.bench2Max]=[h.bench2Max,h.bossMax],h.tagged=!0,h.tagging=.9,h.nextTag=h.ringTime+17,h.boss2.stop(),H.stop(),H.play("hop",1),Ct("slap"),h.foe=ha.find(i=>i.kind===H.kind),ae("bossname").textContent=h.foe.name.toUpperCase(),ae("pk").src=Ro[H.kind],lt(h.foe.name.toUpperCase()+" IN!","red"),h.nextSlam=h.ringTime+2.6,h.nextJab=h.ringTime+2}var cT={jab:.17,cross:.24,uppercut:.28,dropkick:.46,clothesline:.28},hT={jab:1,cross:1.05,uppercut:.85,dropkick:1.45,clothesline:.95};function rc(i,e,t,n,s=1){!i||!i.on||i.down>0||i.atk&&!(t&&i.atk.hit&&i.atk.t>i.atk.ht+.14)||(i.play(e,t?1.5:1.1),i.atk={mv:e,foe:n,k:s,t:0,hit:!1,player:t,from:i.root.position.clone(),dur:Tt[e].dur/(t?1.5:1.1),ht:cT[e]/(t?1.5:1.1)})}function uf(){if(h.paused||h.meter<100)return!1;if(h.phase==="ramp"){let e=nr.find(t=>!t.done&&t.z-h.progress<13);if(h.meter=0,e)e.z=h.progress+1.6,e.slam=!0,lt("FACTION SLAM!","gold");else{let t=h.count;h.count=Math.min(om,h.count+3);for(let n=t;n<Math.min(h.count,Es);n++){let s=Re[n];s.show(!0),s.mode="run",s.at=[h.px+(he()-.5)*2,Ot-h.progress+3]}lt("FACTION BOOST!","cyan")}return!0}if(h.phase!=="ring"||h.finT||h.pin||h.wind>0||h.groggy||H.ghost)return!1;if(h.royal)return vT();h.meter=0,h.finT=1e-4,h.move=null,h.bossDown=0,h.jabAt=0,df(),h.warning=0,h.warnMove=0,H.stop(),H.down=0;for(let e of Re)e.atk=null,e.stop(),e.down=0;let i=Re[0];return i.root.rotation.set(0,Gn,0),ci.x=ze(H.root.position.x,-.4,.4),i.root.position.set(ci.x,De,ci.z),h.finHit=!1,kn.value=1,document.body.classList.add("cine"),lt(pn().fin,"red"),Ct("warn"),!0}function bm(i){if(h.phase!=="ring")return;if(h.factionHP=Math.max(0,h.factionHP-i),h.type==="tag"){if(h.factionHP>0)return;if(h.benchHP>0){Mb(),lt("PARTNER IN!","cyan"),At("tagin"),h.lastOne=!0;return}}let e=Math.max(0,Math.ceil(h.factionHP/h.ringMax*h.ringStart));e<h.count&&h.type!=="tag"&&(h.count=e),h.factionHP<=0&&(h.count=0,cf(!1))}function uT(i,e,t,n,s){h.bossDown>0||h.wind>0||(h.bossHP=Math.max(0,h.bossHP-i*(h.hot>0?1.5:1)),Dn(e,t,n,s?26:12,s?6:4),h.bossHP<=0&&!h.finT&&gm())}var tm=[2.75,3.86],Sb=[[0,1.75],[-1.35,2.05],[1.35,2.05],[-2.5,2.6],[2.5,2.6]],ym=[[-3.1,5],[3.1,5],[-1.9,5.6],[1.9,5.6],[-4.9,3],[4.9,2.6],[0,6.1]];function Ci(i,e,t,n){let s=H.root.position,r=i-s.x,a=e-s.z,o=Math.hypot(r,a),l=o>.02?Math.min(1,t*n/o):0;s.x+=r*l,s.z+=a*l,H.spd=o*l/Math.max(n,.001)}function vm(i){if(h.paused)return;h.slowT=Math.max(0,h.slowT-i),h.slow+=((h.finT?dc().slow.find(s=>h.finT>s[0]&&h.finT<s[1])?.[2]??1:h.slowT>0?.3:1)-h.slow)*Math.min(1,i*14);let e=i*h.slow;h.clock+=e,gn.value+=e,h.cool=Math.max(0,h.cool-e),h.stun=Math.max(0,h.stun-e),h.shake=Math.max(0,h.shake-i*2.2),h.flash=Math.max(0,h.flash-i*1.6),h.slam=Math.max(0,h.slam-e),zw(e),Gt.beams(gn.value),Gt.ropes.value*=Math.exp(-e*4),Gt.dent.value.z*=Math.exp(-e*7),Gt.dent.value.w*=Math.exp(-e*5),Sn.crowd(kn.value),Gi&&Gi.step(e,h.clock);let t=H.root.position;for(let s of ns)s.done&&(s.k+=e*2.2,s.pick.userData.u.k.value=ze(s.k,0,1.2),s.other.userData.u.off.value=ze(s.k*1.4,0,1),s.root.position.y=-3.3*Hi((s.k-.12)/.75),s.root.visible=s.k<1);if(h.phase==="menu"){Re.forEach((s,r)=>s.update(e)),H.update(e);return}if(h.phase==="walkout")return Kw(e);h.dark=Math.max(0,h.dark-e*2.4);{let s=h.phase==="ring"&&(h.finT&&h.move&&!(h.move.over&&h.finT>1)||h.slowT>0||h.bossDown>.5&&h.camHold);s||(h.camHold=!1),h.camK=(h.camK||0)+((s?1:0)-(h.camK||0))*(1-Math.exp(-i*(s?9:4)))}h.grab=Math.max(0,h.grab-e),h.tagCool=Math.max(0,h.tagCool-e),h.hot=Math.max(0,h.hot-e),bT(e),h.boss2&&(h.boss2.set("apron"),h.boss2.update(e));let n=0;if(h.phase==="ramp"){if(h.px+=(ze(h.tx,-2.85,2.85)-h.px)*Math.min(1,e*11),h.hold>0)h.hold-=e;else{let r=h.progress;n=h.speed=7.6+h.progress/bo*2+h.challenge*.13,h.progress=Math.min(bo,r+e*n);for(let a of ns)!a.done&&r<a.z&&h.progress>=a.z&&jw(a);for(let a of Rs)!a.done&&h.progress>=a.z-.3&&Yw(a);for(let a of nr)!a.done&&h.progress>=a.z-1.5&&Qw(a);h.progress>=bo-1&&mb()}Jw(e);for(let r of ns){let a=r.z-h.progress;!r.shuffle||r.done||a>40||(r.next-=e,a>8.5&&r.next<=0&&(r.next=.95,r.flip=!r.flip,a<26&&Ct("whoosh")),r.x+=((r.flip?-1:1)-r.x)*Math.min(1,e*13),r.l.position.x=-2.12*r.x,r.r.position.x=2.12*r.x,r.l.position.z=.25*(1-r.x*r.x))}ic.forEach((r,a)=>{let o=nr.filter(l=>!l.done&&l.z-h.progress<18)[a];if(r.visible=!!o&&!!o.members[0],o&&r.visible){let l=o.members[0].root.position;r.position.set(ze(l.x+1.35,-2.6,2.6),3.05,l.z),r.set(o.n,xb(o)>0)}}),h.type==="royal"?(H.mode="apron",H.spd=0):(H.mode="walk",H.guard=.25,Ci(Math.sin(h.clock*.55)*2.2,-1.2+Math.sin(h.clock*1.1)*.5,1.7,e),H.root.rotation.y=Math.cos(h.clock*.55)*1),Re.forEach((r,a)=>{if(!r.on)return;if(a>=Math.min(h.count,Es)){r.shot||(r.play("knockdown",1,!0),r.gone=0),r.gone=(r.gone||0)+e,r.gone>1.4&&(r.show(!1),r.gone=0),r.update(e);return}let[o,l]=Fw(a),c=ze(h.px+o*(1-.62*h.sq),-3.95,3.95),u=Ot-h.progress+l;r.at||(r.at=[c,u]);let f=1-Math.exp(-e*(a?7:14)),d=r.at[0];r.at[0]+=(c-d)*f,r.at[1]+=(u-r.at[1])*(1-Math.exp(-e*9)),r.at[1]-=n*e*Math.exp(-e*9)*.88,r.root.position.set(r.at[0],0,r.at[1]),r.root.rotation.y=Gn-ze((r.at[0]-d)/Math.max(e,.001)*.07,-.5,.5),r.set(h.hold>0?"idle":"run"),r.update(e,n)});let s=0;for(let r of nr){let a=r.z-h.progress;if(a>18||r.done&&r.t>1.8)continue;r.done&&(r.t+=e);let o=Math.min(r.n,5);for(let l=0;l<o;l++){if(!r.members[l]){let d=da.find(p=>!p.on);if(!d)break;d.show(!0),d.stop(),d.mode="run",r.members[l]=d}let c=r.members[l],u=Math.floor(l/3),f=ze(1-a/22,0,1);if(r.done){let d=.26+l*.1;if(!c.ko&&r.t>d){c.ko=!0,c.play("knockdown",1+he()*.2,!0);let p=c.root.position;Dn(p.x,1.45,p.z+.35,16,5),c.vx=(he()-.5)*3.2,c.vz=-4.2-he()*2,bn(l?.35:.75)}if(c.ko){let p=Math.exp(-r.t*2.6);c.root.position.x=ze(c.root.position.x+c.vx*p*e,-3.9,3.9),c.root.position.z+=c.vz*p*e*1.6}else c.set("idle");c.update(e)}else{let d=ze(h.px,-2.4,2.4)*f;c.root.scale.setScalar(ze((18.4-a)/1.2,.05,1)),c.root.position.set(ze(d+(l%3-1)*1.35+(u?.5:0),-3.9,3.9),0,Ot-r.z+1.1-Math.max(0,a)*.62-u*1.25-1),c.root.rotation.y=0,c.set("run"),c.update(e,5.5)}}if(r.done&&r.t>.95&&!r.said&&(r.said=!0,lt(r.loss?"FACTION \u2212"+r.loss:"RIVALS CLEARED",r.loss?"":"gold"),h.count<=0&&cf(!1)),r.t>1.75)for(let l of r.members)l&&(l.ko=!1,l.show(!1))}}else if(h.phase==="entrance"){h.entrance+=e;let s=h.entrance;if(Gi.root.visible){let r=Gi.root.position.y;Gi.root.position.y=De+Qn(9,0,Hi((s-.1)/1.5)),r>De+.02&&Gi.root.position.y<=De+.02&&(Ct("cage"),Gi.shake=1,h.shake=.7)}for(let r of nr)for(let a of r.members)a?.on&&(a.ko=!1,a.show(!1));for(let r of Rs)r.root.visible=!1,r.actor?.show(!1);for(let r of ic)r.visible=!1;if(Re.forEach((r,a)=>{if(!r.on)return;let o=a<5,[l,c]=h.type==="tag"&&a===1?tm:o?Sb[a]:ym[(a-5)%7],u=a*.13,f=Hi((s-u)/1.35);r.e0??=r.at?[...r.at]:[0,6];let d=Qn(r.e0[0],l,Hi(f*1.3)),p=Qn(r.e0[1],c,f),m=Ei+.45,y=0;o&&(y=p<m?De:p<m+.9?De*Hi((m+.9-p)/.9):0);let g=o?Math.max(0,1-Math.abs(p-Ei)/1)*.95:0;r.root.position.set(d,y+g*(1-(1-Math.abs(p-Ei))*0),p),r.root.rotation.y=Gn,r.set(f<.97?"run":"idle"),r.update(e,f<.97?6:0)}),h.type!=="royal"&&(H.mode="bossIdle",Ci(0,-1.7,2.5,e),H.root.rotation.y*=.9,s>.5&&!h.roared&&(h.roared=!0,H.play("roar",.95))),s>2.5){h.phase="ring",document.body.dataset.phase="ring",h.ringTime=0,h.nextSlam=2.8,h.grab=2.5,h.wound=!1,Sn.quiet(1.2),h.jabAt=0,h.nextJab=1.5,h.ringX=h.ringTarget=0,h.ringStart=h.count,h.ringMax=h.factionHP=h.type==="cage"?150:h.type==="tag"?105:100+h.count*5,h.type==="tag"&&(h.benchHP=h.ringMax),h.type==="royal"&&(h.royal=!0,h.queue=h.rivals=8+Math.floor(h.challenge/3)),lt("FIGHT!","gold"),Ct("bell"),h.roared=!1;for(let r of Re)r.e0=null}}else h.phase==="ring"&&!h.finT&&gT(e);h.phase==="ring"&&ST(e),h.finT?wT(e):h.phase==="finish"&&AT(e),h.finT||H.update(e,H.spd)}function ff(i){Re.forEach((e,t)=>{if(!e.on)return;let n=t<5;if(t>=Math.min(h.count,Es)){e.out||(e.out=!0,e.atk=null,e.play("knockdown",1,!0),h.type==="royal"&&n&&(e.toss=Eb(e))),e.toss&&Sm(e,i),e.update(i);return}e.out=!1;let s=e.root.position,[r,a]=n?Sb[t]:ym[(t-5)%7],o=n?ze(h.ringX*(t?.8:1)+r*(1-Math.abs(h.ringX)*.1),-3,3):r,l=a;if(h.type==="tag"&&t===1){let g=1-Math.exp(-i*5);s.x+=(tm[0]-s.x)*g,s.z+=(tm[1]-s.z)*g,s.y=De,e.root.rotation.y=Gn,e.set(h.benchHP>0?"apron":"stagger"),e.update(i);return}if(h.pin&&n&&t===0)return;let c=h.royal&&n?pf(t):null;if(c){let g=c.a.root.position,x=t%2?1:-1;o=t?ze(g.x+x*(t>2?1:.4),-3,3):h.ringX,l=ze(g.z+1.05,t?.15:.6,2.5)}else t===0&&H.root.position.z>1&&!H.ghost&&h.bossDown>0&&(l=.45);if(n&&h.finT&&!dc().quick){s.set(...[[-4.9,0,5.3],[4.9,0,5.3],[-5.4,0,3.6],[5.4,0,3.6]][t-1]),s.y=en,e.stop(),e.down=0,e.root.rotation.y=Math.atan2(-s.x,-s.z),e.set("victory"),e.update(i),e.away=!0;return}if(e.away&&(e.away=!1,s.set(r*1.5,De,2.8)),e.down>0){e.down-=i,e.down<=1.05&&!e.up&&(e.up=!0,e.play("getup")),e.down<=0&&(e.up=!1),e.update(i);return}if(e.atk){let g=e.atk,x=g.foe?g.foe.a:H,v=x.root.position;g.t+=i;let A=v.x-g.from.x,_=v.z-g.from.z,R=Math.hypot(A,_)||1,T=hT[g.mv]+.15,b=v.x-A/R*T,w=v.z-_/R*T,z=g.t<g.ht?Hi(g.t/g.ht):1-Hi((g.t-g.ht-.1)/(g.dur-g.ht-.1));if(s.x=Qn(g.from.x,b,z),s.z=Qn(g.from.z,w,z),e.root.rotation.y=Math.atan2(A,_),!g.hit&&g.t>=g.ht){g.hit=!0;let C=(g.player?hm()*Hw:(1.6+h.count*.3)*h.mult*(1+me.power*.08)*Vw)*g.k;h.meter=ze(h.meter+(g.player?5:1.5),0,100),g.foe?_T(g.foe,C,g,A/R,_/R):h.bossDown>0||h.wind>0||H.ghost||((h.warning<=0&&h.slam<=0&&!H.shot||H.shot===Tt.hit||H.shot===Tt.hitGut)&&H.play(g.mv==="jab"||g.mv==="dropkick"?"hitGut":"hit"),v.x+=A/R*.12,v.z=Math.max(-2.7,v.z+_/R*.16),uT(C,v.x-A/R*.35,De+(g.mv==="dropkick"?1.35:1.8),v.z-_/R*.35,g.player)),bn(g.player?.38:.16)}g.t>=g.dur&&(e.atk=null),e.update(i);return}let u=1-Math.exp(-i*(t?6:10)),f=(o-s.x)*u,d=(l-s.z)*u;s.x+=f,s.z+=d,s.y=n?De:Math.abs(s.x)<4.1&&s.z>5?0:en;let p=Math.hypot(f,d)/Math.max(i,.001),m=(c?c.a:H).root.position,y=Math.atan2(m.x-s.x,m.z-s.z);e.root.rotation.y+=rr(y-e.root.rotation.y)*Math.min(1,i*14),e.set(n?p>.7?"walk":"idle":kn.value>.8||t%2?"victory":"idle"),e.guard=1,e.update(i,p)})}function Jp(i,e,t=1.9){for(let[n,s]of Re.entries())s.on&&n<(h.type==="tag"?1:3)&&n<h.count&&Math.abs(s.root.position.x-i)<e&&(s.atk=null,s.play("knockdown",1,!0),s.down=t,s.up=!1)}var wb={slam:{w:1.05,d:18,say:"DODGE!"},chair:{w:1.35,d:21,say:"CHAIR!"},quake:{w:1.35,d:17,say:"RING SHAKER!"},vanish:{w:1.95,d:20,say:"VANISHED!"}},fT={jack:"chair",titan:"quake",phantom:"vanish"};function dT(){let i=h.atkN++%2===1&&fT[H.kind]||"slam",e=wb[i],t=h.winded?.86:1;h.warnKind=i,h.warning=h.warnMax=(e.w-h.challenge*.03)*t,h.spent=h.jumped=h.wound=!1,h.mark=i!=="vanish",h.warningX=i==="chair"?h.ringX<0?-1.4:1.4:i==="quake"?0:h.ringX,lt(e.say,"red"),Ct("warn")}function sf(i,e){Dn(i,De+1.1,e,90,3.2,[1,.35,2.2],.16,.8,-1),Dn(i,De+.5,e,50,2.4,[.35,.12,.8],.22,1,-.6)}function pT(i,e){let t=H.root.position,n=h.warnKind,s=h.warning,r=h.warnMax-s,a=!h.wound;if(h.wound=!0,n==="slam")a&&H.play("windup",1,!0),s<.3?Ci(h.warningX*.9,.45,11,i):Ci(t.x,-2.2,1.5,i),e();else if(n==="chair"){a&&H.play("chairWind",.95/h.warnMax,!0),r>.18&&_m(H);let o=Math.sign(h.warningX);s<.36?Ci(o*.95,.3,9,i):Ci(o*.3,-1.5,2.2,i),H.root.rotation.y+=rr(Math.atan2(o*1,2.4)-H.root.rotation.y)*Math.min(1,i*8)}else if(n==="quake"){a&&H.play("quakeUp",1.05/h.warnMax,!0),r<.5&&Ci(0,-.35,3.2,i),H.root.rotation.y*=.9;let o=h.warnMax*.27;t.y=De+(s<o?4*.95*(1-s/o)*(s/o):0)}else{a&&(H.play("fold",1.1,!0),h.dark=0);let o=r>.45&&s>.7;r>.3&&s>.7&&(h.dark=Math.min(.75,h.dark+i*5)),o&&!H.ghost&&(H.ghost=!0,sf(t.x,t.z),Ct("vanish"),At("c_ooh",{gain:.4})),!o&&H.ghost&&(H.ghost=!1,h.mark=!0,h.warningX=ze(h.ringX,-2.6,2.6),t.set(h.warningX,De,3),H.root.rotation.y=Gn,sf(t.x,t.z),Ct("appear"),lt("BEHIND YOU!","red"),H.play("windup",1.25,!0)),!H.ghost&&s<.25&&Ci(h.warningX,2.55,6,i)}}function mT(){let i=h.warnKind,e=h.warningX,t=hf(i)&&!(i==="quake"&&h.jumped),n=H.root.position;if(h.wound=!1,h.slam=.8,h.mark=!1,n.y=De,i==="slam"||i==="vanish")H.play("slam"),ua(e,De,1.75,[3,.8,.4]),Dn(e,De+.1,1.75,40,7,[2.6,1.3,.8]),Gt.dent.value.set(e,1.75,.2,.16),Gt.ropes.value=1,bn(1);else if(i==="chair")H.play("chairSwing"),Ct("whoosh"),t?(Ct("chair"),bn(1)):bn(.3),Dn(Math.sign(e)*1.2,De+1.4,1.3,t?50:10,6,[2.4,2.4,2.8]);else{H.play("quakeLand"),ua(n.x,De,n.z,[3,1.3,.4]);for(let s=0;s<8;s++){let r=s*.785;Dn(n.x+Math.cos(r)*1.5,De+.1,n.z+Math.sin(r)*1.5,10,5,[2.2,1.4,.8])}Gt.dent.value.set(n.x,n.z,.34,.42),Gt.ropes.value=2.2,bn(1.5)}t?(lt({slam:"BOSS SLAM!",chair:"CHAIR SHOT!",quake:"RING SHAKER!",vanish:"BLINDSIDED!"}[i]),i==="quake"?Jp(0,2.3):i==="chair"?Jp(e,1.9):Jp(e,1.7),At("c_ooh",{gain:.6}),bm(wb[i].d+h.challenge*1.4)):(h.meter=ze(h.meter+(h.jumped?24:18),0,100),lt(h.jumped?"JUMPED IT!":"DODGED!","cyan")),h.nextSlam=h.ringTime+(2.9-h.challenge*.09)*(h.winded?.75:1)}function gT(i){let e=H.root.position;h.ringTime+=i,kn.value+=((h.warning>0?.75:.45)-kn.value)*i*2,h.ringX+=(ze(h.ringTarget,-2.7,2.7)-h.ringX)*Math.min(1,i*8);let t=()=>{let s=Math.atan2(h.ringX-e.x,1.75-e.z);H.root.rotation.y+=rr(s-H.root.rotation.y)*Math.min(1,i*7)};if(H.spd=0,h.type==="tag"&&(h.benchHP=h.benchHP>0?Math.min(h.ringMax,h.benchHP+i*2.4):0,h.bench2HP>0&&(h.bench2HP=Math.min(h.bench2Max*.85,h.bench2HP+i*h.bench2Max*.007))),h.pin)return aT(i);if(h.royal)return MT(i);let n=e.z>1;if(h.bossDown>0)h.bossDown-=i,n&&!h.groggy&&(e.z+=(1.75-e.z)*Math.min(1,i*6)),h.groggy&&(H.set("stagger"),Ci(e.x*.98,-.4,1,i),t()),h.bossDown<=0&&sT();else if(h.wind>0){let s=i/1.7;h.wind-=i,H.root.rotation.y*=.94,h.bossHP=Math.min(h.bossMax,h.bossHP+h.bossMax*.24*s),he()<.6&&Dn(e.x+(he()-.5)*.8,De+he()*1.8,e.z,3,2.4,[3,1.7,.3],.07,.6,-3),h.wind<=0&&(h.nextSlam=h.ringTime+.9)}else if(H.kind==="king"&&h.type==="career"&&!h.winded&&h.stun<=0&&h.warning<=0&&h.slam<=0&&h.bossHP<=h.bossMax*.32){h.winded=!0,h.wind=1.75,H.play("roar",.9),lt("SECOND WIND!","gold"),At("wind",{delay:.2}),At("c_boo",{gain:.4,delay:.8}),Ct("pyro"),ua(e.x,De,e.z,[3,2,.5]),h.shake=.8;for(let s of Re)s.on&&s.atk&&(s.atk=null)}else if(h.stun>0)H.mode="stagger",H.shot!==Tt.getup&&Ci(ze(e.x,-2.6,2.6),Math.min(e.z,.2),1.6,i),t();else if(h.warning>0)h.warning-=i,h.warning<=0?mT():pT(i,t);else if(h.slam>0)H.mode="bossIdle",hi.visible&&!h.chairFly&&(H.shot===Tt.chairSwing&&_m(H),h.slam<.35&&df()),e.z>1&&h.slam<.12&&(sf(e.x,e.z),e.set(ze(e.x*.4,-1.5,1.5),De,-1.1),sf(e.x,e.z),Ct("vanish"),H.stop());else if(h.tagging>0){if(h.tagging-=i,Ci(.6,-1.2,5.5,i),H.root.rotation.y*=.9,H.mode="walk",h.boss2){let s=h.boss2.root.position,r=1-Math.exp(-i*6);s.x+=(2.7-s.x)*r,s.z+=(-3.86-s.z)*r,s.y=De,h.boss2.root.rotation.y*=.8}}else e.z>1&&(e.z-=i*3),Ci(ze(h.ringX+Math.sin(h.ringTime*1.3)*.9,-2.6,2.6),-.55+Math.sin(h.ringTime*.9)*.45,(1.45+h.challenge*.07)*(h.winded?1.25:1),i),t(),H.mode=H.spd>.5?"walk":"bossIdle",H.guard=.9,h.boss2&&h.bench2HP>0&&!H.shot&&(h.ringTime>h.nextTag||!h.tagged&&h.bossHP<h.bossMax*.5)?lT():h.ringTime>=h.nextSlam&&!H.shot?dT():h.ringTime>=h.nextJab&&!H.shot&&Math.abs(h.ringX-e.x)<2.4&&(h.nextJab=h.ringTime+(2.2-h.challenge*.05)*(h.winded?.75:1),H.play("bossPunch",1.05),h.jabAt=.33);if(h.boss2&&!(h.tagging>0)){let s=h.boss2.root.position,r=1-Math.exp(-i*6);s.x+=(2.7-s.x)*r,s.z+=(-3.86-s.z)*r,s.y=De}if(h.jabAt>0&&(h.jabAt-=i,e.z=Math.min(.7,e.z+i*3.2),h.jabAt<=0)){let s=Re[!la()&&h.count>1&&he()>.5?1+(he()>.5&&h.count>2?1:0):0];s.on&&!s.atk&&s.down<=0&&(s.play("hit"),Dn(s.root.position.x,De+1.7,s.root.position.z-.3,10,4)),bm((2.2+h.challenge*.3)*(la()?1.5:1)),bn(.35)}if(h.phase==="ring"){if(!la()&&h.stun<=0&&h.warning<=0&&h.slam<=0&&h.bossDown<=0&&!(h.wind>0)&&Math.floor(h.ringTime/.8)>Math.floor((h.ringTime-i)/.8)){h.auto=(h.auto||0)+1;let s=Math.min(h.count,5);if(s>1){let r=Re[1+h.auto%(Math.min(s,5)-1)];rc(r,["cross","dropkick","clothesline","jab","uppercut"][h.auto%5],!1)}}ff(i)}}var Tb=new un,$x=new Xn;function _m(i){let e=i.root,t=i.rig.B.hand_r,n=i.rig.B.hand_l;hi.visible=!0,h.chairFly=null;let s=Un().copy(n.p).sub(t.p);hi.quaternion.setFromUnitVectors(Un(0,1,0),Un().copy(t.p).sub(i.rig.B.lowerarm_r.p).normalize().add(Un(0,.35,.25)).normalize()).premultiply(Tb.setFromAxisAngle(Un(0,1,0),e.rotation.y)),hi.position.copy(t.p).applyAxisAngle(Un(0,1,0),e.rotation.y).add(e.position)}function xT(i,e){hi.visible=!0,h.chairFly={v:Un(i*3.4+1.2,4.6,e*3.4),w:Un(9,4,6),t:0}}function df(){hi?.visible&&!h.chairFly&&(h.chairFly={v:Un(0,.6,-.6),w:Un(4,1,2),t:0})}function bT(i){let e=h.chairFly;if(!e||!hi.visible)return;e.t+=i;let t=hi.position,n=Math.abs(t.x)<4&&Math.abs(t.z)<4?De:en;t.y>n+.05||e.v.y>0?(e.v.y-=9.8*i,t.addScaledVector(e.v,i),hi.quaternion.multiply(Tb.setFromEuler($x.set(e.w.x*i,e.w.y*i,e.w.z*i)))):(e.down||(e.down=!0,e.t>.25&&Ct("chair"),hi.quaternion.setFromEuler($x.set(-Gn/2,0,e.w.z))),t.y=n+.05),e.t>1.8&&(hi.visible=!1,h.chairFly=null)}var Mm=()=>h.foes.filter(i=>i.st==="fight"||i.st==="groggy");function pf(i){let e=Mm();if(!e.length)return null;if(i)return e[(i-1)%e.length];let t=h.ringX;return e.reduce((n,s)=>Math.abs(s.a.root.position.x-t)-(s.st==="groggy"?.6:0)<Math.abs(n.a.root.position.x-t)-(n.st==="groggy"?.6:0)?s:n)}function Ab(){let i=Re[0].root.position;return h.foes.filter(e=>e.st==="groggy"&&Math.hypot(e.a.root.position.x-i.x,e.a.root.position.z-i.z)<2.3).sort((e,t)=>e.a.root.position.distanceTo(i)-t.a.root.position.distanceTo(i))[0]}function yT(){let i=da.find(n=>!n.on);if(!i)return;i.show(!0),i.stop(),i.ko=!1,i.toss=null,i.root.scale.setScalar(1);let e=h.sent++%2?1:-1,t=78+h.challenge*11;i.root.position.set(e*(1.2+he()),en,-5.4),i.root.rotation.y=0,h.foes.push({a:i,s:e,hp:t,max:t,st:"in",t:0,cd:.9+he()*1.4,off:(he()-.5)*1.2}),h.queue--}var Eb=(i,e)=>({t:0,x:i.root.position.x,z:i.root.position.z,s:e||Math.sign(i.root.position.x)||1});function Sm(i,e){let t=i.toss,n=i.root.position;t.t+=e;let s=Math.min(1,t.t/.85);n.x=Qn(t.x,t.s*(4.95+Math.abs(t.z)*.1),s),n.z=Qn(t.z,ze(t.z,-2.4,2),s),n.y=Qn(De,en,s*s)+4*1.35*s*(1-s),i.root.rotation.y+=e*(s<1?7*t.s:0),s>=1&&!t.hit&&(t.hit=!0,bn(.5),Dn(n.x,en+.1,n.z,14,4)),t.t>2.2&&i.show(!1)}function wm(i,e){if(i.st="out",i.t=0,i.a.play("knockdown",1.1,!0),i.a.toss=Eb(i.a),h.outs++,h.defeated++,Gt.ropes.value=1.4,Ct("whoosh"),bn(.6),e){e.atk=null,e.play("clothesline",1.3);let n=e.root.position,s=i.a.root.position;e.root.rotation.y=Math.atan2(s.x-n.x,s.z-n.z)}h.meter=ze(h.meter+(e===Re[0]?14:5),0,100);let t=h.queue+h.foes.filter(n=>n.st!=="out").length;lt(t?"ELIMINATED! "+t+" LEFT":"RING CLEARED!","gold"),(e===Re[0]||!t)&&At("out"),At("c_ooh",{gain:.35})}function vT(){let i=Re[0].root.position,e=Mm().sort((t,n)=>t.a.root.position.distanceTo(i)-n.a.root.position.distanceTo(i)).slice(0,3);return e.length?(h.meter=0,Re[0].atk=null,Re[0].play("clothesline",1),e.forEach(t=>wm(t,null)),lt("CLEAR THE RING!","red"),bn(1.4),h.flash=.12,h.slowT=.4,ua(i.x,De,i.z),At("c_awesome",{gain:.6}),!0):!1}function _T(i,e,t,n,s){if(i.st!=="fight"&&i.st!=="groggy")return;let r=i.a.root.position;i.hp-=e,Dn(r.x-n*.3,De+1.6,r.z-s*.3,t.player?18:8,5),r.x=ze(r.x+n*.14,-3,3),r.z=ze(r.z+s*.14,-3,2.4),i.st==="fight"&&(i.a.play(t.mv==="jab"?"hitGut":"hit"),i.cd=Math.max(i.cd,.45),i.hp<=0&&(i.st="groggy",i.t=0,i.a.stop(),i.a.set("stagger")))}function MT(i){H.set("apron"),H.root.position.set(0,De,-3.86),H.root.rotation.y=0,H.spd=0,kn.value=Math.max(kn.value,.6),h.queue>0&&h.foes.filter(t=>t.st!=="out").length<4&&h.ringTime>(h.foeAt||0)&&(h.foeAt=h.ringTime+.7,yT());for(let t of h.foes){let n=t.a,s=n.root.position;t.t+=i;let r=0;if(t.st==="in"){let a=Math.min(1,t.t/1);s.z=Qn(-5.4,-2.3,a),s.y=Qn(en,De,Hi(a*2))+Math.sin(Gn*ze((a-.25)/.6,0,1))*.95,n.set("run"),r=4,a>=1&&(s.y=De,t.st="fight")}else if(t.st==="fight"){let a=Math.min(h.count,5),o=Re[0],l=1e9;for(let p=0;p<a;p++){let m=Re[p];if(!m.on||m.out)continue;let y=m.root.position.distanceTo(s)+(p?.5:0);y<l&&(l=y,o=m)}let c=o.root.position,u=c.x+t.off-s.x,f=c.z-1-s.z,d=Math.hypot(u,f);if(!n.shot&&d>.15){let p=Math.min(d,1.7*i);s.x+=u/d*p,s.z+=f/d*p,r=1.7}for(let p of h.foes)if(p!==t&&(p.st==="fight"||p.st==="groggy")){let m=p.a.root.position,y=s.x-m.x,g=s.z-m.z,x=Math.hypot(y,g)||.01;x<.85&&(s.x+=y/x*i*1.6,s.z+=g/x*i*1)}if(s.x=ze(s.x,-3,3),s.z=ze(s.z,-3,2),n.root.rotation.y+=rr(Math.atan2(c.x-s.x,c.z-s.z)-n.root.rotation.y)*Math.min(1,i*9),t.cd-=i,t.hitAt>0){if(t.hitAt-=i,t.hitAt<=0&&c.distanceTo(s)<1.75&&o.down<=0&&(o.atk||o.play("hit"),Dn(c.x,De+1.6,c.z-.2,8,4),bn(.2),bm((o===Re[0]?2.1:1.4)+h.challenge*.2),h.phase!=="ring"))return}else t.cd<=0&&c.distanceTo(s)<1.6&&!n.shot&&(t.cd=1.7+he()*1.5,t.hitAt=.26,n.play(["cross","clothesline","uppercut"][Math.floor(he()*3)],1));n.guard=.8,n.set(r?"walk":"idle")}else t.st==="groggy"?(n.set("stagger"),t.t>4.2&&(t.st="fight",t.hp=t.max*.4)):Sm(n,i);n.update(i,r)}for(let t of h.foes)t.st==="out"&&!t.a.on&&(t.gone=!0);h.foes=h.foes.filter(t=>!t.gone);let e=Math.min(h.count,5);for(let t=1;t<e;t++){let n=Re[t],s=pf(t);if(!s||!n.on||n.down>0||(n.cd=(n.cd??he())-i,n.cd>0||n.atk||n.shot))continue;let r=n.root.position.distanceTo(s.a.root.position)<1.6;s.st==="groggy"?s.t>2&&r&&(wm(s,n),n.cd=1.4):r&&(rc(n,["cross","clothesline","jab","uppercut"][Math.floor(he()*4)],!1,s),n.cd=1.3+he()*.8)}h.queue<=0&&!h.foes.some(t=>t.st!=="out")&&(h.royal=!1,H.play("hop",1),h.tagging=.8,h.grab=3,h.nextSlam=h.ringTime+1.8,h.nextJab=h.ringTime+1.2,lt(h.foe.name.toUpperCase()+" ENTERS!","red"),At(H.kind,{delay:.3}),At("c_boo",{gain:.5,delay:.6}),Ct("bell")),ff(i)}function ST(i){if(!h.royal)for(let e of h.foes)e.a.on&&(e.a.toss&&Sm(e.a,i),e.a.update(i));if(!(h.finT&&!h.move)&&(h.chant-=i,h.chant<=0)){h.chant=8+he()*5;let e=h.factionHP<h.ringMax*.4;At("c_"+pn().kind,{gain:e?.6:.42}),he()<.35&&At("c_"+pn().kind,{gain:.4,delay:2})}}var ci={x:0,z:.75,side:1,wall:Ei},Tm=()=>vx[pn().kind],dc=()=>h.move||Tm();function wT(i){let e=Re[0],t=dc(),n=t.quick,s=h.finT;h.finT+=i;let r=h.finT;if(_x(t,e.rig,H.rig,r,oa,ci,De),n&&r<.24){let o=Hi(r/.24),l=h.from;e.root.position.lerpVectors(l.a,Un().copy(e.root.position),o),H.root.position.lerpVectors(l.b,Un().copy(H.root.position),o),e.root.rotation.y=Gn+rr(l.ya-Gn)*(1-o),H.root.rotation.y=rr(l.yb)*(1-o)}for(let[o,l,c]of t.marks)if(s<o&&r>=o){let u=H.root.position;bn(l),Dn(u.x,De+c,u.z+.3,22,5)}e.cur.set(oa);let a=H.root.position;if(TT(i),!h.finHit&&r>=t.hit){if(h.finHit=!0,n)return nT(t,a);bn(1.6),h.flash=.14,At("c_ooh",{gain:.7}),At("c_awesome",{gain:.6,delay:1.4}),ua(a.x,De,a.z,[3.2,2.2,1.2]),Dn(a.x,De+.15,a.z,120,9,[3,2,1.1],.06,.8),Gt.dent.value.set(a.x,a.z,.3,.3),Gt.ropes.value=1.6,h.bossHP=Math.max(0,h.bossHP-h.bossMax*.16-20),lt(pn().fin+"!","gold")}if(n&&r>=t.dur)return iT(t,e);r>=t.dur&&(h.finT=0,document.body.classList.remove("cine"),t.att(t.dur,e.cur),e.fade=1,e.blend(),e.mode="idle",e.shot=null,H.root.position.y=De,H.root.position.z=ze(a.z,-2.6,2.6),t.vic(t.dur,H.cur,{}),H.cur[1]=.115,H.root.position.x=ze(a.x,-2.6,2.6),H.from.set(H.cur),H.play("down",1,!0),h.nextSlam=h.ringTime+4,h.nextJab=h.ringTime+3.4,mm(1.7))}function TT(i){let e=Re[0],t=e.on;e.on=!1;let n=H.root.position;ff(i),e.on=t}function AT(i){h.finishTime+=i;let e=h.finishTime,t=Re[0],n=H.root.position;h.won?(H.shot===Tt.knockdown&&H.shotT>1.1&&H.play("down",1,!0),Re.forEach((s,r)=>{if(!s.on)return;let a=s.root.position;if(r===0)if(e<3.1)s.update(i);else{if(!h.crowned){h.crowned=!0,H.show(!1),h.boss2?.show(!1),Sn.theme(pn().kind,.6);{let u=.1;ir()?At(h.repeat?"still":"new",{delay:u}):(u+=At("winner",{delay:u}),At(pn().kind,{delay:u})),At("c_yeah",{gain:.8})}let c=ir();As.visible=c,lt(c?h.repeat?"STILL CHAMPION!":"NEW WORLD CHAMPION!":"YOU WIN!","gold"),Ct("win"),Ct("bell"),lb("win",c?"CHAMPION":"WINNER",pn().name.toUpperCase()),s.root.position.set(0,De,.25),s.root.rotation.y=0,s.mode=c?"title":"victory",s.shot=null,s.fade=1,h.flash=.18}s.root.rotation.y=Math.sin(e*.4)*.2,s.update(i);let o=s.rig.B.hand_l.p,l=s.rig.B.hand_r.p;As.position.copy(o).add(l).multiplyScalar(.5).applyAxisAngle(Un(0,1,0),s.root.rotation.y).add(a),As.rotation.set(-.1,s.root.rotation.y,0)}else{let o=r<5,l=e>=3.1,c=o?(l?[[-1.15,-.5],[1.15,-.5],[-2.1,-.9],[2.1,-.9]]:[[-4.9,5.3],[4.9,5.3],[-5.4,3.6],[5.4,3.6]])[r-1]:ym[(r-5)%7];a.set(c[0],o&&l?De:Math.abs(c[0])<4.1&&c[1]>5?0:en,c[1]),s.away=!1,s.root.rotation.y=l&&o?0:Math.atan2(-a.x,-a.z),s.set(r%2?"victory":r%3?"flex":"victory"),s.down=0,s.shot===Tt.knockdown&&s.stop(),s.update(i)}}),e>3.2&&Uw(),e>(ir()?6.6:5.6)&&nm()):(Re.forEach(s=>s.on&&s.update(i)),H.set("victory"),Ci(0,0,1,i),H.root.rotation.y*=.95,e>2.8&&nm())}function nm(){if(h.settled)return;h.settled=!0;let i=h.won,e=ir(),t=h.foe,n=Eo(),s=fa().foe2,r=n&&h.type==="tag"?"the champions\u2019 team":t.name;ae("rtitle").className=i?"m g":"m r",ae("rtitle").textContent=i?e?h.repeat?"STILL CHAMPION":"NEW CHAMPION":"MATCH WON":"DEFEATED",ae("rsub").textContent=n?i?{tag:Cr[me.leader].name+" and partner win the tag team match",cage:pn().name+" beats "+t.name+" inside the steel",royal:pn().name+" is the last one standing"}[h.type]:{tag:"The boss team wins. Try tagging out sooner.",cage:t.name+" wins inside the steel.",royal:"Your faction was thrown out."}[h.type]:i?e?pn().name+" holds the World Championship":me.wins===xi?"Title match unlocked: The Iron King is next":pn().name+" beats "+t.name+" \u2022 "+me.wins+" / "+Rr+" wins":e?"The Iron King keeps the title. Rematch any time.":t.name+" wins. Rematch the same opponent.",ae("rstats").innerHTML=[h.type==="royal"?["Thrown out",h.outs]:n?["Match won",me[h.type]]:["Rivals beaten",h.defeated],["Faction",h.count],["Power",h.mult.toFixed(1)+"\xD7"],["Credits","+"+h.earned]].map(([a,o])=>`<div><b>${o}</b><span>${a}</span></div>`).join(""),ae("again").textContent=n?i?"PLAY AGAIN":"REMATCH":i?e?"DEFEND TITLE":me.wins===xi?"CHAMPIONSHIP":"NEXT MATCH":"REMATCH",ae("result").classList.toggle("lost",!(i&&e)),ae("result").hidden=!1,Ct(i?"win":"bell"),i&&of().catch(Am)}var Am=i=>{console.error(i),lt("LOADING FAILED")},tt=Un(),nt=Un(),ts=Un(),Tr=Un(),ar=!0;function Ar(i,e=1){let t=h.shake*h.shake*.1*e,n=h.clock*47;i.position.x+=Math.sin(n*1.3)*t,i.position.y+=Math.sin(n*1.7+1)*t,i.rotateZ(Math.sin(n*1.1)*t*.12)}var Ln=(i,e,t,n,s)=>{i.fov=n,i.aspect=s,i.position.copy(e),i.lookAt(t),i.updateProjectionMatrix()};function Qx(i,e){let t=Math.min(h.count,Es)>6?3:Math.min(h.count,Es)>3?2:1,n=(e<1?5.3:4.5)+t*1,s=Ot-h.progress;tt.set(h.px*.45,(e<1?3.05:2.75)+t*.22,s+n),nt.set(h.px*.3,e<1?1.15:1.35,s-7),ar&&(ts.copy(tt),Tr.copy(nt));let r=.16;ts.x+=(tt.x-ts.x)*r,ts.y+=(tt.y-ts.y)*.05,ts.z+=(tt.z-ts.z)*(Math.abs(tt.z-ts.z)>6?1:.5),Tr.x+=(nt.x-Tr.x)*r,Tr.y=nt.y,Tr.z=nt.z-0,Ln(i,ts,Tr,e<1?58:47,e),Ar(i,.7)}function im(i,e){let t=e<1,n=H.root.position;if(h.phase==="ramp"){let o=h.clock*.12;tt.set(Math.sin(o)*2.2,2.75,6.2),nt.set(n.x*.55,1.55,n.z),Ln(i,tt,nt,t?52:40,e);return}if(h.phase==="entrance"){let o=Hi(h.entrance/2.3);tt.set(Qn(2.5,0,o),Qn(1.6,t?4.5:3.1,o),Qn(8.6,t?10.3:8,o)),nt.set(0,Qn(1.7,1.45,o),Qn(-1.5,-.1,o)),Ln(i,tt,nt,t?52:42,e);return}if(h.pin){let o=H.root.rotation.y,l=Math.cos(o),c=Math.sin(o),u=.2*l-.5*c,f=-.2*c-.5*l;tt.set(ze(n.x+(n.x>0?-2.3:2.3),-3,3),1.65,Math.min(3.1,n.z+3)),nt.set(n.x+u,.85,n.z+f),Ln(i,tt,nt,t?60:48,e),Ar(i);return}if(h.finT&&!dc().quick){let o=Tm().cam(h.finT,{a:Re[0].root.position,p:tt,l:nt,O:ci},t);Ln(i,tt,nt,o,e),Ar(i,1.3);return}if(h.phase==="finish"){let o=h.finishTime;if(!h.won)tt.set(Math.sin(o*.2)*1.2,1.5,n.z+3.4),nt.set(n.x,1.75,n.z),Ln(i,tt,nt,t?64:56,e);else if(o>3.1){let l=o-3.1;tt.set(Math.sin(l*.3)*1.5,1.15+l*.03,3.15),nt.set(0,1.9,.2),Ln(i,tt,nt,t?64:52,e)}else tt.set(ze(n.x+2.3,-3,3),1.75,Math.min(3.1,n.z+3.3)),nt.set(n.x+.2,.85,n.z-.5),Ln(i,tt,nt,t?62:50,e);Ar(i);return}if(h.move?.over&&h.finT>1){tt.set(-ci.side*1.2,2.2,6.4),nt.set(n.x*.8,Math.max(.6,n.y+.8),n.z),Ln(i,tt,nt,t?58:46,e),Ar(i);return}let s=(h.ringX+(h.royal?0:n.x))*.28;tt.set(s,(t?4:3.5)+(h.royal?.5:0),(t?8.6:7.2)+(h.royal?.6:0)),nt.set(s*1.1,t?1.15:1.25,-.2),ar&&(i.userData.p=tt.clone());let r=i.userData.p??=tt.clone();r.lerp(tt,.12);let a=h.camK||0;if(a>.01){let o=Re[0].root.position,l=(o.x+n.x)/2,c=(o.z+n.z)/2,u=h.side||1;ts.set(ze(l+u*3.1,-3.3,3.3),1.75,Math.min(3.25,c+3.3)),Tr.set(l,1.12,c),tt.lerpVectors(r,ts,a),nt.lerp(Tr,a)}else tt.copy(r);Ln(i,tt,nt,Qn(t?50:43,t?62:46,a),e),Ar(i,.8)}function ET(i,e){let t=H.root.position;if(h.phase==="entrance")return im(i,e);if(h.finT&&!dc().quick){let[r,a]=Tm().wide;return tt.set(-2.6,3,6.6),nt.set(0,r,-.1),Ln(i,tt,nt,a,e)}if(h.pin)return tt.set(t.x-3.4,3,t.z+3.2),nt.set(t.x,.7,t.z),Ln(i,tt,nt,44,e);if(h.phase==="finish"&&h.won&&h.finishTime>3.1)return tt.set(-2.4,3.3,7.4),nt.set(0,2,.5),Ln(i,tt,nt,40,e);let n=(h.ringX+t.x)/2,s=Math.sin(h.clock*.21);tt.set(n*.4-5.6,3.05,.2+s*1.7),nt.set(n,1.35,.35),Ln(i,tt,nt,37,e),Ar(i,.6)}function RT(i,e){let t=h.clock*.25;tt.set(Math.sin(t)*.55,1.45,3.35),nt.set(0,e<1?1.42:1.5,-1.5),Ln(i,tt,nt,e<1?50:40,e)}function eb(i,e){let t=h.walk,n=t.cast[0].root.position,s=t.t,r=e<1,a=t.cast.length>1?.9:0,o=t.cast.length===2?0:n.x;if(s<1.35){let l=s/1.35;tt.set(1-l*.6,1.6+l*.3,$s-(r?17:11)+l*1.6),nt.set(0,r?3.6:3.3,$s),Ln(i,tt,nt,r?64:52,e)}else if(s<3.35)tt.set(o+1.1,1.3,n.z-3.5-a),nt.set(o,r?.98:1,n.z),Ln(i,tt,nt,r?50:46,e);else{let l=(s-3.35)/2.2;tt.set(o-1.5+l*.7,.75,n.z-3.3-a),nt.set(o,r?1.15:1.1,n.z),Ln(i,tt,nt,r?58:50,e)}Ar(i,.6)}function CT(i,e){let t=h.walk,n=t.cast[0].root.position.z,s=t.t;tt.set(-2.6+s*.2,2.5,n-6.6),nt.set(0,.35,n+.6),Ln(i,tt,nt,e<1?60:44,e)}function PT(i,e,t){if(h.phase==="walkout"){let n=h.walk.cast[0].root.position,s=h.walk.t>.6;Lt.position.set(2.6,8.5,n.z-5.5),Lt.target.position.set(0,.9,n.z),Lt.angle=.42,Lt.intensity=s?430:40,Lt.color.set(16777215).lerp(sr.hue,.22),lc.color.copy(sr.hue),cc.color.copy(sr.hue),ca.intensity=s?.7:.1,Lt.target.updateMatrixWorld();return}if(i){if(Lt.position.set(2.4,9.2,4.6),Lt.target.position.set(0,.6,0),Lt.angle=.62,Lt.intensity=300,ca.intensity=.55,h.finT){let n=Re[0].root.position;Lt.target.position.set(n.x*.6,.6+(n.y-De)*.6,Math.min(0,n.z)*.6)}}else Lt.position.set(e*.4+1.6,9.5,t+4),Lt.target.position.set(e*.4,.2,t-3.2),Lt.angle=.72,Lt.intensity=330,ca.intensity=.45;Lt.target.updateMatrixWorld()}function er(i,e,t,n,s,r,a){let o=et.getPixelRatio();PT(r,r?0:h.px,r?0:Ot-h.progress),ca.position.set(i.position.x,5,i.position.z).sub(nt.set(0,0,r?0:h.walk?h.walk.cast[0].root.position.z:Ot-h.progress)),lc.position.z=cc.position.z=h.walk?7:-7,r&&(ca.intensity=.95+(h.finT?Math.max(0,Re[0].root.position.y-De)*.7:0));{let l=r&&i===aa&&((h.camK||0)>.08||h.pin),c=H.root.position,u=Re[0].root.position,f=l?Math.min(i.position.distanceTo(c),i.position.distanceTo(u))+.25:0;for(let d=1;d<Re.length;d++){let p=Re[d];p.on&&(p.root.visible=!(l&&p.root.position.distanceTo(i.position)<f))}}for(let l of Pi)if(l.on){let c=l.root.position.distanceTo(i.position)*i.fov/46;l.setLod(c<5?0:c<11?1:2)}if(a){let l=rb;l.fov=i.fov,l.aspect=i.aspect,l.near=.1,l.far=120,l.updateProjectionMatrix(),l.position.set(i.position.x,-i.position.y,i.position.z),i.getWorldDirection(nt),l.up.set(0,1,0),l.lookAt(i.position.x+nt.x,-(i.position.y+nt.y),i.position.z+nt.z),l.updateMatrixWorld(),Gt.reflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),et.shadowMap.autoUpdate=!1,Gt.reflK.value=0;let c=Pt.background;et.setRenderTarget(Gt.refl),et.setScissorTest(!1),et.setClearColor(131848,1),et.clear(),et.render(Pt,l),et.shadowMap.autoUpdate=!0,Gt.reflK.value=1}else Gt.reflK.value=a===!1?0:1;Bn.viewport.set(e*o,t*o,n*o,s*o),Bn.scissor.set(e*o,t*o,n*o,s*o),Bn.scissorTest=!0,et.setRenderTarget(Bn),lm.material.uniforms.h.value=s*o,et.render(Pt,i)}function IT(){let i=new ke,e=0;for(let t of Pi){if(!t.on||t.ghost||e>=48)continue;let n=t.root.position,s=t.rig.B.pelvis.p,r=Math.cos(t.root.rotation.y),a=Math.sin(t.root.rotation.y),o=Math.abs(n.z)<Ei+.5&&Math.abs(n.x)<Ei+.5?De:n.y<-.1||Math.abs(n.x)>4.4?en:0,l=Math.max(0,n.y+s.y-o-1),c=ze(1-l*.45,.2,1)*(s.y<.6&&n.y-o<.6?1.35:1);i.makeScale(c,1,c).setPosition(n.x+s.x*r+s.z*a,o+.014,n.z-s.x*a+s.z*r),ec.setMatrixAt(e++,i)}ec.count=e,ec.instanceMatrix.needsUpdate=!0}function Rb(){IT();let i=h.warnKind==="chair"||h.warnKind==="quake",e=h.warning>0&&h.mark,t=e&&h.warning<um&&!h.spent&&hf();if(et.toneMappingExposure=1-.62*h.dark,Mo.visible=e&&i,Mo.visible){let s=Mo.material.uniforms,r=h.warnKind==="chair"?3.95:4.3;Mo.scale.set(r,1,h.warnKind==="chair"?3.4:6.4),Mo.position.set(h.warnKind==="chair"?Math.sign(h.warningX)*(3.6-r/2):0,De+.02,h.warnKind==="chair"?1.6:.1),s.s.value.set(r,h.warnKind==="chair"?3.4:6.4),s.k.value=ze(1-h.warning/h.warnMax,0,1),s.c.value.setRGB(...t?[.3,2.2,2.6]:[2.2,.18,.14])}So.material.uniforms.c.value.setRGB(...t?[.3,2.2,2.6]:[2.2,.18,.14]),So.visible=e&&!i,So.position.set(h.warningX,De+.02,1.75),So.material.uniforms.k.value=ze(1-h.warning/h.warnMax,0,1)*.88;for(let s of Pi)s.root.visible=s.on&&!s.ghost;sr.root.visible=h.phase==="walkout"||h.phase==="ramp"&&h.progress<8,et.info.reset(),et.setRenderTarget(Bn),Bn.scissorTest=!1,Bn.viewport.set(0,0,Bn.width,Bn.height),et.setClearColor(263436,1),et.clear();let n=h.phase==="ramp";if(h.phase==="menu")RT(Bi,tn/Fn),er(Bi,0,0,tn,Fn,!0,!1);else if(h.phase==="walkout")if(wo){let s=Math.floor(Fn/2);eb(Bi,tn/(Fn-s)),er(Bi,0,s,tn,Fn-s,!1,!_o),CT(aa,tn/s),er(aa,0,0,tn,s,!1,!_o)}else eb(Bi,tn/Fn),er(Bi,0,0,tn,Fn,!1,!_o);else if(wo){let s=Math.floor(Fn/2),r=Fn-s;n?(Qx(Bi,tn/r),er(Bi,0,s,tn,r,!1,!_o)):(ET(Bi,tn/r),er(Bi,0,s,tn,r,!0,!1)),im(aa,tn/s),er(aa,0,0,tn,s,!0,!1)}else n?(Qx(Bi,tn/Fn),er(Bi,0,0,tn,Fn,!1,!_o)):(im(aa,tn/Fn),er(aa,0,0,tn,Fn,!0,!1));ar=!1,Bn.scissorTest=!1,Bn.viewport.set(0,0,Bn.width,Bn.height),ju.render(et,null,Bn,0,!1),et.setRenderTarget(null),et.setViewport(0,0,tn,Fn),et.setScissorTest(!1),Xu.material.uniforms.m.value=Bn.texture,Xu.material.uniforms.split.value=wo&&h.phase!=="menu"?1:0,Xu.material.uniforms.fl.value=h.flash,Xu.render(et),LT()}var Co=i=>{let e=ae(i);e.classList.remove("pulse"),e.offsetWidth,e.classList.add("pulse")},tb="";function LT(){let i=h.phase==="ring"||h.phase==="ramp"?dm():["GRAPPLE",!1,!1],e=h.royal?h.queue+Mm().length+h.foes.filter(o=>o.st==="in").length:0,t=[h.phase,h.count,h.mult,h.progress|0,Math.ceil(h.bossHP),h.meter|0,Math.ceil(h.factionHP),h.finT>0,e,...i,h.type,Math.ceil(h.benchHP),h.tagCool>0,h.pin?h.pin.hold.toFixed(2):"",Math.ceil(h.grab*4),h.wind>0].join();if(t===tb)return;tb=t,ae("squad").querySelector("b").textContent=h.count,ae("power").querySelector("b").textContent=h.mult.toFixed(1)+"\xD7",ae("fill").style.width=h.progress/bo*100+"%";let n=h.royal?e/h.rivals:h.bossMax?h.bossHP/h.bossMax:1;ae("hp").style.width=n*100+"%",ae("hpg").style.width=n*100+"%",ae("hpn").textContent=h.royal?e+" left":Math.ceil(n*100)+"%";let s=h.royal?"THROW THEM OUT":h.foe.name.toUpperCase();ae("bossname").textContent!==s&&(ae("bossname").textContent=s),ae("fh").style.width=(h.ringMax&&h.phase!=="ramp"?h.factionHP/h.ringMax*100:100)+"%",ae("fin").style.setProperty("--m",h.meter/100),ae("fin").classList.toggle("ready",h.meter>=100),ae("meter").textContent=h.meter>=100?"READY":Math.floor(h.meter)+"%",ae("fin").disabled=h.meter<100||!["ramp","ring"].includes(h.phase)||h.finT>0;let r=ae("act");ae("actn").textContent=i[0],r.classList.toggle("hot",i[2]),r.classList.toggle("dim",!i[1]),r.style.setProperty("--m",h.pin?h.pin.hold:i[2]?1:h.grab>0&&(i[0]==="GRAPPLE"||i[0]==="SHOVE")?1-h.grab/(i[0]==="SHOVE"?2.6:5.2):0),r.dataset.k=i[0].slice(0,4);let a=ae("tag");a.hidden=!(h.type==="tag"&&h.phase==="ring"),a.hidden||(ae("tagn").textContent=h.benchHP>0?Math.ceil(h.benchHP/h.ringMax*100)+"%":"OUT",a.classList.toggle("dim",h.benchHP<=0||h.tagCool>0),a.classList.toggle("hot",h.benchHP>0&&h.factionHP<h.ringMax*.4))}async function DT(){hc(),nf=new Eu,nf.setMeshoptDecoder(rx);let i=0,e=()=>{ae("loadbar").style.width=++i/(jx.length+3)*100+"%"};await Promise.all(jx.map(async n=>{Qu[n]=await ub(n),e()})),Gt=Lx(Pt,af),sr=Dx(Pt),Gi=Nx(Pt),hi=Fx(Pt),Mo=Ux(Pt);let t=await new Wr().loadAsync(tc["crowd.webp"]?"data:image/webp;base64,"+tc["crowd.webp"]:"assets/crowd.webp");t.anisotropy=4,t.generateMipmaps=!0,Gt.crowdMat.uniforms.map.value=t,e(),em=new fi({color:5988978,metalness:1,roughness:.32});for(let n=0;n<Es;n++){let s=new To(["vex","volt","gold"][n<3?n:1+n%2]);n>2&&s.variant(Nw[n-3]),(n<3?ef:$p).push(s)}Re=[...ef,...$p],H=Zn=new To("king");for(let n=0;n<10;n++)da.push(new To(n%2?"steel":"redc"));for(let n of Pi)n.show(!1);{let n=H.parts.belt[0],s=n.geometry.clone(),r=s.attributes.position,a=new Float32Array(r.count*3),o=Un();H.show(!0),H.root.position.set(0,0,0),H.cur.set(H.cur.fill(0)),H.root.updateMatrixWorld(!0);for(let l=0;l<r.count;l++){o.fromBufferAttribute(r,l).applyMatrix4(n.bindMatrix);let c=n.skeleton.boneInverses;o.set(0,0,0),n.getVertexPosition(l,o),a.set([o.x,o.y,o.z],l*3)}s.setAttribute("position",new Xt(a,3)),s.deleteAttribute("skinIndex"),s.deleteAttribute("skinWeight"),s.computeVertexNormals(),s.center(),As=new vt(s,n.material),As.castShadow=!0,As.visible=!1,Pt.add(As),H.show(!1)}Gt.crowdMat.visible=!1;{for(let o of Pi)o.root.visible=!1;let n=As;n.visible=!0,n.position.set(0,300,0),et.setSize(512,256,!1),et.setClearColor(0,0),et.clear();let s=new hn(20,2,.1,30);s.position.set(0,300.05,1.55),s.lookAt(0,300,0),Lt.position.set(1.5,303,3),Lt.target.position.set(0,300,0),Lt.target.updateMatrixWorld(),Lt.intensity=160;let r=Pt.fog;Pt.fog=null,et.render(Pt,s);let a=et.domElement.toDataURL();for(let o of document.querySelectorAll(".belt"))o.src=a;Pt.fog=r,n.visible=!1}Gt.crowdMat.visible=!0,tf=!0;for(let n of Pi)n.show(!1);e(),Qp("vex","volt","gold"),await of(),e(),Po(),ae("loading").hidden=!0,window.RR.ready=!0,rf.has("cap")||requestAnimationFrame(Cb)}function Po(){h.phase="menu",h.type="career",h.who=me.leader,h.paused=!1,h.walk=null,h.dark=0,h.pin=null,h.move=null,h.royal=!1,fb(),H.ghost=!1,Gi.root.visible=hi.visible=!1,ae("card").hidden=!0,h.challenge=Zu();for(let i of Re)i.guard=void 0;Sn.state==="running"&&Sn.theme(pn().kind,.3),ae("paused").hidden=ae("panel").hidden=!0,cb();for(let i of da)i.ko=!1;H.kind===fa().foe.kind&&db(),mf(),h.finT=0,ar=!0,document.body.classList.remove("cine"),document.body.dataset.phase="menu",ae("menu").hidden=!1,ae("hud").hidden=!0,ae("result").hidden=!0,As.visible=!1;for(let i of Pi)i.stop(),i.show(!1);[[0,0,-1.1,0,"flex"],[1,-1.15,-1.95,.25,"idle"],[2,1.15,-1.95,-.25,"bossIdle"]].forEach(([i,e,t,n,s])=>{let r=Re[i];r.show(!0),r.mode=s,r.root.position.set(e,De,t),r.root.rotation.y=n}),kn.value=.4}var sm=0,$l=0;function Cb(i){requestAnimationFrame(Cb);let e=(i-sm)/1e3;sm=i;let t=Math.min(.05,e);document.hidden||(FT(t),vm(t),Rb(),Zp+=(1/Math.max(e,.004)-Zp)*.05,e>1/45?$l++:$l=Math.max(0,$l-.5),$l>45&&($l=0,Ql>.55?(Ql=Math.max(.55,Ql-.12),hc()):_o=!0),rf.has("fps")&&(ae("fps").textContent=Zp.toFixed(0)+" fps  "+et.info.render.calls+" calls  "+(et.info.render.triangles/1e3|0)+"k tris  q"+Ql.toFixed(2)))}var Zp=60;function mf(){let i=Wu[am(Zu())],e=Zu();ae("wallet").textContent=me.credits+" credits",ae("layout").textContent="View: "+{auto:"Auto",duo:"Duo",single:"Single"}[me.view],ae("sound").textContent=me.mute?"Sound off":"Sound on",ae("matchtitle").textContent=me.champion?"WORLD CHAMPION":e===xi?"CHAMPIONSHIP MATCH":"ROAD TO GLORY",ae("summary").textContent=`${i.name} \u2022 ${me.wins}/10 wins \u2022 vs ${rm(e).name}`,ae("go").textContent=me.champion?"DEFEND TITLE":e===xi?"CHAMPIONSHIP":"PLAY",ae("menubelt").hidden=e<xi}function ac(i){ae("panel").hidden=!1,ae("paneltitle").textContent=i==="roster"?"FACTION ROSTER":i==="special"?"SPECIAL MATCHES":"ROAD TO GLORY",ae("panelcontent").innerHTML=i==="special"?'<p>Extra matches for credits. They never change your ten-match career.</p><div id="special">'+Object.entries(oc).map(([e,t])=>{let n=h.type;h.type=e;let s=fa();return h.type=n,`<button data-match="${e}" class="plate"><span class="m g">${t.name}</span><small>${t.about}</small><b>vs ${s.foe.name}${s.foe2?" & "+s.foe2.name:""}</b><b>${ib(e)} credits \u2022 Won ${me[e]}</b></button>`}).join("")+"</div>":i==="roster"?'<div id="roster">'+Cr.map((e,t)=>`<button data-hero="${t}" class="plate ${me.leader===t?"sel":""}"><img src="${Ro[e.kind]}" alt=""><span>${e.name}<small>${e.role} \u2022 Finisher: ${e.fin[0]+e.fin.slice(1).toLowerCase()}</small></span><b>${me.leader===t?"LEADER":"SELECT"}</b></button>`).join("")+`</div><h3>TRAINING <span>${me.credits} credits</span></h3><div id="upgrade">`+[["power","POWER","+10% damage",me.power,12],["recruits","FACTION","+1 starter",me.recruits,8]].map(([e,t,n,s,r])=>`<button class="plate" data-up="${e}" ${s>=r||me.credits<$u(e)?"disabled":""}>${t}<small>${n} \u2022 Lv ${s}</small><b>${s>=r?"MAX":$u(e)+" credits"}</b></button>`).join("")+"</div>":'<p>Ten matches to the top. Win nine to earn the tenth: a championship fight with The Iron King. Defeats do not advance your record.</p><div id="career">'+Array.from({length:xi},(e,t)=>`<div class="${t<me.wins?"won":t===me.wins?"next":""}"><b>${t<me.wins?"\u2713":t+1}</b><small>${rm(t).name}</small></div>`).join("")+`<div class="titlematch ${me.wins<xi?"locked":""}">${me.champion?"WORLD CHAMPION":me.wins===xi?"10 \u2022 TITLE MATCH UNLOCKED":"\u{1F512} 10 \u2022 CHAMPIONSHIP"}</div></div><p>Matches 1\u20133: Indie Circuit<br>Matches 4\u20137: Regional Arena<br>Matches 8\u20139 and the championship: World Stadium</p>`}var NT=["walkout","ramp","entrance","ring","finish"];function Lo(i){!NT.includes(h.phase)||h.settled||(h.paused=i,ae("paused").hidden=!i)}ae("showroster").onclick=()=>ac("roster");ae("showcareer").onclick=()=>ac("career");ae("showspecial").onclick=()=>ac("special");ae("closepanel").onclick=()=>{ae("panel").hidden=!0,mf()};ae("panelcontent").onclick=i=>{let e=i.target.closest("button");if(e){if(e.dataset.match)return Rm(e.dataset.match);if(e.dataset.hero!==void 0)me.leader=+e.dataset.hero,nc(),Po(),ac("roster");else{let t=e.dataset.up;["power","recruits"].includes(t)&&me.credits>=$u(t)&&me[t]<(t==="power"?12:8)&&(me.credits-=$u(t),me[t]++,nc(),ac("roster"))}}};ae("layout").onclick=()=>{me.view={auto:"duo",duo:"single",single:"auto"}[me.view],nc(),ar=!0,hc(),mf()};ae("sound").onclick=()=>{me.mute=!me.mute,Vi(),nc(),mf()};var $n=null,gf=!1,Em=()=>!h.paused&&["ramp","entrance","ring"].includes(h.phase),pc=i=>{h.phase==="ramp"?h.tx=ze(i,-2.85,2.85):h.phase==="ring"&&(h.ringTarget=ze(i,-2.7,2.7))},Pb=i=>$n={x:i,x0:$n?.x0??i,far:$n?.far,v:h.phase==="ramp"?h.tx:h.ringTarget,phase:h.phase};ae("c").addEventListener("pointerdown",i=>{if(Vi(),h.phase==="walkout"){!h.paused&&h.walk.t>.25&&lf();return}if(h.phase==="finish"&&h.won&&h.finishTime>3.7)return nm();if(Em()){$n=null,Pb(i.clientX);try{ae("c").setPointerCapture(i.pointerId)}catch{}}});ae("c").addEventListener("pointermove",i=>{!$n||!Em()||($n.phase!==h.phase&&Pb(i.clientX),Math.abs(i.clientX-$n.x0)>7&&($n.far=!0),$n.far&&pc($n.v+(i.clientX-$n.x)/Math.min(tn,620)*8.5))});ae("c").addEventListener("pointerup",i=>{$n&&!$n.far&&Em()&&pc((i.clientX/tn-.5)*7),$n=null});for(let i of["pointercancel","lostpointercapture"])ae("c").addEventListener(i,()=>$n=null);var Er={};addEventListener("keydown",i=>{let e=i.key.toLowerCase();["arrowleft","arrowright"," ","escape"].includes(e)&&!i.target.closest?.("button")&&i.preventDefault(),Er[e]=!0,!i.repeat&&(e==="escape"&&Lo(!h.paused),e===" "&&h.phase!=="menu"&&(Vi(),uf()),e==="x"&&(Vi(),fc()),e==="c"&&(Vi(),pm()),e==="t"&&(Vi(),xm()))});addEventListener("keyup",i=>Er[i.key.toLowerCase()]=!1);function FT(i){if(h.paused)return;let e=(Er.arrowright||Er.d?1:0)-(Er.arrowleft||Er.a?1:0);e&&pc((h.phase==="ramp"?h.tx:h.ringTarget)+e*i*8),gf&&fc()}var Rm=i=>{Vi(),cm(i).catch(Am)};ae("go").onclick=()=>Rm("career");ae("again").onclick=()=>Rm(h.type);ae("act").onclick=()=>{Vi(),pm()};ae("tag").onclick=()=>{Vi(),xm()};ae("home").onclick=ae("quit").onclick=()=>{Po(),of().then(()=>{h.phase==="menu"&&Po()}).catch(Am)};ae("strike").onclick=()=>fc();ae("strike").addEventListener("pointerdown",()=>gf=!0);for(let i of["pointerup","pointercancel","lostpointercapture","pointerleave"])ae("strike").addEventListener(i,()=>gf=!1);ae("fin").onclick=()=>{Vi(),uf()};ae("pause").onclick=()=>Lo(!h.paused);ae("resume").onclick=()=>{Vi(),Lo(!1)};addEventListener("blur",()=>{$n=null,gf=!1;for(let i in Er)Er[i]=!1});addEventListener("resize",()=>{ar=!0,hc()});document.addEventListener("visibilitychange",()=>{sm=performance.now(),document.hidden?(Lo(!0),Sn.suspend()):Sn.resume()});document.addEventListener("ramp-save-error",()=>lt("SAVE COULD NOT COMPLETE"));ae("c").addEventListener("webglcontextlost",i=>{i.preventDefault(),Lo(!0);let e=()=>{document.hidden?document.addEventListener("visibilitychange",e,{once:!0}):location.reload()};setTimeout(e,300)});window.RR={G:h,hot:()=>dm()[2],sound:Sn,foes:()=>h.foes.map(i=>({st:i.st,x:i.a.root.position.x,z:i.a.root.position.z})),kids:()=>[H,h.boss2,...Re].filter(Boolean).map(i=>[i.kind,i.on,!!i.ghost,...i.root.position.toArray()]),lead:()=>Re[0].root.position,step:vm,draw:Rb,start:i=>cm(i),strike:fc,finisher:uf,menu:Po,steer:pc,info:()=>({...et.info.render,fans:Gt.fans,textures:et.info.memory.textures}),gates:()=>ns.map(i=>({z:i.z,done:i.done,left:sc(i,!0),right:sc(i,!1),gap:i.z-h.progress})),ready:!1};window.ringsideRamp={start:i=>cm(i),step(i){Number.isFinite(i)&&i>=0&&i<=.1&&vm(i)},strike:fc,finisher:uf,action:pm,tag:xm,skip(){h.phase==="walkout"&&lf()},steer(i){Number.isFinite(i)&&pc(i)},pause:Lo,menu:Po,get ready(){return RR.ready},get audio(){return Sn.state},get state(){return{phase:h.phase==="finish"&&h.settled?h.won?"win":"lose":h.phase,paused:h.paused,progress:h.progress,px:h.px,count:h.count,mult:h.mult,meter:h.meter,bossHP:h.bossHP,bossMax:h.bossMax,ringTime:h.ringTime,ringX:h.ringX,factionHP:h.factionHP,ringMaxHP:h.ringMax,challenge:h.challenge,type:h.type,button:dm()[0],bossDown:h.bossDown,pin:h.pin?{t:h.pin.t,hold:h.pin.hold}:null,warnKind:h.warnKind,royal:h.royal,rivalsLeft:h.royal?h.queue+h.foes.filter(i=>i.st!=="out").length:0,benchHP:h.benchHP,grab:h.grab,winded:h.winded,boss:h.foe.name,bossModel:H.kind,leaderModel:Re[0].kind,warning:h.warning,warningX:h.warningX,gateChoices:h.choices,defeated:h.defeated,duo:wo,save:{...me},gates:ns.map(i=>({z:-i.z,gap:i.z-h.progress,index:i.index,done:i.done,left:sc(i,!0),right:sc(i,!1)})),speed:h.speed,hazards:Rs.filter(i=>!i.done).slice(0,2).map(i=>{let e=i.z-.3-h.progress,t=gn.value+Math.max(0,e)/(h.speed||8);return{kind:i.kind,gap:e,clear:Hx(i,h.px,t),blocked:vo(i,h.px,t)}}),bossX:H.root.position.x,bossZ:H.root.position.z,rivals:nr.map(i=>({done:i.done,z:-i.z-Math.max(0,i.z-h.progress)*.62})),arena:Wu[am(h.challenge)].name}}};DT().catch(i=>{ae("loadmsg").textContent="Could not start: "+i.message,console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
