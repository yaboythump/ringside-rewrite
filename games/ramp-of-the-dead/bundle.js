(()=>{var o0=0,Gf=1,l0=2;var Gr=1,c0=2,Ha=3,fs=0,si=1,dn=2,Hr=0,Va=1,Un=2,Hf=3,Vf=4,ch=5;var Vr=100,h0=101,u0=102,f0=103,d0=104,p0=200,hh=201,m0=202,g0=203,Wf=204,rl=205,x0=206,b0=207,y0=208,v0=209,_0=210,M0=211,S0=212,w0=213,T0=214,Ic=0,Lc=1,Dc=2,Ma=3,Nc=4,Fc=5,Uc=6,zc=7,qf=0,A0=1,E0=2,ds=0,Xf=1,Kf=2,jf=3,al=4,Yf=5,Jf=6,Zf=7,Cf="attached",R0="detached",$f=300,Hs=301,cr=302,ol=303,ll=304,Fn=1e3,Li=1001,Sa=1002,Xt=1003,Wa=1004;var cl=1005;var Mn=1006,uh=1007;var ps=1008;var di=1009,Qf=1010,ed=1011,qa=1012,fh=1013,Zi=1014,Kn=1015,wn=1016,dh=1017,ph=1018,Wr=1020,td=35902,nd=35899,id=1021,sd=1022,Ui=1023,as=1026,ms=1027,mh=1028,gh=1029,hr=1030,xh=1031;var bh=1033,hl=33776,ul=33777,fl=33778,dl=33779,yh=35840,vh=35841,_h=35842,Mh=35843,Sh=36196,wh=37492,Th=37496,Ah=37488,Eh=37489,pl=37490,Rh=37491,Ch=37808,Ph=37809,Ih=37810,Lh=37811,Dh=37812,Nh=37813,Fh=37814,Uh=37815,zh=37816,Oh=37817,kh=37818,Bh=37819,Gh=37820,Hh=37821,Vh=36492,Wh=36494,qh=36495,Xh=36283,Kh=36284,ml=36285,jh=36286;var Dr=2300,Nr=2301,Cc=2302,Pf=2303,If=2400,Lf=2401,Df=2402,C0=2500;var rd=0,gl=1,Xa=2,P0=3200;var Yh=0,I0=1,Vs="",nn="srgb",ni="srgb-linear",Fo="linear",Nt="srgb";var Pc=7680;var L0=519,D0=512,N0=513,F0=514,ad=515,U0=516,z0=517,od=518,ld=519,cd=35044;var hd="300 es",Di=2e3,wa=2001;function Kx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var jx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jx.Float16Array=Float16Array);function Yx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function O0(){let i=Ta("canvas");return i.style.display="block",i}var mm={},Aa=null;function Uo(...i){let e="THREE."+i.shift();Aa?Aa("log",e,...i):console.log(e,...i)}function k0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=k0(i);let e="THREE."+i.shift();if(Aa)Aa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=k0(i);let e="THREE."+i.shift();if(Aa)Aa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ni(...i){let e=i.join(" ");e in mm||(mm[e]=!0,Be(...i))}function B0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var G0={[Ic]:Ic,[Dc]:Uc,[Nc]:Nc,[Ma]:Fc,[Lc]:Lc,[Uc]:Dc,[zc]:zc,[Fc]:Ma},os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gm=1234567,Io=Math.PI/180,Fr=180/Math.PI;function gs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function ud(i,e){return(i%e+e)%e}function Jx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zx(i,e,t){return i!==e?(t-i)/(e-i):0}function Lo(i,e,t){return(1-t)*i+t*e}function $x(i,e,t,n){return Lo(i,e,1-Math.exp(-t*n))}function Qx(i,e=1){return e-Math.abs(ud(i,e*2)-e)}function eb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function tb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function nb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ib(i,e){return i+Math.random()*(e-i)}function sb(i){return i*(.5-Math.random())}function rb(i){i!==void 0&&(gm=i);let e=gm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ab(i){return i*Io}function ob(i){return i*Fr}function lb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cb(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function xl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*h,o*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function dd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Zh={DEG2RAD:Io,RAD2DEG:Fr,generateUUID:gs,clamp:ht,euclideanModulo:ud,mapLinear:Jx,inverseLerp:Zx,lerp:Lo,damp:$x,pingpong:Qx,smoothstep:eb,smootherstep:tb,randInt:nb,randFloat:ib,randFloatSpread:sb,seededRandom:rb,degToRad:ab,radToDeg:ob,isPowerOfTwo:lb,ceilPowerOfTwo:cb,floorPowerOfTwo:xl,setQuaternionFromProperEuler:hb,normalize:dd,denormalize:fd},yd=class yd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yd.prototype.isVector2=!0;var _e=yd,ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(f!==y||l!==d||c!==p||h!==m){let g=l*d+c*p+h*m+f*y;g<0&&(d=-d,p=-p,m=-m,y=-y,g=-g);let x=1-o;if(g<.9995){let v=Math.acos(g),A=Math.sin(v);x=Math.sin(x*v)/A,o=Math.sin(o*v)/A,l=l*x+d*o,c=c*x+p*o,h=h*x+m*o,f=f*x+y*o}else{l=l*x+d*o,c=c*x+p*o,h=h*x+m*o,f=f*x+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*f+l*p-c*d,e[t+1]=l*m+h*d+c*f-o*p,e[t+2]=c*m+h*p+o*d-l*f,e[t+3]=h*m-o*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f-d*p*m;break;case"YXZ":this._x=d*h*f+c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f+d*p*m;break;case"ZXY":this._x=d*h*f-c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f-d*p*m;break;case"ZYX":this._x=d*h*f-c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f+d*p*m;break;case"YZX":this._x=d*h*f+c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f-d*p*m;break;case"XZY":this._x=d*h*f-c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f+d*p*m;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vd=class vd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qu.copy(this).projectOnVector(e),this.sub(Qu)}reflect(e){return this.sub(Qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vd.prototype.isVector3=!0;var N=vd,Qu=new N,xm=new ln,_d=class _d{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],m=n[8],y=s[0],g=s[3],x=s[6],v=s[1],A=s[4],_=s[7],R=s[2],T=s[5],b=s[8];return r[0]=a*y+o*v+l*R,r[3]=a*g+o*A+l*T,r[6]=a*x+o*_+l*b,r[1]=c*y+h*v+f*R,r[4]=c*g+h*A+f*T,r[7]=c*x+h*_+f*b,r[2]=d*y+p*v+m*R,r[5]=d*g+p*A+m*T,r[8]=d*x+p*_+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=t*f+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ef.makeScale(e,t)),this}rotate(e){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ef.makeRotation(-e)),this}translate(e,t){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ef.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_d.prototype.isMatrix3=!0;var nt=_d,ef=new nt,bm=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ym=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ub(){let i={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=_a(s.r),s.g=_a(s.g),s.b=_a(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vs?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ni]:{primaries:e,whitePoint:n,transfer:Fo,toXYZ:bm,fromXYZ:ym,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:bm,fromXYZ:ym,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var dt=ub();function Is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _a(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var oa,Oc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{oa===void 0&&(oa=Ta("canvas")),oa.width=e.width,oa.height=e.height;let s=oa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=oa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ta("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Is(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Is(t[n]/255)*255):t[n]=Is(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fb=0,Ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tf(s[a].image)):r.push(tf(s[a]))}else r=tf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function tf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var db=0,nf=new N,Sn=class i extends os{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=Mn,a=ps,o=Ui,l=di,c=i.DEFAULT_ANISOTROPY,h=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=gs(),this.name="",this.source=new Ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nf).x}get height(){return this.source.getSize(nf).y}get depth(){return this.source.getSize(nf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=$f;Sn.DEFAULT_ANISOTROPY=1;var Md=class Md{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,_=(p+1)/2,R=(x+1)/2,T=(h+d)/4,b=(f+y)/4,w=(m+g)/4;return A>_&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=b/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=b/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Md.prototype.isVector4=!0;var wt=Md,kc=class extends os{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ea(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends kc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zo=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bc=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lh=class lh{constructor(e,t,n,s,r,a,o,l,c,h,f,d,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,p,m,y,g)}set(e,t,n,s,r,a,o,l,c,h,f,d,p,m,y,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=d,x[3]=p,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/la.setFromMatrixColumn(e,0).length(),r=1/la.setFromMatrixColumn(e,1).length(),a=1/la.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*f,m=o*h,y=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*f,m=c*h,y=c*f;t[0]=d+y*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*f,m=c*h,y=c*f;t[0]=d-y*o,t[4]=-a*f,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*f,m=o*h,y=o*f;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-d*f,t[8]=m*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+m,t[10]=d-y*f}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+y,t[5]=a*h,t[9]=p*f-m,t[2]=m*f-p,t[6]=o*h,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pb,e,mb)}lookAt(e,t,n){let s=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),nr.crossVectors(n,bi),nr.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),nr.crossVectors(n,bi)),nr.normalize(),Ql.crossVectors(bi,nr),s[0]=nr.x,s[4]=Ql.x,s[8]=bi.x,s[1]=nr.y,s[5]=Ql.y,s[9]=bi.y,s[2]=nr.z,s[6]=Ql.z,s[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],m=n[2],y=n[6],g=n[10],x=n[14],v=n[3],A=n[7],_=n[11],R=n[15],T=s[0],b=s[4],w=s[8],z=s[12],C=s[1],L=s[5],U=s[9],I=s[13],E=s[2],D=s[6],k=s[10],G=s[14],X=s[3],j=s[7],J=s[11],oe=s[15];return r[0]=a*T+o*C+l*E+c*X,r[4]=a*b+o*L+l*D+c*j,r[8]=a*w+o*U+l*k+c*J,r[12]=a*z+o*I+l*G+c*oe,r[1]=h*T+f*C+d*E+p*X,r[5]=h*b+f*L+d*D+p*j,r[9]=h*w+f*U+d*k+p*J,r[13]=h*z+f*I+d*G+p*oe,r[2]=m*T+y*C+g*E+x*X,r[6]=m*b+y*L+g*D+x*j,r[10]=m*w+y*U+g*k+x*J,r[14]=m*z+y*I+g*G+x*oe,r[3]=v*T+A*C+_*E+R*X,r[7]=v*b+A*L+_*D+R*j,r[11]=v*w+A*U+_*k+R*J,r[15]=v*z+A*I+_*G+R*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],m=e[3],y=e[7],g=e[11],x=e[15],v=l*p-c*d,A=o*p-c*f,_=o*d-l*f,R=a*p-c*h,T=a*d-l*h,b=a*f-o*h;return t*(y*v-g*A+x*_)-n*(m*v-g*R+x*T)+s*(m*A-y*R+x*b)-r*(m*_-y*T+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],m=e[12],y=e[13],g=e[14],x=e[15],v=t*o-n*a,A=t*l-s*a,_=t*c-r*a,R=n*l-s*o,T=n*c-r*o,b=s*c-r*l,w=h*y-f*m,z=h*g-d*m,C=h*x-p*m,L=f*g-d*y,U=f*x-p*y,I=d*x-p*g,E=v*I-A*U+_*L+R*C-T*z+b*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/E;return e[0]=(o*I-l*U+c*L)*D,e[1]=(s*U-n*I-r*L)*D,e[2]=(y*b-g*T+x*R)*D,e[3]=(d*T-f*b-p*R)*D,e[4]=(l*C-a*I-c*z)*D,e[5]=(t*I-s*C+r*z)*D,e[6]=(g*_-m*b-x*A)*D,e[7]=(h*b-d*_+p*A)*D,e[8]=(a*U-o*C+c*w)*D,e[9]=(n*C-t*U-r*w)*D,e[10]=(m*T-y*_+x*v)*D,e[11]=(f*_-h*T-p*v)*D,e[12]=(o*z-a*L-l*w)*D,e[13]=(t*L-n*z+s*w)*D,e[14]=(y*A-m*R-g*v)*D,e[15]=(h*R-f*A+d*v)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,p=r*h,m=r*f,y=a*h,g=a*f,x=o*f,v=l*c,A=l*h,_=l*f,R=n.x,T=n.y,b=n.z;return s[0]=(1-(y+x))*R,s[1]=(p+_)*R,s[2]=(m-A)*R,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(d+x))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+A)*b,s[9]=(g-v)*b,s[10]=(1-(d+y))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=la.set(s[0],s[1],s[2]).length(),o=la.set(s[4],s[5],s[6]).length(),l=la.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xi.copy(this);let c=1/a,h=1/o,f=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=f,Xi.elements[9]*=f,Xi.elements[10]*=f,t.setFromRotationMatrix(Xi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Di,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Di)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===wa)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Di,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Di)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===wa)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};lh.prototype.isMatrix4=!0;var ze=lh,la=new N,Xi=new ze,pb=new N(0,0,0),mb=new N(1,1,1),nr=new N,Ql=new N,bi=new N,vm=new ze,_m=new ln,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _m.setFromEuler(this),this.setFromQuaternion(_m,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gb=0,Mm=new N,ca=new ln,Ts=new ze,ec=new N,_o=new N,xb=new N,bb=new ln,Sm=new N(1,0,0),wm=new N(0,1,0),Tm=new N(0,0,1),Am={type:"added"},yb={type:"removed"},ha={type:"childadded",child:null},sf={type:"childremoved",child:null},rf=!0,af=!0,fn=class i extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Xn,n=new ln,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new nt}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=rf,this.matrixWorldAutoUpdate=af,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ca.setFromAxisAngle(e,t),this.quaternion.multiply(ca),this}rotateOnWorldAxis(e,t){return ca.setFromAxisAngle(e,t),this.quaternion.premultiply(ca),this}rotateX(e){return this.rotateOnAxis(Sm,e)}rotateY(e){return this.rotateOnAxis(wm,e)}rotateZ(e){return this.rotateOnAxis(Tm,e)}translateOnAxis(e,t){return Mm.copy(e).applyQuaternion(this.quaternion),this.position.add(Mm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sm,e)}translateY(e){return this.translateOnAxis(wm,e)}translateZ(e){return this.translateOnAxis(Tm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ec.copy(e):ec.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ts.lookAt(_o,ec,this.up):Ts.lookAt(ec,_o,this.up),this.quaternion.setFromRotationMatrix(Ts),s&&(Ts.extractRotation(s.matrixWorld),ca.setFromRotationMatrix(Ts),this.quaternion.premultiply(ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Am),ha.child=e,this.dispatchEvent(ha),ha.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yb),sf.child=e,this.dispatchEvent(sf),sf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Am),ha.child=e,this.dispatchEvent(ha),ha.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,xb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,bb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),af}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),af=e}};fn.DEFAULT_UP=new N(0,1,0);var _n=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vb={type:"move"},Ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},H0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function of(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=ud(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=of(a,r,e+1/3),this.g=of(a,r,e),this.b=of(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=H0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return dt.workingToColorSpace(qn.copy(this),e),Math.round(ht(qn.r*255,0,255))*65536+Math.round(ht(qn.g*255,0,255))*256+Math.round(ht(qn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(qn.copy(this),t);let n=qn.r,s=qn.g,r=qn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=nn){dt.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,s=qn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Rr),Ki.s===0&&(Ki.h=Rr.h),Rr.s===0&&(Rr.h=Ki.h);let n=Lo(Ki.h,Rr.h,t),s=Lo(Ki.s,Rr.s,t),r=Lo(Ki.l,Rr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Ae;Ae.NAMES=H0;var ko=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ca=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ji=new N,As=new N,lf=new N,Es=new N,ua=new N,fa=new N,Em=new N,cf=new N,hf=new N,uf=new N,ff=new wt,df=new wt,pf=new wt,Bo=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ji.subVectors(e,t),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ji.subVectors(s,t),As.subVectors(n,t),lf.subVectors(e,t);let a=ji.dot(ji),o=ji.dot(As),l=ji.dot(lf),c=As.dot(As),h=As.dot(lf),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Es)===null?!1:Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Es.x),l.addScaledVector(a,Es.y),l.addScaledVector(o,Es.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ff.setScalar(0),df.setScalar(0),pf.setScalar(0),ff.fromBufferAttribute(e,t),df.fromBufferAttribute(e,n),pf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ff,r.x),a.addScaledVector(df,r.y),a.addScaledVector(pf,r.z),a}static isFrontFacing(e,t,n,s){return ji.subVectors(n,t),As.subVectors(e,t),ji.cross(As).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ji.subVectors(this.c,this.b),As.subVectors(this.a,this.b),ji.cross(As).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ua.subVectors(s,n),fa.subVectors(r,n),cf.subVectors(e,n);let l=ua.dot(cf),c=fa.dot(cf);if(l<=0&&c<=0)return t.copy(n);hf.subVectors(e,s);let h=ua.dot(hf),f=fa.dot(hf);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ua,a);uf.subVectors(e,r);let p=ua.dot(uf),m=fa.dot(uf);if(m>=0&&p<=m)return t.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(fa,o);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return Em.subVectors(r,s),o=(f-h)/(f-h+(p-m)),t.copy(s).addScaledVector(Em,o);let x=1/(g+y+d);return a=y*x,o=d*x,t.copy(n).addScaledVector(ua,a).addScaledVector(fa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tc.copy(n.boundingBox)),tc.applyMatrix4(e.matrixWorld),this.union(tc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Mo),nc.subVectors(this.max,Mo),da.subVectors(e.a,Mo),pa.subVectors(e.b,Mo),ma.subVectors(e.c,Mo),!mf(_b,da,pa,ma,nc)))return!1;ir.subVectors(pa,da),sr.subVectors(ma,pa),Cr.subVectors(da,ma);let t=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Cr.z,Cr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Cr.z,0,-Cr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Cr.y,Cr.x,0];return mf(t,da,pa,ma,nc)?(ic.crossVectors(ir,sr),t=[ic.x,ic.y,ic.z],mf(t,da,pa,ma,nc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rs=[new N,new N,new N,new N,new N,new N,new N,new N],Yi=new N,tc=new vi,da=new N,pa=new N,ma=new N,ir=new N,sr=new N,Cr=new N,Mo=new N,nc=new N,ic=new N,Pr=new N,_b=[1,0,0,0,1,0,0,0,1];function mf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pr.fromArray(i,r);let o=s.x*Math.abs(Pr.x)+s.y*Math.abs(Pr.y)+s.z*Math.abs(Pr.z),l=e.dot(Pr),c=t.dot(Pr),h=n.dot(Pr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xn=new N,sc=new _e,Mb=0,Vt=class extends os{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cd,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?Jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dd(e,this.array)}};var Pa=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ia=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wt=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sb=new vi,So=new N,gf=new N,ci=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(gf)),this.expandByPoint(So.copy(e.center).sub(gf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wb=0,Ii=new ze,xf=new fn,ga=new N,yi=new vi,wo=new vi,is=new N,rc=new N,ac=new N,Zt=class i extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kx(e)?Ia:Pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,n){return Ii.makeTranslation(e,t,n),this.applyMatrix4(Ii),this}scale(e,t,n){return Ii.makeScale(e,t,n),this.applyMatrix4(Ii),this}lookAt(e){return xf.lookAt(e),xf.updateMatrix(),this.applyMatrix4(xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(rc.addVectors(this.boundingBox.min,yi.min),ac.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(rc),this.boundingBox.expandByPoint(ac)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];wo.setFromBufferAttribute(o),this.morphTargetsRelative?(rc.addVectors(yi.min,wo.min),ac.addVectors(yi.max,wo.max),yi.expandByPoint(rc),yi.expandByPoint(ac)):(yi.expandByPoint(wo.min),yi.expandByPoint(wo.max))}yi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)is.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(is));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)is.fromBufferAttribute(o,c),l&&(ga.fromBufferAttribute(e,c),is.add(ga)),s=Math.max(s,n.distanceToSquared(is))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new N,l[z]=new N;let h=new N,f=new N,d=new N,p=new _e,m=new _e,y=new _e,g=new N,x=new N;function v(z,C,L){c[z]=c[C]=c[L]=1,h.fromBufferAttribute(n,z),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),p.fromBufferAttribute(r,z),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,L),f.sub(h),d.sub(h),m.sub(p),y.sub(p);let U=1/(m.x*y.y-y.x*m.y);isFinite(U)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(U),x.copy(d).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(U),o[z].add(g),o[C].add(g),o[L].add(g),l[z].add(x),l[C].add(x),l[L].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let z=0,C=A.length;z<C;++z){let L=A[z],U=L.start,I=L.count;for(let E=U,D=Math.min(e.count,U+I);E<D;E+=3)v(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let _=new N,R=new N,T=new N,b=new N;function w(z){T.fromBufferAttribute(s,z),b.copy(T);let C=o[z];_.copy(C),_.sub(T.multiplyScalar(T.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(b.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(b,_).normalize()),R.crossVectors(b,C);let U=R.dot(l[z])<0?-1:1;a.setXYZW(z,_.x,_.y,_.z,U)}for(let z=0,C=n.count;z<C;++z)c[z]&&w(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)is.fromBufferAttribute(e,t),is.normalize(),e.setXYZ(t,is.x,is.y,is.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let x=0;x<h;x++)d[m++]=c[p++]}return new Vt(d,h,f)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},La=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cd,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ti=new N,Da=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Jh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dd(e,this.data.array)}},bf=new N,Tb=new N,Ab=new nt,Ji=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bf.subVectors(n,t).cross(Tb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(bf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ab.getNormalMatrix(e),s=this.coplanarPoint(bf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eb=0,hi=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Va,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wf,this.blendDst=rl,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=L0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pc,this.stencilZFail=Pc,this.stencilZPass=Pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ji().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Cs=new N,yf=new N,oc=new N,lc=new N,Ur=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cs.copy(this.origin).addScaledVector(this.direction,t),Cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yf.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),lc.copy(this.origin).sub(yf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oc),o=lc.dot(this.direction),l=-lc.dot(oc),c=lc.lengthSq(),h=Math.abs(1-a*a),f,d,p,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let y=1/h;f*=y,d*=y,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yf).addScaledVector(oc,d),p}intersectSphere(e,t){if(e.radius<0)return null;Cs.subVectors(e.center,this.origin);let n=Cs.dot(this.direction),s=Cs.dot(Cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Cs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,p=e.z-a.z,m=t.x-a.x,y=t.y-a.y,g=t.z-a.z,x=n.x-a.x,v=n.y-a.y,A=n.z-a.z,_=Math.abs(l),R=Math.abs(c),T=Math.abs(h),b,w,z,C,L,U,I,E,D,k,G,X;if(_>=R&&_>=T?(z=l,U=f,D=m,X=x,l>=0?(b=c,w=h,C=d,L=p,I=y,E=g,k=v,G=A):(b=h,w=c,C=p,L=d,I=g,E=y,k=A,G=v)):R>=T?(z=c,U=d,D=y,X=v,c>=0?(b=h,w=l,C=p,L=f,I=g,E=m,k=A,G=x):(b=l,w=h,C=f,L=p,I=m,E=g,k=x,G=A)):(z=h,U=p,D=g,X=A,h>=0?(b=l,w=c,C=f,L=d,I=m,E=y,k=x,G=v):(b=c,w=l,C=d,L=f,I=y,E=m,k=v,G=x)),z===0)return null;let j=b/z,J=w/z,oe=1/z,he=C-j*U,rt=L-J*U,te=I-j*D,Me=E-J*D,Ie=k-j*X,He=G-J*X,be=Ie*Me-He*te,Xe=he*He-rt*Ie,an=te*rt-Me*he;if(s){if(be<0||Xe<0||an<0)return null}else if((be<0||Xe<0||an<0)&&(be>0||Xe>0||an>0))return null;let We=be+Xe+an;if(We===0)return null;let yt=oe*(be*U+Xe*D+an*X);return(We>0?yt<0:yt>0)?null:this.at(yt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=qf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cm=new ze,Ir=new Ur,cc=new ci,Pm=new N,hc=new N,uc=new N,fc=new N,Im=new N,Lm=new N,Dm=new N,dc=new _e,pc=new _e,mc=new _e,vf=new wt,gc=new wt,Nm=new N,xc=new N,_t=class extends fn{constructor(e=new Zt,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){gc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(vf.fromBufferAttribute(a[c],t),o?gc.addScaledVector(vf,f):gc.addScaledVector(vf.sub(n),f))}n.add(gc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),Ir.copy(e.ray).recast(e.near),!(cc.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(cc,Pm)===null||Ir.origin.distanceToSquared(Pm)>(e.far-e.near)**2))&&(Cm.copy(r).invert(),Ir.copy(e.ray).applyMatrix4(Cm),!(n.boundingBox!==null&&Ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=a[g.materialIndex],v=Math.max(g.start,p.start),A=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,R=A;_<R;_+=3){let T=o.getX(_),b=o.getX(_+1),w=o.getX(_+2);s=bc(this,x,e,n,c,h,f,T,b,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let v=o.getX(g),A=o.getX(g+1),_=o.getX(g+2);s=bc(this,a,e,n,c,h,f,v,A,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=a[g.materialIndex],v=Math.max(g.start,p.start),A=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,R=A;_<R;_+=3){let T=_,b=_+1,w=_+2;s=bc(this,x,e,n,c,h,f,T,b,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let v=g,A=g+1,_=g+2;s=bc(this,a,e,n,c,h,f,v,A,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Rb(i,e,t,n,s,r,a,o){let l;if(e.side===si?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===fs,o),l===null)return null;xc.copy(o),xc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xc);return c<t.near||c>t.far?null:{distance:c,point:xc.clone(),object:i}}function bc(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,hc),i.getVertexAttribute("position",l,uc),i.getVertexAttribute("position",c,fc);let h=Rb(i,e,t,n,hc,uc,fc,Nm);if(h){let f=new N;Bo.getBarycoord(Nm,hc,uc,fc,f),s&&(i.getVertexAttribute("uv",o,dc),i.getVertexAttribute("uv",l,pc),i.getVertexAttribute("uv",c,mc),h.uv=new _e().addScaledVector(dc,f.x).addScaledVector(pc,f.y).addScaledVector(mc,f.z)),r&&(i.getVertexAttribute("uv1",o,dc),i.getVertexAttribute("uv1",l,pc),i.getVertexAttribute("uv1",c,mc),h.uv1=new _e().addScaledVector(dc,f.x).addScaledVector(pc,f.y).addScaledVector(mc,f.z)),a&&(i.getVertexAttribute("normal",o,Im),i.getVertexAttribute("normal",l,Lm),i.getVertexAttribute("normal",c,Dm),h.normal=new N().addScaledVector(Im,f.x).addScaledVector(Lm,f.y).addScaledVector(Dm,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Bo.getNormal(hc,uc,fc,d.normal),h.face=d,h.barycoord=f}return h}var To=new wt,Fm=new wt,Um=new wt,zm=new wt,Ao=new wt,yc=new N,_f=new ci,Om=new ze,Mf=new Ur,Go=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cf,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yc),this.boundingBox.expandByPoint(yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ci),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yc),this.boundingSphere.expandByPoint(yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_f.copy(this.boundingSphere),_f.applyMatrix4(s),e.ray.intersectsSphere(_f)!==!1&&(Om.copy(s).invert(),Mf.copy(e.ray).applyMatrix4(Om),!(this.boundingBox!==null&&Mf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mf)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ao.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ao),n.x=Ao.x,n.y=Ao.y,n.z=Ao.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===R0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Fm.fromBufferAttribute(s.attributes.skinIndex,e),Um.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(To.copy(t),t.set(0,0,0,0)):(To.set(t.x,t.y,t.z,1),t.set(0,0,0)),To.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Um.getComponent(r);if(a!==0){let o=Fm.getComponent(r);zm.copy(To).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(zm,a)}}return t.isVector4&&(t.w=To.w),t.applyMatrix4(this.bindMatrixInverse)}},Na=class extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fa=class extends Sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Xt,h=Xt,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},km=new ze,Cb=new ze,Ho=class i{constructor(e=[],t=[]){this.uuid=gs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Cb;km.multiplyMatrices(o,t[r]),km.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fa(t,e,e,Ui,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Be("Skeleton: No bone found with UUID:",r),a=new Na),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},_i=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xa=new ze,Bm=new ze,vc=[],Gm=new vi,Pb=new ze,Eo=new _t,Ro=new ci,ls=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xa),Gm.copy(e.boundingBox).applyMatrix4(xa),this.boundingBox.union(Gm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xa),Ro.copy(e.boundingSphere).applyMatrix4(xa),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xa),Bm.multiplyMatrices(n,xa),Eo.matrixWorld=Bm,Eo.raycast(e,vc);for(let a=0,o=vc.length;a<o;a++){let l=vc[a];l.instanceId=r,l.object=this,t.push(l)}vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(s*this.count),s,this.count,mh,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Lr=new ci,Ib=new _e(.5,.5),_c=new N,or=class{constructor(e=new Ji,t=new Ji,n=new Ji,s=new Ji,r=new Ji,a=new Ji){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],m=r[8],y=r[9],g=r[10],x=r[11],v=r[12],A=r[13],_=r[14],R=r[15];if(s[0].setComponents(c-a,p-h,x-m,R-v).normalize(),s[1].setComponents(c+a,p+h,x+m,R+v).normalize(),s[2].setComponents(c+o,p+f,x+y,R+A).normalize(),s[3].setComponents(c-o,p-f,x-y,R-A).normalize(),n)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,p-d,x-g,R-_).normalize();else if(s[4].setComponents(c-l,p-d,x-g,R-_).normalize(),t===Di)s[5].setComponents(c+l,p+d,x+g,R+_).normalize();else if(t===wa)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){Lr.center.set(0,0,0);let t=Ib.distanceTo(e.center);return Lr.radius=.7071067811865476+t,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_c.x=s.normal.x>0?e.max.x:e.min.x,_c.y=s.normal.y>0?e.max.y:e.min.y,_c.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_c)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hm=new ze,Gc=class i{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Hm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new or),n[s].setFromProjectionMatrix(Hm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new or),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ua=class extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hc=new N,Vc=new N,Vm=new ze,Co=new Ur,Mc=new ci,Sf=new N,Wm=new N,zr=class extends fn{constructor(e=new Zt,t=new Ua){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hc.fromBufferAttribute(t,s-1),Vc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hc.distanceTo(Vc);e.setAttribute("lineDistance",new Wt(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(s),Mc.radius+=r,e.ray.intersectsSphere(Mc)===!1)return;Vm.copy(s).invert(),Co.copy(e.ray).applyMatrix4(Vm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=p,g=m-1;y<g;y+=c){let x=h.getX(y),v=h.getX(y+1),A=Sc(this,e,Co,l,x,v,y);A&&t.push(A)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(p),x=Sc(this,e,Co,l,y,g,m-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let y=p,g=m-1;y<g;y+=c){let x=Sc(this,e,Co,l,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=Sc(this,e,Co,l,m-1,p,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Hc.fromBufferAttribute(o,s),Vc.fromBufferAttribute(o,r),t.distanceSqToSegment(Hc,Vc,Sf,Wm)>n)return;Sf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sf);if(!(c<e.near||c>e.far))return{distance:c,point:Wm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var qm=new N,Xm=new N,Vo=class extends zr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)qm.fromBufferAttribute(t,s),Xm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qm.distanceTo(Xm);e.setAttribute("lineDistance",new Wt(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wo=class extends zr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},za=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Km=new ze,Nf=new Ur,wc=new ci,Tc=new N,Ls=class extends fn{constructor(e=new Zt,t=new za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,e.ray.intersectsSphere(wc)===!1)return;Km.copy(s).invert(),Nf.copy(e.ray).applyMatrix4(Km);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,y=p;m<y;m++){let g=c.getX(m);Tc.fromBufferAttribute(f,g),jm(Tc,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=d,y=p;m<y;m++)Tc.fromBufferAttribute(f,m),jm(Tc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jm(i,e,t,n,s,r,a){let o=Nf.distanceSqToPoint(i);if(o<t){let l=new N;Nf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qo=class extends Sn{constructor(e=[],t=Hs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ds=class extends Sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ns=class extends Sn{constructor(e,t,n=Zi,s,r,a,o=Xt,l=Xt,c,h=as,f=1){if(h!==as&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xo=class extends Ns{constructor(e,t=Zi,n=Hs,s,r,a=Xt,o=Xt,l,c=as){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ko=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},It=class i extends Zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2));function m(y,g,x,v,A,_,R,T,b,w,z){let C=_/b,L=R/w,U=_/2,I=R/2,E=T/2,D=b+1,k=w+1,G=0,X=0,j=new N;for(let J=0;J<k;J++){let oe=J*L-I;for(let he=0;he<D;he++){let rt=he*C-U;j[y]=rt*v,j[g]=oe*A,j[x]=E,c.push(j.x,j.y,j.z),j[y]=0,j[g]=0,j[x]=T>0?1:-1,h.push(j.x,j.y,j.z),f.push(he/b),f.push(1-J/w),G+=1}}for(let J=0;J<w;J++)for(let oe=0;oe<b;oe++){let he=d+oe+D*J,rt=d+oe+D*(J+1),te=d+(oe+1)+D*(J+1),Me=d+(oe+1)+D*J;l.push(he,rt,Me),l.push(rt,te,Me),X+=6}o.addGroup(p,X,z),p+=X,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var cs=class i extends Zt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],m=0,y=[],g=n/2,x=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(p,2));function v(){let _=new N,R=new N,T=0,b=(t-e)/n;for(let w=0;w<=r;w++){let z=[],C=w/r,L=C*(t-e)+e;for(let U=0;U<=s;U++){let I=U/s,E=I*l+o,D=Math.sin(E),k=Math.cos(E);R.x=L*D,R.y=-C*n+g,R.z=L*k,f.push(R.x,R.y,R.z),_.set(D,b,k).normalize(),d.push(_.x,_.y,_.z),p.push(I,1-C),z.push(m++)}y.push(z)}for(let w=0;w<s;w++)for(let z=0;z<r;z++){let C=y[z][w],L=y[z+1][w],U=y[z+1][w+1],I=y[z][w+1];(e>0||z!==0)&&(h.push(C,L,I),T+=3),(t>0||z!==r-1)&&(h.push(L,U,I),T+=3)}c.addGroup(x,T,0),x+=T}function A(_){let R=m,T=new _e,b=new N,w=0,z=_===!0?e:t,C=_===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*C,0),d.push(0,C,0),p.push(.5,.5),m++;let L=m;for(let U=0;U<=s;U++){let E=U/s*l+o,D=Math.cos(E),k=Math.sin(E);b.x=z*k,b.y=g*C,b.z=z*D,f.push(b.x,b.y,b.z),d.push(0,C,0),T.x=D*.5+.5,T.y=k*.5*C+.5,p.push(T.x,T.y),m++}for(let U=0;U<s;U++){let I=R+U,E=L+U;_===!0?h.push(E,E+1,I):h.push(E+1,E,I),w+=3}c.addGroup(x,w,_===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new _e:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ze;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ht(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ht(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},jo=class extends Fi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wc=class extends jo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ym=new N,Jm=new N,wf=new pd,Tf=new pd,Af=new pd,Oa=class extends Fi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Jm.subVectors(s[0],s[1]).add(s[0]),c=Jm);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ym.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ym),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),wf.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,y,g),Tf.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,y,g),Af.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(wf.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Tf.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Af.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(wf.calc(l),Tf.calc(l),Af.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Lb(i,e){let t=1-i;return t*t*e}function Db(i,e){return 2*(1-i)*i*e}function Nb(i,e){return i*i*e}function Do(i,e,t,n){return Lb(i,e)+Db(i,t)+Nb(i,n)}function Fb(i,e){let t=1-i;return t*t*t*e}function Ub(i,e){let t=1-i;return 3*t*t*i*e}function zb(i,e){return 3*(1-i)*i*i*e}function Ob(i,e){return i*i*i*e}function No(i,e,t,n,s){return Fb(i,e)+Ub(i,t)+zb(i,n)+Ob(i,s)}var qc=class extends Fi{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(No(e,s.x,r.x,a.x,o.x),No(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xc=class extends Fi{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(No(e,s.x,r.x,a.x,o.x),No(e,s.y,r.y,a.y,o.y),No(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends Fi{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jc=class extends Fi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends Fi{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Do(e,s.x,r.x,a.x),Do(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends Fi{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Do(e,s.x,r.x,a.x),Do(e,s.y,r.y,a.y),Do(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jc=class extends Fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Zm(o,l.x,c.x,h.x,f.x),Zm(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},kb=Object.freeze({__proto__:null,ArcCurve:Wc,CatmullRomCurve3:Oa,CubicBezierCurve:qc,CubicBezierCurve3:Xc,EllipseCurve:jo,LineCurve:Kc,LineCurve3:jc,QuadraticBezierCurve:Yc,QuadraticBezierCurve3:Yo,SplineCurve:Jc});var bt=class i extends Zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,p=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let v=x*d-a;for(let A=0;A<c;A++){let _=A*f-r;m.push(_,-v,0),y.push(0,0,1),g.push(A/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let A=v+c*x,_=v+c*(x+1),R=v+1+c*(x+1),T=v+1+c*x;p.push(A,_,T),p.push(_,R,T)}this.setIndex(p),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(y,3)),this.setAttribute("uv",new Wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Jo=class i extends Zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new N,p=new N,m=new N;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let x=0;x<=s;x++){let v=x/s*r;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),f.push(x/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,A=(s+1)*(y-1)+g,_=(s+1)*y+g;l.push(x,v,_),l.push(v,A,_)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Zo=class i extends Zt{constructor(e=new Yo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new _e,h=new N,f=[],d=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(p,2));function y(){for(let A=0;A<t;A++)g(A);g(r===!1?t:0),v(),x()}function g(A){h=e.getPointAt(A/t,h);let _=a.normals[A],R=a.binormals[A];for(let T=0;T<=s;T++){let b=T/s*Math.PI*2,w=Math.sin(b),z=-Math.cos(b);l.x=z*_.x+w*R.x,l.y=z*_.y+w*R.y,l.z=z*_.z+w*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function x(){for(let A=1;A<=t;A++)for(let _=1;_<=s;_++){let R=(s+1)*(A-1)+(_-1),T=(s+1)*A+(_-1),b=(s+1)*A+_,w=(s+1)*(A-1)+_;m.push(R,T,w),m.push(T,b,w)}}function v(){for(let A=0;A<=t;A++)for(let _=0;_<=s;_++)c.x=A/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new kb[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function qr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if($m(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($m(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jn(i){let e={};for(let t=0;t<i.length;t++){let n=qr(i[t]);for(let s in n)e[s]=n[s]}return e}function $m(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function md(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var bl={clone:qr,merge:jn},Gb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gb,this.fragmentShader=Hb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=Bb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zc=class extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ui=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yh,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ii=class extends ui{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $c=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qc=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Vb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Qm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Wb(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eh=class extends hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:If,endingEnd:If}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lf:r=e,o=2*t-n;break;case Df:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lf:a=e,l=2*n-t;break;case Df:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,x=-d*g+2*d*y-d*m,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,A=(-1-p)*g+(1.5+p)*y+.5*m,_=p*g-p*y;for(let R=0;R!==o;++R)r[R]=x*a[h+R]+v*a[c+R]+A*a[l+R]+_*a[f+R];return r}},th=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},nh=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ih=class extends hs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let d=o*2,p=e-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],x=p*d+m*2,v=f[x],A=f[x+1],_=e*d+m*2,R=h[_],T=h[_+1],b=Xb(n,t,v,R,s);r[m]=V0(b,y,A,T,g)}return r}};function V0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qb(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xb(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=V0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=qb(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var fi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ar(t,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ar(e.times,Array),values:ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Po(e.settings)&&(n.settings={inTangents:ar(e.settings.inTangents,Array),outTangents:ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ih(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case Nr:t=this.InterpolantFactoryMethodLinear;break;case Cc:t=this.InterpolantFactoryMethodSmooth;break;case Pf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Nr;case this.InterpolantFactoryMethodSmooth:return Cc;case this.InterpolantFactoryMethodBezier:return Pf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Po(this.settings)&&(e0(this.settings.inTangents,e),e0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Po(this.settings)&&(t0(this.settings.inTangents,e),t0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Yx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let m=0;m!==n;++m){let y=t[f+m];if(y!==t[d+m]||y!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function e0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function t0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Nr;var Fs=class extends fi{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Dr;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};$o.prototype.ValueTypeName="color";var Us=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};Us.prototype.ValueTypeName="number";var sh=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},zs=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends fi{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Dr;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};lr.prototype.ValueTypeName="vector";var Qo=class{constructor(e="",t=-1,n=[],s=C0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=gs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(jb(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(fi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Vb(l);l=Qm(l,1,h),c=Qm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Us(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],d=s[f];d||(s[f]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Kb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Us;case"vector":case"vector2":case"vector3":case"vector4":return lr;case"color":return $o;case"quaternion":return zs;case"bool":case"boolean":return Fs;case"string":return Os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function jb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kb(i.type);if(i.times===void 0){let n=[],s=[];Wb(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Po(i.settings)&&(t.settings={inTangents:ar(i.settings.inTangents,Float32Array),outTangents:ar(i.settings.outTangents,Float32Array)}),t}var rs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(n0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!n0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function n0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var rh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},W0=new rh,us=class{constructor(e){this.manager=e!==void 0?e:W0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};us.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps={},Ff=class extends Error{constructor(e,t){super(e),this.response=t}},ka=class extends us{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=rs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ps[e]!==void 0){Ps[e].push({onLoad:t,onProgress:n,onError:s});return}Ps[e]=[],Ps[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ps[e],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0,y=0,g=new ReadableStream({start(x){v();function v(){f.read().then(({done:A,value:_})=>{if(A)x.close();else{y+=_.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:p});for(let T=0,b=h.length;T<b;T++){let w=h[T];w.onProgress&&w.onProgress(R)}x.enqueue(_),v()}},A=>{x.error(A)})}}});return new Response(g)}else throw new Ff(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{rs.add(`file:${e}`,c);let h=Ps[e];delete Ps[e];for(let f=0,d=h.length;f<d;f++){let p=h[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Ps[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ps[e];for(let f=0,d=h.length;f<d;f++){let p=h[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ba=new WeakMap,ah=class extends us{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=rs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ba.get(a);f===void 0&&(f=[],ba.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Ta("img");function l(){h(),t&&t(this);let f=ba.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}ba.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),rs.remove(`image:${e}`);let d=ba.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(f)}ba.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),rs.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Or=class extends us{constructor(e){super(e)}load(e,t,n,s){let r=new Sn,a=new ah(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},kr=class extends fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},el=class extends kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ef=new ze,i0=new N,s0=new N,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;i0.setFromMatrixPosition(e.matrixWorld),t.position.copy(i0),s0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(s0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ef,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===wa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ac=new N,Ec=new ln,ss=new N,tl=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ac,Ec,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Ec,ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ac,Ec,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Ec,ss.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rr=new N,r0=new _e,a0=new _e,on=class extends tl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,r0,a0),t.subVectors(a0,r0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uf=class extends Ba{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Br=class extends kr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Uf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},zf=class extends Ba{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},nl=class extends kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ks=class extends tl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Of=class extends Ba{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Of}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},il=class extends Zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rf=new WeakMap,sl=class extends us{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=rs.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Rf.has(a)===!0?(s&&s(Rf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return rs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Rf.set(l,c),rs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});rs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ya=-90,va=1,Ga=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(ya,va,e,t);s.layers=this.layers,this.add(s);let r=new on(ya,va,e,t);r.layers=this.layers,this.add(r);let a=new on(ya,va,e,t);a.layers=this.layers,this.add(a);let o=new on(ya,va,e,t);o.layers=this.layers,this.add(o);let l=new on(ya,va,e,t);l.layers=this.layers,this.add(l);let c=new on(ya,va,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},oh=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var gd="\\[\\]\\.:\\/",Yb=new RegExp("["+gd+"]","g"),xd="[^"+gd+"]",Jb="[^"+gd.replace("\\.","")+"]",Zb=/((?:WC+[\/:])*)/.source.replace("WC",xd),$b=/(WCOD+)?/.source.replace("WCOD",Jb),Qb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),ey=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),ty=new RegExp("^"+Zb+$b+Qb+ey+"$"),ny=["material","materials","bones","map"],Rc=["__proto__","constructor","prototype"],kf=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yb,"")}static parseTrackName(e){let t=ty.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ny.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rc.includes(n)||Rc.includes(t.objectIndex)||Rc.includes(s)||Rc.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=kf;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dw=new Float32Array(1);var Sd=class Sd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Sd.prototype.isMatrix2=!0;var Bf=Sd;function bd(i,e,t,n){let s=iy(n);switch(t){case id:return i*e;case mh:return i*e/s.components*s.byteLength;case gh:return i*e/s.components*s.byteLength;case hr:return i*e*2/s.components*s.byteLength;case xh:return i*e*2/s.components*s.byteLength;case sd:return i*e*3/s.components*s.byteLength;case Ui:return i*e*4/s.components*s.byteLength;case bh:return i*e*4/s.components*s.byteLength;case hl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vh:case Mh:return Math.max(i,16)*Math.max(e,8)/4;case yh:case _h:return Math.max(i,8)*Math.max(e,8)/2;case Sh:case wh:case Ah:case Eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Th:case pl:case Rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vh:case Wh:case qh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xh:case Kh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ml:case jh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iy(i){switch(i){case di:case Qf:return{byteLength:1,components:1};case qa:case ed:case wn:return{byteLength:2,components:1};case dh:case ph:return{byteLength:2,components:4};case Zi:case fh:case Kn:return{byteLength:4,components:1};case td:case nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function fg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ry(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let y=d[p],g=d[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,y=d.length;m<y;m++){let g=d[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ay=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oy=`#ifdef USE_ALPHAHASH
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
#endif`,ly=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fy=`#ifdef USE_AOMAP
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
#endif`,dy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,py=`#ifdef USE_BATCHING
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
#endif`,my=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,by=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yy=`#ifdef USE_IRIDESCENCE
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
#endif`,vy=`#ifdef USE_BUMPMAP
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
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,My=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cy=`#define PI 3.141592653589793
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
} // validated`,Py=`vec3 transformedNormal = objectNormal;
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
#endif`,Iy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zy=`#ifdef USE_ENVMAP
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
#endif`,Oy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ky=`#ifdef USE_ENVMAP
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
#endif`,By=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xy=`#ifdef USE_GRADIENTMAP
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
}`,Ky=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zy=`#ifdef USE_ANISOTROPY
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
#endif`,$y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nv=`PhysicalMaterial material;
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
#endif`,iv=`uniform sampler2D dfgLUT;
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
}`,sv=`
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
#endif`,rv=`#if defined( RE_IndirectDiffuse )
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ov=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mv=`#if defined( USE_POINTS_UV )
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
#endif`,gv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yv=`#if defined( USE_MORPHCOLORS )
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
#endif`,vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`#ifdef USE_MORPHTARGETS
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
#endif`,Mv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rv=`#ifdef USE_NORMALMAP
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
#endif`,Cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wv=`float getShadowMask() {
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
}`,qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xv=`#ifdef USE_SKINNING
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
#endif`,Kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qv=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform float backgroundBlurriness;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,d_=`#define DISTANCE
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
}`,p_=`#define DISTANCE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,v_=`uniform vec3 diffuse;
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
}`,__=`#define LAMBERT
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
}`,M_=`#define LAMBERT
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
}`,S_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,T_=`#define NORMAL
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
}`,A_=`#define NORMAL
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
}`,E_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
}`,I_=`#define TOON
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
}`,L_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,U_=`uniform vec3 color;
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
}`,z_=`uniform float rotation;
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
}`,O_=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:ay,alphahash_pars_fragment:oy,alphamap_fragment:ly,alphamap_pars_fragment:cy,alphatest_fragment:hy,alphatest_pars_fragment:uy,aomap_fragment:fy,aomap_pars_fragment:dy,batching_pars_vertex:py,batching_vertex:my,begin_vertex:gy,beginnormal_vertex:xy,bsdfs:by,iridescence_fragment:yy,bumpmap_pars_fragment:vy,clipping_planes_fragment:_y,clipping_planes_pars_fragment:My,clipping_planes_pars_vertex:Sy,clipping_planes_vertex:wy,color_fragment:Ty,color_pars_fragment:Ay,color_pars_vertex:Ey,color_vertex:Ry,common:Cy,defaultnormal_vertex:Py,displacementmap_pars_vertex:Iy,displacementmap_vertex:Ly,emissivemap_fragment:Dy,emissivemap_pars_fragment:Ny,colorspace_fragment:Fy,colorspace_pars_fragment:Uy,envmap_fragment:zy,envmap_common_pars_fragment:Oy,envmap_pars_fragment:ky,envmap_pars_vertex:By,envmap_physical_pars_fragment:Zy,envmap_vertex:Gy,fog_vertex:Hy,fog_pars_vertex:Vy,fog_fragment:Wy,fog_pars_fragment:qy,gradientmap_pars_fragment:Xy,lightmap_pars_fragment:Ky,lights_lambert_fragment:jy,lights_lambert_pars_fragment:Yy,lights_pars_begin:Jy,lights_toon_fragment:$y,lights_toon_pars_fragment:Qy,lights_phong_fragment:ev,lights_phong_pars_fragment:tv,lights_physical_fragment:nv,lights_physical_pars_fragment:iv,lights_fragment_begin:sv,lights_fragment_maps:rv,lights_fragment_end:av,lightprobes_pars_fragment:ov,logdepthbuf_fragment:lv,logdepthbuf_pars_fragment:cv,logdepthbuf_pars_vertex:hv,logdepthbuf_vertex:uv,map_fragment:fv,map_pars_fragment:dv,map_particle_fragment:pv,map_particle_pars_fragment:mv,metalnessmap_fragment:gv,metalnessmap_pars_fragment:xv,morphinstance_vertex:bv,morphcolor_vertex:yv,morphnormal_vertex:vv,morphtarget_pars_vertex:_v,morphtarget_vertex:Mv,normal_fragment_begin:Sv,normal_fragment_maps:wv,normal_pars_fragment:Tv,normal_pars_vertex:Av,normal_vertex:Ev,normalmap_pars_fragment:Rv,clearcoat_normal_fragment_begin:Cv,clearcoat_normal_fragment_maps:Pv,clearcoat_pars_fragment:Iv,iridescence_pars_fragment:Lv,opaque_fragment:Dv,packing:Nv,premultiplied_alpha_fragment:Fv,project_vertex:Uv,dithering_fragment:zv,dithering_pars_fragment:Ov,roughnessmap_fragment:kv,roughnessmap_pars_fragment:Bv,shadowmap_pars_fragment:Gv,shadowmap_pars_vertex:Hv,shadowmap_vertex:Vv,shadowmask_pars_fragment:Wv,skinbase_vertex:qv,skinning_pars_vertex:Xv,skinning_vertex:Kv,skinnormal_vertex:jv,specularmap_fragment:Yv,specularmap_pars_fragment:Jv,tonemapping_fragment:Zv,tonemapping_pars_fragment:$v,transmission_fragment:Qv,transmission_pars_fragment:e_,uv_pars_fragment:t_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:a_,backgroundCube_vert:o_,backgroundCube_frag:l_,cube_vert:c_,cube_frag:h_,depth_vert:u_,depth_frag:f_,distance_vert:d_,distance_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:x_,linedashed_frag:b_,meshbasic_vert:y_,meshbasic_frag:v_,meshlambert_vert:__,meshlambert_frag:M_,meshmatcap_vert:S_,meshmatcap_frag:w_,meshnormal_vert:T_,meshnormal_frag:A_,meshphong_vert:E_,meshphong_frag:R_,meshphysical_vert:C_,meshphysical_frag:P_,meshtoon_vert:I_,meshtoon_frag:L_,points_vert:D_,points_frag:N_,shadow_vert:F_,shadow_frag:U_,sprite_vert:z_,sprite_frag:O_},_l=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new It(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:si,blending:Hr});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===ps&&(t.minFilter=Mn),new Ga(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},eu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ga(1,10,null),this._boxMesh=new _t(new It(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Hs||e.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=X0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=q0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tu(i,e,t){return new _l(i,{minFilter:ps,generateMipmaps:e,type:wn,colorSpace:ni,depthBuffer:t})}function Ya(i,e,t){return new Tt({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:si,blending:Hr,depthTest:!1,depthWrite:!1})}function q0(i){return Ya(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function X0(i){return Ya(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var k_=256,K0=256,B_=512,Ad=class{constructor(e){this._cubeMapGenerator=new eu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(xl(6/r),16),k_),o=Math.min(2*a,K0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tu(a,!1,!1),n.texture.minFilter=Mn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=G_());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Hs||e.mapping===cr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xl(s),K0),B_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function G_(){return Ya("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},bs={basic:{uniforms:jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:jn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:jn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:jn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:jn([Ee.points,Ee.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:jn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:jn([Ee.common,Ee.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:jn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:jn([Ee.sprite,Ee.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:jn([Ee.common,Ee.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:jn([Ee.lights,Ee.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};bs.physical={uniforms:jn([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var $h={r:0,b:0,g:0},H_=new ze,dg=new nt;dg.set(-1,0,0,0,1,0,0,0,1);function V_(i,e,t,n,s,r){let a=new Ae(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,p=new WeakMap,m=null;function y(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let b=T.mapping;(b===Hs||b===cr||b===ol||b===ll)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(R):T=e.get(T)}return T}function g(R){let T=R.background,b=p.get(R);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},p.set(R,b));let w=R.backgroundBlurriness;if(b.texture!==T||b.version!==T.pmremVersion||b.blurriness!==w){let z=T.image;if(!(z&&(T.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;m===null&&(m=new Ad(i)),b.renderTarget=m.fromTexture(T,w,b.renderTarget),b.texture!==T&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),T.addEventListener("dispose",b.onTextureDispose),b.texture=T),b.version=T.pmremVersion,b.blurriness=w}return b.renderTarget.texture}function x(R){let T=!1,b=y(R);b===null?A(a,o):b&&b.isColor&&(A(b,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,T){let b=y(T);b&&b.isCubeTexture?(c===void 0&&(c=new _t(new It(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:qr(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,z,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(H_.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dg),c.material.toneMapped=dt.getTransfer(b.colorSpace)!==Nt,(h!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new _t(new bt(2,2),new Tt({name:"BackgroundMaterial",uniforms:qr(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=dt.getTransfer(b.colorSpace)!==Nt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,T){R.getRGB($h,md(i)),t.buffers.color.setClear($h.r,$h.g,$h.b,T,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:x,addToRenderList:v,dispose:_}}function W_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,U,I,E,D){let k=!1,G=f(L,E,I,U);r!==G&&(r=G,c(r.object)),k=p(L,E,I,D),k&&m(L,E,I,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(L,U,I,E),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,U,I,E){let D=E.wireframe===!0,k=n[U.id];k===void 0&&(k={},n[U.id]=k);let G=L.isInstancedMesh===!0?L.id:0,X=k[G];X===void 0&&(X={},k[G]=X);let j=X[I.id];j===void 0&&(j={},X[I.id]=j);let J=j[D];return J===void 0&&(J=d(l()),j[D]=J),J}function d(L){let U=[],I=[],E=[];for(let D=0;D<t;D++)U[D]=0,I[D]=0,E[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:E,object:L,attributes:{},index:null}}function p(L,U,I,E){let D=r.attributes,k=U.attributes,G=0,X=I.getAttributes();for(let j in X)if(X[j].location>=0){let oe=D[j],he=k[j];if(he===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(he=L.instanceColor)),oe===void 0||oe.attribute!==he||he&&oe.data!==he.data)return!0;G++}return r.attributesNum!==G||r.index!==E}function m(L,U,I,E){let D={},k=U.attributes,G=0,X=I.getAttributes();for(let j in X)if(X[j].location>=0){let oe=k[j];oe===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor));let he={};he.attribute=oe,oe&&oe.data&&(he.data=oe.data),D[j]=he,G++}r.attributes=D,r.attributesNum=G,r.index=E}function y(){let L=r.newAttributes;for(let U=0,I=L.length;U<I;U++)L[U]=0}function g(L){x(L,0)}function x(L,U){let I=r.newAttributes,E=r.enabledAttributes,D=r.attributeDivisors;I[L]=1,E[L]===0&&(i.enableVertexAttribArray(L),E[L]=1),D[L]!==U&&(i.vertexAttribDivisor(L,U),D[L]=U)}function v(){let L=r.newAttributes,U=r.enabledAttributes;for(let I=0,E=U.length;I<E;I++)U[I]!==L[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function A(L,U,I,E,D,k,G){G===!0?i.vertexAttribIPointer(L,U,I,D,k):i.vertexAttribPointer(L,U,I,E,D,k)}function _(L,U,I,E){y();let D=E.attributes,k=I.getAttributes(),G=U.defaultAttributeValues;for(let X in k){let j=k[X];if(j.location>=0){let J=D[X];if(J===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let oe=J.normalized,he=J.itemSize,rt=e.get(J);if(rt===void 0)continue;let te=rt.buffer,Me=rt.type,Ie=rt.bytesPerElement,He=Me===i.INT||Me===i.UNSIGNED_INT||J.gpuType===fh;if(J.isInterleavedBufferAttribute){let be=J.data,Xe=be.isInterleavedBuffer===!0?be.stride:be.itemSize,an=J.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let We=0;We<j.locationSize;We++)x(j.location+We,be.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let We=0;We<j.locationSize;We++)g(j.location+We);i.bindBuffer(i.ARRAY_BUFFER,te);for(let We=0;We<j.locationSize;We++)A(j.location+We,he/j.locationSize,Me,oe,Xe*Ie,(an+he/j.locationSize*We)*Ie,He)}else{if(J.isInstancedBufferAttribute){for(let be=0;be<j.locationSize;be++)x(j.location+be,J.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let be=0;be<j.locationSize;be++)g(j.location+be);i.bindBuffer(i.ARRAY_BUFFER,te);for(let be=0;be<j.locationSize;be++)A(j.location+be,he/j.locationSize,Me,oe,he*Ie,he/j.locationSize*be*Ie,He)}}else if(G!==void 0){let oe=G[X];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(j.location,oe);break;case 3:i.vertexAttrib3fv(j.location,oe);break;case 4:i.vertexAttrib4fv(j.location,oe);break;default:i.vertexAttrib1fv(j.location,oe)}}}}v()}function R(){z();for(let L in n){let U=n[L];for(let I in U){let E=U[I];for(let D in E){let k=E[D];for(let G in k)h(k[G].object),delete k[G];delete E[D]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let I in U){let E=U[I];for(let D in E){let k=E[D];for(let G in k)h(k[G].object),delete k[G];delete E[D]}}delete n[L.id]}function b(L){for(let U in n){let I=n[U];for(let E in I){let D=I[E];if(D[L.id]===void 0)continue;let k=D[L.id];for(let G in k)h(k[G].object),delete k[G];delete D[L.id]}}}function w(L){for(let U in n){let I=n[U],E=L.isInstancedMesh===!0?L.id:0,D=I[E];if(D!==void 0){for(let k in D){let G=D[k];for(let X in G)h(G[X].object),delete G[X];delete D[k]}delete I[E],Object.keys(I).length===0&&delete n[U]}}}function z(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function q_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function X_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Ui&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==di&&b!==Kn&&!w&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:_,maxSamples:R,samples:T}}function K_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ji,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,A=v*4,_=x.clippingState||null;l.value=_,_=h(m,d,A,p);for(let R=0;R!==A;++R)_[R]=t[R];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,p,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=p+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let A=0,_=p;A!==y;++A,_+=4)a.copy(f[A]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var j0=256,j_=3,Y_=20,pg=256,mg=16,J_=3,Z_=new N,$_=new Ae,ja=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Z_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor($_));let g=new Ga(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(j0,xl(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===cr?this._setSize(e.image.length===0?j0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tu(e,!1,!1),n=Math.log2(e)-j_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q_(),this._integrationMaterial=e1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/mg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-J_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(pg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=t1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Q_(){return Ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pg}u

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
	`)}function e1(){return Ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mg}},`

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
	`)}function t1(){return Ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y_}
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
	`)}function n1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===ol||p===ll)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new _l(m.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===ol||p===ll,y=p===Hs||p===cr;if(m||y){let g=t.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new ja(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new ja(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,p){return p===ol?d.mapping=Hs:p===ll&&(d.mapping=cr),d}function l(d){let p=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function i1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ni("WebGLRenderer: "+n+" extension not supported."),s}}}function s1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,A=g.count>=65535?Ia:Pa,_=new A(Math.ceil(v/3)*6,1),R=_.array;if(y!==null){let b=y.array;x=y.version;for(let w=0,z=0;w<v;w+=3){let C=b[w+0],L=b[w+1],U=b[w+2];R[z++]=C,R[z++]=L,R[z++]=L,R[z++]=U,R[z++]=U,R[z++]=C}}else{x=g.version;for(let b=0,w=0;b<v;b+=3){let z=b+0,C=b+1,L=b+2;R[w++]=z,R[w++]=C,R[w++]=C,R[w++]=L,R[w++]=L,R[w++]=z}}_.version=x;let T=r.get(m);T&&e.remove(T),r.set(m,_)}function d(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function r1(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let y=0;for(let g=0;g<p;g++)y+=d[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,e,t){let n=new WeakMap,s=new wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let z=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;p===!0&&(A=1),m===!0&&(A=2),y===!0&&(A=3);let _=o.attributes.position.count*A,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*R*4*f),b=new zo(T,_,R,f);b.type=Kn,b.needsUpdate=!0;let w=A*4;for(let C=0;C<f;C++){let L=g[C],U=x[C],I=v[C],E=_*R*4*C;for(let D=0;D<L.count;D++){let k=D*w;p===!0&&(s.fromBufferAttribute(L,D),T[E+k+0]=s.x,T[E+k+1]=s.y,T[E+k+2]=s.z,T[E+k+3]=0),m===!0&&(s.fromBufferAttribute(U,D),T[E+k+4]=s.x,T[E+k+5]=s.y,T[E+k+6]=s.z,T[E+k+7]=0),y===!0&&(s.fromBufferAttribute(I,D),T[E+k+8]=s.x,T[E+k+9]=s.y,T[E+k+10]=s.z,T[E+k+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:b,size:new _e(_,R)},n.set(o,d),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function l1(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var c1={[Xf]:"LINEAR_TONE_MAPPING",[Kf]:"REINHARD_TONE_MAPPING",[jf]:"CINEON_TONE_MAPPING",[al]:"ACES_FILMIC_TONE_MAPPING",[Jf]:"AGX_TONE_MAPPING",[Zf]:"NEUTRAL_TONE_MAPPING",[Yf]:"CUSTOM_TONE_MAPPING"};function h1(i,e,t,n,s,r){let a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Zt;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let f=new Zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _t(h,f),p=new ks(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,v=null,A=[],_=!1,R=performance.now();this.setSize=function(T,b){a.setSize(T,b),o!==null&&o.setSize(T,b),l!==null&&l.setSize(T,b);for(let w=0;w<A.length;w++){let z=A[w];z.setSize&&z.setSize(T,b)}},this.setEffects=function(T){A=T,_=A.length>0&&A[0].isRenderPass===!0;let b=a.width,w=a.height;A.length>0&&o===null&&(o=new pn(b,w,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(b,w,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&A.some(C=>C.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&c===null&&(c=new Ns(b,w),r===!0&&(c.format=ms,c.type=Wr)),a.dispose(),a.depthTexture=z?c:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let C=0;C<A.length;C++){let L=A[C];L.setSize&&L.setSize(b,w),z&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,b){if(g||T.toneMapping===ds&&A.length===0)return!1;if(v=b,b!==null){let w=b.width,z=b.height;(a.width!==w||a.height!==z)&&this.setSize(w,z)}return _===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=ds,!0},this.hasRenderPass=function(){return _},this.end=function(T){T.toneMapping=x,g=!0;let b=performance.now(),w=(b-R)/1e3;R=b;let z=a,C=o;for(let L=0;L<A.length;L++){let U=A[L];U.enabled!==!1&&(U.render(T,C,z,w),U.needsSwap!==!1&&(z=C,C=C===o?l:o))}if(m!==T.outputColorSpace||y!==T.toneMapping){m=T.outputColorSpace,y=T.toneMapping,f.defines={},dt.getTransfer(m)===Nt&&(f.defines.SRGB_TRANSFER="");let L=c1[y];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=z.texture,T.setRenderTarget(v),T.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var gg=new Sn,xg=new Ns(1,1),bg=new Xo(1),yg=new zo,vg=new Bc,_g=new qo,Y0=[],J0=[],Z0=new Float32Array(16),$0=new Float32Array(9),Q0=new Float32Array(4);function Ja(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Y0[s];if(r===void 0&&(r=new Float32Array(s),Y0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function An(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function iu(i,e){let t=J0[e];t===void 0&&(t=new Int32Array(e),J0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function u1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2fv(this.addr,e),An(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;i.uniform3fv(this.addr,e),An(t,e)}}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4fv(this.addr,e),An(t,e)}}function m1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,n))return;Q0.set(n),i.uniformMatrix2fv(this.addr,!1,Q0),An(t,n)}}function g1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,n))return;$0.set(n),i.uniformMatrix3fv(this.addr,!1,$0),An(t,n)}}function x1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,n))return;Z0.set(n),i.uniformMatrix4fv(this.addr,!1,Z0),An(t,n)}}function b1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2iv(this.addr,e),An(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3iv(this.addr,e),An(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4iv(this.addr,e),An(t,e)}}function M1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2uiv(this.addr,e),An(t,e)}}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3uiv(this.addr,e),An(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4uiv(this.addr,e),An(t,e)}}function su(i){return i.version===0&&(i.compareFunction=ld,i.needsUpdate=!0),i}function A1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=su(xg):r=gg,t.setTexture2D(e||r,s)}function E1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vg,s)}function R1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=su(bg):r=_g,t.setTextureCube(e||r,s)}function C1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yg,s)}function P1(i){switch(i){case 5126:return u1;case 35664:return f1;case 35665:return d1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return x1;case 5124:case 35670:return b1;case 35667:case 35671:return y1;case 35668:case 35672:return v1;case 35669:case 35673:return _1;case 5125:return M1;case 36294:return S1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}function I1(i,e){i.uniform1fv(this.addr,e)}function L1(i,e){let t=Ja(e,this.size,2);i.uniform2fv(this.addr,t)}function D1(i,e){let t=Ja(e,this.size,3);i.uniform3fv(this.addr,t)}function N1(i,e){let t=Ja(e,this.size,4);i.uniform4fv(this.addr,t)}function F1(i,e){let t=Ja(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function U1(i,e){let t=Ja(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function z1(i,e){let t=Ja(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function O1(i,e){i.uniform1iv(this.addr,e)}function k1(i,e){i.uniform2iv(this.addr,e)}function B1(i,e){i.uniform3iv(this.addr,e)}function G1(i,e){i.uniform4iv(this.addr,e)}function H1(i,e){i.uniform1uiv(this.addr,e)}function V1(i,e){i.uniform2uiv(this.addr,e)}function W1(i,e){i.uniform3uiv(this.addr,e)}function q1(i,e){i.uniform4uiv(this.addr,e)}function X1(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=su(xg):a=gg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function K1(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vg,r[a])}function j1(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=su(bg):a=_g;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Y1(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yg,r[a])}function J1(i){switch(i){case 5126:return I1;case 35664:return L1;case 35665:return D1;case 35666:return N1;case 35674:return F1;case 35675:return U1;case 35676:return z1;case 5124:case 35670:return O1;case 35667:case 35671:return k1;case 35668:case 35672:return B1;case 35669:case 35673:return G1;case 5125:return H1;case 36294:return V1;case 36295:return W1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return j1;case 36289:case 36303:case 36311:case 36292:return Y1}}var Ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=P1(t.type)}},Rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J1(t.type)}},Cd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},wd=/(\w+)(\])?(\[|\.)?/g;function eg(i,e){i.seq.push(e),i.map[e.id]=e}function Z1(i,e,t){let n=i.name,s=n.length;for(wd.lastIndex=0;;){let r=wd.exec(n),a=wd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){eg(t,c===void 0?new Ed(o,i,e):new Rd(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Cd(o),eg(t,f)),t=f}}}var Ka=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Z1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function tg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $1=37297,Q1=0;function eM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ng=new nt;function tM(i){dt._getMatrix(ng,dt.workingColorSpace,i);let e=`mat3( ${ng.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Fo:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ig(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+eM(i.getShaderSource(e),o)}else return r}function nM(i,e){let t=tM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iM={[Xf]:"Linear",[Kf]:"Reinhard",[jf]:"Cineon",[al]:"ACESFilmic",[Jf]:"AgX",[Zf]:"Neutral",[Yf]:"Custom"};function sM(i,e){let t=iM[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qh=new N;function rM(){dt.getLuminanceCoefficients(Qh);let i=Qh.x.toFixed(4),e=Qh.y.toFixed(4),t=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function oM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function vl(i){return i!==""}function sg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pd(i){return i.replace(cM,hM)}function hM(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pd(t)}var uM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ag(i){return i.replace(uM,fM)}function fM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function og(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var dM={[Gr]:"SHADOWMAP_TYPE_PCF",[Ha]:"SHADOWMAP_TYPE_VSM"};function pM(i){return dM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mM={[cr]:"ENVMAP_MODE_REFRACTION"};function gM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xM={[qf]:"ENVMAP_BLENDING_MULTIPLY",[A0]:"ENVMAP_BLENDING_MIX",[E0]:"ENVMAP_BLENDING_ADD"};function bM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xM[i.combine]||"ENVMAP_BLENDING_NONE"}function yM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=pM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gM(t),f=bM(t),d=aM(t),p=oM(r),m=s.createProgram(),y,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(vl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(vl).join(`
`),g.length>0&&(g+=`
`)):(y=[og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),g=[og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?ut.tonemapping_pars_fragment:"",t.toneMapping!==ds?sM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,nM("linearToOutputTexel",t.outputColorSpace),rM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vl).join(`
`)),a=Pd(a),a=sg(a,t),a=rg(a,t),o=Pd(o),o=sg(o,t),o=rg(o,t),a=ag(a),o=ag(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+y+a,A=x+g+o,_=tg(s,s.VERTEX_SHADER,v),R=tg(s,s.FRAGMENT_SHADER,A);s.attachShader(m,_),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(R)||"",E=L.trim(),D=U.trim(),k=I.trim(),G=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,R);else{let j=ig(s,_,"vertex"),J=ig(s,R,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+j+`
`+J)}else E!==""?Be("WebGLProgram: Program Info Log:",E):(D===""||k==="")&&(X=!1);X&&(C.diagnostics={runnable:G,programLog:E,vertexShader:{log:D,prefix:y},fragmentShader:{log:k,prefix:g}})}s.deleteShader(_),s.deleteShader(R),b=new Ka(s,m),w=lM(s,m)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,$1)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=R,this}var vM=0,Id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ld(e),t.set(e,n)),n}},Ld=class{constructor(e){this.id=vM++,this.code=e,this.usedTimes=0}};function _M(i){return i===hr||i===pl||i===ml}function MM(i,e,t,n,s,r){let a=new Oo,o=new Id,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,w,z,C,L,U){let I=C.fog,E=L.geometry,D=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,G=e.get(b.envMap||D,k),X=d[b.type],j=n.precision;b.precision!==null&&(j=n.getMaxPrecision(b.precision),j!==b.precision&&Be("WebGLProgram.getParameters:",b.precision,"not supported, using",j,"instead."));let J=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,oe=J!==void 0?J.length:0,he=0;E.morphAttributes.position!==void 0&&(he=1),E.morphAttributes.normal!==void 0&&(he=2),E.morphAttributes.color!==void 0&&(he=3);let rt,te,Me,Ie;if(X){let Te=bs[X];rt=Te.vertexShader,te=Te.fragmentShader}else{rt=b.vertexShader,te=b.fragmentShader;let Te=o.getVertexShaderStage(b),ct=o.getFragmentShaderStage(b);o.update(b,Te,ct),Me=Te.id,Ie=ct.id}let He=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Xe=L.isInstancedMesh===!0,an=L.isBatchedMesh===!0,We=!!b.map,yt=!!b.matcap,Bt=!!G,ft=Bt&&G.isPMREMTexture===!0,V=!!b.aoMap,Z=!!b.lightMap,ce=!!b.bumpMap&&b.wireframe===!1,ye=!!b.normalMap,Le=!!b.displacementMap,Pe=!!b.emissiveMap,lt=!!b.metalnessMap,Qe=!!b.roughnessMap,Dt=b.anisotropy>0,B=b.clearcoat>0,Qn=b.diffuseRoughness>0,en=b.dispersion>0,tn=b.retroreflectivity>0,pe=b.iridescence>0,yn=b.sheen>0,Ke=b.transmission>0,it=Dt&&!!b.anisotropyMap,P=B&&!!b.clearcoatMap,M=B&&!!b.clearcoatNormalMap,W=B&&!!b.clearcoatRoughnessMap,ie=Qn&&!!b.diffuseRoughnessMap,ne=pe&&!!b.iridescenceMap,ue=pe&&!!b.iridescenceThicknessMap,me=yn&&!!b.sheenColorMap,Q=yn&&!!b.sheenRoughnessMap,ee=!!b.specularMap,fe=!!b.specularColorMap,Ne=!!b.specularIntensityMap,F=Ke&&!!b.transmissionMap,$=Ke&&!!b.thicknessMap,se=!!b.gradientMap,le=!!b.alphaMap,ve=b.alphaTest>0,we=!!b.alphaHash,je=!!b.extensions,re=ds;b.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(re=i.toneMapping);let ot=ft?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ke={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:rt,fragmentShader:te,defines:b.defines,customVertexShaderID:Me,customFragmentShaderID:Ie,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:j,batching:an,batchingColor:an&&L._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&L.instanceColor!==null,instancingMorph:Xe&&L.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:We,matcap:yt,envMap:Bt,envMapMode:Bt&&G.mapping,envMapPMREM:ft,envMapMaxLod:ft?ot.length-1:null,envMapSize:ft?ot[0].width:null,aoMap:V,lightMap:Z,bumpMap:ce,normalMap:ye,displacementMap:Le,emissiveMap:Pe,normalMapObjectSpace:ye&&b.normalMapType===I0,normalMapTangentSpace:ye&&b.normalMapType===Yh,packedNormalMap:ye&&b.normalMapType===Yh&&_M(b.normalMap.format),metalnessMap:lt,roughnessMap:Qe,anisotropy:Dt,anisotropyMap:it,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:Qn,diffuseRoughnessMap:ie,dispersion:en,retroreflection:tn,iridescence:pe,iridescenceMap:ne,iridescenceThicknessMap:ue,sheen:yn,sheenColorMap:me,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:fe,specularIntensityMap:Ne,transmission:Ke,transmissionMap:F,thicknessMap:$,gradientMap:se,opaque:b.transparent===!1&&b.blending===Va&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:ve,alphaHash:we,combine:b.combine,mapUv:We&&p(b.map.channel),aoMapUv:V&&p(b.aoMap.channel),lightMapUv:Z&&p(b.lightMap.channel),bumpMapUv:ce&&p(b.bumpMap.channel),normalMapUv:ye&&p(b.normalMap.channel),displacementMapUv:Le&&p(b.displacementMap.channel),emissiveMapUv:Pe&&p(b.emissiveMap.channel),metalnessMapUv:lt&&p(b.metalnessMap.channel),roughnessMapUv:Qe&&p(b.roughnessMap.channel),anisotropyMapUv:it&&p(b.anisotropyMap.channel),clearcoatMapUv:P&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(b.sheenRoughnessMap.channel),specularMapUv:ee&&p(b.specularMap.channel),specularColorMapUv:fe&&p(b.specularColorMap.channel),specularIntensityMapUv:Ne&&p(b.specularIntensityMap.channel),transmissionMapUv:F&&p(b.transmissionMap.channel),thicknessMapUv:$&&p(b.thicknessMap.channel),alphaMapUv:le&&p(b.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(ye||Dt),vertexNormals:!!E.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!E.attributes.uv&&(We||le),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||E.attributes.normal===void 0&&ye===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:be,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:he,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:We&&b.map.isVideoTexture===!0&&dt.getTransfer(b.map.colorSpace)===Nt,decodeVideoTextureEmissive:Pe&&b.emissiveMap.isVideoTexture===!0&&dt.getTransfer(b.emissiveMap.colorSpace)===Nt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===dn,flipSided:b.side===si,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:je&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&b.extensions.multiDraw===!0||an)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function y(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let z in b.defines)w.push(z),w.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(g(w,b),x(w,b)),w.push(b.customProgramCacheKey),w.join()}function g(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function x(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let w=d[b.type],z;if(w){let C=bs[w];z=bl.clone(C.uniforms)}else z=b.uniforms;return z}function A(b,w){let z=h.get(w);return z!==void 0?++z.usedTimes:(z=new yM(i,w,b,s),c.push(z),h.set(w,z)),z}function _(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function R(b){o.remove(b)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:_,releaseShaderCache:R,programs:c,dispose:T}}function SM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,y,g,x){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},i[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=m,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=g,v.group=x),e++,v}function l(d,p,m,y,g,x,v){v.reversedDepth===!0&&(g=-g);let A=o(d,p,m,y,g,x);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):t.push(A)}function c(d,p,m,y,g,x){let v=o(d,p,m,y,g,x);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,p){t.length>1&&t.sort(d||wM),n.length>1&&n.sort(p||lg),s.length>1&&s.sort(p||lg)}function f(){for(let d=e,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function TM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new cg,i.set(n,[a])):s>=r.length?(a=new cg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function AM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ae};break;case"SpotLight":t={position:new N,direction:new N,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function EM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var RM=0;function CM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function PM(i){let e=new AM,t=EM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ze,a=new ze;function o(c){let h=0,f=0,d=0,p=0,m=0,y=0,g=0,x=0,v=0,A=0,_=0,R=0,T=0,b=0,w=0,z=0;c.sort(CM);for(let L=0,U=c.length;L<U;L++){let I=c[L],E=I.color,D=I.intensity,k=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===hr?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=E.r*D,f+=E.g*D,d+=E.b*D;else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=G;let oe=j.getViewportCount();for(let he=0;he<oe;he++)n.sunShadowMatrix[y+he]=j.getMatrix(he),n.sunShadowCascade[y+he]=j._cascadeData[he];y+=oe,m++}n.sun[p]=X,p++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=I.shadow.matrix,R++}n.directional[g]=X,g++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(E).multiplyScalar(D),X.distance=k,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[v]=X;let j=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,j.updateMatrices(I),I.castShadow&&z++),n.spotLightMatrix[v]=j.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=G,b++}v++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(E).multiplyScalar(D),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[A]=X,A++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let j=I.shadow,J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,J.shadowCameraNear=j.camera.near,J.shadowCameraFar=j.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=I.shadow.matrix,T++}n.point[x]=X,x++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(D),X.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[_]=X,_++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==x||C.spotLength!==v||C.rectAreaLength!==A||C.hemiLength!==_||C.numSunShadows!==m||C.numDirectionalShadows!==R||C.numPointShadows!==T||C.numSpotShadows!==b||C.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=g,n.spot.length=v,n.rectArea.length=A,n.point.length=x,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-z,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=z,C.sunLength=p,C.directionalLength=g,C.pointLength=x,C.spotLength=v,C.rectAreaLength=A,C.hemiLength=_,C.numSunShadows=m,C.numDirectionalShadows=R,C.numPointShadows=T,C.numSpotShadows=b,C.numSpotMaps=w,n.version=RM++)}function l(c,h){let f=0,d=0,p=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let _=c[v];if(_.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(x),f++}else if(_.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),d++}else if(_.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(_.width*.5,0,0),R.halfHeight.set(0,_.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(x),p++}else if(_.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function hg(i){let e=new PM(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function IM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new hg(i),e.set(s,[o])):r>=a.length?(o=new hg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var LM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DM=`uniform sampler2D shadow_pass;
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
}`,NM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],FM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],ug=new ze,yl=new N,Td=new N;function UM(i,e,t){let n=new or,s=new _e,r=new _e,a=new wt,o=new $c,l=new Qc,c={},h=t.maxTextureSize,f={[fs]:si,[si]:fs,[dn]:dn},d=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:LM,fragmentShader:DM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Zt;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _t(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let x=this.type;this.render=function(T,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===c0&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let z=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Hr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=x!==this.type;I&&b.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(D=>D.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,D=T.length;E<D;E++){let k=T[E],G=k.shadow;if(G===void 0){Be("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let X=G.getFrameExtents();s.multiply(X),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,G.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=j,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ha){if(k.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new pn(s.x,s.y,{format:hr,type:wn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),G.map.texture.name=k.name+".shadowMap",G.map.depthTexture=new Ns(s.x,s.y,Kn),G.map.depthTexture.name=k.name+".shadowMapDepth",G.map.depthTexture.format=as,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xt,G.map.depthTexture.magFilter=Xt}else k.isPointLight?(G.map=new _l(s.x),G.map.depthTexture=new Xo(s.x,Zi)):(G.map=new pn(s.x,s.y),G.map.depthTexture=new Ns(s.x,s.y,Zi)),G.map.depthTexture.name=k.name+".shadowMap",G.map.depthTexture.format=as,this.type===Gr?(G.map.depthTexture.compareFunction=j?od:ad,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xt,G.map.depthTexture.magFilter=Xt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let J=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();k.isPointLight!==!0&&G.updateMatrices(k,w);let oe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let he=0;he<J;he++){let rt=G.getCamera(he);if(k.isPointLight){let te=G.camera,Me=G.matrix,Ie=k.distance||te.far;Ie!==te.far&&(te.far=Ie,te.updateProjectionMatrix()),yl.setFromMatrixPosition(k.matrixWorld),te.position.copy(yl),Td.copy(te.position),Td.add(NM[he]),te.up.copy(FM[he]),te.lookAt(Td),te.updateMatrixWorld(),Me.makeTranslation(-yl.x,-yl.y,-yl.z),ug.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ug,te.coordinateSystem,te.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,he),i.clear();else{he===0&&(i.setRenderTarget(G.map),i.clear());let te=G.getViewport(he);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),U.viewport(a)}n=G.getFrustum(he),_(b,w,rt,k,oe,this.type)}G.isPointLightShadow!==!0&&this.type===Ha&&v(G,w),G.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(z,C,L)};function v(T,b){let w=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new pn(s.x,s.y,{format:hr,type:wn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,w,d,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,w,p,y,null)}function A(T,b,w,z){let C=null,L=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)C=L;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let U=C.uuid,I=b.uuid,E=c[U];E===void 0&&(E={},c[U]=E);let D=E[I];D===void 0&&(D=C.clone(),E[I]=D,b.addEventListener("dispose",R)),C=D}if(C.visible=b.visible,C.wireframe=b.wireframe,z===Ha?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:f[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=w}return C}function _(T,b,w,z,C,L){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Ha)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let E=e.update(T),D=T.material;if(Array.isArray(D)){let k=E.groups;for(let G=0,X=k.length;G<X;G++){let j=k[G],J=D[j.materialIndex];if(J&&J.visible){let oe=A(T,J,z,L);T.onBeforeShadow(i,T,b,w,E,oe,j),i.renderBufferDirect(w,null,E,oe,T,j),T.onAfterShadow(i,T,b,w,E,oe,j)}}}else if(D.visible){let k=A(T,D,z,L);T.onBeforeShadow(i,T,b,w,E,k,null),i.renderBufferDirect(w,null,E,k,T,null),T.onAfterShadow(i,T,b,w,E,k,null)}}let I=T.children;for(let E=0,D=I.length;E<D;E++)_(I[E],b,w,z,C,L)}function R(T){T.target.removeEventListener("dispose",R);for(let w in c){let z=c[w],C=T.target.uuid;C in z&&(z[C].dispose(),delete z[C])}}}function zM(i,e){function t(){let F=!1,$=new wt,se=null,le=new wt(0,0,0,0);return{setMask:function(ve){se!==ve&&!F&&(i.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){F=ve},setClear:function(ve,we,je,re,ot){ot===!0&&(ve*=re,we*=re,je*=re),$.set(ve,we,je,re),le.equals($)===!1&&(i.clearColor(ve,we,je,re),le.copy($))},reset:function(){F=!1,se=null,le.set(-1,0,0,0)}}}function n(){let F=!1,$=!1,se=null,le=null,ve=null;return{setReversed:function(we){if($!==we){let je=e.get("EXT_clip_control");we?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),$=we;let re=ve;ve=null,this.setClear(re)}},getReversed:function(){return $},setTest:function(we){we?be(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(we){se!==we&&!F&&(i.depthMask(we),se=we)},setFunc:function(we){if($&&(we=G0[we]),le!==we){switch(we){case Ic:i.depthFunc(i.NEVER);break;case Lc:i.depthFunc(i.ALWAYS);break;case Dc:i.depthFunc(i.LESS);break;case Ma:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=we}},setLocked:function(we){F=we},setClear:function(we){ve!==we&&(ve=we,$&&(we=1-we),i.clearDepth(we))},reset:function(){F=!1,se=null,le=null,ve=null,$=!1}}}function s(){let F=!1,$=null,se=null,le=null,ve=null,we=null,je=null,re=null,ot=null;return{setTest:function(ke){F||(ke?be(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(ke){$!==ke&&!F&&(i.stencilMask(ke),$=ke)},setFunc:function(ke,Te,ct){(se!==ke||le!==Te||ve!==ct)&&(i.stencilFunc(ke,Te,ct),se=ke,le=Te,ve=ct)},setOp:function(ke,Te,ct){(we!==ke||je!==Te||re!==ct)&&(i.stencilOp(ke,Te,ct),we=ke,je=Te,re=ct)},setLocked:function(ke){F=ke},setClear:function(ke){ot!==ke&&(i.clearStencil(ke),ot=ke)},reset:function(){F=!1,$=null,se=null,le=null,ve=null,we=null,je=null,re=null,ot=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},p=new WeakMap,m=[],y=null,g=!1,x=null,v=null,A=null,_=null,R=null,T=null,b=null,w=new Ae(0,0,0),z=0,C=!1,L=null,U=null,I=null,E=null,D=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,X=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=X>=1):j.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=X>=2);let J=null,oe={},he=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),te=new wt().fromArray(he),Me=new wt().fromArray(rt);function Ie(F,$,se,le){let ve=new Uint8Array(4),we=i.createTexture();i.bindTexture(F,we),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<se;je++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D($+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return we}let He={};He[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(i.DEPTH_TEST),a.setFunc(Ma),ye(!1),Le(Gf),be(i.CULL_FACE),Z(Hr);function be(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Xe(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function an(F,$){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[F]===$?!1:(i.bindFramebuffer(F,$),d[F]=$,!0)}function We(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function yt(F,$){let se=m,le=!1;if(F){se=p.get($),se===void 0&&(se=[],p.set($,se));let ve=F.textures;if(se.length!==ve.length||se[0]!==i.COLOR_ATTACHMENT0){for(let we=0,je=ve.length;we<je;we++)se[we]=i.COLOR_ATTACHMENT0+we;se.length=ve.length,le=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,le=!0);le&&i.drawBuffers(se)}function Bt(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let ft={[Vr]:i.FUNC_ADD,[h0]:i.FUNC_SUBTRACT,[u0]:i.FUNC_REVERSE_SUBTRACT};ft[f0]=i.MIN,ft[d0]=i.MAX;let V={[p0]:i.ZERO,[hh]:i.ONE,[m0]:i.SRC_COLOR,[Wf]:i.SRC_ALPHA,[_0]:i.SRC_ALPHA_SATURATE,[y0]:i.DST_COLOR,[x0]:i.DST_ALPHA,[g0]:i.ONE_MINUS_SRC_COLOR,[rl]:i.ONE_MINUS_SRC_ALPHA,[v0]:i.ONE_MINUS_DST_COLOR,[b0]:i.ONE_MINUS_DST_ALPHA,[M0]:i.CONSTANT_COLOR,[S0]:i.ONE_MINUS_CONSTANT_COLOR,[w0]:i.CONSTANT_ALPHA,[T0]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(F,$,se,le,ve,we,je,re,ot,ke){if(F===Hr){g===!0&&(Xe(i.BLEND),g=!1);return}if(g===!1&&(be(i.BLEND),g=!0),F!==ch){if(F!==x||ke!==C){if((v!==Vr||R!==Vr)&&(i.blendEquation(i.FUNC_ADD),v=Vr,R=Vr),ke)switch(F){case Va:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Un:i.blendFunc(i.ONE,i.ONE);break;case Hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",F);break}else switch(F){case Va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Un:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hf:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vf:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",F);break}A=null,_=null,T=null,b=null,w.set(0,0,0),z=0,x=F,C=ke}return}ve=ve||$,we=we||se,je=je||le,($!==v||ve!==R)&&(i.blendEquationSeparate(ft[$],ft[ve]),v=$,R=ve),(se!==A||le!==_||we!==T||je!==b)&&(i.blendFuncSeparate(V[se],V[le],V[we],V[je]),A=se,_=le,T=we,b=je),(re.equals(w)===!1||ot!==z)&&(i.blendColor(re.r,re.g,re.b,ot),w.copy(re),z=ot),x=F,C=!1}function ce(F,$){F.side===dn?Xe(i.CULL_FACE):be(i.CULL_FACE);let se=F.side===si;$&&(se=!se),ye(se),F.blending===Va&&F.transparent===!1?Z(Hr):Z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let le=F.stencilWrite;o.setTest(le),le&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),lt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(F){L!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),L=F)}function Le(F){F!==o0?(be(i.CULL_FACE),F!==U&&(F===Gf?i.cullFace(i.BACK):F===l0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),U=F}function Pe(F){F!==I&&(G&&i.lineWidth(F),I=F)}function lt(F,$,se){F?(be(i.POLYGON_OFFSET_FILL),(E!==$||D!==se)&&(E=$,D=se,a.getReversed()&&($=-$,se=-se),i.polygonOffset($,se))):Xe(i.POLYGON_OFFSET_FILL)}function Qe(F){F?be(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function Dt(F){F===void 0&&(F=i.TEXTURE0+k-1),J!==F&&(i.activeTexture(F),J=F)}function B(F,$,se){se===void 0&&(J===null?se=i.TEXTURE0+k-1:se=J);let le=oe[se];le===void 0&&(le={type:void 0,texture:void 0},oe[se]=le),(le.type!==F||le.texture!==$)&&(J!==se&&(i.activeTexture(se),J=se),i.bindTexture(F,$||He[F]),le.type=F,le.texture=$)}function Qn(){let F=oe[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function en(){try{i.compressedTexImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function tn(){try{i.compressedTexImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function pe(){try{i.texSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function yn(){try{i.texSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function P(){try{i.texStorage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function M(){try{i.texStorage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function ie(){try{i.texImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function ne(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function ue(F,$){f[F]!==$&&(i.pixelStorei(F,$),f[F]=$)}function me(F){te.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),te.copy(F))}function Q(F){Me.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Me.copy(F))}function ee(F,$){let se=c.get($);se===void 0&&(se=new WeakMap,c.set($,se));let le=se.get(F);le===void 0&&(le=i.getUniformBlockIndex($,F.name),i.uniformBlockBinding($,le,le),se.set(F,le))}function fe(F,$,se){let ve=c.get($).get(F);l[ve]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,se),l[ve]=se)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},J=null,oe={},d={},l={},p=new WeakMap,m=[],y=null,g=!1,x=null,v=null,A=null,_=null,R=null,T=null,b=null,w=new Ae(0,0,0),z=0,C=!1,L=null,U=null,I=null,E=null,D=null,te.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:Xe,bindFramebuffer:an,getBoundFramebuffer:We,drawBuffers:yt,useProgram:Bt,setBlending:Z,setMaterial:ce,setFlipSided:ye,setCullFace:Le,setLineWidth:Pe,setPolygonOffset:lt,setScissorTest:Qe,activeTexture:Dt,bindTexture:B,unbindTexture:Qn,compressedTexImage2D:en,compressedTexImage3D:tn,texImage2D:W,texImage3D:ie,pixelStorei:ue,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:fe,texStorage2D:P,texStorage3D:M,texSubImage2D:pe,texSubImage3D:yn,compressedTexSubImage2D:Ke,compressedTexSubImage3D:it,scissor:me,viewport:Q,reset:Ne}}function OM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,f=new Set,d,p=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,M){return g?new OffscreenCanvas(P,M):Ta("canvas")}function v(P,M,W){let ie=1,ne=it(P);if((ne.width>W||ne.height>W)&&(ie=W/Math.max(ne.width,ne.height)),ie<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ue=Math.floor(ie*ne.width),me=Math.floor(ie*ne.height);d===void 0&&(d=x(ue,me));let Q=M?x(ue,me):d;return Q.width=ue,Q.height=me,Q.getContext("2d").drawImage(P,0,0,ue,me),Be("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ue+"x"+me+")."),Q}else return"data"in P&&Be("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function A(P){return P.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){i.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,M,W,ie,ne,ue=!1){if(P!==null){if(i[P]!==void 0)return i[P];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let me;ie&&(me=e.get("EXT_texture_norm16"),me||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&me&&(Q=me.R16_EXT),W===i.SHORT&&me&&(Q=me.R16_SNORM_EXT)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),M===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&me&&(Q=me.RG16_EXT),W===i.SHORT&&me&&(Q=me.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_SHORT&&me&&(Q=me.RGB16_EXT),W===i.SHORT&&me&&(Q=me.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),M===i.RGBA){let ee=ue?Fo:dt.getTransfer(ne);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=ee===Nt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&me&&(Q=me.RGBA16_EXT),W===i.SHORT&&me&&(Q=me.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(P,M){let W;return P?M===null||M===Zi||M===Wr?W=i.DEPTH24_STENCIL8:M===Kn?W=i.DEPTH32F_STENCIL8:M===qa&&(W=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Zi||M===Wr?W=i.DEPTH_COMPONENT24:M===Kn?W=i.DEPTH_COMPONENT32F:M===qa&&(W=i.DEPTH_COMPONENT16),W}function w(P,M){return A(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xt&&P.minFilter!==Mn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function z(P){let M=new WeakRef(P);n.get(P).__ref=M,m.add(M),y.register(P,M,M)}function C(P){let M=n.get(P).__ref;M!==void 0&&(m.delete(M),y.unregister(M))}function L(P){I(P.target)}function U(P){E(P.target)}function I(P){P.removeEventListener("dispose",L),C(P),k(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function E(P){P.removeEventListener("dispose",U),C(P),X(P)}function D(){for(let P of m){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?E(M):I(M))}m.clear(),f.clear()}function k(P){let M=n.get(P);if(M.__webglInit===void 0)return;let W=P.source,ie=p.get(W);if(ie){let ne=ie[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&G(P),Object.keys(ie).length===0&&p.delete(W)}n.remove(P)}function G(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let W=P.source,ie=p.get(W);delete ie[M.__cacheKey],a.memory.textures--}function X(P){let M=n.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&I(W),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let ue=0;ue<M.__webglFramebuffer[ne].length;ue++)i.deleteFramebuffer(M.__webglFramebuffer[ne][ue]);else i.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[ne]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ie=P.textures;for(let ne=0,ue=ie.length;ne<ue;ne++){let me=n.get(ie[ne]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ie[ne])}n.remove(P)}let j=0;function J(){j=0}function oe(){return j}function he(P){j=P}function rt(){let P=j;return P>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function te(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function Me(P,M){let W=n.get(P);if(P.isVideoTexture&&yn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ie=P.image;if(ie===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,P,M);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function Ie(P,M){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Z(W,P,M);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function He(P,M){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Z(W,P,M);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function be(P,M){let W=n.get(P);if(P.version>0&&W.__version!==P.version){ce(W,P,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let Xe={[Fn]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},an={[Xt]:i.NEAREST,[Wa]:i.NEAREST_MIPMAP_NEAREST,[cl]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[uh]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},We={[D0]:i.NEVER,[ld]:i.ALWAYS,[N0]:i.LESS,[ad]:i.LEQUAL,[F0]:i.EQUAL,[od]:i.GEQUAL,[U0]:i.GREATER,[z0]:i.NOTEQUAL};function yt(P,M){let W=M.magFilter,ie=M.minFilter;if(M.type===Kn&&M.format!==as&&M.format!==ms&&e.has("OES_texture_float_linear")===!1&&((W!==Xt||ie!==Xt&&ie!==Wa)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Xt,ie=ie!==Xt&&ie!==Mn&&M.mipmaps.length>0?Wa:Xt),i.texParameteri(P,i.TEXTURE_WRAP_S,Xe[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Xe[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Xe[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,an[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,an[ie]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,We[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Xt||M.minFilter!==cl&&M.minFilter!==ps||M.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Bt(P,M){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",L),z(M));let ie=M.source,ne=p.get(ie);ne===void 0&&(ne={},p.set(ie,ne));let ue=te(M);if(ue!==P.__cacheKey){ne[ue]===void 0&&(ne[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[ue].usedTimes++;let me=ne[P.__cacheKey];me!==void 0&&(ne[P.__cacheKey].usedTimes--,me.usedTimes===0&&G(M)),P.__cacheKey=ue,P.__webglTexture=ne[ue].texture}return W}function ft(P,M,W){return Math.floor(Math.floor(P/W)/M)}function V(P,M,W,ie){let ue=P.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,ie,M.data);else{ue.sort((Ne,F)=>Ne.start-F.start);let me=0;for(let Ne=1;Ne<ue.length;Ne++){let F=ue[me],$=ue[Ne],se=F.start+F.count,le=ft($.start,M.width,4),ve=ft(F.start,M.width,4);$.start<=se+1&&le===ve&&ft($.start+$.count-1,M.width,4)===le?F.count=Math.max(F.count,$.start+$.count-F.start):(++me,ue[me]=$)}ue.length=me+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ne=0,F=ue.length;Ne<F;Ne++){let $=ue[Ne],se=Math.floor($.start/4),le=Math.ceil($.count/4),ve=se%M.width,we=Math.floor(se/M.width),je=le,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,ve,we,je,re,W,ie,M.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function Z(P,M,W){let ie=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=i.TEXTURE_3D);let ne=Bt(P,M),ue=M.source;t.bindTexture(ie,P.__webglTexture,i.TEXTURE0+W);let me=n.get(ue);if(ue.version!==me.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let re=dt.getPrimaries(dt.workingColorSpace),ot=M.colorSpace===Vs?null:dt.getPrimaries(M.colorSpace),ke=M.colorSpace===Vs||re===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=v(M.image,!1,s.maxTextureSize);ee=Ke(M,ee);let fe=r.convert(M.format,M.colorSpace),Ne=r.convert(M.type),F=T(M.internalFormat,fe,Ne,M.normalized,M.colorSpace,M.isVideoTexture);yt(ie,M);let $,se=M.mipmaps,le=M.isVideoTexture!==!0,ve=me.__version===void 0||ne===!0,we=ue.dataReady,je=w(M,ee);if(M.isDepthTexture)F=b(M.format===ms,M.type),ve&&(le?t.texStorage2D(i.TEXTURE_2D,1,F,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,F,ee.width,ee.height,0,fe,Ne,null));else if(M.isDataTexture)if(se.length>0){le&&ve&&t.texStorage2D(i.TEXTURE_2D,je,F,se[0].width,se[0].height);for(let re=0,ot=se.length;re<ot;re++)$=se[re],le?we&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,fe,Ne,$.data):t.texImage2D(i.TEXTURE_2D,re,F,$.width,$.height,0,fe,Ne,$.data);M.generateMipmaps=!1}else le?(ve&&t.texStorage2D(i.TEXTURE_2D,je,F,ee.width,ee.height),we&&V(M,ee,fe,Ne)):t.texImage2D(i.TEXTURE_2D,0,F,ee.width,ee.height,0,fe,Ne,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){le&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,F,se[0].width,se[0].height,ee.depth);for(let re=0,ot=se.length;re<ot;re++)if($=se[re],M.format!==Ui)if(fe!==null)if(le){if(we)if(M.layerUpdates.size>0){let ke=bd($.width,$.height,M.format,M.type);for(let Te of M.layerUpdates){let ct=$.data.subarray(Te*ke/$.data.BYTES_PER_ELEMENT,(Te+1)*ke/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Te,$.width,$.height,1,fe,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,ee.depth,fe,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,F,$.width,$.height,ee.depth,0,$.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,ee.depth,fe,Ne,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,F,$.width,$.height,ee.depth,0,fe,Ne,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{le&&ve&&t.texStorage2D(i.TEXTURE_2D,je,F,se[0].width,se[0].height);for(let re=0,ot=se.length;re<ot;re++)$=se[re],M.format!==Ui?fe!==null?le?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,fe,$.data):t.compressedTexImage2D(i.TEXTURE_2D,re,F,$.width,$.height,0,$.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?we&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,fe,Ne,$.data):t.texImage2D(i.TEXTURE_2D,re,F,$.width,$.height,0,fe,Ne,$.data)}else if(M.isDataArrayTexture)if(le){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,F,ee.width,ee.height,ee.depth),we)if(M.layerUpdates.size>0){let re=bd(ee.width,ee.height,M.format,M.type);for(let ot of M.layerUpdates){let ke=ee.data.subarray(ot*re/ee.data.BYTES_PER_ELEMENT,(ot+1)*re/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ee.width,ee.height,1,fe,Ne,ke)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ne,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ee.width,ee.height,ee.depth,0,fe,Ne,ee.data);else if(M.isData3DTexture)le?(ve&&t.texStorage3D(i.TEXTURE_3D,je,F,ee.width,ee.height,ee.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ne,ee.data)):t.texImage3D(i.TEXTURE_3D,0,F,ee.width,ee.height,ee.depth,0,fe,Ne,ee.data);else if(M.isFramebufferTexture){if(ve)if(le)t.texStorage2D(i.TEXTURE_2D,je,F,ee.width,ee.height);else{let re=ee.width,ot=ee.height;for(let ke=0;ke<je;ke++)t.texImage2D(i.TEXTURE_2D,ke,F,re,ot,0,fe,Ne,null),re>>=1,ot>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==re){re.appendChild(ee),f.add(M),re.onpaint=ct=>{let gn=ct.changedElements;for(let Wi of f)gn.includes(Wi.image)&&(Wi.needsUpdate=!0)},re.requestPaint();return}let ot;try{ot=re.getElementImageDefaultSize(ee)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;re.requestPaint();return}let ke=Math.ceil(ot.width),Te=Math.ceil(ot.height);if(ke===0||Te===0)return;(ve||P.__width!==ke||P.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=ke,P.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:ke,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(le&&ve){let re=it(se[0]);t.texStorage2D(i.TEXTURE_2D,je,F,re.width,re.height)}for(let re=0,ot=se.length;re<ot;re++)$=se[re],le?we&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,fe,Ne,$):t.texImage2D(i.TEXTURE_2D,re,F,fe,Ne,$);M.generateMipmaps=!1}else if(le){if(ve){let re=it(ee);t.texStorage2D(i.TEXTURE_2D,je,F,re.width,re.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ne,ee)}else t.texImage2D(i.TEXTURE_2D,0,F,fe,Ne,ee);A(M)&&M.mipmapsAutoUpdate===!0&&_(ie),me.__version=ue.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ce(P,M,W){if(M.image.length!==6)return;let ie=Bt(P,M),ne=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let ue=n.get(ne);if(ne.version!==ue.__version||ie===!0){t.activeTexture(i.TEXTURE0+W);let me=dt.getPrimaries(dt.workingColorSpace),Q=M.colorSpace===Vs?null:dt.getPrimaries(M.colorSpace),ee=M.colorSpace===Vs||me===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,Ne=M.image[0]&&M.image[0].isDataTexture,F=[];for(let Te=0;Te<6;Te++)!fe&&!Ne?F[Te]=v(M.image[Te],!0,s.maxCubemapSize):F[Te]=Ne?M.image[Te].image:M.image[Te],F[Te]=Ke(M,F[Te]);let $=F[0],se=r.convert(M.format,M.colorSpace),le=r.convert(M.type),ve=T(M.internalFormat,se,le,M.normalized,M.colorSpace),we=M.isVideoTexture!==!0,je=ue.__version===void 0||ie===!0,re=ne.dataReady,ot=w(M,$);yt(i.TEXTURE_CUBE_MAP,M);let ke;if(M.isDepthTexture){if(ve=b(M.format===ms,M.type),je)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,$.width,$.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,$.width,$.height,0,se,le,null)}else if(fe){we&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,ve,$.width,$.height);for(let Te=0;Te<6;Te++){ke=F[Te].mipmaps;for(let ct=0;ct<ke.length;ct++){let gn=ke[ct];M.format!==Ui?se!==null?we?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,0,0,gn.width,gn.height,se,gn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,ve,gn.width,gn.height,0,gn.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,0,0,gn.width,gn.height,se,le,gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,ve,gn.width,gn.height,0,se,le,gn.data)}}}else{if(ke=M.mipmaps,we&&je){ke.length>0&&ot++;let Te=it(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,ve,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ne){we?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,F[Te].width,F[Te].height,se,le,F[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,F[Te].width,F[Te].height,0,se,le,F[Te].data);for(let ct=0;ct<ke.length;ct++){let Wi=ke[ct].image[Te].image;we?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,0,0,Wi.width,Wi.height,se,le,Wi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,ve,Wi.width,Wi.height,0,se,le,Wi.data)}}else{we?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,se,le,F[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,se,le,F[Te]);for(let ct=0;ct<ke.length;ct++){let gn=ke[ct];we?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,0,0,se,le,gn.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,ve,se,le,gn.image[Te])}}}A(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ue.__version=ne.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ye(P,M,W,ie,ne,ue){let me=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),ee=T(W.internalFormat,me,Q,W.normalized,W.colorSpace),fe=n.get(M),Ne=n.get(W);if(Ne.__renderTarget=M,!fe.__hasExternalTextures){let F=Math.max(1,M.width>>ue),$=Math.max(1,M.height>>ue);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ue,ee,F,$,M.depth,0,me,Q,null):t.texImage2D(ne,ue,ee,F,$,0,me,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),pe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ne,Ne.__webglTexture,0,tn(M)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ne,Ne.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(P,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){let ie=M.depthTexture,ne=ie&&ie.isDepthTexture?ie.type:null,ue=b(M.stencilBuffer,ne),me=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tn(M),ue,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,tn(M),ue,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ue,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,P)}else{let ie=M.textures;for(let ne=0;ne<ie.length;ne++){let ue=ie[ne],me=r.convert(ue.format,ue.colorSpace),Q=r.convert(ue.type),ee=T(ue.internalFormat,me,Q,ue.normalized,ue.colorSpace);pe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tn(M),ee,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,tn(M),ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(P,M,W){let ie=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(M.depthTexture);ne.__renderTarget=M;let ue=ie?M.depthTexture.image[0]:M.depthTexture.image;(!ne.__webglTexture||ue.width!==M.width||ue.height!==M.height)&&(ue.width=M.width,ue.height=M.height,M.depthTexture.needsUpdate=!0),ie?be(M.depthTexture,0):Me(M.depthTexture,0);let me=ne.__webglTexture,Q=tn(M),ee=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,fe=M.depthTexture.format===ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===as)pe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ee,me,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,fe,ee,me,0);else if(M.depthTexture.format===ms)pe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ee,me,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,fe,ee,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(P){let M=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let ie=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",ne)};ie.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=ie}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let ie=0;ie<6;ie++)Pe(M.__webglFramebuffer[ie],P,ie);else P.texture.mipmaps.length>0?Pe(M.__webglFramebuffer[0],P,0):Pe(M.__webglFramebuffer,P,0);else if(W){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=i.createRenderbuffer(),Le(M.__webglDepthbuffer[ie],P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ue)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Le(M.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(P,M,W){let ie=n.get(P);M!==void 0&&ye(ie.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&lt(P)}function Dt(P){let M=P.texture,W=n.get(P),ie=n.get(M);P.addEventListener("dispose",U),z(P);let ne=P.textures,ue=P.isWebGLCubeRenderTarget===!0,me=ne.length>1;if(me||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=M.version,a.memory.textures++),ue){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let ee=0;ee<M.mipmaps.length;ee++)W.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(me)for(let Q=0,ee=ne.length;Q<ee;Q++){let fe=n.get(ne[Q]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&pe(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let ee=ne[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let fe=r.convert(ee.format,ee.colorSpace),Ne=r.convert(ee.type),F=T(ee.internalFormat,fe,Ne,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),$=tn(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,F,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),yt(i.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)ye(W.__webglFramebuffer[Q][ee],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else ye(W.__webglFramebuffer[Q],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Q=0,ee=ne.length;Q<ee;Q++){let fe=ne[Q],Ne=n.get(fe),F=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Ne.__webglTexture),yt(F,fe),ye(W.__webglFramebuffer,P,fe,i.COLOR_ATTACHMENT0+Q,F,0),A(fe)&&_(F)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ie.__webglTexture),yt(Q,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)ye(W.__webglFramebuffer[ee],P,M,i.COLOR_ATTACHMENT0,Q,ee);else ye(W.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,Q,0);A(M)?_(Q):M.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&lt(P)}function B(P){let M=P.textures;for(let W=0,ie=M.length;W<ie;W++){let ne=M[W];if(A(ne)&&ne.mipmapsAutoUpdate===!0){let ue=R(P),me=n.get(ne).__webglTexture;t.bindTexture(ue,me),_(ue),t.unbindTexture()}}}let Qn=[];function en(P){if(P.samples>0){if(pe(P)===!1){let M=P.textures,W=P.width,ie=P.height,ne=i.COLOR_BUFFER_BIT,ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(P),Q=M.length>1;if(Q)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Ne=n.get(M[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,W,ie,0,0,W,ie,ne,i.NEAREST),l===!0&&(Qn.length=0,Qn.push(i.COLOR_ATTACHMENT0+fe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Qn.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Ne=n.get(M[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function tn(P){return Math.min(s.maxSamples,P.samples)}function pe(P){let M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function yn(P){let M=a.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function Ke(P,M){let W=P.colorSpace,ie=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==ni&&W!==Vs&&(dt.getTransfer(W)===Nt?(ie!==Ui||ne!==di)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",W)),M}function it(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=rt,this.resetTextureUnits=J,this.getTextureUnits=oe,this.setTextureUnits=he,this.setTexture2D=Me,this.setTexture2DArray=Ie,this.setTexture3D=He,this.setTextureCube=be,this.rebindTextures=Qe,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=pe,this.dispose=D}function kM(i,e){function t(n,s=Vs){let r,a=dt.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qf)return i.BYTE;if(n===ed)return i.SHORT;if(n===qa)return i.UNSIGNED_SHORT;if(n===fh)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===id)return i.ALPHA;if(n===sd)return i.RGB;if(n===Ui)return i.RGBA;if(n===as)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===mh)return i.RED;if(n===gh)return i.RED_INTEGER;if(n===hr)return i.RG;if(n===xh)return i.RG_INTEGER;if(n===bh)return i.RGBA_INTEGER;if(n===hl||n===ul||n===fl||n===dl)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yh||n===vh||n===_h||n===Mh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sh||n===wh||n===Th||n===Ah||n===Eh||n===pl||n===Rh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sh||n===wh)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Th)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ah)return r.COMPRESSED_R11_EAC;if(n===Eh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pl)return r.COMPRESSED_RG11_EAC;if(n===Rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Fh||n===Uh||n===zh||n===Oh||n===kh||n===Bh||n===Gh||n===Hh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ch)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ph)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ih)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vh||n===Wh||n===qh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vh)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xh||n===Kh||n===ml||n===jh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GM=`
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

}`,Dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:BM,fragmentShader:GM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nd=class extends os{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new Dd,x={},v=t.getContextAttributes(),A=null,_=null,R=[],T=[],b=new _e,w=null,z=null,C=new on;C.viewport=new wt;let L=new on;L.viewport=new wt;let U=[C,L],I=new oh,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let Me=R[te];return Me===void 0&&(Me=new Ra,R[te]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(te){let Me=R[te];return Me===void 0&&(Me=new Ra,R[te]=Me),Me.getGripSpace()},this.getHand=function(te){let Me=R[te];return Me===void 0&&(Me=new Ra,R[te]=Me),Me.getHandSpace()};function k(te){let Me=T.indexOf(te.inputSource);if(Me===-1)return;let Ie=R[Me];Ie!==void 0&&(Ie.update(te.inputSource,te.frame,c||a),Ie.dispatchEvent({type:te.type,data:te.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",X);for(let te=0;te<R.length;te++){let Me=T[te];Me!==null&&(T[te]=null,R[te].disconnect(Me))}E=null,D=null,g.reset();for(let te in x)delete x[te];if(e.setRenderTarget(A),p=null,d=null,f=null,s=null,_=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),z!==null){let te=z.camera;te.fov=z.fov,te.zoom=z.zoom,te.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,He=null,be=null;v.depth&&(be=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=v.stencil?ms:as,He=v.stencil?Wr:Zi);let Xe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new pn(d.textureWidth,d.textureHeight,{format:Ui,type:di,depthTexture:new Ns(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new pn(p.framebufferWidth,p.framebufferHeight,{format:Ui,type:di,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(te){for(let Me=0;Me<te.removed.length;Me++){let Ie=te.removed[Me],He=T.indexOf(Ie);He>=0&&(T[He]=null,R[He].disconnect(Ie))}for(let Me=0;Me<te.added.length;Me++){let Ie=te.added[Me],He=T.indexOf(Ie);if(He===-1){for(let Xe=0;Xe<R.length;Xe++)if(Xe>=T.length){T.push(Ie),He=Xe;break}else if(T[Xe]===null){T[Xe]=Ie,He=Xe;break}if(He===-1)break}let be=R[He];be&&be.connect(Ie)}}function j(te,Me){Me===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(Me.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let Me=te.near,Ie=te.far;g.texture!==null&&(g.depthNear>0&&(Me=g.depthNear),g.depthFar>0&&(Ie=g.depthFar)),I.near=L.near=C.near=Me,I.far=L.far=C.far=Ie,(E!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),E=I.near,D=I.far),I.layers.mask=te.layers.mask|6,C.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let He=te.parent,be=I.cameras;j(I,He);for(let Xe=0;Xe<be.length;Xe++)j(be[Xe],He);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),z===null&&te.isPerspectiveCamera&&(z={camera:te,fov:te.fov,zoom:te.zoom}),J(te,I,He)};function J(te,Me,Ie){Ie===null?te.matrix.copy(Me.matrixWorld):(te.matrix.copy(Ie.matrixWorld),te.matrix.invert(),te.matrix.multiply(Me.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(Me.projectionMatrix),te.projectionMatrixInverse.copy(Me.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Fr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(te){return x[te]};let oe=null;function he(te,Me){if(h=Me.getViewerPose(c||a),m=Me,h!==null){let Ie=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let He=!1;Ie.length!==I.cameras.length&&(I.cameras.length=0,He=!0);for(let We=0;We<Ie.length;We++){let yt=Ie[We],Bt=null;if(p!==null)Bt=p.getViewport(yt);else{let V=f.getViewSubImage(d,yt);Bt=V.viewport,We===0&&(e.setRenderTargetTextures(_,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(_))}let ft=U[We];ft===void 0&&(ft=new on,ft.layers.enable(We),ft.viewport=new wt,U[We]=ft),ft.matrix.fromArray(yt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(yt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),We===0&&(I.matrix.copy(ft.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),He===!0&&I.cameras.push(ft)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let We=f.getDepthInformation(Ie[0]);We&&We.isValid&&We.texture&&g.init(We,s.renderState)}if(be&&be.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let We=0;We<Ie.length;We++){let yt=Ie[We].camera;if(yt){let Bt=x[yt];Bt||(Bt=new Ko,x[yt]=Bt);let ft=f.getCameraImage(yt);Bt.sourceTexture=ft}}}}for(let Ie=0;Ie<R.length;Ie++){let He=T[Ie],be=R[Ie];He!==null&&be!==void 0&&be.update(He,Me,c||a)}oe&&oe(te,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),m=null}let rt=new fg;rt.setAnimationLoop(he),this.setAnimationLoop=function(te){oe=te},this.dispose=function(){}}},HM=new ze,Mg=new nt;Mg.set(-1,0,0,0,1,0,0,0,1);function VM(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,md(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,v,A,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&p(g,x,_)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,v,A):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===si&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===si&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=e.get(x),A=v.envMap,_=v.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(HM.makeRotationFromEuler(_)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Mg),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,A){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=A*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===si&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let v=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function WM(i,e,t,n){let s={},r={};function a(v,A){let _=A.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,A){let _=s[v.id];_===void 0&&(m(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",g));let R=A.program;n.updateUBOMapping(v,R);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let A=i.createBuffer(),_=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,_,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],_=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,b=_.length;T<b;T++){let w=_[T];if(Array.isArray(w))for(let z=0,C=w.length;z<C;z++)h(w[z],T,z,R);else h(w,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,_,R){if(d(v,A,_,R)===!0){let T=v.__offset,b=v.value;if(Array.isArray(b)){let w=0;for(let z=0;z<b.length;z++){let C=b[z],L=y(C,!0);f(C,v.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function f(v,A,_){typeof v=="number"||typeof v=="boolean"?A[_]=v:v.isMatrix3?(A[_]=v.elements[0],A[_+1]=v.elements[1],A[_+2]=v.elements[2],A[_+3]=0,A[_+4]=v.elements[3],A[_+5]=v.elements[4],A[_+6]=v.elements[5],A[_+7]=0,A[_+8]=v.elements[6],A[_+9]=v.elements[7],A[_+10]=v.elements[8],A[_+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-_),_):v.toArray(A,_)}function d(v,A,_,R){let T=v.value,b=A+"_"+_;if(Array.isArray(T)){R[b]===void 0&&(R[b]=[]);let w=R[b],z=!1;for(let C=0;C<T.length;C++)p(T[C],w,C)===!0&&(z=!0);return z}return p(T,R,b)}function p(v,A,_){if(A[_]===void 0)return typeof v=="number"||typeof v=="boolean"?A[_]=v:ArrayBuffer.isView(v)?A[_]=v.slice():A[_]=v.clone(),!0;{let R=A[_];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(v){let A=v.uniforms,_=0,R=16;for(let b=0,w=A.length;b<w;b++){let z=Array.isArray(A[b])?A[b]:[A[b]];for(let C=0,L=z.length;C<L;C++){let U=z[C],I=Array.isArray(U.value)?U.value:[U.value],E=Array.isArray(A[b])||Array.isArray(U.value),D=_;for(let G=0,X=I.length;G<X;G++){let j=I[G],J=y(j,E),oe=_%R,he=oe%J.boundary,rt=oe+he;_+=he,rt!==0&&R-rt<J.storage&&(_+=R-rt),G===0&&(D=_),_+=J.storage}let k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((_-D)/Float32Array.BYTES_PER_ELEMENT),U.__offset=D}}let T=_%R;return T>0&&(_+=R-T),v.__size=_,v.__cache={},this}function y(v,A){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let A=v.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}var qM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xs=null;function XM(){return xs===null&&(xs=new Fa(qM,16,16,hr,wn),xs.name="DFG_LUT",xs.minFilter=Mn,xs.magFilter=Mn,xs.wrapS=Li,xs.wrapT=Li,xs.generateMipmaps=!1,xs.needsUpdate=!0),xs}var nu=class{constructor(e={}){let{canvas:t=O0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=di}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=p,g=new Set([bh,xh,gh]),x=new Set([di,Zi,qa,Wr,dh,ph]),v=new Uint32Array(4),A=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,b=[],w=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,U=null,I=null,E=null,D=null;this._outputColorSpace=nn;let k=0,G=0,X=null,j=-1,J=null,oe=new wt,he=new wt,rt=null,te=new Ae(0),Me=0,Ie=t.width,He=t.height,be=1,Xe=null,an=null,We=new wt(0,0,Ie,He),yt=new wt(0,0,Ie,He),Bt=!1,ft=new or,V=new Gc,Z=!1,ce=!1,ye=new ze,Le=new N,Pe=new wt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function Dt(){return X===null?be:1}let B=n;function Qn(S,O){return t.getContext(S,O)}let en,tn,pe,yn,Ke,it,P,M,W,ie,ne,ue,me,Q,ee,fe,Ne,F,$,se,le,ve,we;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Te,!1),B===null){let O="webgl2";if(B=Qn(O,S),B===null)throw Qn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(S){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ye("WebGLRenderer: "+S.message),S}function je(){en=new i1(B),en.init(),le=new kM(B,en),tn=new X_(B,en,e,le),pe=new zM(B,en),tn.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),I=B.createFramebuffer(),E=B.createFramebuffer(),D=B.createFramebuffer(),yn=new a1(B),Ke=new SM,it=new OM(B,en,pe,Ke,tn,le,yn),P=new n1(C),M=new ry(B),ve=new W_(B,M),W=new s1(B,M,yn,ve),ie=new l1(B,W,M,ve,yn),F=new o1(B,tn,it),ee=new K_(Ke),ne=new MM(C,P,en,tn,ve,ee),ue=new VM(C,Ke),me=new TM,Q=new IM(en),Ne=new V_(C,P,pe,ie,m,l),fe=new UM(C,ie,tn),we=new WM(B,yn,tn,pe),$=new q_(B,en,yn),se=new r1(B,en,yn),yn.programs=ne.programs,C.capabilities=tn,C.extensions=en,C.properties=Ke,C.renderLists=me,C.shadowMap=fe,C.state=pe,C.info=yn}y!==di&&(z=new h1(y,t.width,t.height,o,s,r));let re=new Nd(C,B);this.xr=re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=en.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=en.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(S){S===void 0||S===be||(be=S,this.setSize(Ie,He,!1))},this.getSize=function(S){return S.set(Ie,He)},this.setSize=function(S,O,Y=!0){if(re.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=S,He=O,t.width=Math.floor(S*be),t.height=Math.floor(O*be),Y===!0&&(t.style.width=S+"px",t.style.height=O+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Ie*be,He*be).floor()},this.setDrawingBufferSize=function(S,O,Y){Ie=S,He=O,be=Y,t.width=Math.floor(S*Y),t.height=Math.floor(O*Y),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(y===di){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(oe)},this.getViewport=function(S){return S.copy(We)},this.setViewport=function(S,O,Y,q){S.isVector4?We.set(S.x,S.y,S.z,S.w):We.set(S,O,Y,q),pe.viewport(oe.copy(We).multiplyScalar(Dt()).round())},this.getScissor=function(S){return S.copy(yt)},this.setScissor=function(S,O,Y,q){S.isVector4?yt.set(S.x,S.y,S.z,S.w):yt.set(S,O,Y,q),pe.scissor(he.copy(yt).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(S){pe.setScissorTest(Bt=S)},this.setOpaqueSort=function(S){Xe=S},this.setTransparentSort=function(S){an=S},this.getClearColor=function(S){return S.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,Y=!0){let q=0;if(S){let K=!1;if(X!==null){let ge=X.texture.format;K=g.has(ge)}if(K){let ge=X.texture.type,Fe=x.has(ge),xe=Ne.getClearColor(),Re=Ne.getClearAlpha(),Ve=xe.r,Je=xe.g,vt=xe.b;Fe?(v[0]=Ve,v[1]=Je,v[2]=vt,v[3]=Re,B.clearBufferuiv(B.COLOR,0,v)):(A[0]=Ve,A[1]=Je,A[2]=vt,A[3]=Re,B.clearBufferiv(B.COLOR,0,A))}else q|=B.COLOR_BUFFER_BIT}O&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),z!==null&&z.dispose(),Ne.dispose(),me.dispose(),Q.dispose(),it.dispose(),Ke.dispose(),P.dispose(),ie.dispose(),W.dispose(),ve.dispose(),we.dispose(),ne.dispose(),re.dispose(),re.removeEventListener("sessionstart",rm),re.removeEventListener("sessionend",am),Tr.stop()};function ot(S){S.preventDefault(),Uo("WebGLRenderer: Context Lost."),L=!0}function ke(){Uo("WebGLRenderer: Context Restored."),L=!1;let S=yn.autoReset,O=fe.enabled,Y=fe.autoUpdate,q=fe.needsUpdate,K=fe.type;je(),yn.autoReset=S,fe.enabled=O,fe.autoUpdate=Y,fe.needsUpdate=q,fe.type=K}function Te(S){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ct(S){let O=S.target;O.removeEventListener("dispose",ct),gn(O)}function gn(S){Wi(S),Ke.remove(S)}function Wi(S){let O=Ke.get(S).programs;O!==void 0&&(O.forEach(function(Y){ne.releaseProgram(Y)}),(S.isShaderMaterial||S.isNodeMaterial)&&ne.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,Y,q,K,ge){O===null&&(O=lt);let Fe=K.isMesh&&K.matrixWorld.determinantAffine()<0,xe=Wx(S,O,Y,q,K);pe.setMaterial(q,Fe);let Re=Y.index,Ve=1;if(q.wireframe===!0){if(Re=W.getWireframeAttribute(Y),Re===void 0)return;Ve=2}let Je=Y.drawRange,vt=Y.attributes.position,Oe=Je.start*Ve,gt=(Je.start+Je.count)*Ve;ge!==null&&(Oe=Math.max(Oe,ge.start*Ve),gt=Math.min(gt,(ge.start+ge.count)*Ve)),Re!==null?(Oe=Math.max(Oe,0),gt=Math.min(gt,Re.count)):vt!=null&&(Oe=Math.max(Oe,0),gt=Math.min(gt,vt.count));let un=gt-Oe;if(un<0||un===1/0)return;ve.setup(K,q,xe,Y,Re);let qt,Gt=$;if(Re!==null&&(qt=M.get(Re),Gt=se,Gt.setIndex(qt)),K.isMesh)q.wireframe===!0?(pe.setLineWidth(q.wireframeLinewidth*Dt()),Gt.setMode(B.LINES)):Gt.setMode(B.TRIANGLES);else if(K.isLine){let Hn=q.linewidth;Hn===void 0&&(Hn=1),pe.setLineWidth(Hn*Dt()),K.isLineSegments?Gt.setMode(B.LINES):K.isLineLoop?Gt.setMode(B.LINE_LOOP):Gt.setMode(B.LINE_STRIP)}else K.isPoints?Gt.setMode(B.POINTS):K.isSprite&&Gt.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(en.get("WEBGL_multi_draw"))Gt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Hn=K._multiDrawStarts,Ue=K._multiDrawCounts,ei=K._multiDrawCount,Pt=Re?M.get(Re).bytesPerElement:1,Ar=Ke.get(q).currentProgram.getUniforms();for(let Vn=0;Vn<ei;Vn++)Ar.setValue(B,"_gl_DrawID",Vn),Gt.render(Hn[Vn]/Pt,Ue[Vn])}else if(K.isInstancedMesh)Gt.renderInstances(Oe,un,K.count);else if(Y.isInstancedBufferGeometry){let Hn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ue=Math.min(Y.instanceCount,Hn);Gt.renderInstances(Oe,un,Ue)}else Gt.render(Oe,un)};function sm(S,O,Y,q){U!==null&&S.isNodeMaterial&&U.setObject(q,S),Z===!0&&ee.setState(S,Y,!1),S.transparent===!0&&S.side===dn&&S.forceSinglePass===!1?(S.side=si,S.needsUpdate=!0,vo(S,O,q),S.side=fs,S.needsUpdate=!0,vo(S,O,q),S.side=dn):vo(S,O,q)}this.compile=function(S,O,Y=null){Y===null&&(Y=S),U!==null&&U.renderStart(S,O,Y),T=Q.get(Y),T.init(O),w.push(T),Y.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),S!==Y&&S.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),ce=this.localClippingEnabled,Z=ee.init(this.clippingPlanes,ce),Z===!0&&ee.setGlobalState(this.clippingPlanes,O),U!==null&&fe.render(T.state.shadowsArray,Y,O);let q=new Set;return S.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ge=K.material;if(ge)if(Array.isArray(ge))for(let Fe=0;Fe<ge.length;Fe++){let xe=ge[Fe];sm(xe,Y,O,K),q.add(xe)}else sm(ge,Y,O,K),q.add(ge)}),T=w.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(S,O,Y=null){let q=this.compile(S,O,Y);return new Promise(K=>{function ge(){if(q.forEach(function(Fe){let Re=Ke.get(Fe).currentProgram;(Re===void 0||Re.isReady())&&q.delete(Fe)}),q.size===0){K(S);return}setTimeout(ge,10)}en.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Zu=null;function Hx(S){Zu&&Zu(S)}function rm(){Tr.stop()}function am(){Tr.start()}let Tr=new fg;Tr.setAnimationLoop(Hx),typeof self<"u"&&Tr.setContext(self),this.setAnimationLoop=function(S){Zu=S,re.setAnimationLoop(S),S===null?Tr.stop():Tr.start()},re.addEventListener("sessionstart",rm),re.addEventListener("sessionend",am),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(S,O);let Y=re.enabled===!0&&re.isPresenting===!0,q=z!==null&&(X===null||Y)&&z.begin(C,X);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(O),O=re.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,O,X),T=Q.get(S,w.length),T.init(O),T.state.textureUnits=it.getTextureUnits(),w.push(T),ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?V.setFromArrayCamera(O):ft.setFromProjectionMatrix(ye,Di,O.reversedDepth),ce=this.localClippingEnabled,Z=ee.init(this.clippingPlanes,ce),R=me.get(S,b.length),R.init(),b.push(R),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Fe=C.xr.getDepthSensingMesh();Fe!==null&&$u(Fe,O,-1/0,C.sortObjects)}$u(S,O,0,C.sortObjects),R.finish(),U!==null&&U.updateLights(T.state.lightsArray),C.sortObjects===!0&&R.sort(Xe,an),Qe=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Qe&&Ne.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),Z===!0&&ee.beginShadows();let K=T.state.shadowsArray;if(fe.render(K,S,O),Z===!0&&ee.endShadows(),(q&&z.hasRenderPass())===!1){let Fe=R.opaque,xe=R.transmissive;if(T.setupLights(),O.isArrayCamera){let Re=O.cameras;if(xe.length>0)for(let Ve=0,Je=Re.length;Ve<Je;Ve++){let vt=Re[Ve];lm(Fe,xe,S,vt)}Qe&&Ne.render(S);for(let Ve=0,Je=Re.length;Ve<Je;Ve++){let vt=Re[Ve];om(R,S,vt,vt.viewport)}}else xe.length>0&&lm(Fe,xe,S,O),Qe&&Ne.render(S),om(R,S,O)}X!==null&&G===0&&(it.updateMultisampleRenderTarget(X),it.updateRenderTargetMipmap(X)),q&&z.end(C),S.isScene===!0&&S.onAfterRender(C,S,O),ve.resetDefaultState(),j=-1,J=null,w.pop(),w.length>0?(T=w[w.length-1],it.setTextureUnits(T.state.textureUnits),Z===!0&&ee.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?R=b[b.length-1]:R=null,U!==null&&U.renderEnd()};function $u(S,O,Y,q){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Fe=O.isArrayCamera?V:ft;if(!S.frustumCulled||S.intersectsFrustum(Fe)){q&&Pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ye);let xe=ie.update(S),Re=S.material;Re.visible&&R.push(S,xe,Re,Y,Pe.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let Fe=O.isArrayCamera?V:ft;if(!S.frustumCulled||S.intersectsFrustum(Fe)){let xe=ie.update(S),Re=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pe.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Pe.copy(xe.boundingSphere.center)),Pe.applyMatrix4(S.matrixWorld).applyMatrix4(ye)),Array.isArray(Re)){let Ve=xe.groups;for(let Je=0,vt=Ve.length;Je<vt;Je++){let Oe=Ve[Je],gt=Re[Oe.materialIndex];gt&&gt.visible&&R.push(S,xe,gt,Y,Pe.z,Oe,O)}}else Re.visible&&R.push(S,xe,Re,Y,Pe.z,null,O)}}}let ge=S.children;for(let Fe=0,xe=ge.length;Fe<xe;Fe++)$u(ge[Fe],O,Y,q)}function om(S,O,Y,q){let{opaque:K,transmissive:ge,transparent:Fe}=S;T.setupLightsView(Y),Z===!0&&ee.setGlobalState(C.clippingPlanes,Y),q&&pe.viewport(oe.copy(q)),K.length>0&&Zl(K,O,Y),ge.length>0&&Zl(ge,O,Y),Fe.length>0&&Zl(Fe,O,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function lm(S,O,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Oe=en.has("EXT_color_buffer_half_float")||en.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new pn(1,1,{generateMipmaps:!0,type:Oe?wn:di,minFilter:ps,samples:Math.max(4,tn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let ge=T.state.transmissionRenderTarget[q.id],Fe=q.viewport||oe;ge.setSize(Fe.z*C.transmissionResolutionScale,Fe.w*C.transmissionResolutionScale);let xe=C.getRenderTarget(),Re=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(ge),C.getClearColor(te),Me=C.getClearAlpha(),Me<1&&C.setClearColor(16777215,.5),C.clear(),Qe&&Ne.render(Y);let Je=C.toneMapping;C.toneMapping=ds;let vt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),Z===!0&&ee.setGlobalState(C.clippingPlanes,q),Zl(S,Y,q),it.updateMultisampleRenderTarget(ge),it.updateRenderTargetMipmap(ge),en.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let gt=0,un=O.length;gt<un;gt++){let qt=O[gt],{object:Gt,geometry:Hn,material:Ue,group:ei}=qt;if(Ue.side===dn&&Gt.layers.test(q.layers)){let Pt=Ue.side;Ue.side=si,Ue.needsUpdate=!0,cm(Gt,Y,q,Hn,Ue,ei),Ue.side=Pt,Ue.needsUpdate=!0,Oe=!0}}Oe===!0&&(it.updateMultisampleRenderTarget(ge),it.updateRenderTargetMipmap(ge))}C.setRenderTarget(xe,Re,Ve),C.setClearColor(te,Me),vt!==void 0&&(q.viewport=vt),C.toneMapping=Je}function Zl(S,O,Y){let q=O.isScene===!0?O.overrideMaterial:null;for(let K=0,ge=S.length;K<ge;K++){let Fe=S[K],{object:xe,geometry:Re,group:Ve}=Fe,Je=Fe.material;Je.allowOverride===!0&&q!==null&&(Je=q),xe.layers.test(Y.layers)&&cm(xe,O,Y,Re,Je,Ve)}}function cm(S,O,Y,q,K,ge){U!==null&&K.isNodeMaterial&&U.setObject(S,K),S.onBeforeRender(C,O,Y,q,K,ge),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),K.onBeforeRender(C,O,Y,q,S,ge),K.transparent===!0&&K.side===dn&&K.forceSinglePass===!1?(K.side=si,K.needsUpdate=!0,C.renderBufferDirect(Y,O,q,K,S,ge),K.side=fs,K.needsUpdate=!0,C.renderBufferDirect(Y,O,q,K,S,ge),K.side=dn):C.renderBufferDirect(Y,O,q,K,S,ge),S.onAfterRender(C,O,Y,q,K,ge)}function hm(S){let O=0;for(let Y of S)Y.texture!==null&&O++;return O}function vo(S,O,Y){O.isScene!==!0&&(O=lt);let q=Ke.get(S),K=T.state.lights,ge=T.state.shadowsArray,Fe=K.state.version,xe=ne.getParameters(S,K.state,ge,O,Y,T.state.lightProbeGridArray),Re=ne.getProgramCacheKey(xe),Ve=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let Je=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=P.get(S.envMap||q.environment,Je),q.envMapRotation=q.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Ve===void 0&&(S.addEventListener("dispose",ct),Ve=new Map,q.programs=Ve,q.programVariants=new Map);let vt=Ve.get(Re);if(vt!==void 0){if(q.currentProgram===vt&&q.lightsStateVersion===Fe)return fm(S,xe),vt}else xe.uniforms=ne.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,Y,xe),S.onBeforeCompile(xe,C),vt=ne.acquireProgram(xe,Re),Ve.set(Re,vt),q.uniforms=xe.uniforms;let Oe=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Oe.clippingPlanes=ee.uniform),fm(S,xe),q.needsLights=Xx(S),q.lightsStateVersion=Fe,q.needsLights&&(Oe.ambientLightColor.value=K.state.ambient,Oe.sunLights.value=K.state.sun,Oe.sunLightShadows.value=K.state.sunShadow,Oe.directionalLights.value=K.state.directional,Oe.directionalLightShadows.value=K.state.directionalShadow,Oe.spotLights.value=K.state.spot,Oe.spotLightShadows.value=K.state.spotShadow,Oe.rectAreaLights.value=K.state.rectArea,Oe.ltc_1.value=K.state.rectAreaLTC1,Oe.ltc_2.value=K.state.rectAreaLTC2,Oe.pointLights.value=K.state.point,Oe.pointLightShadows.value=K.state.pointShadow,Oe.hemisphereLights.value=K.state.hemi,Oe.sunShadowMatrix.value=K.state.sunShadowMatrix,Oe.sunShadowCascade.value=K.state.sunShadowCascade,Oe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Oe.spotLightMatrix.value=K.state.spotLightMatrix,Oe.spotLightMap.value=K.state.spotLightMap,Oe.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=hm(T.state.lightProbeGridArray),q.currentProgram=vt,q.uniformsList=null,vt}function Vx(S,O,Y,q,K){let ge=Ke.get(S),Fe=ge.currentProgram.id+","+q+","+K,xe=ge.programVariants.get(Fe);return xe===void 0?(xe=vo(S,O,Y),ge.programVariants.set(Fe,xe)):(ge.currentProgram=xe,ge.uniformsList=null,ge.outputColorSpace=q,ge.toneMapping=K),xe}function um(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Ka.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function fm(S,O){let Y=Ke.get(S);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Wx(S,O,Y,q,K){O.isScene!==!0&&(O=lt),it.resetTextureUnits();let ge=O.fog,Fe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,xe=X===null?C.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:dt.workingColorSpace,Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ve=P.get(q.envMap||Fe,Re),Je=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,vt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Oe=!!Y.morphAttributes.position,gt=!!Y.morphAttributes.normal,un=!!Y.morphAttributes.color,qt=ds;q.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(qt=C.toneMapping);let Gt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Hn=Gt!==void 0?Gt.length:0,Ue=Ke.get(q),ei=T.state.lights;if(Z===!0&&(ce===!0||S!==J)){let Jt=S===J&&q.id===j;ee.setState(q,S,Jt)}let Pt=!1,Ar=!1;q.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==ei.state.version||K.isBatchedMesh&&Ue.batching===!1||!K.isBatchedMesh&&Ue.batching===!0||K.isBatchedMesh&&Ue.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ue.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ue.instancing===!1||!K.isInstancedMesh&&Ue.instancing===!0||K.isSkinnedMesh&&Ue.skinning===!1||!K.isSkinnedMesh&&Ue.skinning===!0||K.isInstancedMesh&&Ue.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ue.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ue.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ue.instancingMorph===!1&&K.morphTexture!==null||Ue.envMap!==Ve||q.fog===!0&&Ue.fog!==ge||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ee.numPlanes||Ue.numIntersection!==ee.numIntersection)||Ue.vertexAlphas!==Je||Ue.vertexTangents!==vt||Ue.morphTargets!==Oe||Ue.morphNormals!==gt||Ue.morphColors!==un||Ue.morphTargetsCount!==Hn||Ue.numLightProbeGrids!==hm(T.state.lightProbeGridArray)?Pt=!0:(Ue.outputColorSpace!==xe||Ue.toneMapping!==qt)&&(Ar=!0):(Pt=!0,Ue.__version=q.version);let Vn=Ue.currentProgram;(Pt===!0||Ar===!0)&&(Vn=Ar===!0?Vx(q,O,K,xe,qt):vo(q,O,K),U&&q.isNodeMaterial&&U.onUpdateProgram(q,Vn,Ue));let $l=!1,tr=!1,Er=!1,Et=Vn.getUniforms(),Pn=Ue.uniforms;if(pe.useProgram(Vn.program)&&($l=!0,tr=!0,Er=!0),q.id!==j&&(j=q.id,tr=!0),$l||J!==S){pe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Et.setValue(B,"projectionMatrix",S.projectionMatrix),Et.setValue(B,"viewMatrix",S.matrixWorldInverse);let vn=Et.map.cameraPosition;vn!==void 0&&vn.setValue(B,Le.setFromMatrixPosition(S.matrixWorld)),tn.logarithmicDepthBuffer&&Et.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Et.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),J!==S&&(J=S,tr=!0,Er=!0)}if(Ue.needsLights&&(ei.state.sunShadowMap.length>0&&Et.setValue(B,"sunShadowMap",ei.state.sunShadowMap,it),ei.state.directionalShadowMap.length>0&&Et.setValue(B,"directionalShadowMap",ei.state.directionalShadowMap,it),ei.state.spotShadowMap.length>0&&Et.setValue(B,"spotShadowMap",ei.state.spotShadowMap,it),ei.state.pointShadowMap.length>0&&Et.setValue(B,"pointShadowMap",ei.state.pointShadowMap,it)),K.isSkinnedMesh){Et.setOptional(B,K,"bindMatrix"),Et.setOptional(B,K,"bindMatrixInverse");let Jt=K.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Et.setValue(B,"boneTexture",Jt.boneTexture,it))}K.isBatchedMesh&&(Et.setOptional(B,K,"batchingTexture"),Et.setValue(B,"batchingTexture",K._matricesTexture,it),Et.setOptional(B,K,"batchingIdTexture"),Et.setValue(B,"batchingIdTexture",K._indirectTexture,it),Et.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&Et.setValue(B,"batchingColorTexture",K._colorsTexture,it));let qi=Y.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&F.update(K,Y,Vn),(tr||Ue.receiveShadow!==K.receiveShadow)&&(Ue.receiveShadow=K.receiveShadow,Et.setValue(B,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Pn.envMapIntensity.value=O.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=XM()),tr){if(Et.setValue(B,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&qx(Pn,Er),ge&&q.fog===!0&&ue.refreshFogUniforms(Pn,ge),ue.refreshMaterialUniforms(Pn,q,be,He,T.state.transmissionRenderTarget[S.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Jt=_,vn=0;for(let ns of T.state.lightProbeGridArray)ns.texture!==null&&(Jt.textures[vn]=ns.texture,Jt.min[vn]=ns.boundingBox.min,Jt.max[vn]=ns.boundingBox.max,Jt.resolution[vn]=ns.resolution,Jt.intensity[vn]=ns.intensity,vn++);for(let ns in Jt)Jt[ns].length=vn;Pn.probesSH.value=Jt.textures,Pn.probesMin.value=Jt.min,Pn.probesMax.value=Jt.max,Pn.probesResolution.value=Jt.resolution,Pn.probesIntensity.value=Jt.intensity}Ka.upload(B,um(Ue),Pn,it)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ka.upload(B,um(Ue),Pn,it),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Et.setValue(B,"center",K.center),Et.setValue(B,"modelViewMatrix",K.modelViewMatrix),Et.setValue(B,"normalMatrix",K.normalMatrix),Et.setValue(B,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let Jt=q.uniformsGroups;for(let vn=0,ns=Jt.length;vn<ns;vn++){let pm=Jt[vn];we.update(pm,Vn),we.bind(pm,Vn)}}return Vn}function qx(S,O){S.ambientLightColor.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Xx(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(S,O,Y){let q=Ke.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ke.get(S.texture).__webglTexture=O,Ke.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let Y=Ke.get(S);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,Y=0){X=S,k=O,G=Y;let q=null,K=!1,ge=!1;if(S){let xe=Ke.get(S);if(xe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(B.FRAMEBUFFER,xe.__webglFramebuffer),oe.copy(S.viewport),he.copy(S.scissor),rt=S.scissorTest,pe.viewport(oe),pe.scissor(he),pe.setScissorTest(rt),j=-1;return}else if(xe.__webglFramebuffer===void 0)it.setupRenderTarget(S);else if(xe.__hasExternalTextures)it.rebindTextures(S,Ke.get(S.texture).__webglTexture,Ke.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Je=S.depthTexture;if(xe.__boundDepthTexture!==Je){if(Je!==null&&Ke.has(Je)&&(S.width!==Je.image.width||S.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(S)}}let Re=S.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ge=!0);let Ve=Ke.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ve[O])?q=Ve[O][Y]:q=Ve[O],K=!0):S.samples>0&&it.useMultisampledRTT(S)===!1?q=Ke.get(S).__webglMultisampledFramebuffer:Array.isArray(Ve)?q=Ve[Y]:q=Ve,oe.copy(S.viewport),he.copy(S.scissor),rt=S.scissorTest}else oe.copy(We).multiplyScalar(be).round(),he.copy(yt).multiplyScalar(be).round(),rt=Bt;if(Y!==0&&(q=I),pe.bindFramebuffer(B.FRAMEBUFFER,q)&&pe.drawBuffers(S,q),pe.viewport(oe),pe.scissor(he),pe.setScissorTest(rt),K){let xe=Ke.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe.__webglTexture,Y)}else if(ge){let xe=O;for(let Re=0;Re<S.textures.length;Re++){let Ve=Ke.get(S.textures[Re]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Re,Ve.__webglTexture,Y,xe)}}else if(S!==null&&Y!==0){let xe=Ke.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xe.__webglTexture,Y)}j=-1};function dm(S){let O=Ke.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=tn.textureFormatReadable(S.format),O.__typeReadable=tn.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,Y,q,K,ge,Fe,xe=0){if(!(S&&S.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Re=Re[Fe]),Array.isArray(Re)&&(Re=Re[0]),Re){let Ve=pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);pe.bindFramebuffer(B.READ_FRAMEBUFFER,Re);try{let Je=S.textures[xe],vt=Je.format,Oe=Je.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xe);let gt=dm(Je);if(gt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-q&&Y>=0&&Y<=S.height-K&&B.readPixels(O,Y,q,K,le.convert(vt),le.convert(Oe),ge)}finally{pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(S,O,Y,q,K,ge,Fe,xe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Re=Re[Fe]),Array.isArray(Re)&&(Re=Re[0]),Re)if(O>=0&&O<=S.width-q&&Y>=0&&Y<=S.height-K){let Ve=pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);pe.bindFramebuffer(B.READ_FRAMEBUFFER,Re);let Je=S.textures[xe],vt=Je.format,Oe=Je.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xe);let gt=dm(Je);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,un),B.bufferData(B.PIXEL_PACK_BUFFER,ge.byteLength,B.STREAM_READ),B.readPixels(O,Y,q,K,le.convert(vt),le.convert(Oe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ve);let qt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await B0(B,qt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,un),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ge),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(un),B.deleteSync(qt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,Y=0){let q=Math.pow(2,-Y),K=Math.floor(S.image.width*q),ge=Math.floor(S.image.height*q),Fe=O!==null?O.x:0,xe=O!==null?O.y:0;it.setTexture2D(S,0),pe.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Fe,xe,K,ge),pe.unbindTexture()},this.copyTextureToTexture=function(S,O,Y=null,q=null,K=0,ge=0){let Fe,xe,Re,Ve,Je,vt,Oe,gt,un,qt=S.isCompressedTexture?S.mipmaps[ge]:S.image;if(Y!==null)Fe=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,Re=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,Je=Y.min.y,vt=Y.isBox3?Y.min.z:0;else{let Et=Math.pow(2,-K);Fe=Math.floor(S.width*Et),xe=Math.floor(S.height*Et),S.isDataArrayTexture?Re=qt.depth:S.isData3DTexture?Re=Math.floor(qt.depth*Et):Re=1,Ve=0,Je=0,vt=0}q!==null?(Oe=q.x,gt=q.y,un=q.z):(Oe=0,gt=0,un=0);let Gt=le.convert(O.format),Hn=le.convert(O.type),Ue;O.isData3DTexture?(it.setTexture3D(O,0),Ue=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(it.setTexture2DArray(O,0),Ue=B.TEXTURE_2D_ARRAY):(it.setTexture2D(O,0),Ue=B.TEXTURE_2D),pe.activeTexture(B.TEXTURE0),pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pe.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let ei=pe.getParameter(B.UNPACK_ROW_LENGTH),Pt=pe.getParameter(B.UNPACK_IMAGE_HEIGHT),Ar=pe.getParameter(B.UNPACK_SKIP_PIXELS),Vn=pe.getParameter(B.UNPACK_SKIP_ROWS),$l=pe.getParameter(B.UNPACK_SKIP_IMAGES);pe.pixelStorei(B.UNPACK_ROW_LENGTH,qt.width),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,qt.height),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),pe.pixelStorei(B.UNPACK_SKIP_ROWS,Je),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,vt);let tr=S.isDataArrayTexture||S.isData3DTexture,Er=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let Et=Ke.get(S),Pn=Ke.get(O),qi=Ke.get(Et.__renderTarget),Jt=Ke.get(Pn.__renderTarget);pe.bindFramebuffer(B.READ_FRAMEBUFFER,qi.__webglFramebuffer),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let vn=0;vn<Re;vn++)tr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ke.get(S).__webglTexture,K,vt+vn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ke.get(O).__webglTexture,ge,un+vn)),B.blitFramebuffer(Ve,Je,Ve+Fe,Je+xe,Oe,gt,Oe+Fe,gt+xe,B.DEPTH_BUFFER_BIT,B.NEAREST);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||S.isRenderTargetTexture||Ke.has(S)){let Et=Ke.get(S),Pn=Ke.get(O);pe.bindFramebuffer(B.READ_FRAMEBUFFER,E),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let qi=0;qi<Re;qi++)tr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Et.__webglTexture,K,vt+qi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Et.__webglTexture,K),Er?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pn.__webglTexture,ge,un+qi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pn.__webglTexture,ge),K!==0?B.blitFramebuffer(Ve,Je,Ve+Fe,Je+xe,Oe,gt,Oe+Fe,gt+xe,B.COLOR_BUFFER_BIT,B.NEAREST):Er?B.copyTexSubImage3D(Ue,ge,Oe,gt,un+qi,Ve,Je,Fe,xe):B.copyTexSubImage2D(Ue,ge,Oe,gt,Ve,Je,Fe,xe);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Er?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Ue,ge,Oe,gt,un,Fe,xe,Re,Gt,Hn,qt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Ue,ge,Oe,gt,un,qt.width,qt.height,Re,Gt,qt.data):B.texSubImage3D(Ue,ge,Oe,gt,un,Fe,xe,Re,Gt,Hn,qt):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ge,Oe,gt,Fe,xe,Gt,Hn,qt.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ge,Oe,gt,qt.width,qt.height,Gt,qt.data):B.texSubImage2D(B.TEXTURE_2D,ge,Oe,gt,Fe,xe,Gt,Hn,qt);pe.pixelStorei(B.UNPACK_ROW_LENGTH,ei),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ar),pe.pixelStorei(B.UNPACK_SKIP_ROWS,Vn),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,$l),ge===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Ue),pe.unbindTexture()},this.initRenderTarget=function(S){Ke.get(S).__webglFramebuffer===void 0&&it.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?it.setTextureCube(S,0):S.isData3DTexture?it.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?it.setTexture2DArray(S,0):it.setTexture2D(S,0),pe.unbindTexture()},this.resetState=function(){k=0,G=0,X=null,pe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function wg(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Zt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Sg(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let p=[];for(let y=0;y<a[h].length;++y)p.push(a[h][y][d]);let m=Sg(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Sg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Kn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Vt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<t;m++){let y=h.getComponent(d,m);o.setComponent(d+f,m,y)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var KM=new Float64Array(1),AA=new Int32Array(KM.buffer);function Fd(i,e){if(e===rd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xa||e===gl){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Xa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function au(i){let e=new Map,t=new Map,n=i.clone();return Tg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Tg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Tg(i.children[n],e.children[n],t)}var ou=class extends us{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new lu(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lu(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new np(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Gs.extractUrlBase(e);a=Gs.resolveURL(c,this.path)}else a=Gs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ka(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Pg){try{a[pt.KHR_BINARY_GLTF]=new ip(e)}catch(f){s&&s(f);return}r=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(f){case pt.KHR_MATERIALS_UNLIT:a[f]=new Bd;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[f]=new sp(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[f]=new rp;break;case pt.KHR_MESH_QUANTIZATION:a[f]=new ap;break;default:d.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function jM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function cn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kd=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ae(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ni);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new nl(h),c.distance=f;break;case"spot":c=new Br(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ys(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Bd=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return In}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ni),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,nn))}return Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Hd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(r,r)}return Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},qd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ni)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,nn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Kd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],ni),Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Jd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],ni),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,nn)),Promise.all(s)}},Zd=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},$d=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Qd=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ep=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},tp=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},lu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(p),h,f,d,s.mode,s.filter),p})})}else return null}},np=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==zi.TRIANGLES&&c.mode!==zi.TRIANGLE_STRIP&&c.mode!==zi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let m of f){let y=new ze,g=new N,x=new ln,v=new N(1,1,1),A=new ls(m.geometry,m.material,d);for(let R=0;R<d;R++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,R),l.SCALE&&v.fromBufferAttribute(l.SCALE,R),A.setMatrixAt(R,y.compose(g,x,v));let _=null;for(let R in l)if(R==="_COLOR_0"){let T=l[R];A.instanceColor=new _i(T.array,T.itemSize,T.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(_===null){let b=A.geometry;_=new Zt,_.name=b.name;for(let w in b.attributes)_.setAttribute(w,b.attributes[w]);for(let w in b.morphAttributes)_.morphAttributes[w]=b.morphAttributes[w];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let w of b.groups)_.addGroup(w.start,w.count,w.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),A.geometry=_}let T=l[R];_.setAttribute(R,new _i(T.array,T.itemSize,T.normalized))}fn.prototype.copy.call(A,m),this.parser.assignFinalMaterial(A),p.push(A)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Pg="glTF",Ml=12,Ag={JSON:1313821514,BIN:5130562},ip=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ml),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ml,r=new DataView(e,Ml),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Ag.JSON){let c=new Uint8Array(e,Ml+a,o);this.content=n.decode(c)}else if(l===Ag.BIN){let c=Ml+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let f=lp[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=lp[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Za[d.componentType];c[f]=p.name,l[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,d){s.decodeDracoFile(h,function(p){for(let m in p.attributes){let y=p.attributes[m],g=l[m];g!==void 0&&(y.normalized=g)}f(p)},o,c,ni,d)})})}},rp=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ap=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},cu=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,f=(n-t)/h,d=f*f,p=d*f,m=e*c,y=m-c,g=-2*p+3*d,x=p-d,v=1-g,A=x-d+f;for(let _=0;_!==o;_++){let R=a[y+_+o],T=a[y+_+l]*h,b=a[m+_+o],w=a[m+_]*h;r[_]=v*R+A*T+g*b+x*w}return r}},YM=new ln,op=class extends cu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return YM.fromArray(r).normalize().toArray(r),r}},zi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Za={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Eg={9728:Xt,9729:Mn,9984:Wa,9985:uh,9986:cl,9987:ps},Rg={33071:Li,33648:Sa,10497:Fn},Ud={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ur={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},JM={CUBICSPLINE:void 0,LINEAR:Nr,STEP:Dr},zd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ZM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ui({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fs})),i.DefaultMaterial}function Xr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ys(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $M(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(d)}if(s){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function QM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function eS(i){let e,t=i.extensions&&i.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Od(t.attributes):e=i.indices+":"+Od(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Od(i.targets[n]);return e}function Od(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function cp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var nS=new ze,hp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Or(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new sl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ka(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Xr(r,o,s),ys(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Gs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ud[s.type],o=Za[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Vt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Ud[s.type],c=Za[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,y,g;if(p&&p!==f){let x=Math.floor(d/p),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,A=t.cache.get(v);A||(y=new c(o,x*p,s.count*p/h),A=new La(y,p/h),t.cache.add(v,A)),g=new Da(A,l,d%p/h,m)}else o===null?y=new c(s.count*l):y=new c(o,d,s.count*l),g=new Vt(y,l,m);if(s.sparse!==void 0){let x=Ud.SCALAR,v=Za[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,R=new v(a[1],A,s.sparse.count*x),T=new c(a[2],_,s.sparse.count*l);o!==null&&(g=new Vt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,w=R.length;b<w;b++){let z=R[b];if(g.setX(z,T[b*l]),l>=2&&g.setY(z,T[b*l+1]),l>=3&&g.setZ(z,T[b*l+2]),l>=4&&g.setW(z,T[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Eg[d.magFilter]||Mn,h.minFilter=Eg[d.minFilter]||ps,h.wrapS=Rg[d.wrapS]||Fn,h.wrapT=Rg[d.wrapT]||Fn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xt&&h.minFilter!==Mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,m){t.parse(d,p,m)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(p,m){let y=p;t.isImageBitmapLoader===!0&&(y=function(g){let x=new Sn(g);x.needsUpdate=!0,p(x)}),t.load(Gs.resolveURL(d,r.path),y,void 0,m)})})}let f=h.then(function(d){return c===!0&&o.revokeObjectURL(l),ys(d,a),d.userData.mimeType=a.mimeType||tS(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new za,hi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ua,hi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ui}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let f=s[pt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ni),o.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,nn)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=dn);let h=r.alphaMode||zd.OPAQUE;if(h===zd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===zd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==In&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new _e(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==In&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==In){let f=r.emissiveFactor;o.emissive=new Ae().setRGB(f[0],f[1],f[2],ni)}return r.emissiveTexture!==void 0&&a!==In&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,nn)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),ys(f,r),t.associations.set(f,{materials:e}),r.extensions&&Xr(s,f,r),f})}createUniqueName(e){let t=Ht.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Cg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=eS(c),f=s[h];if(f)a.push(f.promise);else{let d;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Cg(new Zt,c,t),c.mode===zi.TRIANGLE_STRIP?d=d.then(p=>Fd(p,gl)):c.mode===zi.TRIANGLE_FAN&&(d=d.then(p=>Fd(p,Xa))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?ZM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let p=0,m=h.length;p<m;p++){let y=h[p],g=a[p],x,v=c[p];if(g.mode===zi.TRIANGLES||g.mode===zi.TRIANGLE_STRIP||g.mode===zi.TRIANGLE_FAN||g.mode===void 0){let A=r.isSkinnedMesh===!0,_=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");A&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=A&&_?new Go(y,v):new _t(y,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===zi.LINES)x=new Vo(y,v);else if(g.mode===zi.LINE_STRIP)x=new zr(y,v);else if(g.mode===zi.LINE_LOOP)x=new Wo(y,v);else if(g.mode===zi.POINTS)x=new Ls(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&QM(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),ys(x,r),g.extensions&&Xr(s,x,g),t.assignFinalMaterial(x),f.push(x)}for(let p=0,m=f.length;p<m;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&Xr(s,f[0],r),f[0];let d=new _n;r.extensions&&Xr(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,m=f.length;p<m;p++)d.add(f[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(Zh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ks(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ys(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let f=a[c];if(f){o.push(f);let d=new ze;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ho(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let f=0,d=s.channels.length;f<d;f++){let p=s.channels[f],m=s.samplers[p.sampler],y=p.target,g=y.node,x=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",v)),c.push(m),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let d=f[0],p=f[1],m=f[2],y=f[3],g=f[4],x=[];for(let A=0,_=d.length;A<_;A++){let R=d[A],T=p[A],b=m[A],w=y[A],z=g[A];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let C=n._createAnimationTracks(R,T,b,w,z);if(C)for(let L=0;L<C.length;L++)x.push(C[L])}let v=new Qo(r,void 0,x);return ys(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],f=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,nS)});for(let p=0,m=f.length;p<m;p++)h.add(f[p]);if(h.userData.pivot!==void 0&&f.length>0){let p=h.userData.pivot,m=f[0];h.pivot=new N().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Na:c.length>1?h=new _n:c.length===1?h=c[0]:h=new fn,h!==c[0])for(let f=0,d=c.length;f<d;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=a),ys(h,r),r.extensions&&Xr(n,h,r),r.matrix!==void 0){let f=new ze;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new _n;n.name&&(r.name=s.createUniqueName(n.name)),ys(r,n),n.extensions&&Xr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++){let d=l[h];d.parent!==null?r.add(au(d)):r.add(d)}let c=h=>{let f=new Map;for(let[d,p]of s.associations)(d instanceof hi||d instanceof Sn)&&f.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&f.set(d,p)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}ur[r.path]===ur.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(ur[r.path]){case ur.weights:h=Us;break;case ur.rotation:h=zs;break;case ur.translation:case ur.scale:h=lr;break;default:switch(n.itemSize){case 1:h=Us;break;case 2:case 3:default:h=lr;break}break}let f=s.interpolation!==void 0?JM[s.interpolation]:Nr,d=this._getArrayFromAccessor(n);for(let p=0,m=l.length;p<m;p++){let y=new h(l[p]+"."+ur[r.path],t.array,d,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cp(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof zs?op:cu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function iS(i,e,t){let n=e.attributes,s=new vi;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let h=cp(Za[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){let y=cp(Za[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new ci;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Cg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=lp[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return dt.workingColorSpace!==ni&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),ys(i,e),iS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?$M(i,e.targets,t):i})}var Ig=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(x){r=x.instance,r.exports.__wasm_call_ctors()});function o(x){for(var v=new Uint8Array(x.length),A=0;A<x.length;++A){var _=x.charCodeAt(A);v[A]=_>96?_-97:_>64?_-39:_+4}for(var R=0,A=0;A<x.length;++A)v[R++]=v[A]<60?n[v[A]]:(v[A]-60)*64+v[++A];return v.buffer.slice(0,R)}function l(x,v,A,_,R,T,b){var w=x.exports.sbrk,z=_+3&-4,C=w(z*R),L=w(T.length),U=new Uint8Array(x.exports.memory.buffer);U.set(T,L);var I=v(C,_,R,L,T.length);if(I==0&&b&&b(C,z,R),A.set(U.subarray(C,C+_*R)),w(C-w(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function p(x){var v={object:new Worker(x),pending:0,requests:{}};return v.object.onmessage=function(A){var _=A.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function m(x){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),A=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(A),R=f.length;R<x;++R)f[R]=p(_);for(var R=x;R<f.length;++R)f[R].object.postMessage({});f.length=x,URL.revokeObjectURL(_)}function y(x,v,A,_,R){for(var T=f[0],b=1;b<f.length;++b)f[b].pending<T.pending&&(T=f[b]);return new Promise(function(w,z){var C=new Uint8Array(A),L=++d;T.pending+=x,T.requests[L]={resolve:w,reject:z},T.object.postMessage({id:L,count:x,size:v,source:C,mode:_,filter:R},[C.buffer])})}function g(x){var v=x.data;self.ready.then(function(A){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);l(A,A.exports[v.mode],_,v.count,v.size,v.source,A.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(R){self.postMessage({id:v.id,count:v.count,action:"reject",value:R})}})}return{ready:a,supported:!0,useWorkers:function(x){m(x)},decodeVertexBuffer:function(x,v,A,_,R){l(r,r.exports.meshopt_decodeVertexBuffer,x,v,A,_,r.exports[c[R]])},decodeIndexBuffer:function(x,v,A,_){l(r,r.exports.meshopt_decodeIndexBuffer,x,v,A,_)},decodeIndexSequence:function(x,v,A,_){l(r,r.exports.meshopt_decodeIndexSequence,x,v,A,_)},decodeGltfBuffer:function(x,v,A,_,R,T){l(r,r.exports[h[R]],x,v,A,_,r.exports[c[T]])},decodeGltfBufferAsync:function(x,v,A,_,R){return f.length>0?y(x,v,A,h[_],c[R]):a.then(function(){var T=new Uint8Array(x*v);return l(r,r.exports[h[_]],T,x,v,A,r.exports[c[R]]),T})}}})();var hu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sS=new ks(-1,1,1,-1,0,1),up=class extends Zt{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},rS=new up,$a=class{constructor(e){this._mesh=new _t(rS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var uu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Lg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Qa=class i extends hu{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new Ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,a,{type:wn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new pn(r,a,{type:wn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new pn(r,a,{type:wn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Lg;this.highPassUniforms=bl.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _e(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bl.clone(uu.uniforms),this.blendMaterial=new Tt({uniforms:this.copyUniforms,vertexShader:uu.vertexShader,fragmentShader:uu.fragmentShader,premultipliedAlpha:!0,blending:Un,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ae,this._oldClearAlpha=1,this._basic=new In,this._fsQuad=new $a(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _e(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Tt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Qa.BlurDirectionX=new _e(1,0);Qa.BlurDirectionY=new _e(0,1);var Bg="px py pz pyaw ppitch proll sx sy sz hx hy hz lx ly lz le lf lw rx ry rz re rf rw lax lay laz lap law lak rax ray raz rap raw rak air".split(" "),ri=Bg.length,at=Object.fromEntries(Bg.map((i,e)=>[i,e])),Dg={bx:["lx","rx"],by:["ly","ry"],bz:["lz","rz"],be:["le","re"],bf:["lf","rf"],bw:["lw","rw"],fx:["lax","rax"],fy:["lay","ray"],fz:["laz","raz"],fp:["lap","rap"],fw:["law","raw"],fk:["lak","rak"]},fp=mu({py:.925,sx:.16,sy:-.18,pyaw:-.22,hx:-.1,hy:.36,lx:-.02,ly:-.1,lz:.66,lf:.9,rx:-.16,ry:-.12,rz:.5,rf:.9,lax:.05,laz:.2,law:.05,rax:.1,raz:-.18,raw:.45,rap:.1,ray:.015,fk:.22});function mu(i,e){let t=new Float32Array(ri);e?t.set(e):t[at.py]=1;for(let[n,s]of Object.entries(i))if(n!=="t")if(Dg[n])for(let r of Dg[n])t[at[r]]=s;else if(n in at)t[at[n]]=s;else throw Error("pose key "+n);return t}function qe(i,{base:e=fp,loop:t=!1}={}){let n=e,s=i.map(o=>{let l=mu(o,o.hold?n:e);return n=l,{t:o.t,p:l}}),r=s.length,a=s.map((o,l)=>{let c=new Float32Array(ri);if(l===0||l===r-1)return c;let h=s[l-1],f=s[l+1],d=o.t-h.t,p=f.t-o.t;for(let m=0;m<ri;m++){let y=(o.p[m]-h.p[m])/d,g=(f.p[m]-o.p[m])/p;c[m]=y*g<=0?0:2*y*g/(y+g)}return c});return{dur:s[r-1].t,loop:t,sample(o,l){t&&(o%=this.dur),o=Math.min(Math.max(o,0),this.dur);let c=0;for(;c<r-2&&o>s[c+1].t;)c++;let h=s[c],f=s[c+1]||h,d=Math.max(1e-5,f.t-h.t),p=(o-h.t)/d,m=p*p,y=m*p,g=2*y-3*m+1,x=(y-2*m+p)*d,v=3*m-2*y,A=(y-m)*d;for(let _=0;_<ri;_++)l[_]=h.p[_]*g+a[c][_]*x+f.p[_]*v+(a[c+1]||a[c])[_]*A;return l}}}var Yn=()=>new N,dr=()=>new ln,fu=Yn(),du=Yn(),vs=Yn(),Kr=Yn(),Sl=Yn(),Ng=Yn(),WA=Yn(),$i=Yn(),Fg=dr(),_s=dr(),wl=dr(),Ug=new ze,Tl=new Xn,aS=new N(1,0,0),zg=new N(0,1,0),Og=new N(0,0,1),jr=Yn(),kg=Yn(),eo=Yn();function fr(i,e,t){return jr.copy(i).normalize(),eo.copy(e).addScaledVector(jr,-e.dot(jr)),eo.lengthSq()<1e-8&&eo.set(0,0,1).addScaledVector(jr,-jr.z),eo.normalize(),kg.crossVectors(eo,jr),Ug.makeBasis(jr,kg,eo),t.setFromRotationMatrix(Ug)}var pu=class{constructor(e){this.root=e,this.bones={},e.updateMatrixWorld(!0);let t=new ze().copy(e.matrixWorld).invert();this.list=[],e.traverse(s=>{if(s.isBone){this.bones[s.name]=s;let r=Yn().setFromMatrixPosition(s.matrixWorld).applyMatrix4(t),a={o:s,name:s.name,rest:r,parent:s.parent?.isBone?this.list.find(o=>o.o===s.parent):null,off:s.position.clone(),w:dr(),p:Yn()};s.userData.b=a,this.list.push(a)}}),this.B=Object.fromEntries(this.list.map(s=>[s.name,s]));let n=this.B;this.hip=n.pelvis.rest.y,this.reach={l:{w:0,p:Yn()},r:{w:0,p:Yn()}},this.side={};for(let s of"lr"){let r=n["upperarm_"+s].rest,a=n["lowerarm_"+s].rest,o=n["hand_"+s].rest,l=n["thigh_"+s].rest,c=n["calf_"+s].rest,h=n["foot_"+s].rest,f={};f.u0=a.clone().sub(r),f.f0=o.clone().sub(a),f.la=f.u0.length(),f.lb=f.f0.length();let d=o.clone().sub(r).normalize();f.ap=a.clone().sub(r),f.ap.addScaledVector(d,-f.ap.dot(d)).normalize(),f.ua=fr(f.u0,f.ap,dr()).invert(),f.fa=fr(f.f0,f.ap,dr()).invert(),f.t0=c.clone().sub(l),f.c0=h.clone().sub(c),f.lt=f.t0.length(),f.lc=f.c0.length(),f.ut=fr(f.t0,Og,dr()).invert(),f.uc=fr(f.c0,Og,dr()).invert(),f.palm=n["pinky_01_"+s].rest.clone().sub(n["index_01_"+s].rest).normalize(),f.sg=s==="l"?1:-1,f.fing=[];for(let m of["index","middle","ring","pinky"])for(let y of[1,2,3]){let g=n[`${m}_0${y}_${s}`];g&&f.fing.push([g,y])}f.th=[1,2,3].map(m=>n[`thumb_0${m}_${s}`]).filter(Boolean);let p=n["middle_01_"+s].rest.clone().sub(o).normalize();f.curl=f.palm.clone().multiplyScalar(1).normalize(),f.nrm=Yn().crossVectors(p,f.palm).normalize(),f.hd=p,this.side[s]=f}this.leg=this.side.l.lt+this.side.l.lc,this.arm=this.side.l.la+this.side.l.lb}set(e){let t=e.parent;t?(Fg.copy(t.w).invert().multiply(e.w),e.o.quaternion.copy(Fg)):e.o.quaternion.copy(e.w)}fwd(e){let t=e.parent;t&&e.p.copy(e.off).applyQuaternion(t.w).add(t.p)}apply(e){let t=this.B,n=this.leg,s=t.pelvis;s.p.set(e[0]*n,e[1]*this.hip,e[2]*n),s.w.setFromEuler(Tl.set(e[4],e[3],e[5],"YXZ")),s.o.position.copy(s.p),this.set(s);let r=[["spine_01",.3],["spine_02",.35],["spine_03",.35]];for(let[l,c]of r){let h=t[l];this.fwd(h),h.w.copy(h.parent.w).multiply(_s.setFromEuler(Tl.set(e[6]*c,e[7]*c,e[8]*c,"YXZ"))),this.set(h)}for(let[l,c]of[["neck_01",.45],["head",.55]]){let h=t[l];this.fwd(h),h.w.copy(h.parent.w).multiply(_s.setFromEuler(Tl.set(e[9]*c,e[10]*c,e[11]*c,"YXZ"))),this.set(h)}let a=t.spine_03;for(let l of"lr"){let c=this.side[l],h=l==="l"?12:18,f=c.sg,d=t["clavicle_"+l],p=t["upperarm_"+l],m=t["lowerarm_"+l],y=t["hand_"+l],g=this.reach[l],x=Math.max(0,e[h+1]),v=Math.max(0,e[h+2]);this.fwd(d),d.w.copy(a.w).multiply(_s.setFromEuler(Tl.set(0,-f*.28*v*v,f*.42*x*x))),this.set(d),this.fwd(p),Kr.set(e[h]*f,e[h+1],e[h+2]).multiplyScalar(this.arm).applyQuaternion(a.w).applyAxisAngle(zg,-(e[3]+e[7])*(1-e[36])*.92).add(p.p),g.w>0&&Kr.lerp(g.p,g.w),$i.set(f*.55,-.85,-.45),x>.4&&$i.lerp(Ng.set(f*1,-.1,-.25),Math.min(1,(x-.4)*2)),$i.applyQuaternion(a.w),this.ik(p,m,Kr,$i,c.la,c.lb,e[h+3]*f),p.w.copy(fr(fu,$i,_s)).multiply(c.ua),this.set(p),this.fwd(m),m.w.copy(fr(du,$i,_s)).multiply(c.fa),wl.setFromAxisAngle(Sl.copy(du).normalize(),e[h+5]*.5*f),m.w.premultiply(wl),this.set(m),this.fwd(y),y.w.copy(m.w),y.w.premultiply(wl);let A=e[h+4];y.w.multiply(_s.setFromAxisAngle(c.curl,-.25*A*0)),this.set(y);for(let[_,R]of c.fing)_.o.quaternion.setFromAxisAngle(c.curl,f*(.12+A*(R===1?1.25:R===2?1.55:1)));c.th[0]&&c.th[0].o.quaternion.setFromAxisAngle(c.hd,f*A*.5),c.th[1]&&c.th[1].o.quaternion.setFromAxisAngle(c.nrm,f*A*.75),c.th[2]&&c.th[2].o.quaternion.setFromAxisAngle(c.nrm,f*A*.7)}let o=e[36];wl.setFromAxisAngle(zg,e[3]);for(let l of"lr"){let c=this.side[l],h=l==="l"?24:30,f=c.sg,d=t["thigh_"+l],p=t["calf_"+l],m=t["foot_"+l],y=t["ball_"+l];this.fwd(d),Kr.set(m.rest.x*.62+e[h]*f*n,m.rest.y+e[h+1]*n,m.rest.z+e[h+2]*n),o>0&&(Sl.copy(Kr).sub(Ng.set(0,this.hip,0)).applyQuaternion(s.w).add(s.p),Kr.lerp(Sl,o)),$i.set(f*(e[h+5]+e[h+4]*.5),0,1).applyQuaternion(wl),o>0&&(Sl.set(f*e[h+5],0,1).applyQuaternion(s.w),$i.lerp(Sl,o)),this.ik(d,p,Kr,$i,c.lt,c.lc,0),d.w.copy(fr(fu,$i,_s)).multiply(c.ut),this.set(d),this.fwd(p),p.w.copy(fr(du,$i,_s)).multiply(c.uc),this.set(p),this.fwd(m),m.w.setFromEuler(Tl.set(e[h+3],e[h+4]*f+(1-o)*0,0,"YXZ")),o>0&&(_s.copy(s.w).multiply(m.w),m.w.slerp(_s,o)),this.set(m),y&&y.o.quaternion.setFromAxisAngle(aS,o>.5?0:-Math.min(.7,Math.max(0,e[h+3])))}}ik(e,t,n,s,r,a,o){vs.copy(n).sub(e.p);let l=vs.length();vs.normalize(),l=Math.min(Math.max(l,Math.abs(r-a)*1.02),(r+a)*.9985),s.addScaledVector(vs,-s.dot(vs)),s.lengthSq()<1e-6&&s.set(0,0,1).addScaledVector(vs,-vs.z),s.normalize(),o&&s.applyAxisAngle(vs,o);let c=(r*r-a*a+l*l)/(2*l),h=Math.sqrt(Math.max(0,r*r-c*c));fu.copy(vs).multiplyScalar(c).addScaledVector(s,h),du.copy(vs).multiplyScalar(l).sub(fu)}},Gg=Math.PI*2;function pr(i,e,t=1,n=.34){e.set(fp);let s=Math.sin(i),r=Math.cos(i*2),a=h=>{h=(h/Gg%1+1)%1;let f=.36;if(h<f){let m=h/f;return[.42-1.02*m,0+.1*Math.max(0,m-.55),.05+Math.max(0,m-.45)*1.5-.25*Math.max(0,.25-m)*4*.3]}let d=(h-f)/(1-f);return[-.6+1.02*(d*d*(3-2*d)),.05+.46*Math.sin(Math.PI*Math.min(1,d*1.05))**1.2*(1-.35*d),.85*(1-d)-.12*d]},o=a(i),l=a(i+Math.PI);e[at.py]=.945+.035*r*-1*t,e[at.pyaw]=.2*Math.cos(i)*-1,e[at.proll]=.05*Math.cos(i),e[at.sx]=n,e[at.sy]=.42*Math.cos(i),e[at.hx]=-n*.8,e[at.hy]=-.22*Math.cos(i),e[at.pz]=0;for(let[h,f]of[[24,o],[30,l]])e[h]=0,e[h+1]=f[1],e[h+2]=f[0],e[h+3]=f[2],e[h+4]=0,e[h+5]=.06;let c=(h,f)=>{e[h]=.02-.1*Math.max(0,f),e[h+1]=-.62+.46*Math.max(0,f)-.02*Math.max(0,-f),e[h+2]=.18+.46*f,e[h+3]=0,e[h+4]=.75,e[h+5]=0};return c(12,Math.cos(i)*-1),c(18,Math.cos(i)),e}function gu(i,e,t=1,n=1){e.set(fp);let s=o=>{o=(o/Gg%1+1)%1;let l=.6;if(o<l){let h=o/l;return[n*(.26-.52*h),.03*Math.max(0,h-.7),.45*Math.max(0,h-.7)/.3*.6]}let c=(o-l)/(1-l);return[n*(-.26+.52*c*c*(3-2*c)),.03+.12*Math.sin(Math.PI*c),.25*(1-c)-.15*c]},r=s(i),a=s(i+Math.PI);e[at.py]=.965-.012*Math.cos(i*2),e[at.pyaw]=-.1*Math.cos(i),e[at.proll]=.06*Math.cos(i),e[at.sy]=.2*Math.cos(i),e[at.hy]=-.1*Math.cos(i),e[at.sx]=.12;for(let[o,l]of[[24,r],[30,a]])e[o]=.1,e[o+1]=l[1],e[o+2]=l[0],e[o+3]=l[2],e[o+4]=.18,e[o+5]=.2;for(let[o,l]of[[12,-Math.cos(i)],[18,Math.cos(i)]])e[o]=e[o]*t+.18*(1-t),e[o+1]=e[o+1]*t+-.86*(1-t),e[o+2]=e[o+2]*t+(.12+.22*l)*(1-t),e[o+4]=.8;return e}var oS=mu({py:.985,bx:.16,by:-.9,bz:.14,bf:.55,fx:.06,fk:.12,fw:.2}),En={pyaw:0,sy:0,py:.115,ppitch:-1.52,air:1,sx:.05,hx:.18,bx:.62,by:-.5,bz:.1,bf:.35,fx:.13,fy:.02,fz:.02,fp:.55,fw:.35,fk:.5,laz:.16,lay:.1},Mt={idle:qe([{t:0},{t:.55,py:.905,sx:.19,ly:-.07,ry:-.15,hx:-.12,lz:.68},{t:1.1}],{loop:!0}),bossIdle:qe([{t:0,py:.95,sx:.1,pyaw:0,sy:0,hy:0,bx:.34,by:-.52,bz:.36,bf:.7,fx:.16,laz:.08,raz:-.06,fw:.3},{t:.8,py:.93,sx:.16,pyaw:0,sy:.08,hy:-.05,hz:.06,bx:.38,by:-.46,bz:.38,bf:.95,fx:.16,laz:.08,raz:-.06,fw:.3},{t:1.6,py:.95,sx:.1,pyaw:0,sy:0,hy:0,bx:.34,by:-.52,bz:.36,bf:.7,fx:.16,laz:.08,raz:-.06,fw:.3}],{loop:!0}),jab:qe([{t:0},{t:.08,sy:-.4,pyaw:-.35,lz:.45,py:.9},{t:.17,sy:.38,pyaw:.1,lx:-.1,ly:.06,lz:1,lw:-.8,pz:.1,hy:-.15,laz:.36},{t:.24,sy:.3,pyaw:.05,lx:-.08,ly:.04,lz:.92,lw:-.6,pz:.09,laz:.34},{t:.46}]),cross:qe([{t:0},{t:.12,sy:-.55,pyaw:-.45,rx:.06,ry:-.18,rz:.18,py:.9,pz:-.05},{t:.24,sy:.75,pyaw:.55,rx:-.18,ry:.08,rz:1,rw:-.8,pz:.2,sx:.26,hy:-.55,rap:.7,ray:.06,laz:.34,py:.9},{t:.32,sy:.7,pyaw:.5,rx:-.18,ry:.03,rz:.95,rw:-.6,pz:.2,sx:.28,hy:-.5,rap:.7,ray:.06,laz:.34,py:.9},{t:.58}]),clothesline:qe([{t:0},{t:.14,sy:-.7,pyaw:-.5,rx:.85,ry:.08,rz:-.15,rf:1,py:.9,pz:-.06,re:1.2},{t:.28,sy:.55,pyaw:.45,rx:.45,ry:.2,rz:.86,rf:1,re:1.2,pz:.3,py:.93,sx:.1,laz:.46,rap:.8,ray:.1,hy:-.4},{t:.4,sy:1.05,pyaw:.75,rx:-.45,ry:.1,rz:.72,rf:1,re:1,pz:.34,py:.9,sx:.24,laz:.46,rap:.8,ray:.08,hy:-.7},{t:.68}]),uppercut:qe([{t:0},{t:.14,py:.8,sx:.42,sy:-.5,pyaw:-.4,rx:.1,ry:-.72,rz:.25,rf:1,fk:.35},{t:.28,py:1,sx:-.16,sy:.6,pyaw:.5,rx:-.25,ry:.62,rz:.66,rf:1,rw:1.2,pz:.16,hx:-.25,rap:.8,ray:.1,laz:.3},{t:.38,py:.99,sx:-.14,sy:.6,pyaw:.5,rx:-.25,ry:.68,rz:.56,rf:1,rw:1.2,pz:.16,hx:-.25,rap:.8,ray:.1,laz:.3},{t:.66}]),dropkick:qe([{t:0},{t:.16,py:.78,sx:.45,by:-.5,bz:-.3,fk:.3,fz:.02},{t:.34,py:1.08,ppitch:-.75,air:1,sx:.35,fz:.62,fy:.62,fx:-.05,fp:-.2,bx:.5,by:.1,bz:.3,pz:.1},{t:.46,py:1.1,ppitch:-1.35,air:1,sx:.18,fz:.15,fy:.02,fx:-.05,fp:-.3,bx:.62,by:.12,bz:.1,pz:.3},{t:.56,py:1.02,ppitch:-1.42,air:1,sx:.15,fz:.12,fy:.02,fx:-.04,fp:-.3,bx:.62,by:0,bz:0,pz:.28},{t:.78,py:.14,ppitch:-1.45,air:1,sx:.2,fz:.35,fy:.35,fx:.06,bx:.7,by:-.35,bz:-.12,hx:.4,pz:0},{t:1,py:.32,ppitch:-1,air:.6,sx:.7,fz:.3,fy:.25,bx:.5,by:-.6,bz:-.2,pz:-.2},{t:1.22,py:.72,ppitch:.1,air:0,sx:.5,bz:.3,by:-.4},{t:1.45}]),hit:qe([{t:0},{t:.07,sx:-.3,hx:-.45,sy:.35,hy:.5,py:.94,pz:-.1,bx:.35,by:-.25,bz:.35,bf:.3},{t:.18,sx:-.18,hx:-.2,sy:.25,hy:.3,py:.9,pz:-.14,bx:.35,by:-.35,bz:.35,bf:.4,raz:-.34},{t:.42}]),hitGut:qe([{t:0},{t:.08,sx:.75,hx:.3,py:.86,pz:-.1,bx:0,by:-.55,bz:.45,bf:.3},{t:.24,sx:.6,hx:.1,py:.85,pz:-.1,bx:0,by:-.55,bz:.42,bf:.4},{t:.5}]),stagger:qe([{t:0,py:.86,sx:.42,hx:.3,pyaw:0,bx:.22,by:-.88,bz:.2,bf:.2,fk:.3,hz:.15,fx:.12},{t:.5,py:.88,sx:.34,sz:.14,hx:.35,pyaw:.1,bx:.26,by:-.88,bz:.16,bf:.2,fk:.3,hz:-.2,px:.05,fx:.12},{t:1,py:.86,sx:.42,hx:.3,pyaw:0,bx:.22,by:-.88,bz:.2,bf:.2,fk:.3,hz:.15,fx:.12}],{loop:!0}),knockdown:qe([{t:0},{t:.08,sx:-.35,hx:-.5,bx:.5,by:.1,bz:.45,bf:.2,py:.97},{t:.26,py:.92,ppitch:-.75,air:.8,sx:-.12,hx:-.2,bx:.7,by:.35,bz:.3,bf:.2,fz:.3,fy:.16,laz:.5,lay:.35},{t:.46,...En,py:.2,ppitch:-1.45,bx:.75,by:.15,bz:.1,laz:.4,lay:.4,raz:.2,ray:.2,hx:.35},{t:.58,...En,py:.17,laz:.3,lay:.25,raz:.12,ray:.08},{t:.76,...En},{t:1.2,...En}]),down:qe([{t:0,...En},{t:1.2,...En,sx:.09,hx:.22,hy:.1},{t:2.4,...En}],{loop:!0}),getup:qe([{t:0,...En},{t:.35,py:.3,ppitch:-.75,air:.8,sx:.7,bx:.45,by:-.72,bz:-.25,fz:.35,fy:.22,hx:.2},{t:.7,py:.52,ppitch:.35,air:0,sx:.55,laz:.3,raz:-.35,rap:.9,ray:.05,lx:-.05,ly:-.55,lz:.5,rx:.1,ry:-.8,rz:.2,fk:.2},{t:1.05}]),windup:qe([{t:0,pyaw:0,sy:0,hy:0},{t:.35,py:1,pyaw:0,sy:0,hy:0,sx:-.26,hx:.05,bx:-.12,by:.92,bz:.05,bf:1,be:.2,fx:.16,laz:.12,raz:-.12},{t:.75,py:1.01,pyaw:0,sy:0,hy:0,sx:-.34,hx:.12,bx:-.14,by:.9,bz:-.06,bf:1,be:.2,fx:.16,laz:.12,raz:-.12}]),slam:qe([{t:0,py:1.01,pyaw:0,sy:0,hy:0,sx:-.34,bx:-.14,by:.9,bz:-.06,bf:1,fx:.16},{t:.1,py:.84,pyaw:0,sy:0,hy:0,ppitch:.25,sx:.55,bx:-.14,by:.25,bz:.88,bf:1,fx:.18,laz:.3,raz:-.2,pz:.14,fk:.4},{t:.18,py:.66,pyaw:0,sy:0,hy:0,ppitch:.45,sx:.95,bx:-.14,by:-.6,bz:.72,bf:1,fx:.2,laz:.3,raz:-.2,pz:.14,fk:.5,hx:-.5},{t:.42,py:.68,pyaw:0,sy:0,hy:0,ppitch:.42,sx:.9,bx:-.14,by:-.62,bz:.7,bf:1,fx:.2,laz:.3,raz:-.2,pz:.14,fk:.5,hx:-.5},{t:.85,pyaw:0,sy:0,hy:0}]),bossPunch:qe([{t:0,pyaw:0,sy:0,hy:0},{t:.2,sy:-.8,pyaw:-.35,rx:.62,ry:.12,rz:-.15,rf:1,py:.94,re:1},{t:.34,sy:.75,pyaw:.4,rx:-.05,ry:0,rz:.98,rf:1,pz:.18,py:.9,sx:.28,hy:-.4,laz:.36},{t:.46,sy:1,pyaw:.55,rx:-.45,ry:-.1,rz:.75,rf:1,pz:.18,py:.89,sx:.32,hy:-.6,laz:.36},{t:.8,pyaw:0,sy:0,hy:0}]),roar:qe([{t:0},{t:.3,py:.92,sx:.3,bx:.3,by:-.5,bz:.3,bf:1,pyaw:0,sy:0,hy:0},{t:.65,py:.99,sx:-.35,hx:-.35,bx:.62,by:-.05,bz:.12,bf:1,pyaw:0,sy:0,hy:0,fx:.14,be:-.6},{t:1.2,py:.98,sx:-.38,hx:-.4,bx:.66,by:-.02,bz:.08,bf:1,pyaw:0,sy:0,hy:0,fx:.14,be:-.6},{t:1.6}]),victory:qe([{t:0,py:.99,sx:-.1,hx:-.18,pyaw:0,sy:0,hy:0,bx:.34,by:.86,bz:.1,bf:.95,fx:.1,laz:.02,raz:-.02,fk:.1},{t:.4,py:.96,sx:-.16,hx:-.28,pyaw:0,sy:.12,hy:0,bx:.3,by:.93,bz:.06,bf:1,fx:.1,laz:.02,raz:-.02,fk:.1},{t:.8,py:.99,sx:-.1,hx:-.18,pyaw:0,sy:0,hy:0,bx:.34,by:.86,bz:.1,bf:.95,fx:.1,laz:.02,raz:-.02,fk:.1},{t:1.2,py:.96,sx:-.16,hx:-.28,pyaw:0,sy:-.12,hy:0,bx:.3,by:.93,bz:.06,bf:1,fx:.1,laz:.02,raz:-.02,fk:.1},{t:1.6,py:.99,sx:-.1,hx:-.18,pyaw:0,sy:0,hy:0,bx:.34,by:.86,bz:.1,bf:.95,fx:.1,laz:.02,raz:-.02,fk:.1}],{loop:!0}),flex:qe([{t:0,py:.985,pyaw:0,sy:0,hy:0,sx:.05,bx:.42,by:.3,bz:.12,bf:1,be:-.9,bw:.8,fx:.08,laz:.05,raz:-.05},{t:.7,py:.965,pyaw:0,sy:.08,hy:.25,sx:.12,bx:.34,by:.36,bz:.12,bf:1,be:-.9,bw:.9,fx:.08,laz:.05,raz:-.05},{t:1.4,py:.985,pyaw:0,sy:0,hy:0,sx:.05,bx:.42,by:.3,bz:.12,bf:1,be:-.9,bw:.8,fx:.08,laz:.05,raz:-.05}],{loop:!0}),title:qe([{t:0,py:.99,pyaw:0,sy:0,hy:0,sx:-.12,hx:-.3,bx:-.06,by:.94,bz:.18,bf:1,fx:.1,laz:.05,raz:-.05},{t:.6,py:.965,pyaw:0,sy:.07,hy:0,sx:-.18,hx:-.36,bx:-.06,by:.96,bz:.12,bf:1,fx:.1,laz:.05,raz:-.05},{t:1.2,py:.99,pyaw:0,sy:0,hy:0,sx:-.12,hx:-.3,bx:-.06,by:.94,bz:.18,bf:1,fx:.1,laz:.05,raz:-.05}],{loop:!0}),fanClap:qe([{t:0,py:.99,pyaw:0,sy:0,hy:0,sx:.05,bx:-.1,by:-.12,bz:.55,bf:.1,laz:0,raz:0},{t:.25,py:.98,pyaw:0,sy:0,hy:0,sx:.05,bx:-.36,by:-.08,bz:.55,bf:.1,laz:0,raz:0},{t:.5,py:.99,pyaw:0,sy:0,hy:0,sx:.05,bx:-.1,by:-.12,bz:.55,bf:.1,laz:0,raz:0}],{loop:!0,base:oS})},sn={pyaw:0,sy:0,hy:0},Al={dur:5.2,att:qe([{t:0},{t:.22,...sn,py:.92,air:0,sx:-.15,raz:.1,ray:.42,rap:.4,rak:.1,by:-.3,bz:.4},{t:.36,...sn,py:.96,sx:-.32,raz:.62,ray:.8,rap:.5,rak:0,laz:0,by:-.35,bz:.2,bx:.3},{t:.6,...sn,py:.9,sx:.15,fx:.12},{t:.95,...sn,py:.86,sx:.62,ppitch:.25,bx:.1,by:-.55,bz:.62,bf:.7,fx:.22,laz:.05,raz:-.05,fk:.4,hx:-.3},{t:1.3,...sn,py:.72,sx:.62,ppitch:.35,bx:.08,by:-.55,bz:.62,bf:.8,fx:.26,laz:.05,raz:-.05,fk:.5,hx:-.35,pz:-.05},{t:1.62,...sn,py:.93,sx:.05,ppitch:0,bx:.05,by:.15,bz:.8,bf:.8,fx:.24,laz:.05,raz:-.05,fk:.4,hx:-.2},{t:1.9,...sn,py:.99,sx:-.16,bx:.05,by:.62,bz:.62,bf:.8,fx:.22,laz:.05,raz:-.05,fk:.3,hx:-.3},{t:2.55,...sn,py:1,sx:-.2,bx:.05,by:.64,bz:.58,bf:.8,fx:.22,laz:.05,raz:-.05,fk:.3,hx:-.35},{t:2.78,...sn,py:.86,sx:.35,ppitch:.15,bx:.05,by:.05,bz:.9,bf:.7,fx:.22,laz:.26,raz:-.18,fk:.4},{t:2.95,...sn,py:.6,sx:.75,ppitch:.45,bx:.1,by:-.55,bz:.75,bf:.5,fx:.24,laz:.34,raz:-.24,fk:.5,hx:-.4,pz:.1},{t:3.35,...sn,py:.6,sx:.72,ppitch:.45,bx:.1,by:-.58,bz:.72,bf:.5,fx:.24,laz:.34,raz:-.24,fk:.5,hx:-.45,pz:.1},{t:3.95,...sn,py:.95,sx:.05,bx:.25,by:-.6,bz:.25,bf:1,fx:.14},{t:4.4,...sn,py:.98,sx:-.25,hx:-.35,bx:.62,by:.25,bz:.12,bf:1,fx:.14,be:-.7},{t:5.2,...sn,py:.98,sx:-.26,hx:-.35,bx:.6,by:.3,bz:.12,bf:1,fx:.14,be:-.7}]),vic:qe([{t:0},{t:.34},{t:.44,...sn,py:.86,sx:.8,hx:.35,pz:-.06,bx:0,by:-.6,bz:.35,bf:.3},{t:.75,...sn,py:.86,ppitch:.45,sx:.75,hx:.35,bx:.1,by:-.65,bz:.35,bf:.3,fx:.1},{t:1.15,...sn,py:.88,ppitch:1.05,sx:.45,hx:.25,bx:.45,by:-.35,bz:.5,bf:.4,fx:.12,fk:.3},{t:1.34,...sn,py:.92,ppitch:1.25,sx:.45,hx:.2,bx:.5,by:-.1,bz:.5,bf:.3,air:.3,fx:.1},{t:1.62,...sn,py:1,ppitch:.2,sx:.75,hx:.3,bx:.6,by:.2,bz:.4,bf:.2,air:1,fx:.12,fz:.55,fy:.45,fk:.6},{t:1.9,...sn,py:1,ppitch:-.1,sx:.12,hx:-.1,bx:.72,by:.42,bz:.1,bf:.1,air:1,fx:.1,fz:.72,fy:.42,fk:.5},{t:2.5,...sn,py:1,ppitch:-.22,sx:-.12,hx:-.35,bx:.7,by:.55,bz:.05,bf:.1,air:1,fx:.1,fz:.72,fy:.42,fk:.5},{t:2.78,...sn,py:1,ppitch:-1.05,sx:.25,hx:.25,bx:.75,by:.45,bz:.1,bf:.1,air:1,fx:.1,fz:.62,fy:.5,fk:.4},{t:2.95,...sn,py:1,ppitch:-1.62,sx:.22,hx:.45,bx:.8,by:0,bz:-.1,bf:.1,air:1,fx:.14,fz:.55,fy:.62,fk:.4},{t:3.12,...sn,py:1,ppitch:-1.55,sx:.05,hx:.15,bx:.75,by:-.1,bz:-.14,bf:.1,air:1,fx:.16,fz:.35,fy:.3,fk:.4},{t:3.45,...En,py:1,laz:.1,lay:.06},{t:5.2,...En,py:1}]),path:[[0,1.45,null],[.6,1.35,null],[1.15,1.05,1.08],[1.34,.95,1.16],[1.62,.62,1.62],[1.9,.3,1.98],[2.5,.24,2.02],[2.78,.92,1.35],[2.95,1.45,.24],[3.05,1.48,.36],[3.2,1.52,.18],[3.45,1.52,.15],[5.2,1.52,.15]]};Mt.pin=qe([{t:0,py:.5,ppitch:.55,sx:.55,sy:0,hy:0,pyaw:0,hx:-.5,laz:-.34,raz:-.4,fp:1.1,ray:.06,lay:.06,fx:.1,bx:.1,by:-.62,bz:.66,bf:.1,fk:.3},{t:.5,py:.47,ppitch:.62,sx:.62,sy:0,hy:0,pyaw:0,hx:-.4,laz:-.34,raz:-.4,fp:1.1,ray:.06,lay:.06,fx:.1,bx:.1,by:-.66,bz:.62,bf:.1,fk:.3},{t:1,py:.5,ppitch:.55,sx:.55,sy:0,hy:0,pyaw:0,hx:-.5,laz:-.34,raz:-.4,fp:1.1,ray:.06,lay:.06,fx:.1,bx:.1,by:-.62,bz:.66,bf:.1,fk:.3}],{loop:!0});var Ft={pyaw:0,sy:0,hy:0};Mt.counter=qe([{t:0},{t:.09,...Ft,py:.93,sx:-.15,raz:.12,ray:.45,rap:.4,rak:.1,by:-.3,bz:.4,law:.4},{t:.2,...Ft,py:.97,sx:-.4,hx:.1,raz:.6,ray:.88,rap:.4,rak:0,laz:0,by:-.3,bz:.15,bx:.4,law:.4},{t:.34,...Ft,py:.96,sx:-.34,raz:.55,ray:.8,rap:.4,rak:0,laz:0,by:-.3,bz:.2,bx:.4,law:.4},{t:.62}]);Mt.hop=qe([{t:0,...Ft,py:.8,sx:.4,by:-.6,bz:-.3},{t:.14,...Ft,py:1,air:1,sx:.2,bx:.5,by:.2,bz:.1,fy:.28,fz:.12,fk:.4},{t:.48,...Ft,py:1,air:1,sx:.3,bx:.5,by:.1,bz:.2,fy:.34,fz:.16,fk:.4},{t:.62,...Ft,py:.8,sx:.45,bx:.3,by:-.5,bz:.2},{t:.85}]);Mt.kickout=qe([{t:0,...En},{t:.1,...En,py:.3,sx:.75,hx:.4,bx:.4,by:.1,bz:.75,bf:.6,fy:.4,fz:.3,fk:.6},{t:.26,...En,py:.24,sx:.45,bx:.6,by:.2,bz:.6,bf:.5,fy:.5,fz:.1,fk:.6},{t:.6,...En}]);Mt.thrownOff=qe([{t:0,py:.55,...Ft,ppitch:.5,sx:.5,bx:.4,by:.2,bz:.5},{t:.18,py:.72,...Ft,ppitch:-.4,air:.5,sx:-.2,hx:-.3,bx:.6,by:.3,bz:.3,fz:.3,fy:.1},{t:.42,...En,py:.2,ppitch:-1.1,sx:.4,fz:.3,fy:.2,fk:.5},{t:.85,py:.55,...Ft,ppitch:.2,sx:.5,by:-.7,bz:.3,laz:.25,raz:-.35,rap:.9},{t:1.15}]);var mr={bf:1,...Ft};Mt.chairWind=qe([{t:0,...mr},{t:.16,...mr,py:.7,sx:.95,ppitch:.3,hx:-.4,rx:.1,ry:-.75,rz:.35,lx:.2,ly:-.6,lz:.3,fk:.5,fx:.14},{t:.42,...mr,py:.94,sx:-.05,sy:-.85,pyaw:-.45,hy:.8,rx:.46,ry:.42,rz:-.05,lx:-.42,ly:.28,lz:.42,laz:.2,raz:-.2,rap:.4,fx:.1},{t:.95,...mr,py:.9,sx:0,sy:-1,pyaw:-.55,hy:.95,rx:.5,ry:.46,rz:-.12,lx:-.48,ly:.32,lz:.36,laz:.2,raz:-.2,rap:.4,fx:.1}]);Mt.chairSwing=qe([{t:0,...mr,py:.9,sy:-1,pyaw:-.55,hy:.95,rx:.5,ry:.46,rz:-.12,lx:-.48,ly:.32,lz:.36,laz:.2,raz:-.2,fx:.1},{t:.09,...mr,py:.86,sx:.2,sy:.1,pyaw:.1,rx:0,ry:.12,rz:.92,lx:-.12,ly:.08,lz:.88,laz:.34,raz:-.1,fx:.12,pz:.12},{t:.19,...mr,py:.85,sx:.28,sy:1,pyaw:.6,hy:-.6,rx:-.42,ry:.05,rz:.72,lx:.36,ly:.05,lz:.62,laz:.36,rap:.7,fx:.12,pz:.16},{t:.42,...mr,py:.86,sx:.3,sy:1.1,pyaw:.6,hy:-.6,rx:-.48,ry:-.05,rz:.62,lx:.4,ly:-.05,lz:.52,laz:.36,rap:.7,fx:.12,pz:.16},{t:.85,...Ft}]);Mt.quakeUp=qe([{t:0,...Ft},{t:.4,...Ft,py:.7,sx:.65,ppitch:.15,hx:-.5,bx:.3,by:-.5,bz:-.45,bf:1,fx:.18,fk:.6},{t:.74,...Ft,py:.66,sx:.7,ppitch:.15,hx:-.5,bx:.3,by:-.45,bz:-.5,bf:1,fx:.18,fk:.6},{t:.84,...Ft,py:1,sx:-.2,hx:-.2,bx:.35,by:.85,bz:.05,bf:1,air:.9,fx:.1,fk:.3},{t:1.05,...Ft,py:1,sx:-.05,bx:.35,by:.85,bz:.1,bf:1,air:1,fx:.12,fy:.26,fz:.1,fk:.6}]);Mt.quakeLand=qe([{t:0,...Ft,py:.98,sx:0,bx:.35,by:.8,bz:.1,bf:1,fx:.16,fk:.5},{t:.08,...Ft,py:.6,sx:.75,ppitch:.2,hx:-.6,bx:.45,by:-.55,bz:.3,bf:1,fx:.26,fk:.8},{t:.4,...Ft,py:.62,sx:.7,ppitch:.2,hx:-.5,bx:.45,by:-.55,bz:.3,bf:1,fx:.26,fk:.8},{t:.85,...Ft}]);Mt.fold=qe([{t:0,...Ft},{t:.22,...Ft,py:.82,sx:.8,hx:.4,bx:-.3,by:-.05,bz:.35,bf:.5,fx:.04},{t:.5,...Ft,py:.8,sx:.85,hx:.4,bx:-.3,by:-.05,bz:.35,bf:.5,fx:.04}]);Mt.spread=qe([{t:0,py:.99,...Ft,sx:-.14,hx:.18,bx:.8,by:-.2,bz:.12,bf:.1,fx:.05},{t:.9,py:.975,...Ft,sx:-.2,hx:.1,bx:.84,by:-.1,bz:.1,bf:.1,fx:.05},{t:1.8,py:.99,...Ft,sx:-.14,hx:.18,bx:.8,by:-.2,bz:.12,bf:.1,fx:.05}],{loop:!0});Mt.apron=qe([{t:0,py:.97,...Ft,sx:.12,rx:.12,ry:.1,rz:.75,rf:.2,lx:.16,ly:-.45,lz:.35,lf:.8,fx:.06},{t:.6,py:.95,...Ft,sx:.18,hy:.15,rx:.12,ry:.18,rz:.78,rf:.2,lx:.16,ly:-.45,lz:.35,lf:.8,fx:.06},{t:1.2,py:.97,...Ft,sx:.12,rx:.12,ry:.1,rz:.75,rf:.2,lx:.16,ly:-.45,lz:.35,lf:.8,fx:.06}],{loop:!0});var Kt=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),mt=(i,e,t)=>i+(e-i)*t,xu=new N,pi=Math.PI,xr=new Float32Array(ri),At={pyaw:0,sy:0,hy:0},Xs={...En,...At},Hg=(i,e,t)=>{for(let n=24;n<36;n++)i[n]=mt(i[n],e[n],t);i[at.py]=mt(i[at.py],e[at.py],t),i[at.pyaw]=mt(i[at.pyaw],e[at.pyaw],t),i[at.proll]=mt(i[at.proll],e[at.proll],t)},lS=(i,e)=>{let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[t],s=i[t+1],r=Kt((e-n[0])/(s[0]-n[0]));return n.map((a,o)=>o&&a!=null?mt(a,s[o]??a,r):a)},Vg=1.5,Yr=3.13,Jr=-3.13,Qi=2.3,to=2.68,gr=3.42,Ws=4.1,cS=qe([{t:0,...At,py:.7,sx:.75,bx:.5,by:-.3,bz:.1,fx:.05,laz:.05,raz:-.05,fk:.5,hx:-.3},{t:.3,...At,py:.97,sx:-.08,hx:-.1,bx:.5,by:.7,bz:.06,bf:.9,fx:.05,laz:.05,raz:-.05,fk:.2},{t:.52,...At,py:.98,sx:-.1,hx:-.1,bx:.46,by:.78,bz:.04,bf:.9,fx:.05,laz:.05,raz:-.05,fk:.2},{t:.74,...At,py:.66,ppitch:.3,sx:.6,hx:-.6,bx:.35,by:-.55,bz:-.45,fx:.05,laz:.05,raz:-.05,fk:.45}]),hS=qe([{t:0,...At,py:.66,ppitch:.3,sx:.6,hx:-.6,bx:.35,by:-.55,bz:-.45,fx:.05,laz:.05,raz:-.05,fk:.45},{t:.12,...At,py:1,ppitch:.75,sx:-.1,hx:-.5,bx:.42,by:.6,bz:.45,bf:.2,air:.8,fx:.06,fy:.02,fz:-.1,fp:.8},{t:.32,...At,py:1,ppitch:1.25,sx:.7,hx:-.45,bx:.3,by:-.35,bz:.45,bf:.8,air:1,fx:.14,fy:.52,fz:.22,fp:.5,fk:.5},{t:.54,...At,py:.75,ppitch:1.42,sx:-.22,hx:-.55,bx:.85,by:.4,bz:.2,bf:0,air:1,fx:.16,fy:.05,fz:-.14,fp:.9,fk:.2},{t:.68,...At,py:.42,ppitch:1.5,sx:-.05,hx:-.3,bx:.85,by:.25,bz:.12,bf:.1,air:1,fx:.18,fy:.04,fz:-.05,fp:.9,fk:.2},{t:.84,...At,py:.52,ppitch:1.42,sx:.2,hx:-.35,bx:.6,by:-.2,bz:.3,bf:.4,air:1,fx:.16,fy:.14,fz:.04,fp:.7,fk:.3},{t:1.04,...At,py:.4,ppitch:1.45,sx:.1,hx:-.25,bx:.6,by:-.25,bz:.3,bf:.4,air:1,fx:.16,fy:.1,fz:0,fp:.8,fk:.3},{t:1.5,...At,py:.58,ppitch:.75,sx:.55,hx:-.5,bx:.25,by:-.75,bz:.35,bf:.3,air:0,fx:.12,laz:.25,raz:-.45,rap:1,ray:.05,fk:.3},{t:2,...At,py:.98,sx:-.22,hx:-.3,bx:.4,by:.8,bz:.06,bf:1,air:0,fx:.14,laz:.04,raz:-.04},{t:2.55,...At,py:.98,sx:-.24,hx:-.32,bx:.42,by:.82,bz:.06,bf:1,air:0,fx:.14,laz:.04,raz:-.04}]),uS=qe([{t:0,...Xs},{t:.07,...Xs,py:.1,sx:.75,hx:.5,bx:.5,by:.1,bz:.6,bf:.1,fy:.22,fz:.34},{t:.3,...Xs,py:.115,sx:.3,hx:.3,bx:.6,by:-.1,bz:.35,fy:.15,fz:.25},{t:.75,...Xs},{t:3,...Xs}]),fS={still:!0,dur:6.65,hit:Ws,slow:[[to+.18,to+.55,.7],[gr+.14,Ws-.14,.38],[Ws-.02,Ws+.1,.22]],marks:[[.46,.55,1.35]],wide:[2.05,42],chest(i){return[i.x,i.z-2.02-.42]},place(i,e,t){let[n,s]=this.chest(e),r=Yr-e.x,a=Jr-e.z,o=0,l=Math.hypot(r,a);r/=l,a/=l;let c=Yr-r*.95,h=Jr-a*.95,f=Math.atan2(r,a)+2*pi,d=n-Yr,p=s-Jr,m=Math.hypot(d,p),y=Math.atan2(d,p)+2*pi,g=n-d/m*.4,x=s-p/m*.4;if(i<1.12)return Object.assign(t,{x:e.x,z:e.z,y:o,yaw:pi});if(i<Qi){let _=(i-1.12)/(Qi-1.12),R=_*_*(1.6-.6*_);return Object.assign(t,{x:mt(e.x,c,R),z:mt(e.z,h,R),y:o,yaw:mt(pi,f,Kt(_*3.2))})}if(i<gr){let _=Math.min(1,(i-Qi)/(to-Qi));return o=Vg*_+.75*4*_*(1-_)*.55,Object.assign(t,{x:mt(c,Yr,Kt(_)),z:mt(h,Jr,Kt(_)),y:o,yaw:mt(f,y<f?y:y-2*pi,Kt(_))})}let v=Math.min(1,(i-gr)/(Ws-gr)),A=Kt((i-Ws-.5)/.5);return o=Vg*(1-v)+4*.62*v*(1-v),Object.assign(t,{x:mt(Yr,g,v)+-d/m*A*.55,z:mt(Jr,x,v)+-p/m*A*.55,y:o,yaw:y<f?y:y-2*pi})},att(i,e){if(i<1.12){Mt.dropkick.sample(i*1.18,e);return}if(i<Qi){Mt.dropkick.sample(1.32,e);let t=Kt((i-1.12)/.16);pr(i*11.5,xr,1,.42);for(let n=0;n<ri;n++)e[n]=mt(e[n],xr[n],t);return}if(i<gr){let t=Kt((i-Qi)/.14);if(cS.sample(Math.max(0,i-to),e),i<to){let n=(i-Qi)/(to-Qi),s=Math.sin(pi*n);e[at.air]=.9*s,e[at.lay]=e[at.ray]=.42*s,e[at.laz]+=.18*s,e[at.raz]+=.18*s}if(t<1){pr(Qi*11.5,xr,1,.42);for(let n=0;n<ri;n++)e[n]=mt(xr[n],e[n],t)}return}hS.sample(i-gr,e)},vic(i,e,t){let n=i-.4;i<.4?Mt.idle.sample(0,e):i<Ws-.03?n<1.2?Mt.knockdown.sample(n,e):Mt.down.sample(n-1.2,e):uS.sample(i-Ws+.03,e),t.z=mt(1.45,2.02,Kt((i-.38)/.42)),t.x=0,t.h=null},cam(i,e,t){let{a:n,p:s,l:r,O:a}=e,[o,l]=this.chest(a);if(i<1.25)return s.set(a.x-2.9,1.75,a.z+.55),r.set(a.x,1.45,a.z-.95),t?62:46;if(i<Qi+.1)return s.set(-1.6,1.55,2.7),r.set(n.x,n.y+1.05,n.z),t?56:40;if(i<gr+.1){let h=Kt((i-Qi)/1.1);return s.set(mt(-.2,.35,h),mt(1.5,1,h),mt(1.4,.55,h)),r.set(Yr-.15,3.15,Jr+.1),t?62:46}if(i<Ws-.06){let h=Kt((i-gr)/.68);return s.set(mt(.9,-.7,h),mt(1.3,1.75,h),mt(-.1,1.1,h)),r.set(mt(Yr,n.x,.75),mt(2.75,n.y+.65,.8*h+.2),mt(Jr,n.z,.75)),t?72:58}if(i<5.15)return s.set(o-1.75,2.35,l+2.05),r.set(o+.1,.75,l+.05),t?64:50;let c=Kt((i-5.15)/1.3);return s.set(n.x-1.5+c*.4,1,Math.min(3.1,n.z+2.9)),r.set(n.x,1.75,n.z),t?60:48}},Wg=-1.55,bu=-.25,El=.72,Mi=2.45,qs=3.18,dS=qe([{t:0},{t:.14,sy:-.55,pyaw:-.4,rx:.15,ry:-.55,rz:-.05,rf:1,py:.88,sx:.25},{t:.28,sy:.65,pyaw:.45,rx:-.18,ry:-.42,rz:.85,rf:1,py:.84,sx:.42,pz:.16,hy:-.4,laz:.36},{t:.4,sy:.6,pyaw:.4,rx:-.18,ry:-.42,rz:.8,rf:1,py:.85,sx:.42,pz:.16,hy:-.4,laz:.36},{t:.8,...At,py:.7,ppitch:.4,sx:.72,hx:-.5,bx:.1,by:-.5,bz:.7,bf:.6,fx:.2,laz:.16,raz:-.22,fk:.45},{t:1,...At,py:.66,ppitch:.36,sx:.66,hx:-.45,bx:.05,by:-.35,bz:.62,bf:.7,fx:.22,laz:.14,raz:-.2,fk:.5},{t:1.42,...At,py:.95,ppitch:0,sx:0,hx:-.05,bx:.05,by:.05,bz:.5,bf:.8,fx:.18,laz:.06,raz:-.06,fk:.35},{t:1.62,...At,py:.98,sx:-.1,hx:-.1,sz:-.1,hz:-.22,bx:.05,by:.1,bz:.45,bf:.8,fx:.18,laz:.06,raz:-.06,fk:.35},{t:2.35,...At,py:.96,sx:.02,hx:0,sz:-.08,hz:-.22,bx:.05,by:.1,bz:.45,bf:.8,fx:.14,fk:.3},{t:2.92,...At,py:.95,sx:.24,hx:-.2,sz:-.06,hz:-.2,bx:.05,by:.1,bz:.5,bf:.8,fx:.12,fk:.3},{t:3.06,...At,py:.8,ppitch:.7,sx:.2,hx:-.4,bx:.1,by:-.05,bz:.85,bf:.6,air:.5,fx:.14,fz:-.15,fy:.1,fp:.8},{t:qs,...At,py:.52,ppitch:1.36,sx:.18,hx:-.55,bx:.25,by:-.15,bz:.75,bf:.6,air:1,fx:.18,fy:.03,fz:-.05,fp:.9},{t:3.34,...At,py:.58,ppitch:1.32,sx:.18,hx:-.55,bx:.25,by:-.15,bz:.7,bf:.6,air:1,fx:.18,fy:.08,fz:0,fp:.9},{t:3.75,...At,py:.47,ppitch:1.32,sx:.15,hx:-.5,bx:.3,by:-.25,bz:.65,bf:.6,air:1,fx:.18,fy:.03,fz:-.03,fp:.9},{t:4.25,...At,py:.56,ppitch:.6,sx:.55,hx:-.45,bx:.22,by:-.75,bz:.35,bf:.8,air:0,fx:.3,laz:.24,raz:-.4,rap:1,ray:.05,fk:.4},{t:4.8,...At,py:.97,sx:-.1,hx:-.2,bx:.42,by:.3,bz:.12,bf:1,be:-.9,bw:.8,air:0,fx:.3,laz:.02,raz:-.02},{t:5.7,...At,py:.96,sx:-.06,hx:-.18,bx:.36,by:.36,bz:.12,bf:1,be:-.9,bw:.9,air:0,fx:.3,laz:.02,raz:-.02}]),pS=qe([{t:0},{t:.26},{t:.36,...At,py:.86,sx:.8,hx:.35,pz:-.06,bx:0,by:-.6,bz:.35,bf:.3},{t:.8,...At,py:.86,ppitch:.4,sx:.7,hx:.3,bx:.15,by:-.55,bz:.4,bf:.3,fx:.1},{t:1.05,...At,py:.92,ppitch:.85,sx:.55,hx:.2,bx:.5,by:-.2,bz:.5,bf:.2,air:.4,fx:.1,fy:.05},{t:1.42,...At,py:1,ppitch:1.42,sx:.62,hx:.35,bx:.35,by:.05,bz:.8,bf:.1,air:1,fx:.08,fy:.22,fz:.34,fk:.2,fp:.3},{t:2.35,...At,py:1,ppitch:1.4,sx:.7,hx:.4,bx:.3,by:.1,bz:.85,bf:.1,air:1,fx:.08,fy:.24,fz:.36,fk:.2,fp:.3},{t:2.9,...At,py:1,ppitch:1.32,sx:.62,hx:.35,bx:.4,by:.15,bz:.8,bf:.1,air:1,fx:.1,fy:.24,fz:.38,fk:.2,fp:.3},{t:3.05,...At,py:1,ppitch:-.1,sx:.25,hx:.3,bx:.75,by:.35,bz:.35,bf:.1,air:1,fx:.14,fy:.3,fz:.42,fk:.4},{t:qs,...Xs,py:1,ppitch:-1.55,sx:.2,hx:.45,bx:.85,by:.1,bz:.05,fx:.2,fy:.3,fz:.4},{t:3.4,...Xs,py:1,sx:.12,hx:.3,bx:.75,fx:.24,fy:.12,fz:.18},{t:3.8,...Xs,py:1,fx:.24},{t:5.7,...Xs,py:1,fx:.24}]),qg=[[0,0,1.45,null],[.8,-.06,1.12,null],[1.05,-.24,.78,1.12],[1.42,-.37,.14,1.82],[2.9,-.37,.14,1.82],[3.05,-.06,.45,1.2],[qs,.18,.1,.22],[3.3,.18,.1,.3],[3.48,.18,.1,.16],[5.7,.18,.1,.16]],mS={dur:5.7,hit:qs,slow:[[1.32,1.62,.6],[2.95,qs-.02,.4],[qs-.02,qs+.1,.22]],marks:[[.28,.45,1.25]],wide:[1.75,38],grip:[.8,1.05,2.94,3.06],hands:{l:[.1,-.26,.17],r:[.1,-.42,-.12]},place(i,e,t){if(i<1.55)return Object.assign(t,{x:e.x,y:0,z:e.z,yaw:pi});if(i<Mi){let s=Kt((i-1.55)/(Mi-1.55));return Object.assign(t,{x:mt(e.x,Wg,s),y:0,z:mt(e.z,bu,s),yaw:mt(pi,pi/2,s)})}let n=Math.min(1,(i-Mi)/(qs-Mi));return Object.assign(t,{x:mt(Wg,El,n*(.45+.55*n)),y:0,z:bu,yaw:pi/2})},att(i,e){dS.sample(i,e),i>1.55&&i<Mi+.05&&(gu(-(i-1.55)*9,xr,1,1),Hg(e,xr,Kt((i-1.55)/.12)*(1-Kt((i-Mi+.08)/.12)))),i>Mi-.05&&i<3.06&&(pr((i-Mi)*13,xr,1,.2),Hg(e,xr,Kt((i-Mi+.05)/.14)*(1-Kt((i-2.94)/.12))))},vic(i,e,t){pS.sample(i,e);let[,n,s]=lS(qg,i);if(t.x=n,t.z=s,t.h=gS(i),i>Mi&&i<2.95){let r=Math.sin((i-Mi)*26)*.02*Kt((i-Mi)/.1);t.h.a+=r,t.h.b+=r,e[at.sx]+=r*3}},cam(i,e,t){let{a:n,p:s,l:r,O:a}=e;if(i<.75)return s.set(a.x+2.9,1.7,a.z+.7),r.set(a.x,1.45,a.z-.7),t?62:46;if(i<1.6){let l=Kt((i-.75)/.85);return s.set(a.x+mt(2.5,2,l),mt(1.3,1,l),a.z+mt(1,1.7,l)),r.set(a.x,mt(1.3,2,l),a.z-.3),t?64:50}if(i<Mi){let l=i-1.6;return s.set(n.x+1.5-l*.4,1,2.95),r.set(n.x+.1,1.85,n.z),t?66:52}if(i<qs-.03)return s.set(n.x+1.35,1.15,2.85),r.set(n.x+.35,1.65,n.z),t?66:54;if(i<4.3)return s.set(El+1.3,1.35,2.6),r.set(El+.35,.75,bu),t?64:46;let o=Kt((i-4.3)/1.2);return s.set(El+1.9-o*.5,.95,2.5),r.set(El+.1,1.75,bu),t?60:48}};function gS(i){let e=qg,t=0;for(;t<e.length-2&&i>e[t+1][0];)t++;let n=e[t],s=e[t+1];return{a:n[3],b:s[3],e:Kt((i-n[0])/(s[0]-n[0]))}}var xS={dur:Al.dur,hit:2.95,slow:[[1.7,2.55,.45],[2.93,3.05,.22]],marks:[],wide:[1.75,36],grip:[.85,1.1,2.86,2.98],hands:{l:[-.2,.1,-.06],r:[.2,.1,-.06]},place(i,e,t){return Object.assign(t,{x:e.x,y:0,z:e.z,yaw:pi})},att(i,e){Al.att.sample(i,e)},vic(i,e,t){Al.vic.sample(i,e);let n=Al.path,s=0;for(;s<n.length-2&&i>n[s+1][0];)s++;let r=n[s],a=n[s+1],o=Kt((i-r[0])/(a[0]-r[0]));t.x=0,t.z=mt(r[1],a[1],o),t.h={a:r[2],b:a[2],e:o}},cam(i,e,t){let{p:n,l:s,O:r}=e,a=r.x,o=r.z-.7;if(i<.62)return n.set(a+2.9,1.75,o+1.5),s.set(a,1.5,o),t?60:44;if(i<1.62){let c=Kt((i-.62)/1);return n.set(a+mt(2.9,2.1,c),mt(1.6,1.05,c),o+mt(1.5,2.6,c)),s.set(a,mt(1.35,2.05,c),o),t?62:48}if(i<2.62){let c=i-1.62;return n.set(a-1.9+c*.7,.95,o+2.75),s.set(a,2.35,o+.1),t?72:60}if(i<3.75)return n.set(a+2.9,1.35,o+1.1),s.set(a,1,o-.35),t?68:52;let l=Kt((i-3.75)/1.3);return n.set(a+1.1-l*.7,1.2,o-2),s.set(a,1.95,o+.7),t?56:46}},Xg={vex:xS,volt:fS,gold:mS},Rl={},Zr={},$r={};function Kg(i,e,t,n,s,r,a){let o=e.root;i.place(n,r,Rl),o.position.set(Rl.x,a+Rl.y,Rl.z),o.rotation.y=Rl.yaw,o.updateMatrixWorld(!0),i.still?Object.assign(Zr,{x:r.x,z:r.z,yaw:pi}):i.place(Math.min(n,i.hit),r,Zr),i.vic(n,s,$r,r);let l=s[1]*t.hip,c=l;if($r.h){let{a:m,b:y,e:g}=$r.h;c=mt(m??l,y??l,g)}let h=Math.sin(Zr.yaw),f=Math.cos(Zr.yaw);t.root.position.set(Zr.x+f*$r.x+h*$r.z,a+c-l,Zr.z-h*$r.x+f*$r.z),t.root.rotation.y=Zr.yaw+pi,t.apply(s),t.root.updateMatrixWorld(!0),i.att(n,s,r);let d=i.grip,p=d?Kt((n-d[0])/(d[1]-d[0]))*(1-Kt((n-d[2])/(d[3]-d[2]))):0;for(let m of"lr"){let y=e.reach[m];p>0&&i.hands[m]&&(y.w=p,xu.set(...i.hands[m]).applyQuaternion(t.B.pelvis.w).add(t.B.pelvis.p),t.root.localToWorld(xu),o.worldToLocal(xu),y.p.copy(xu))}e.apply(s),e.reach.l.w=e.reach.r.w=0}var Ze={pyaw:0,sy:0,hy:0},wi={...En,...Ze},Ms=Math.PI,tE=new Float32Array(ri),yu=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),Cl=(i,e,t)=>i+(e-i)*t,bS=(i,e,t)=>{let n=0;for(;n<i.length-2&&e>i[n+1][0];)n++;let s=i[n],r=i[n+1],a=yu((e-s[0])/(r[0]-s[0]));t.x=Cl(s[1],r[1],a),t.z=Cl(s[2],r[2],a),t.h={a:s[3],b:r[3],e:a}},dp=(i,e,t,n)=>({slow:[],marks:[],quick:!0,place(s,r,a){return Object.assign(a,{x:r.x,y:0,z:r.z,yaw:Ms})},att(s,r){i.sample(s,r)},vic(s,r,a){e.sample(s,r),bS(t,s,a)},...n}),Yg=(i,e={})=>[{t:i,...wi,py:1,...e},{t:9,...wi,py:1,...e}],yS=dp(qe([{t:0},{t:.2,...Ze,py:.8,sx:.62,ppitch:.2,bx:.12,by:-.45,bz:.62,bf:.5,fx:.18,laz:.16,raz:-.12,fk:.4},{t:.42,...Ze,py:.74,sx:.6,ppitch:.25,bx:.12,by:-.42,bz:.55,bf:.6,fx:.22,laz:.12,raz:-.1,fk:.5},{t:.74,...Ze,py:.97,sx:-.16,hx:-.1,bx:.14,by:-.05,bz:.52,bf:.6,fx:.18,laz:.06,raz:-.06,fk:.3},{t:.92,...Ze,py:.99,sx:-.2,hx:-.15,bx:.14,by:.05,bz:.5,bf:.6,fx:.18,laz:.06,raz:-.06,fk:.3},{t:1.1,...Ze,py:.66,sx:.85,ppitch:.35,hx:-.4,bx:.14,by:-.55,bz:.62,bf:.4,fx:.22,laz:.24,raz:-.18,fk:.5},{t:1.35,...Ze,py:.7,sx:.75,ppitch:.3,hx:-.4,bx:.14,by:-.55,bz:.55,bf:.4,fx:.22,laz:.24,raz:-.18,fk:.5},{t:1.75,...Ze,py:.96,sx:.05,by:-.5,bz:.3,bf:1},{t:2.05}]),qe([{t:0},{t:.22,...Ze,py:.92,sx:.35,hx:.2,bx:.45,by:-.1,bz:.55,bf:.3},{t:.44,...Ze,py:.95,ppitch:-.25,sx:.25,bx:.5,by:.1,bz:.45,bf:.2,air:.5,fy:.1,fz:.12},{t:.74,...Ze,pyaw:1.45,py:1,ppitch:-1.35,sx:.55,hx:.35,bx:.55,by:.2,bz:.35,bf:.2,air:1,fx:.1,fy:.26,fz:.4,fk:.3},{t:.92,...Ze,pyaw:1.4,py:1,ppitch:-1.45,sx:.45,hx:.3,bx:.62,by:.3,bz:.35,bf:.2,air:1,fx:.1,fy:.24,fz:.38,fk:.3},{t:1.1,...wi,py:1,sx:.2,hx:.4,bx:.8,by:.1,bz:.1,fy:.22,fz:.32,fk:.4},...Yg(1.45)]),[[0,0,1.2,null],[.22,0,.95,null],[.44,0,.72,1],[.74,.02,.5,1.28],[.92,.02,.5,1.38],[1.1,0,1.05,.24],[1.2,0,1.08,.32],[1.35,0,1.08,.16],[9,0,1.08,.16]],{name:"BODY SLAM",dur:2.05,hit:1.1,grip:[.18,.36,.98,1.1],hands:{l:[-.1,-.3,-.1],r:[.12,.38,-.12]},slow:[[1.08,1.18,.35]]}),vS=dp(qe([{t:0},{t:.16,...Ze,py:.86,sx:.4,bx:-.02,by:-.05,bz:.85,bf:.6},{t:.34,...Ze,pyaw:-.7,sy:-.5,hy:.6,py:.8,sx:.4,bx:-.05,by:-.15,bz:.75,bf:.8,fk:.4},{t:.52,...Ze,pyaw:2.6,py:1.05,sx:.1,bx:.05,by:.1,bz:.75,bf:.8,air:1,fx:.02,fy:.22,fz:-.05,fk:.3},{t:.72,...Ze,pyaw:6,sy:.2,py:1.08,sx:.05,bx:.1,by:.3,bz:.8,bf:.7,air:1,fx:.02,fy:.16,fz:.05,fk:.2},{t:.86,...Ze,pyaw:6.75,sy:.5,py:.86,sx:.45,hy:-.3,rx:-.35,ry:.15,rz:.8,lx:.3,ly:-.2,lz:.5,bf:.6,fx:.12,laz:.26,raz:-.22,fk:.4},{t:1.2,...Ze,pyaw:6.5,sy:.3,py:.86,sx:.4,bx:.1,by:-.3,bz:.5,bf:.8,laz:.24,raz:-.2,fk:.4},{t:1.7,pyaw:6.063}]),qe([{t:0},{t:.18,...Ze,py:.92,sx:.45,hx:.2,bx:.1,by:-.1,bz:.8,bf:.3},{t:.5,...Ze,py:.94,sx:.3,sz:.2,hx:.1,bx:.1,by:.05,bz:.85,bf:.3,laz:.2,raz:-.1},{t:.66,...Ze,py:1,ppitch:-.55,sx:-.25,hx:-.4,bx:.5,by:.55,bz:.35,bf:.1,air:.9,fz:.2,fy:.1},{t:.8,...Ze,py:1,ppitch:-3,sx:.45,hx:.3,bx:.7,by:.35,bz:.35,bf:.1,air:1,fy:.32,fz:.35,fk:.4},{t:.93,...Ze,py:1,ppitch:-5.4,sx:.55,hx:.3,bx:.8,by:.25,bz:.25,bf:.1,air:1,fy:.36,fz:.4,fk:.5},{t:1.06,...wi,py:1,ppitch:-1.52-2*Ms,sx:.25,hx:.45,bx:.85,by:.15,bz:.05,fy:.28,fz:.36,fk:.5},{t:1.4,...wi,ppitch:-1.52-2*Ms,py:1},{t:9,...wi,ppitch:-1.52-2*Ms,py:1}]),[[0,0,1.2,null],[.18,0,1,null],[.5,0,1,1.02],[.66,0,1.05,1.3],[.8,0,1.3,1.62],[.93,0,1.52,1.05],[1.06,0,1.66,.22],[1.18,0,1.7,.34],[1.34,0,1.72,.16],[9,0,1.72,.16]],{name:"WHIRLWIND",dur:1.75,hit:1.06,grip:[.1,.18,.6,.7],hands:{l:[-.24,.34,.1],r:[.24,.34,.1]},slow:[[.6,.92,.55]],spin:6.283}),_S=dp(qe([{t:0},{t:.18,...Ze,sy:.35,py:.95,sx:.12,rx:-.08,ry:.16,rz:.92,rf:.7,lx:.2,ly:-.7,lz:.1,lf:1,laz:.26,raz:-.2},{t:.46,...Ze,sy:.25,py:.88,sx:.18,rx:-.06,ry:.16,rz:.82,rf:.7,lx:.2,ly:-.7,lz:.1,lf:1,laz:.2,raz:-.18,fk:.4},{t:.82,...Ze,sy:.18,py:1,sx:-.12,hx:-.35,rx:.02,ry:.74,rz:.56,rf:.7,lx:.25,ly:-.72,lz:0,lf:1,laz:.1,raz:-.1},{t:1.16,...Ze,sy:.2,py:1,sx:-.16,hx:-.4,rx:.02,ry:.76,rz:.54,rf:.7,lx:.25,ly:-.72,lz:0,lf:1,laz:.1,raz:-.1},{t:1.36,...Ze,sy:.35,py:.62,sx:.95,ppitch:.35,hx:-.4,rx:-.05,ry:-.55,rz:.72,rf:.4,lx:.3,ly:-.5,lz:-.2,lf:1,laz:.4,raz:-.25,rap:.8,fk:.4},{t:1.62,...Ze,sy:.35,py:.64,sx:.9,ppitch:.35,hx:-.4,rx:-.05,ry:-.55,rz:.7,rf:.4,lx:.3,ly:-.5,lz:-.2,lf:1,laz:.4,raz:-.25,rap:.8,fk:.4},{t:2,...Ze,py:.96,sx:0,by:-.5,bz:.3,bf:1},{t:2.3}]),qe([{t:0},{t:.2,...Ze,py:.98,sx:-.05,hx:-.35,bx:-.16,by:.22,bz:.4,bf:.7},{t:.48,...Ze,py:.98,sx:0,hx:-.4,bx:-.16,by:.24,bz:.38,bf:.8},{t:.84,...Ze,py:1,ppitch:-.08,sx:.05,hx:-.35,bx:-.16,by:.26,bz:.36,bf:.8,air:1,fx:.03,fy:.08,fz:.1,fk:.2},{t:1,...Ze,py:1,ppitch:-.1,sx:.1,hx:-.35,bx:-.16,by:.26,bz:.36,bf:.8,air:1,fx:.03,fy:.22,fz:-.12,fk:.2},{t:1.16,...Ze,py:1,ppitch:-.14,sx:.1,hx:-.35,bx:-.16,by:.26,bz:.36,bf:.8,air:1,fx:.04,fy:.12,fz:.22,fk:.2},{t:1.36,...wi,py:1,sx:.2,hx:.45,bx:.8,by:.1,bz:.1,fy:.3,fz:.4,fk:.5},...Yg(1.7)]),[[0,0,1.2,null],[.2,0,1,null],[.48,0,.95,null],[.84,0,.7,1.62],[1.16,0,.68,1.66],[1.36,0,1.32,.22],[1.48,0,1.36,.34],[1.64,0,1.36,.16],[9,0,1.36,.16]],{name:"GOLD LIFT",dur:2.3,hit:1.36,grip:[.12,.22,1.28,1.38],hands:{r:[0,.5,.16]},slow:[[.86,1.14,.6],[1.34,1.44,.35]]}),MS=qe([{t:0},{t:.16,...Ze,py:.84,sx:.45,bx:0,by:-.05,bz:.85,bf:.7},{t:.4,...Ze,sy:-.75,pyaw:-.5,hy:.4,py:.8,sx:.35,rx:.3,ry:-.1,rz:.6,lx:-.35,ly:-.1,lz:.6,bf:.9,fx:.18,fk:.5},{t:.62,...Ze,sy:.95,pyaw:.8,hy:-.2,py:.86,sx:.4,rx:-.45,ry:.05,rz:.75,lx:.55,ly:.05,lz:.55,bf:.2,fx:.2,laz:.25,raz:-.25,rap:.6,fk:.4},{t:.95,...Ze,sy:.8,pyaw:.7,py:.88,sx:.32,rx:-.4,ry:0,rz:.7,lx:.5,ly:0,lz:.5,bf:.3,fx:.2,laz:.25,raz:-.25,rap:.6,fk:.4},{t:1.5,...Ze,py:.96,sx:-.05,bx:.4,by:.3,bz:.1,bf:1,be:-.7},{t:2.2,...Ze,py:.96,sx:-.05,bx:.4,by:.3,bz:.1,bf:1,be:-.7},{t:2.45}]),SS=i=>{for(let e=12;e<18;e++){let t=i[e];i[e]=i[e+6],i[e+6]=t}for(let e=24;e<30;e++){let t=i[e];i[e]=i[e+6],i[e+6]=t}for(let e of[3,5,7,8,10,11,0])i[e]*=-1},wS=qe([{t:0,...Ze,py:.94,sx:-.05,hx:-.3,bx:.35,by:.62,bz:.55,bf:.1},{t:.08,...Ze,py:.95,sx:-.18,hx:.3,bx:.62,by:.7,bz:.42,bf:0,laz:.12},{t:.24,...Ze,py:.93,sx:-.3,hx:-.4,bx:.7,by:.35,bz:.2,bf:.1,pz:-.06,laz:.15,raz:-.15},{t:.44,...Ze,py:.7,ppitch:-.8,air:.8,sx:.1,bx:.7,by:.2,bz:.2,fz:.3,fy:.12},{t:.66,...wi,py:.17,bx:.75},{t:.9,...wi},{t:9,...wi}]),TS=qe([{t:0,...Ze,py:.94,sx:.2,bx:.4,by:.4,bz:.7,bf:.2},{t:.2,...Ze,py:1,ppitch:1.5,air:1,sx:.35,bx:.6,by:.3,bz:.6,fz:-.15,fk:.2},{t:.46,...Ze,py:1,ppitch:3.4,air:1,sx:.4,bx:.7,by:.4,bz:.3,fy:.3,fz:.3,fk:.4},{t:.74,...wi,py:1,ppitch:2*Ms-1.52,sx:.25,hx:.4,bx:.8,by:.1,fy:.24,fz:.35},{t:1.05,...wi,py:1,ppitch:2*Ms-1.52},{t:9,...wi,py:1,ppitch:2*Ms-1.52}]),Si=1,jg=i=>({quick:!0,name:i?"OVER THE TOP!":"INTO THE STEEL!",dur:i?2.45:2.3,hit:i?1.72:Si,slow:i?[[1,1.5,.45]]:[[Si-.02,Si+.12,.3]],marks:i?[[Si,.6,1.2]]:[],grip:[.1,.18,.5,.6],hands:{l:[-.24,.3,.1],r:[.24,.3,.1]},over:i,place(e,t,n){return Object.assign(n,{x:t.x,y:0,z:t.z,yaw:Ms})},att(e,t,n){MS.sample(e,t),n.side>0&&SS(t)},vic(e,t,n,s){let r=s.side,a=s.wall-r*(i?.35:.42)-s.x,o=yu((e-.36)/.2),l=Math.min(1,Math.max(0,(e-.42)/(Si-.42)));if(n.h=null,n.z=Cl(Cl(1.2,1,yu(e/.2)),.55,l),e<.42)Mt.hitGut.sample(Math.min(.2,e*.8),t),t[at.py]=.92;else if(e<Si)pr((e-.42)*13,t,1,.3);else if(!i)wS.sample(e-Si,t);else{TS.sample(e-Si,t);let h=e-Si,f=Math.min(1,h/.74),d=Math.max(0,Math.sin(Math.min(1,Math.max(0,(h-.74)/.26))*Ms))*.12,p=Cl(1.05,-1.09,f)+4*1.55*f*(1-f)+d;n.h={a:p,b:p,e:0}}let c=i&&e>Si?r*(1.75*Math.min(1,(e-Si)/.74)):e>Si?-r*.55*yu((e-Si-.2)/.5):0;n.x=-(a*l+c),t[at.pyaw]+=r*Ms/2*o}}),pp={vex:yS,volt:vS,gold:_S,cage:jg(!1),over:jg(!0)};var mp={vex:[.12,2.921],volt:[3.161,2.707],gold:[5.988,2.824],king:[8.931,3.117],jack:[12.168,2.763],titan:[15.051,3.09],phantom:[18.261,2.776],i_vex:[21.158,3.282],i_volt:[24.559,3.275],i_gold:[27.955,3.204],i_king:[31.279,3.572],i_jack:[34.971,2.953],i_titan:[38.044,3.65],i_phantom:[41.814,2.654],title:[44.588,3.149],cage:[47.857,3.23],tag:[51.207,2.929],royal:[54.256,2.878],winner:[57.254,2.481],new:[59.854,3.164],still:[63.139,3.184],reversal:[66.443,2.125],tagin:[68.688,2.202],out:[71.01,2.228],wind:[73.357,2.741],one:[76.219,1.882],two:[78.221,1.833],three:[80.174,1.87],c_vex:[82.164,3.206],c_volt:[85.49,3.171],c_gold:[88.781,3.257],c_awesome:[92.158,3.205],c_one:[95.483,2.491],c_two:[98.095,2.543],c_three:[100.758,2.741],c_ooh:[103.619,2.871],c_boo:[106.61,3.461],c_yeah:[110.191,2.886],bed:[113.298,6]};var st,Ss,Ti,gp,no,xp,bp,Jg=!1,AS=.25,Qr={},vu={},io=null,Pl="",ES=(i,e,t)=>Math.min(t,Math.max(e,i)),mi=(...i)=>i.join(""),Qg={vex:{bpm:138,root:40,lead:"saw",drive:14,bass:mi("0.00.00.3.0.5.3.","0.00.00.3.0.a.7.","0.00.00.3.0.5.3.","8.8.8.8.a.a.a.a."),top:mi("................","................","c---f---a---7---","8-------a-------"),drums:["x.....x.x.......","....x.......x...","x.x.x.x.x.x.x.x."]},volt:{bpm:150,root:45,lead:"square",drive:2,bass:mi("0.0.0.0.0.0.0.0.","8.8.8.8.8.8.8.8.","3.3.3.3.3.3.3.3.","a.a.a.a.a.a.a.a."),top:mi("c..f..c..7..c.f.","c..f..c..8..c.f.","f..c..f..7..c.7.","a..e..a..e..a.c."),drums:["x...x...x...x...","....x.......x...","..x...x...x...x."]},gold:{bpm:94,root:38,lead:"brass",drive:3,bass:mi("0-----0...3-5---","0-----0...3-5---","8-----8...7-----","5-----5...7-----"),top:mi("0..0..3.....5.3.","0..0..3.....7.5.","8..8..7.....5.7.","5..5..3.....7..."),drums:["x.....x...x.....","....x.......x..x","x.xxx.x.x.xxx.x."]},king:{bpm:88,root:36,lead:"brass",drive:2,choir:!0,bass:mi("0---0-0-7---7-7-","8---8-8-3---3-3-","5---5-5-0---0-0-","7---7-7-7---7-7-"),top:mi("0---3---7-----7.","8---7---3-------","5---8---c-----a.","b---7---b-------"),drums:["x...x.x.x...x.x.","....x.......x.xx","................"]},jack:{bpm:168,root:42,lead:"saw",drive:18,bass:mi("0000000000005555","3333333333337777","0000000000005555","aaaa7777aaaa7777"),top:mi("................","................","7.7.7.5.3.5.7...","a.a.a.7.5.7.a..."),drums:["x.x...x.x.x...x.","....x.......x...","x.x.x.x.x.x.x.x."]},titan:{bpm:70,root:33,lead:"saw",drive:26,bass:mi("0-----0-----1---","0-----0-----6-5-","0-----0-----1---","8-----7-----6-5-"),top:mi("................","................","c-------d-------","c-------7-------"),drums:["x.....x...x.....","........x.......","x...x...x...x..."]},phantom:{bpm:104,root:41,lead:"bell",drive:2,choir:!0,bass:mi("0-------0-------","1-------1-------","8-------8-------","7-------b-------"),top:mi("c.f.j.f.c.f.j.f.","d.g.k.g.d.g.k.g.","c.f.k.f.c.f.k.f.","b.e.j.e.b.e.h.e."),drums:["x.........x.....","............x...","..x...x...x...x."]}},so=i=>440*2**((i-69)/12),Zg=i=>i==="."||i==="-"?null:parseInt(i,36);async function $g(i){let e=Qg[i],t=60/e.bpm/4,n=t*64,s=st.sampleRate,r=1.2,a=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new a(2,Math.ceil((n+r)*s),s),l=o.createDynamicsCompressor();l.threshold.value=-14,l.ratio.value=5,l.connect(o.destination);let c=o.createBuffer(1,s,s),h=c.getChannelData(0),f=1;for(let C=0;C<s;C++)f=f*16807%2147483647,h[C]=f/10737418235e-1-1;let d=(C,L,U,I,E)=>{let D=o.createGain();return D.gain.setValueAtTime(1e-4,L),D.gain.linearRampToValueAtTime(I,L+U),D.gain.setValueAtTime(I,L+Math.max(U,E*.7)),D.gain.linearRampToValueAtTime(1e-4,L+E),C.connect(D),D},p=o.createWaveShaper(),m=new Float32Array(1024);for(let C=0;C<1024;C++)m[C]=Math.tanh((C/511.5-1)*e.drive);p.curve=m,p.oversample="2x";let y=o.createBiquadFilter();y.type="lowpass",y.frequency.value=e.drive>8?3600:2200;let g=o.createGain();g.gain.value=e.drive>8?.2:.26,p.connect(y).connect(g).connect(l);let x=(C,L)=>{for(let U=0;U<C.length;U++){let I=Zg(C[U]);if(I===null)continue;let E=1;for(;C[U+E]==="-";)E++;L(I,U*t,E*t)}},v=(C,L,U,I,E=0)=>{let D=o.createOscillator();return D.type=C,D.frequency.value=L,D.detune.value=E,D.start(U),D.stop(U+I+.02),D};if(x(e.bass,(C,L,U)=>{let I=e.root+C;for(let[E,D]of e.drive>8?[[0,.5],[7,.36],[12,.3]]:[[0,.55],[12,.2]])for(let k of[-6,6])d(v("sawtooth",so(I+E),L,U,k),L,.006,D*.5,U*.96).connect(p);d(v("sine",so(I<40?I:I-12),L,U),L,.008,.34,U*.96).connect(l)}),x(e.top,(C,L,U)=>{let I=e.root+24+C+(e.lead==="brass"?-12:0),E=o.createStereoPanner?.()||o.createGain();if(E.pan&&(E.pan.value=Math.sin(L*3)*.25),E.connect(l),e.lead==="bell"){for(let[k,G,X]of[[1,.2,1.1],[2.76,.07,.5],[5.4,.03,.25]]){let j=o.createGain();j.gain.setValueAtTime(G,L),j.gain.exponentialRampToValueAtTime(4e-4,L+X),v("sine",so(I)*k,L,X).connect(j).connect(E)}return}let D=o.createBiquadFilter();D.type="lowpass",D.Q.value=1.5,D.frequency.setValueAtTime(e.lead==="brass"?500:2600,L),D.frequency.linearRampToValueAtTime(e.lead==="brass"?2600:3400,L+.07),D.frequency.linearRampToValueAtTime(1300,L+U);for(let k of e.lead==="brass"?[-9,0,9]:[-7,7])d(v(e.lead==="square"?"square":"sawtooth",so(I),L,U,k),L,e.lead==="brass"?.035:.01,e.lead==="square"?.05:.075,Math.max(.12,U*.95)).connect(D);D.connect(E),e.lead==="brass"&&d(v("sawtooth",so(I-5),L,U,4),L,.035,.05,Math.max(.12,U*.95)).connect(D)}),e.choir)for(let C=0;C<4;C++){let L=Zg(e.bass[C*16]),U=C*16*t,I=16*t;for(let E of[0,e.lead==="bell"?6:7,12])for(let D of[-12,0,11]){let k=o.createBiquadFilter();k.type="bandpass",k.frequency.value=720,k.Q.value=1.6,d(v("sawtooth",so(e.root+24+L+E),U,I,D),U,.22,.055,I).connect(k).connect(l)}}let A=(C,L,U,I,E)=>{let D=o.createBufferSource(),k=o.createBiquadFilter(),G=o.createGain();D.buffer=c,k.type=U,k.frequency.value=L,G.gain.setValueAtTime(I,C),G.gain.exponentialRampToValueAtTime(8e-4,C+E),D.connect(k).connect(G).connect(l),D.start(C,C*7.3%.6),D.stop(C+E+.02)};for(let C=0;C<4;C++)for(let L=0;L<16;L++){let U=(C*16+L)*t;if(e.drums[0][L]==="x"){let I=o.createOscillator(),E=o.createGain();I.frequency.setValueAtTime(150,U),I.frequency.exponentialRampToValueAtTime(44,U+.11),E.gain.setValueAtTime(.95,U),E.gain.exponentialRampToValueAtTime(.001,U+.3),I.connect(E).connect(l),I.start(U),I.stop(U+.32),A(U,2400,"highpass",.1,.02)}e.drums[1][L]==="x"&&(A(U,1500,"highpass",.42,.19),A(U,260,"bandpass",.5,.1)),e.drums[2][L]==="x"&&A(U,7800,"highpass",L%4?.08:.13,.05)}A(0,5200,"highpass",.26,1.1);let _=await new Promise((C,L)=>{o.oncomplete=I=>C(I.renderedBuffer),o.startRendering()?.catch?.(L)}),R=Math.round(n*s),T=st.createBuffer(2,R,s),b=0,w=0;for(let C=0;C<2;C++){let L=_.getChannelData(C),U=T.getChannelData(C);U.set(L.subarray(0,R));for(let I=R;I<L.length&&I-R<R;I++)U[I-R]+=L[I];for(let I=0;I<R;I++)b+=U[I]*U[I],w=Math.max(w,Math.abs(U[I]))}let z=Math.min(.17/Math.sqrt(b/R/2),.95/w);for(let C=0;C<2;C++){let L=T.getChannelData(C);for(let U=0;U<R;U++)L[U]*=z}return T}var bn={get state(){return st?.state},get context(){return st},themes:Object.keys(Qg),render:i=>$g(i),start(i){if(!st)try{st=new(window.AudioContext||window.webkitAudioContext),Ss=st.createGain(),Ss.gain.value=Jg?0:.8;let e=st.createDynamicsCompressor();e.threshold.value=-8,e.ratio.value=8,e.attack.value=.002,e.release.value=.16;let t=st.createWaveShaper(),n=new Float32Array(4097);for(let a=0;a<4097;a++){let o=(a/2048-1)*4;n[a]=Math.abs(o)<.7?o:Math.sign(o)*(.7+.27*Math.tanh((Math.abs(o)-.7)/.27))}t.curve=n;let s=st.createGain();s.gain.value=.25,Ss.connect(e).connect(s).connect(t).connect(st.destination),Ti=st.createGain(),Ti.gain.value=0,Ti.connect(Ss),gp=st.createGain(),gp.connect(Ss),no=st.createGain(),no.gain.value=.12,no.connect(Ss),bp=st.createBuffer(1,st.sampleRate*2,st.sampleRate);let r=bp.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;Promise.resolve(i()).then(a=>new Promise((o,l)=>{st.decodeAudioData(a,o,l)?.catch?.(()=>{})})).then(a=>{xp=a;let[o,l]=mp.bed,c=st.createBufferSource();c.buffer=a,c.loop=!0,c.loopStart=o,c.loopEnd=o+l,c.connect(no),c.start(0,o)}).catch(a=>console.warn("voices unavailable",a))}catch{st=null}},resume(){st&&st.state!=="running"&&st.resume().catch(()=>{})},suspend(){st?.suspend().catch(()=>{})},mute(i){Jg=i,Ss&&(Ss.gain.value=i?0:.8)},crowd(i){if(AS=i,!no)return;let e=no.gain,t=.05+ES(i,0,1.2)*.34;e.value+=(t-e.value)*.06},say(i,{gain:e=1,delay:t=0,rate:n=1}={}){let s=mp[i];if(!s)return 0;if(xp&&st.state==="running"){let r=st.createBufferSource(),a=st.createGain();if(r.buffer=xp,r.playbackRate.value=n,a.gain.value=e,r.connect(a).connect(gp),r.start(st.currentTime+t,s[0],s[1]),!i.startsWith("c_")&&Ti){let o=st.currentTime+t,l=Ti.level||0;Ti.gain.setTargetAtTime(l*.42,o,.05),Ti.gain.setTargetAtTime(l,o+s[1]-1,.25)}}return(s[1]-1.15)/n},prepare(i){return!st||Qr[i]||vu[i]?vu[i]:vu[i]=$g(i).then(e=>{let t=Object.keys(Qr);t.length>2&&delete Qr[t.find(n=>n!==Pl)],Qr[i]=e}).catch(e=>console.warn("theme",e)).finally(()=>delete vu[i])},theme(i,e=.8){if(!st)return;if(i===Pl&&io){Ti.level=e,Ti.gain.setTargetAtTime(e,st.currentTime,.3);return}this.quiet(.12),Pl=i;let t=()=>{if(Pl!==i||!Qr[i]||io)return;let n=st.createBufferSource(),s=st.createGain();n.buffer=Qr[i],n.loop=!0,n.connect(s).connect(Ti),n.start(),io={s:n,g:s},Ti.level=e,Ti.gain.cancelScheduledValues(st.currentTime),Ti.gain.setValueAtTime(e,st.currentTime)};Qr[i]?t():this.prepare(i)?.then(t)},quiet(i=.5){if(Pl="",!io)return;let{s:e,g:t}=io,n=st.currentTime;t.gain.setValueAtTime(1,n),t.gain.linearRampToValueAtTime(1e-4,n+i),e.stop(n+i+.05),io=null},fx(i){if(!st||st.state!=="running")return;let e=st.currentTime,t=(s,r,a,o,l,c=0)=>{let h=st.createOscillator(),f=st.createGain(),d=e+c;h.type=o,h.frequency.setValueAtTime(s,d),h.frequency.exponentialRampToValueAtTime(r,d+a),f.gain.setValueAtTime(l,d),f.gain.exponentialRampToValueAtTime(.001,d+a),h.connect(f).connect(Ss),h.start(d),h.stop(d+a+.02)},n=(s,r,a,o,l=0,c=.7)=>{let h=st.createBufferSource(),f=st.createGain(),d=st.createBiquadFilter(),p=e+l;h.buffer=bp,d.type=s,d.frequency.value=r,d.Q.value=c,f.gain.setValueAtTime(a,p),f.gain.exponentialRampToValueAtTime(.001,p+o),h.connect(d).connect(f).connect(Ss),h.start(p,Math.random()),h.stop(p+o+.05)};switch(i){case"bell":for(let s of[0,.22,.44])for(let[r,a,o]of[[1,.2,1.1],[2.4,.09,.7],[3.9,.05,.4]])t(760*r,752*r,o,"sine",a,s);break;case"hit":t(150,36,.16,"sine",.7),n("lowpass",2600,.4,.12);break;case"big":t(95,24,.55,"sine",1),n("lowpass",1800,.8,.4),t(210,60,.12,"triangle",.4);break;case"gate":t(520,1050,.18,"sine",.2);break;case"warn":t(130,190,.25,"sawtooth",.12);break;case"win":t(740,1174,.5,"triangle",.25);break;case"chair":for(let[s,r]of[[410,.3],[987,.22],[1720,.16],[2630,.1]])t(s,s*.97,.42,"square",r*.5);n("bandpass",2400,.9,.1),t(120,40,.2,"sine",.8);break;case"cage":for(let[s,r]of[[182,.3],[301,.22],[544,.16],[903,.1]])t(s,s*.98,.7,"triangle",r);for(let s=0;s<6;s++)n("bandpass",3200+s*300,.3/(s+1),.09,s*.055,4);break;case"whoosh":n("bandpass",900,.5,.35,0,1.2);break;case"vanish":t(900,90,.6,"sine",.22),n("highpass",3e3,.25,.6);break;case"appear":t(80,640,.28,"sawtooth",.1),n("bandpass",1200,.4,.3);break;case"pyro":n("lowpass",1300,1,.8),n("highpass",4200,.35,1.2,.05),t(70,28,.6,"sine",.9);break;case"counter":t(340,1360,.14,"square",.1),t(1360,2040,.22,"triangle",.18,.09),n("highpass",5e3,.2,.15);break;case"slap":n("bandpass",2100,1,.07),t(260,120,.06,"triangle",.3)}}};var Il=new N;function Oi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Il.copy(e),Il[n]=0,Il.normalize();let c=.5*a/(a+o),h=1-Il.angleTo(i)/l;return Math.sign(Il[t])===1?h*c:o/(a+o)+c+c*(1-h)}var _u=class i extends It{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new N,c=new N,h=new N(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=f.length/6,y=new N,g=.5/a;for(let x=0,v=0;x<f.length;x+=3,v+=2)switch(l.fromArray(f,x),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[x+0]=h.x*Math.sign(l.x)+c.x*r,f[x+1]=h.y*Math.sign(l.y)+c.y*r,f[x+2]=h.z*Math.sign(l.z)+c.z*r,d[x+0]=c.x,d[x+1]=c.y,d[x+2]=c.z,Math.floor(x/m)){case 0:y.set(1,0,0),p[v+0]=Oi(y,c,"z","y",r,n),p[v+1]=1-Oi(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),p[v+0]=1-Oi(y,c,"z","y",r,n),p[v+1]=1-Oi(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),p[v+0]=1-Oi(y,c,"x","z",r,e),p[v+1]=Oi(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),p[v+0]=1-Oi(y,c,"x","z",r,e),p[v+1]=1-Oi(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),p[v+0]=1-Oi(y,c,"x","y",r,e),p[v+1]=1-Oi(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),p[v+0]=Oi(y,c,"x","y",r,e),p[v+1]=1-Oi(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var De=.45,$t=-.8,Ei=3.6,mn=87,Fl=82,Ll=4.25,zn={value:0},On={value:.25},ro=new Ae(659492),wu=[{name:"Indie Circuit",rows:5,fog:1248276,beams:[[2,.85,.25],[2,.26,.34],[1.5,1.2,.85]]},{name:"Regional Arena",rows:10,fog:1051426,beams:[[.75,.42,2.1],[2,.28,.42],[1.5,1.35,1.1]]},{name:"World Stadium",rows:17,fog:659492,beams:[[.35,.75,2],[2,.28,.42],[1.5,1.35,1.1]]}],yp='"Lilita One",Impact,sans-serif',ao=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n};function Ai(i,e,t,{srgb:n=!0,rep:s,an:r=8}={}){let a=new Ds(ao(i,e,t));return n&&(a.colorSpace=nn),s&&(a.wrapS=a.wrapT=Fn,a.repeat.set(...s)),a.anisotropy=r,a}var ex=7,Se=()=>(ex=ex*16807%2147483647)/2147483647;function Yt(i,e,t,n,s,{fill:r=["#ffffff","#dfe5ee","#8b94a6","#f4f7fb","#aab3c4"],stroke:a="#0a0c12",lw:o=.12,align:l="center",skew:c=-.12,max:h}={}){if(i.save(),i.translate(t,n),i.transform(1,0,c,1,0,0),i.font=`${s}px ${yp}`,i.textAlign=l,i.textBaseline="middle",h){let d=i.measureText(e).width;d>h&&i.scale(h/d,1)}i.lineJoin="round",i.lineWidth=s*o,i.strokeStyle=a,i.strokeText(e,0,0);let f=i.createLinearGradient(0,-s*.5,0,s*.5);r.forEach((d,p)=>f.addColorStop([0,.32,.5,.54,1][p]??1,d)),i.fillStyle=f,i.fillText(e,0,0),i.restore()}var Ul=["#ffb3ab","#ff3b46","#b80f26","#ff4a52","#8d0a1d"],ki=["#fff6cf","#ffd768","#b9791b","#ffe08a","#a9660f"];function tx(i,e,t,n){Yt(i,"RINGSIDE",e,t-n*.42,n),Yt(i,"RAMP",e+n*.1,t+n*.5,n*1.28,{fill:Ul,stroke:"#12030a"})}function vp(i,e,t,n=2,s){let r=ao(i,e,t),a=r.getContext("2d"),o=a.getImageData(0,0,i,e),l=o.data,c=new Float32Array(i*e);for(let f=0;f<i*e;f++)c[f]=l[f*4]/255;for(let f=0;f<e;f++)for(let d=0;d<i;d++){let p=f*i+d,m=(c[f*i+(d+1)%i]-c[f*i+(d+i-1)%i])*n,y=(c[(f+1)%e*i+d]-c[(f+e-1)%e*i+d])*n,g=1/Math.hypot(m,y,1);l[p*4]=(-m*g*.5+.5)*255,l[p*4+1]=(y*g*.5+.5)*255,l[p*4+2]=(g*.5+.5)*255,l[p*4+3]=255}a.putImageData(o,0,0);let h=new Ds(r);return h.wrapS=h.wrapT=Fn,s&&h.repeat.set(...s),h.anisotropy=8,h}var Su=(i,e,t,n,s=9e3)=>{for(let r=0;r<s;r++){let a=Se()*255|0;i.fillStyle=`rgba(${a},${a},${a},${n})`,i.fillRect(Se()*e,Se()*t,1+Se()*2,1+Se()*2)}},jt=i=>new ui(i),Nl=(i,e=1)=>new In({color:new Ae(i).multiplyScalar(e)}),Lt=(i,e,t,n=.03,s=2)=>new _u(i,e,t,s,Math.min(n,i/2.01,e/2.01,t/2.01)),zt=(i,e,t,n,s=0,r=0,a=0)=>i.applyMatrix4(new ze().compose(new N(e,t,n),new ln().setFromEuler(new Xn(s,r,a)),new N(1,1,1))),Ut=i=>wg(i.map(e=>e.index?e.toNonIndexed():e)),gi=(i,e,t=14)=>new cs(i,i,e,t);function Dl(i,e,t,n=5){let s=new N().subVectors(e,i),r=new cs(t,t,s.length(),n,1,!0);return r.applyQuaternion(new ln().setFromUnitVectors(new N(0,1,0),s.clone().normalize())),r.translate((i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2)}function ai(i,e=.42){let t=(a,o,l)=>new N(a,o,l),n=[],s=Math.round(i/.62),r=e/2;for(let[a,o]of[[r,r],[r,-r],[-r,r],[-r,-r]])n.push(Dl(t(-i/2,a,o),t(i/2,a,o),.028,6));for(let a=0;a<s;a++){let o=-i/2+i*a/s,l=-i/2+i*(a+1)/s,c=a%2?1:-1;n.push(Dl(t(o,r*c,r),t(l,-r*c,r),.014,4),Dl(t(o,r*c,-r),t(l,-r*c,-r),.014,4),Dl(t(o,r,r*c),t(l,r,-r*c),.014,4),Dl(t(o,-r,r*c),t(l,-r,-r*c),.014,4))}return Ut(n)}var nx="varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",ix="float fg=1.-exp(-pow(distance(vW,cameraPosition)*.0125,2.));";function Ks(i,{rep:e=[1,1],speed:t=0,gain:n=1.6,px:s=[200,40]}={}){return new Tt({uniforms:{map:{value:i},t:zn,rep:{value:new _e(...e)},sp:{value:t},gain:{value:n},px:{value:new _e(...s)},fog:{value:ro}},vertexShader:nx,fragmentShader:`uniform sampler2D map;uniform float t,sp,gain;uniform vec2 rep,px;uniform vec3 fog;varying vec2 vUv;varying vec3 vW;void main(){vec2 u=vUv*rep+vec2(t*sp,0.);vec3 c=texture2D(map,u).rgb;vec2 q=fract(vUv*px)-.5;float fw=length(fwidth(vUv*px));float dots=smoothstep(.52,.28,length(q));c*=mix(mix(.35,1.35,dots),.8,clamp(fw*1.3,0.,1.));c*=gain;${ix}gl_FragColor=vec4(mix(c,fog,fg*.55),1.);}`})}var Mu=(i,e,t,n,s,r,a)=>{let o=i.createLinearGradient(0,0,0,t);o.addColorStop(0,n),o.addColorStop(1,s),i.fillStyle=o,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.35,i.fillStyle=a;for(let l=-2;l<14;l++)i.beginPath(),i.moveTo(l*e/10,t),i.lineTo(l*e/10+e/22,t),i.lineTo(l*e/10+e/22+t*.6,0),i.lineTo(l*e/10+t*.6,0),i.fill();i.restore()};function sx(i,e){let t=[],n=(V,Z,ce,ye)=>{let Le=Ai(V,Z,ce,ye);return t.push(Pe=>{ce(Le.image.getContext("2d"),V,Z,Pe),Le.needsUpdate=!0}),Le},s={},r=(V,Z,ce={})=>{let ye=new _t(V,Z);return ce.p&&ye.position.set(...ce.p),ce.r&&ye.rotation.set(...ce.r),ye.castShadow=!!ce.c,ye.receiveShadow=ce.rs!==!1,ce.refl&&ye.layers.enable(1),ye.matrixAutoUpdate=!1,ye.updateMatrix(),i.add(ye),ye},a=vp(256,256,(V,Z,ce)=>{V.fillStyle="#555",V.fillRect(0,0,Z,ce),V.strokeStyle="#eee",V.lineWidth=9,V.lineCap="round";for(let ye=0;ye<8;ye++)for(let Le=0;Le<8;Le++){let Pe=(Le+ye)%2?.78:-.78,lt=Le*32+16,Qe=ye*32+16;V.beginPath(),V.moveTo(lt-Math.cos(Pe)*10,Qe-Math.sin(Pe)*10),V.lineTo(lt+Math.cos(Pe)*10,Qe+Math.sin(Pe)*10),V.stroke()}},2.2),o=Ai(512,512,(V,Z,ce)=>{V.fillStyle="#8a8a8a",V.fillRect(0,0,Z,ce),Su(V,Z,ce,.1,16e3);for(let ye=0;ye<260;ye++){V.strokeStyle=`rgba(${Se()>.5?"240,240,240":"30,30,30"},${Se()*.16})`,V.lineWidth=.5+Se()*2,V.beginPath();let Le=Se()*Z,Pe=Se()*ce,lt=Se()*6.3,Qe=20+Se()*120;V.moveTo(Le,Pe),V.lineTo(Le+Math.cos(lt)*Qe,Pe+Math.sin(lt)*Qe),V.stroke()}},{srgb:!1,rep:[1,1]});o.wrapS=o.wrapT=Fn;let l=jt({color:10134192,metalness:1,roughness:.38,roughnessMap:o}),c=jt({color:2830138,metalness:.95,roughness:.45}),h=jt({color:789777,roughness:.7}),f=jt({color:1711141,roughness:.88});s.steel=l,r(new bt(90,190),jt({color:1119003,roughness:.62,metalness:.1,roughnessMap:o}),{p:[0,$t,35],r:[-Math.PI/2,0,0]});let d=mn+3-Ei-1.2,p=(mn+3+Ei+1.2)/2;s.refl=new pn(512,384,{type:wn}),s.reflM={value:new ze},s.reflK={value:1};let m=Ai(1024,1024,(V,Z,ce)=>{V.fillStyle="#15171f",V.fillRect(0,0,Z,ce),Su(V,Z,ce,.035,14e3);for(let ye=0;ye<120;ye++){V.strokeStyle=`rgba(190,200,220,${Se()*.05})`,V.beginPath();let Le=Se()*Z,Pe=Se()*ce;V.moveTo(Le,Pe),V.lineTo(Le+Se()*60-30,Pe+Se()*160-80),V.stroke()}V.strokeStyle="#05060a",V.lineWidth=7;for(let ye of[0,Z/4,Z/2,Z*3/4,Z])V.beginPath(),V.moveTo(ye,0),V.lineTo(ye,ce),V.stroke();for(let ye of[0,ce/2,ce])V.beginPath(),V.moveTo(0,ye),V.lineTo(Z,ye),V.stroke()},{rep:[1,d/8]}),y=jt({map:m,roughness:.3,metalness:.35,roughnessMap:o.clone(),envMapIntensity:.7});y.roughnessMap.repeat.set(3,d/3),y.onBeforeCompile=V=>{V.uniforms.rT={value:s.refl.texture},V.uniforms.rM=s.reflM,V.uniforms.rK=s.reflK,V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 rM;varying vec4 vR;varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wq=modelMatrix*vec4(position,1.);vWp=wq.xyz;vR=rM*wq;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D rT;uniform float rK;varying vec4 vR;varying vec3 vWp;`).replace("#include <opaque_fragment>",`vec2 ru=vR.xy/vR.w;ru+=normal.xz*.0;float rr=roughnessFactor;vec2 o=vec2(.0035,.007)*(.5+rr*2.);vec3 rc=texture2D(rT,ru).rgb*.3+(texture2D(rT,ru+o).rgb+texture2D(rT,ru-o).rgb+texture2D(rT,ru+o*vec2(-1.,1.)).rgb+texture2D(rT,ru+o*vec2(1.,-1.)).rgb)*.175;float fr=.10+.62*pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);outgoingLight+=min(rc,vec3(6.))*fr*rK*(1.-rr*.8);
#include <opaque_fragment>`)},r(new bt(Ll*2,d,1,1),y,{p:[0,0,p],r:[-Math.PI/2,0,0]});let g=jt({color:7173252,metalness:.95,roughness:.42,normalMap:a.clone()});g.normalMap.repeat.set(1,d);for(let V of[-1,1]){r(new bt(.55,d),g,{p:[V*(Ll+.36),.012,p],r:[-Math.PI/2,0,0]}),r(Lt(.1,.11,d,.03,1),c,{p:[V*(Ll+.02),.02,p]}),r(new It(.035,.03,d),Nl(V<0?2476287:16722504,5),{p:[V*(Ll+.02),.088,p],refl:1,rs:!1});let Z=Ai(1024,64,(ce,ye,Le)=>{Mu(ce,ye,Le,"#16020a","#4b0716",0,"#ff2a48"),Yt(ce,"RINGSIDE RAMP",ye*.26,Le*.53,46),Yt(ce,"MAIN EVENT",ye*.76,Le*.53,46,{fill:ki})},{rep:[1,1]});Z.wrapS=Fn,r(new bt(d,.74),Ks(Z,{rep:[d/9*(V>0,1),1],speed:.03,gain:1.2,px:[d*12,10]}),{p:[V*(Ll+.66),-.42,p],r:[0,V*Math.PI/2,0],rs:!1})}s.chev=r(new bt(2.6,d),new Tt({transparent:!0,depthWrite:!1,blending:Un,uniforms:{t:zn,L:{value:d},fog:{value:ro}},vertexShader:nx,fragmentShader:"uniform float t,L;varying vec2 vUv;varying vec3 vW;void main(){float x=abs(vUv.x-.5)*2.;float z=vUv.y*L;float c=fract((z-x*1.15)/5.5);float w=fwidth((z-x*1.15)/5.5);float b=smoothstep(.0,w+.004,c)*smoothstep(.050+w,.05,c)+.55*smoothstep(.085,.085+w,c)*smoothstep(.105+w,.105,c);b*=smoothstep(1.,.93,x);float run=.25+.75*pow(.5+.5*sin(z*.35-t*7.),4.);float f=exp(-distance(vW,cameraPosition)*.035);gl_FragColor=vec4(vec3(1.,.10,.16)*b*run*2.4*f,1.);}"}),{p:[0,.006,p],r:[-Math.PI/2,0,0],rs:!1});let x=Ai(2048,128,(V,Z,ce)=>{Mu(V,Z,ce,"#05070f","#101a35",0,"#2d62ff"),Yt(V,"RINGSIDE RAMP",Z*.14,ce*.53,88,{fill:Ul}),Yt(V,"WORLD CHAMPIONSHIP",Z*.43,ce*.53,80,{fill:ki}),Yt(V,"STEEL SYNDICATE",Z*.71,ce*.53,74),Yt(V,"10 / 10",Z*.92,ce*.53,84,{fill:["#d8fbff","#4fe3ff","#0b86b4","#77ecff","#075f86"]})});x.wrapS=Fn;let v=jt({color:1316382,roughness:.38,metalness:.1}),A=[],_=[],R=(V,Z,ce,ye)=>{let Le=new ze().makeRotationY(ye).setPosition(V,0,Z);A.push(Lt(ce,.14,.3,.06).applyMatrix4(new ze().makeTranslation(0,$t+1.18,0).premultiply(Le)),Lt(ce,.16,.34,.04).applyMatrix4(new ze().makeTranslation(0,$t+.08,0).premultiply(Le)),Lt(ce,1,.16,.02).applyMatrix4(new ze().makeTranslation(0,$t+.62,-.03).premultiply(Le)));let Pe=new bt(ce,.84).applyMatrix4(new ze().makeTranslation(0,$t+.63,.056).premultiply(Le)),lt=Pe.attributes.uv;for(let Qe=0;Qe<lt.count;Qe++)lt.setX(Qe,lt.getX(Qe)*ce);_.push(Pe);for(let Qe=0;Qe<=ce/3;Qe++)A.push(Lt(.09,1.12,.36,.03).applyMatrix4(new ze().makeTranslation(-ce/2+Math.min(ce,Qe*3),$t+.6,0).premultiply(Le)))},T=6.1,b=7.2;R(-T,(mn+3+b)/2,mn+3-b,Math.PI/2),R(T,(mn+3+b)/2,mn+3-b,-Math.PI/2),R(-b,0,b*2,Math.PI/2),R(b,0,b*2,-Math.PI/2),R(0,-b,b*2,0),r(Ut(A),v),r(Ut(_),Ks(x,{rep:[1/9,1],speed:.018,gain:1.5,px:[16,13]}),{refl:1,rs:!1});let w=17,z=[[],[],[]],C=V=>V<5?0:V<10?1:2,L=[],U=[],I=[],E=[],D=V=>[V<2?V*.95:1.9+(V-2)*1.02,V<2?0:.35+(V-2)*.55],k=-16,G=mn+8;for(let V of[-1,1])for(let Z=0;Z<w;Z++){let[ce,ye]=D(Z),Le=V*(b+1.1+ce+0),Pe=$t+ye;Z>1&&(z[C(Z)].push(new It(1.02,.55,G-k).translate(Le,Pe-.275,(k+G)/2)),Z===2&&E.push(new It(.03,.03,G-k).translate(Le-V*.51,Pe+.01,(k+G)/2)));let lt=(Z<2,k);for(let Qe=lt;Qe<G;Qe+=.74){if(Math.abs((Qe+400)%13.3-6.6)<.62)continue;let B=Le+(Se()-.5)*.12;Qe<-8&&Z<0||(Z>1&&Z<9&&U.push([B+V*.22,Pe,Qe,V>0?-Math.PI/2:Math.PI/2,Z]),Se()<.93&&I.push([B,Pe,Qe+(Se()-.5)*.14,V>0?-1:1,0,Z]))}}for(let V of[-1,1])for(let Z=b+1.2;Z<G;Z+=.74)Math.abs((Z+400)%13.3-6.6)>.5&&Se()<.95&&I.push([V*(T+.75),$t,Z,-V,0,0]);for(let V=0;V<12;V++){let[Z,ce]=D(V),ye=-(b+1.1+Z),Le=$t+ce;V>1&&z[C(V)].push(new It(34,.55,1.02).translate(0,Le-.275,ye));for(let Pe=-b-.4;Pe<b+.6;Pe+=.74)Se()<.94&&I.push([Pe,Le,ye,0,1,V])}let X=z.map(V=>r(Ut(V),f));I.sort((V,Z)=>V[5]-Z[5]),U.sort((V,Z)=>V[4]-Z[4]),r(Ut(E),Nl(3108351,1.6),{rs:!1});let j=Ut([Lt(.52,.07,.46,.03,1).translate(0,.44,0),Lt(.52,.5,.07,.03,1).applyMatrix4(new ze().makeRotationX(-.14).setPosition(0,.72,-.24)),new It(.05,.42,.36).translate(-.22,.21,0),new It(.05,.42,.36).translate(.22,.21,0)]),J=new ls(j,jt({color:5902368,roughness:.55}),U.length),oe=new ze;U.forEach((V,Z)=>{oe.makeRotationY(V[3]).setPosition(V[0],V[1],V[2]),J.setMatrixAt(Z,oe)}),J.receiveShadow=!1,i.add(J),J.frustumCulled=!1;let he=new il,rt=new bt(2.04,2.55).translate(0,1.275,0);he.index=rt.index,he.attributes.position=rt.attributes.position,he.attributes.uv=rt.attributes.uv;let te=new Float32Array(I.length*3),Me=new Float32Array(I.length*4),Ie=new Float32Array(I.length*2);I.forEach((V,Z)=>{te.set(V.slice(0,3),Z*3),Me.set([Math.floor(Se()*6),Se(),.88+Se()*.14,Se()],Z*4),Ie.set([V[3],V[4]],Z*2)}),he.setAttribute("off",new _i(te,3)),he.setAttribute("inf",new _i(Me,4)),he.setAttribute("face",new _i(Ie,2)),he.instanceCount=I.length,s.crowdMat=new Tt({alphaToCoverage:!0,uniforms:{map:{value:null},t:zn,ex:On,fog:{value:ro},hue:{value:new Ae(.55,.7,1.35)},focus:{value:new N}},vertexShader:"attribute vec3 off;attribute vec4 inf;attribute vec2 face;uniform float t,ex;varying vec2 vUv;varying vec3 vW;varying float vS;varying float vD;void main(){vec3 c=cameraPosition-off;vec2 d=normalize(c.xz);vec2 f=normalize(face);float cr=f.x*d.y-f.y*d.x;float dt=dot(f,d);float side=(dt>.86)?0.:1.;float up=step(1.-ex,inf.w);float fr=floor(mod(t*(up>.5?2.6:3.4)+inf.y*2.,2.));float col=side*4.+up*2.+fr;vec2 u=uv;if(cr>0.)u.x=1.-u.x;vUv=vec2((col+u.x)/8.,1.-(inf.x+1.-u.y)/6.);vec3 r=vec3(d.y,0.,-d.x);vec3 p=off+r*position.x*inf.z+vec3(0.,position.y*inf.z+up*abs(sin(t*7.+inf.y*6.28))*.10*ex,0.);vW=p;vS=.75+.5*inf.y;vD=inf.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform sampler2D map;uniform vec3 fog,hue,focus;uniform float t;varying vec2 vUv;varying vec3 vW;varying float vS,vD;void main(){vec4 c=texture2D(map,vUv);float a=clamp((c.a-.5)/max(fwidth(c.a),.0001)+.5,0.,1.);if(a<.02)discard;c.rgb=pow(c.rgb,vec3(2.2));float sweep=pow(.5+.5*sin(vW.z*.16+vW.x*.22-t*1.3),6.);float sweep2=pow(.5+.5*sin(vW.z*.13-vW.x*.25+t*1.05+2.),6.);float near=exp(-pow(max(0.,abs(vW.x)-6.)*.11,2.));vec3 l=vec3(.16,.19,.30)+near*vec3(.42,.40,.46)+sweep*vec3(.15,.45,1.25)+sweep2*vec3(1.2,.16,.26);l*=mix(.55,1.,smoothstep(-.8,1.6,vW.y)*.6+.4);vec3 o=c.rgb*l*vS;${ix}gl_FragColor=vec4(mix(o,fog,fg*.85),a);}`});let He=new _t(he,s.crowdMat);He.frustumCulled=!1,i.add(He),s.fans=I.length;{let Z=new Zt,ce=new Float32Array(210),ye=new Float32Array(70);for(let Pe=0;Pe<70;Pe++){let lt=I[Math.floor(Se()*I.filter(Qe=>Qe[5]<5).length)];ce.set([lt[0],lt[1]+1.7,lt[2]],Pe*3),ye[Pe]=Se()*40}Z.setAttribute("position",new Vt(ce,3)),Z.setAttribute("ph",new Vt(ye,1));let Le=new Ls(Z,new Tt({transparent:!0,depthWrite:!1,blending:Un,uniforms:{t:zn},vertexShader:"attribute float ph;uniform float t;varying float k;void main(){k=smoothstep(.985,1.,sin(t*(1.6+fract(ph)*1.2)+ph*7.));vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=min(90.,900./-v.z)*k;gl_Position=projectionMatrix*v;}",fragmentShader:"varying float k;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);float s=exp(-d*14.)+exp(-abs(p.x)*60.)*exp(-abs(p.y)*9.)*.6+exp(-abs(p.y)*60.)*exp(-abs(p.x)*9.)*.6;if(k<.01)discard;gl_FragColor=vec4(vec3(.85,.93,1.)*s*2.4*k,1.);}"}));Le.frustumCulled=!1,i.add(Le)}{let V=$t+D(w-1)[1]+2.3,Z=b+1.1+D(w-1)[0]+.6,ce=G-k,ye=n(2048,96,(Pe,lt,Qe,Dt)=>{Mu(Pe,lt,Qe,"#22040c","#5a0a1b",0,"#ff4257"),Yt(Pe,"ROAD TO GLORY",lt*.17,Qe*.54,72),Yt(Pe,Dt?Dt.boss+"  VS  "+Dt.hero:"MAIN EVENT",lt*.6,Qe*.54,70,{fill:ki,max:900})});ye.wrapS=Fn;for(let Pe of[-1,1])L.push(r(new bt(ce,1.3),Ks(ye,{rep:[ce/28,1],speed:.02*Pe,gain:1.5,px:[ce*7,9]}),{p:[Pe*Z,V,(k+G)/2],r:[0,-Pe*Math.PI/2,0],refl:1,rs:!1}));let Le=jt({color:724245,roughness:.95});for(let Pe of[-1,1])L.push(r(new bt(ce,14),Le,{p:[Pe*(Z+.3),V+4,(k+G)/2],r:[0,-Pe*Math.PI/2,0]}));r(new bt(70,30),Le,{p:[0,10,-22]})}let be=-19.2,Xe=[];s.tron=Ks(e,{gain:1.35,px:[260,146]}),r(new bt(17,9.55),s.tron,{p:[0,9.2,be+.32],refl:1,rs:!1});for(let V of[-1,1]){Xe.push(zt(ai(12,.6),V*9.1,8.2,be+.2,0,0,Math.PI/2));let Z=n(256,1024,(ce,ye,Le,Pe)=>{let lt=ce.createLinearGradient(0,0,0,Le);lt.addColorStop(0,"#3a0612"),lt.addColorStop(.5,"#c10f2b"),lt.addColorStop(1,"#2a040c"),ce.fillStyle=lt,ce.fillRect(0,0,ye,Le),ce.save(),ce.translate(ye/2,Le/2),ce.rotate(-Math.PI/2),Yt(ce,Pe?V<0?Pe.hero:Pe.boss:"MAIN EVENT",0,6,170,{fill:ki,max:900}),ce.restore()});r(new bt(2.6,9.55),Ks(Z,{gain:1.2,px:[40,146]}),{p:[V*11.2,9.2,be+.5],r:[0,-V*.25,0],refl:1,rs:!1})}Xe.push(zt(ai(24,.6),0,14.5,be+.2),zt(ai(24,.6),0,4.1,be+.2));let an=[],We=[],yt=[],Bt=(V,Z,ce)=>{an.push(Lt(.26,.34,.26,.06,1).translate(V,Z-.42,ce),Lt(.34,.1,.2,.03,1).translate(V,Z-.2,ce)),We.push(gi(.105,.03,12).translate(V,Z-.6,ce))};for(let V=14;V<mn+4;V+=9){Xe.push(zt(ai(17),0,7.6,V));for(let Z=0;Z<7;Z++){let ce=-7.2+Z*2.4;Bt(ce,7.6,V),Z%2===0&&yt.push([ce,7,V,Z%4===0?0:1,Se()*6])}}for(let V of[-1,1])Xe.push(zt(ai(mn-4),V*8.3,7.6,(mn+14)/2-2,0,Math.PI/2,0));for(let V of[-1,1]){Xe.push(zt(ai(11,.5),0,7.4,V*5),zt(ai(10,.5),V*5.4,7.4,0,0,Math.PI/2,0),zt(ai(10,.5),V*2.4,7.4,0,0,Math.PI/2,0));for(let Z=0;Z<8;Z++)Bt(-4.9+Z*1.4,7.4,V*5),Bt(V*5.4,7.4,-4.2+Z*1.2);for(let Z=0;Z<3;Z++)yt.push([-4+Z*4,6.8,V*5,2,Se()*6])}r(Ut(Xe),jt({color:4870238,metalness:.95,roughness:.4})),r(Ut(an),jt({color:526605,roughness:.5,metalness:.4})),r(Ut(We),Nl(16773852,7),{rs:!1});{let V=Ks(e,{gain:1.2,px:[130,73]});r(new bt(5.2,2.9),V,{p:[0,9.7,2.7],r:[.14,0,0],rs:!1,refl:1});for(let Z of[-1,1])r(new bt(5.2,2.9),V,{p:[Z*2.7,9.7,0],r:[0,Z*Math.PI/2,0],rs:!1});r(Ut([Lt(5.7,.3,5.7,.08).translate(0,11.35,0),Lt(5.7,.3,5.7,.08).translate(0,8.05,0)]),c)}{let V=new cs(.1,.95,9,20,1,!0).translate(0,-4.5,0),Z=new ls(V,new Tt({transparent:!0,depthWrite:!1,side:dn,blending:Un,uniforms:{t:zn},vertexShader:"varying vec2 vUv;varying vec3 vN,vV,vC;void main(){vUv=uv;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);vV=normalize(cameraPosition-w.xyz);vC=instanceColor;gl_Position=projectionMatrix*viewMatrix*w;}".replace("vC=instanceColor","vC=instanceColor"),fragmentShader:"varying vec2 vUv;varying vec3 vN,vV,vC;void main(){float e=pow(abs(dot(vN,vV)),2.4);float l=pow(vUv.y,1.7);gl_FragColor=vec4(vC*e*l*.42,1.);}"}),yt.length),ce=[new Ae(.35,.75,2),new Ae(2,.28,.42),new Ae(1.5,1.35,1.1)];yt.forEach((Qe,Dt)=>Z.setColorAt(Dt,ce[Qe[3]])),s.beamColors=Qe=>{yt.forEach((Dt,B)=>Z.setColorAt(B,new Ae(...Qe[Dt[3]]))),Z.instanceColor.needsUpdate=!0},Z.frustumCulled=!1,Z.layers.enable(1),i.add(Z);let ye=new Xn,Le=new ln,Pe=new N(1,1,1),lt=new N;s.beams=Qe=>{yt.forEach((Dt,B)=>{let Qn=Dt[3]===2?.18:.5;ye.set(Math.sin(Qe*.9+Dt[4])*Qn+(Dt[3]===2?-Math.sign(Dt[2])*0:.15),0,Math.cos(Qe*.7+Dt[4]*1.7)*Qn*.8),Z.setMatrixAt(B,oe.compose(lt.set(Dt[0],Dt[1],Dt[2]),Le.setFromEuler(ye),Pe))}),Z.instanceMatrix.needsUpdate=!0}}RS(s,r,{plate:a,scuff:o,steel:l,darkSteel:c,rubber:h});let ft=L.map(V=>V.position.clone());return s.setMatch=V=>t.forEach(Z=>Z(V)),s.setVenue=V=>{let Z=wu[V],ce=D(w-1),ye=D(Z.rows-1);he.instanceCount=s.fans=I.filter(Le=>Le[5]<Z.rows).length,J.count=U.filter(Le=>Le[4]<Z.rows).length,X.forEach((Le,Pe)=>Le.visible=Pe<=V),L.forEach((Le,Pe)=>{Le.position.copy(ft[Pe]),Le.position.x-=Math.sign(ft[Pe].x)*(ce[0]-ye[0]),Le.position.y-=ce[1]-ye[1],Le.updateMatrix()}),ro.set(Z.fog),i.fog.color.set(Z.fog),s.beamColors(Z.beams)},s}function RS(i,e,{plate:t,scuff:n,steel:s,darkSteel:r,rubber:a}){let o=Ei,l=o+.45,c=Ai(2048,2048,(E,D,k)=>{let G=E.createRadialGradient(D/2,k/2,80,D/2,k/2,D*.72);G.addColorStop(0,"#c9ccd4"),G.addColorStop(.6,"#b3b7c2"),G.addColorStop(1,"#8e93a2"),E.fillStyle=G,E.fillRect(0,0,D,k),E.save(),E.translate(D/2,k/2),E.globalAlpha=.9,E.lineWidth=22,E.strokeStyle="#a01226",E.beginPath(),E.arc(0,0,640,0,7),E.stroke(),E.lineWidth=7,E.strokeStyle="#2a2e3a",E.beginPath(),E.arc(0,0,598,0,7),E.stroke();for(let X=0;X<48;X++)E.save(),E.rotate(X*Math.PI/24),E.fillStyle=X%2?"#a01226":"#2a2e3a",E.fillRect(-7,-585,14,X%4?26:52),E.restore();E.globalAlpha=.92,E.scale(1.55,1.55),tx(E,0,0,190),E.restore();for(let X=0;X<4;X++)E.save(),E.translate(D/2,k/2),E.rotate(X*Math.PI/2),Yt(E,"WORLD CHAMPIONSHIP",0,D*.405,104,{fill:["#3a3f4d","#23262f","#14161c","#2b2f3a","#0d0e13"],stroke:"#c9ccd4",lw:.02}),E.restore();E.strokeStyle="rgba(40,44,56,.35)",E.lineWidth=4;for(let X of[D*.335,D*.665])E.beginPath(),E.moveTo(X,0),E.lineTo(X,k),E.stroke();Su(E,D,k,.05,4e4);for(let X=0;X<420;X++){E.strokeStyle=`rgba(30,30,40,${Se()*.14})`,E.lineWidth=1+Se()*5,E.beginPath();let j=D*(.15+Se()*.7),J=k*(.15+Se()*.7),oe=Se()*6.3;E.moveTo(j,J),E.quadraticCurveTo(j+Se()*60-30,J+Se()*60-30,j+Math.cos(oe)*110,J+Math.sin(oe)*110),E.stroke()}for(let X=0;X<26;X++){let j=D*(.2+Se()*.6),J=k*(.2+Se()*.6),oe=20+Se()*70,he=E.createRadialGradient(j,J,0,j,J,oe);he.addColorStop(0,"rgba(60,50,60,.16)"),he.addColorStop(1,"rgba(60,50,60,0)"),E.fillStyle=he,E.fillRect(j-oe,J-oe,oe*2,oe*2)}}),h=vp(256,256,(E,D,k)=>{E.fillStyle="#808080",E.fillRect(0,0,D,k);for(let G=0;G<D;G+=4)E.fillStyle="rgba(255,255,255,.22)",E.fillRect(G,0,2,k),E.fillStyle="rgba(0,0,0,.22)",E.fillRect(0,G,D,2);Su(E,D,k,.1,2500)},1.2,[26,26]);i.dent={value:new wt(0,0,0,0)};let f=new ui({map:c,color:11843780,normalMap:h,normalScale:new _e(.5,.5),roughness:.82,envMapIntensity:.6});f.onBeforeCompile=E=>{E.uniforms.dent=i.dent,E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 dent;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position.xz,dent.xy);transformed.y-=dent.z*exp(-dd*dd*1.1)+dent.w*sin(dd*5.)*exp(-dd*.8)*.35;`)};let d=new bt(l*2,l*2,40,40).rotateX(-Math.PI/2);i.canvas=e(d,f,{p:[0,De,0]}),e(Ut([[0,l,0],[0,-l,0],[l,0,1],[-l,0,1]].map(([E,D,k])=>zt(Lt(l*2+.1,.17,.12,.05),E,De-.07,D,0,k*Math.PI/2,0))),jt({color:9179170,roughness:.45}));let p=Ai(2048,336,(E,D,k)=>{let G=E.createLinearGradient(0,0,0,k);G.addColorStop(0,"#1a1c26"),G.addColorStop(1,"#050609"),E.fillStyle=G,E.fillRect(0,0,D,k),E.save(),E.globalAlpha=.9,E.fillStyle="#a10f24";for(let X of[0,1])E.save(),X&&(E.translate(D,0),E.scale(-1,1)),E.beginPath(),E.moveTo(0,0),E.lineTo(330,0),E.lineTo(210,k),E.lineTo(0,k),E.fill(),E.fillStyle="#e03048",E.beginPath(),E.moveTo(350,0),E.lineTo(385,0),E.lineTo(265,k),E.lineTo(230,k),E.fill(),E.fillStyle="#a10f24",E.restore();E.restore(),tx(E,D/2,k*.5,128),Yt(E,"MAIN EVENT",D*.23,k*.5,84,{fill:ki}),Yt(E,"MAIN EVENT",D*.77,k*.5,84,{fill:ki}),E.fillStyle="#d8b04a",E.fillRect(0,k-12,D,7)}),m=jt({map:p,roughness:.72,side:dn});for(let E=0;E<4;E++){let D=new bt(l*2,1.1,150,6),k=D.attributes.position;for(let X=0;X<k.count;X++){let j=k.getX(X),J=(.55-k.getY(X))/1.1;k.setZ(X,(Math.sin(j*5.2+Math.sin(j*1.7)*2)*.045+Math.sin(j*13.1)*.012)*J+J*.05)}D.computeVertexNormals();let G=E*Math.PI/2;e(D,m,{p:[Math.sin(G)*(l+.02),De-.7,Math.cos(G)*(l+.02)],r:[0,G,0]})}let y=o+.18,g=[],x=[[],[],[]],v=[],A=[12784682,15330288,12784682],_=[.52,.93,1.34];for(let E of[-1,1])for(let D of[-1,1])g.push(gi(.085,2.9,20).translate(E*y,$t+1.45,D*y),gi(.11,.06,20).translate(E*y,$t+2.92,D*y),Lt(.34,.05,.34,.02).translate(E*y,$t+.03,D*y)),_.forEach((k,G)=>{let X=Math.atan2(-E,-D);x[G].push(zt(Lt(.3,.34,.17,.07,3),E*(o-.1),De+k,D*(o-.1),0,X,0)),v.push(zt(gi(.022,.36,8),E*(o+.02),De+k,D*(o+.02),Math.PI/2,X,0,0),zt(new Jo(.05,.014,8,16),E*(o-.02),De+k,D*(o-.02),0,X+Math.PI/2,0))});e(Ut(g),s,{c:1}),e(Ut(v),s);let R=Ai(256,288,(E,D,k)=>{E.fillStyle="#b1112a",E.fillRect(0,0,D,k);let G=E.createLinearGradient(0,0,D,0);G.addColorStop(0,"rgba(0,0,0,.35)"),G.addColorStop(.5,"rgba(255,255,255,.12)"),G.addColorStop(1,"rgba(0,0,0,.35)"),E.fillStyle=G,E.fillRect(0,0,D,k),Yt(E,"RR",D/2,k/2,150)});x.forEach((E,D)=>e(Ut(E),jt({map:R,color:16777215,roughness:.38}),{c:1}));let T=vp(64,64,(E,D,k)=>{E.fillStyle="#777",E.fillRect(0,0,D,k),E.strokeStyle="#ddd",E.lineWidth=9;for(let G=-4;G<8;G++)E.beginPath(),E.moveTo(G*16,0),E.lineTo(G*16+32,k),E.stroke()},1.5,[60,2]);i.ropes={value:0},_.forEach((E,D)=>{let k=[];for(let X=0;X<4;X++){let j=X*Math.PI/2,J=[];for(let oe=0;oe<=12;oe++){let he=oe/12*2-1,rt=1-he*he;J.push(new N(he*(o-.16),De+E-rt*.035,o-0-rt*.03).applyAxisAngle(new N(0,1,0),j))}k.push(new Zo(new Oa(J),24,.03,8,!1))}let G=jt({color:A[D],roughness:.33,normalMap:T});G.onBeforeCompile=X=>{X.uniforms.rw=i.ropes,X.uniforms.t=zn,X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
uniform float rw,t;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ax=min(abs(position.x),abs(position.z));float kk=1.-pow(ax/3.6,2.);transformed.y+=kk*rw*sin(t*46.+${D}.)*.06;`)},e(Ut(k),G,{c:1})});let b=jt({color:11844552,metalness:1,roughness:.36,normalMap:t.clone(),roughnessMap:n});b.normalMap.repeat.set(3,2);let w=(E,D,k)=>{let G=new ze().makeRotationY(k).setPosition(E,$t,D),X=[],j=[];for(let J=0;J<3;J++){let oe=.32*(J+1),he=1.05-.35*J;j.push(Lt(1.25,oe-.03,he,.02).translate(0,(oe-.03)/2,-he/2+1.05-.35*J)),X.push(Lt(1.3,.035,.38,.012,1).translate(0,oe-.012,1.05-.35*J-.19))}for(let[J,oe]of[[j,jt({color:7107458,metalness:1,roughness:.42,roughnessMap:n})],[X,b]])e(Ut(J).applyMatrix4(G),oe,{c:1})};w(l-1.1,l+.1,0),w(-l-.1,-l+1.1,-Math.PI/2),e(Ut([Lt(3.2,.22,.55,.03).translate(0,.11,l+.62),Lt(3.2,.4,.42,.03).translate(0,.2,l+.24)]),b,{c:1}),e(Ut([new It(3.1,.02,.02).translate(0,.215,l+.9),new It(3.1,.02,.02).translate(0,.395,l+.455)]),Nl(16722504,4),{rs:!1,refl:1});let z=[Lt(3.4,.09,1,.03).translate(0,.86,0),Lt(3.3,.8,.08,.03).translate(0,.42,.38),Lt(.08,.8,.9,.02).translate(-1.6,.42,0),Lt(.08,.8,.9,.02).translate(1.6,.42,0)],C=[],L=[];for(let E of[-.9,.2,1.1])C.push(zt(Lt(.52,.32,.04,.015),E,1.12,.05,-.12,Math.PI,0),gi(.02,.18,8).translate(E,.96,.05)),L.push(zt(new bt(.47,.27),E,1.12,.025,.12,Math.PI,0));let U=new ze().makeRotationY(-Math.PI/2).setPosition(-l-1.75,$t,1);e(Ut(z).applyMatrix4(U),jt({color:1316382,roughness:.35,metalness:.3}),{c:1}),e(Ut(C).applyMatrix4(U),a),e(Ut(L).applyMatrix4(U),Nl(4892927,1.6),{rs:!1});let I=Ai(512,128,(E,D,k)=>{Mu(E,D,k,"#20040b","#6a0c20",0,"#ff4257"),Yt(E,"RINGSIDE RAMP",D/2,k/2,62)});e(new bt(3.1,.62).translate(0,.44,.43).applyMatrix4(U),Ks(I,{gain:1.3,px:[60,12]}),{rs:!1})}var CS=(i,e,t,n)=>{i.save(),i.translate(e,t),i.scale(n,n);for(let[s,r,a]of[[-34,.8,.75],[34,.8,.75],[0,1,1]])i.save(),i.globalAlpha*=a,i.translate(s,(1-r)*18),i.scale(r,r),i.beginPath(),i.arc(0,-30,15,0,7),i.fill(),i.beginPath(),i.moveTo(-30,34),i.quadraticCurveTo(-32,-8,-13,-12),i.lineTo(13,-12),i.quadraticCurveTo(32,-8,30,34),i.fill(),i.restore();i.restore()},PS=(i,e,t,n)=>{i.save(),i.translate(e,t),i.scale(n,n),i.beginPath(),[[8,-46],[-26,6],[-4,6],[-12,46],[26,-10],[4,-10]].forEach(([s,r],a)=>a?i.lineTo(s,r):i.moveTo(s,r)),i.fill(),i.restore()},IS=(()=>{let i;return()=>i||(i=Ut([-1,1].flatMap(e=>[Lt(.2,2.75,.26,.05).translate(e*2,1.37,0),Lt(.42,.3,.55,.06).translate(e*2,.15,0),Lt(.3,.16,.34,.05).translate(e*2,2.76,0)]).concat([Lt(4.1,.13,.2,.04).translate(0,2.8,0)])))})(),LS=(()=>{let i;return()=>i||(i=Ut([-1,1].flatMap(e=>[new It(.045,2.4,.02).translate(e*2,1.45,.14),new It(.02,2.4,.045).translate(e*1.89,1.45,0)]).concat([new It(3.7,.03,.02).translate(0,2.8,.11),new It(3.7,.02,.04).translate(0,.03,0)])))})();function _p(i,e,t,n){let s=i==="recruit"?new Ae(.1,.78,1.25):new Ae(1.35,.72,.1),r=new _n,a=Ai(768,512,(p,m,y)=>{p.clearRect(0,0,m,y),p.shadowColor="#fff",p.fillStyle="#fff",(i==="recruit"?CS:PS)(p,m/2,92,1.35),p.font=`230px ${yp}`,p.textAlign="center",p.textBaseline="middle",p.shadowBlur=20,p.fillText(e,m/2,278),p.shadowBlur=10,p.font=`74px ${yp}`,p.fillText(t,m/2,438)},{an:8}),o={map:{value:a},t:zn,c:{value:s},k:{value:0},off:{value:0},seed:{value:Se()*9}},l=new Tt({transparent:!0,depthWrite:!1,side:dn,uniforms:o,blending:ch,blendSrc:hh,blendDst:rl,vertexShader:"uniform float k;varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec3 p=position;p.z+=k*sin(uv.x*9.+uv.y*7.)*.7;p.xy*=1.+k*.35;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D map;uniform vec3 c;uniform float t,k,off,seed;varying vec2 vUv;varying vec3 vW;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  vec2 hex(vec2 p,out float e){vec2 r=vec2(1.,1.732),a=mod(p,r)-r*.5,b=mod(p-r*.5,r)-r*.5;vec2 g=dot(a,a)<dot(b,b)?a:b;vec2 q=abs(g);e=.5-max(dot(q,normalize(r)),q.x);return p-g;}
  void main(){vec2 p=vUv*vec2(3.7,2.6);float e;vec2 id=hex(p*4.6,e);float n=h(id+seed);float line=smoothstep(.07,.0,e);float pulse=pow(.5+.5*sin(t*2.2+n*6.28),3.);float edge=pow(max(abs(vUv.x-.5),abs(vUv.y-.5))*2.,7.);float scan=.82+.18*sin(vUv.y*210.-t*9.);float sweep=exp(-pow((fract(vUv.y*.8-t*.35+seed)-.5)*9.,2.));float tx=texture2D(map,vUv).a;float sh=texture2D(map,vUv+vec2(.008,-.012)).a;
  float body=.13+.10*pulse*n+line*.32+edge*.9+sweep*.20+(1.-vUv.y)*.12;vec3 col=c*body*scan;float a=.30+edge*.25+sh*.35;col*=1.-smoothstep(.02,.5,sh)*.55;col=mix(col,vec3(1.)+c*.28,smoothstep(.35,.75,tx)*(.93+.07*scan));a=max(a,smoothstep(.35,.75,tx)*.98);float dis=smoothstep(k*1.25-.12,k*1.25+.02,n+.001);float burn=smoothstep(.0,.2,k)*(1.-dis)*.0+exp(-pow((n-k*1.2)*9.,2.))*step(.01,k)*2.;col=(col+c*burn*2.)*dis;a*=dis;float f=(1.-off);gl_FragColor=vec4(col*f,a*f);}`}),c=new _t(new bt(3.75,2.62),l);c.position.y=1.43,c.renderOrder=3,c.layers.enable(1);let h=new _t(IS(),n);h.castShadow=!0;let f=new _t(LS(),new In({color:s.clone().multiplyScalar(4.2)}));f.layers.enable(1);let d=new _t(new bt(4.6,3.4).rotateX(-Math.PI/2),new Tt({transparent:!0,depthWrite:!1,blending:Un,uniforms:{c:{value:s},off:o.off},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float off;varying vec2 vUv;void main(){vec2 p=(vUv-.5)*2.;gl_FragColor=vec4(c*exp(-p.y*p.y*5.-pow(abs(p.x),6.)*2.)*smoothstep(1.,.8,abs(p.x))*.55*(1.-off),1.);}"}));return d.position.y=.012,r.add(c,h,f,d),r.userData={u:o,map:a,panel:c,fr:h,st:f,dispose(){a.dispose(),l.dispose()}},r}var Tu={vex:{c:16720960,sub:"THE ALL-ROUNDER",pose:"flex"},volt:{c:2275583,sub:"THE HIGH FLYER",pose:"victory"},gold:{c:16758062,sub:"THE POWERHOUSE",pose:"flex"},king:{c:16762954,sub:"WORLD CHAMPION",pose:"flex"},jack:{c:8257354,sub:"THE WRONG SIDE OF TOWN",pose:"bossIdle"},titan:{c:16738846,sub:"350 POUNDS OF TROUBLE",pose:"victory"},phantom:{c:10112511,sub:"PARTS UNKNOWN",pose:"spread"}},js=mn+7.2;function rx(i){let e=new _n,t=js,n=(b,w,z=0,C=0,L=0,U=0)=>{let I=new _t(b,w);return I.position.set(z,C,L),I.rotation.y=U,e.add(I),I};i.add(e);let s=jt({color:724244,roughness:.55,metalness:.4}),r=jt({color:5923186,roughness:.38,metalness:.95}),a=new Ae(1,1,1),o={value:0};n(Lt(17,.1,8,.03,1),jt({color:1382175,roughness:.32,metalness:.35}),0,-.052,t-1.2).receiveShadow=!0,n(new It(17,1,8),s,0,-.6,t-1.2);let l=22,c=11.5,h=1.8,f=3.7;n(Ut([new It(l/2-h,c,.5).translate(-(l/2+h)/2,c/2,0),new It(l/2-h,c,.5).translate((l/2+h)/2,c/2,0),new It(h*2,c-f,.5).translate(0,(c+f)/2,0)]),s,0,0,t);let d={c:{value:a},t:zn,lit:o},p="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";n(new bt(h*2,f),new Tt({uniforms:d,vertexShader:p,fragmentShader:"uniform vec3 c;uniform float t,lit;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){float s=n(u*vec2(3.,2.)+vec2(t*.3,-t*.5))*.6+n(u*vec2(7.,5.)-vec2(t*.5,t*.9))*.4;float r=pow(.5+.5*sin(atan(u.y-.55,u.x-.5)*16.+t*.8),3.);float g=exp(-length((u-vec2(.5,.45))*vec2(1.5,1.))*2.6);vec3 o=c*(.10+s*.55+r*.45)*g*1.25+vec3(1.,.97,.9)*pow(g,5.)*1.3;gl_FragColor=vec4(o*(.12+lit),1.);}"}),0,f/2,t+.18,kn);let m=[zt(ai(5.2,.5),0,f+.45,0),zt(ai(f+.7,.5),-h-.35,(f+.7)/2,0,0,0,kn/2),zt(ai(f+.7,.5),h+.35,(f+.7)/2,0,0,0,kn/2),zt(ai(l-1,.6),0,c-.2,-.2),zt(ai(c,.6),-l/2+.4,c/2,-.2,0,0,kn/2),zt(ai(c,.6),l/2-.4,c/2,-.2,0,0,kn/2)];n(Ut(m),r,0,0,t-.6);let y=new Tt({uniforms:d,vertexShader:p,fragmentShader:"uniform vec3 c;uniform float t,lit;varying vec2 u;void main(){gl_FragColor=vec4((c*1.9+.18)*(.10+lit*(.8+.2*sin(t*9.+u.y*20.))),1.);}"}),g=[];for(let b of[-1,1]){g.push(new It(.07,f,.07).translate(b*(h+.03),f/2,0));for(let w=0;w<4;w++)g.push(new It(.1,8.4-w*1.3,.08).translate(b*(3.2+w*.42),(8.4-w*1.3)/2+.3,.3));g.push(new It(.05,.05,6.2).translate(b*3.6,.03,-2.4))}g.push(new It(h*2,.07,.07).translate(0,f,0));for(let b=0;b<4;b++)g.push(new It(6.6,.05,.05).translate(0,.025,-.8-b*1.3));n(Ut(g),y,0,0,t-.75);let x=Ai(1024,384,()=>{}),v=Ks(x,{gain:0,px:[190,71]});n(new bt(12.6,4.72),v,0,f+1.05+2.36,t-.45,kn);let A=new Tt({uniforms:d,side:dn,vertexShader:p,fragmentShader:"uniform vec3 c;uniform float t,lit;varying vec2 u;void main(){float a=fract(u.y*3.-abs(u.x-.5)*1.4+t*.9);float b=smoothstep(.0,.06,a)*smoothstep(.42,.3,a);vec2 q=fract(u*vec2(26.,64.))-.5;float d=smoothstep(.5,.2,length(q));gl_FragColor=vec4((c*(.05+b*.9)+b*.10)*(.4+d)*(.08+lit),1.);}"});for(let b of[-1,1])n(new bt(3.4,8.4),A,b*7.9,4.6,t-.5,kn-b*0);let _=new cs(.55,.06,9,18,1,!0).translate(0,4.5,0),R=new Tt({transparent:!0,depthWrite:!1,side:dn,blending:Un,uniforms:d,vertexShader:"varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 c;uniform float lit;varying vec2 u;varying vec3 n,v;void main(){float e=pow(abs(dot(n,v)),2.);gl_FragColor=vec4((c+.15)*e*pow(1.-u.y,1.6)*.30*lit,1.);}"}),T=[];for(let b of[-1,1])for(let w=0;w<3;w++){let z=n(_,R,b*(3.4+w*2),.1,t-.9);z.userData=[b,w],T.push(z)}return{root:e,set(b,w,z){let C=Tu[b];a.set(C.c);let L=x.image.getContext("2d"),U=1024,I=384,E=L.createLinearGradient(0,0,0,I),D="#"+new Ae(C.c).getHexString();E.addColorStop(0,"#05060b"),E.addColorStop(.55,D),E.addColorStop(1,"#05060b"),L.fillStyle=E,L.fillRect(0,0,U,I),L.save(),L.globalAlpha=.28,L.fillStyle="#000";for(let k=-3;k<16;k++)L.beginPath(),L.moveTo(k*90,I),L.lineTo(k*90+44,I),L.lineTo(k*90+200,0),L.lineTo(k*90+156,0),L.fill();L.restore(),Yt(L,w,U/2,I*.44,190,{max:900}),Yt(L,z||C.sub,U/2,I*.8,70,{fill:ki,max:820}),x.needsUpdate=!0},step(b,w){o.value=w,v.uniforms.gain.value=1.05*w;for(let z of T){let[C,L]=z.userData;z.rotation.set(-.35+Math.sin(b*1.1+L)*.16,0,-C*(.18+.3*Math.sin(b*1.5+L*1.1)))}},hue:a}}var kn=Math.PI;function ax(i){let e=new _n;i.add(e),e.visible=!1;let t=Ei+.34,n=3.15,s=Ai(256,256,(p,m,y)=>{p.clearRect(0,0,m,y),p.lineCap="round";for(let[g,x,v]of[["#0b0d12",26,3],["#aab2c2",16,0],["#f4f7ff",5,-3]]){p.strokeStyle=g,p.lineWidth=x;for(let A of[-1,1])for(let _=-1;_<3;_++)p.beginPath(),p.moveTo(m/2+_*m-m,A>0?-y/2:y*1.5),p.lineTo(m/2+_*m+m,A>0?y*1.5:-y/2),p.stroke();p.translate(0,v)}},{an:8});s.wrapS=s.wrapT=Fn;let r=p=>new ui({map:s,transparent:!0,opacity:p,side:dn,metalness:.75,roughness:.35,depthWrite:!1}),a=()=>{let p=new bt(t*2,n).translate(0,n/2,0),m=p.attributes.uv;for(let y=0;y<m.count;y++)m.setXY(y,m.getX(y)*t*2/.24,m.getY(y)*n/.24);return p},o=r(.11),l=r(.45),c=r(.85);for(let[p,m,y,g]of[[0,-t,0,c],[0,t,0,o],[-t,0,kn/2,l],[t,0,kn/2,c]]){let x=new _t(a(),g);x.position.set(p,0,m),x.rotation.y=y,x.renderOrder=4,e.add(x)}let h=[],f=(p,m,y,g,x=0,v=0)=>h.push(zt(gi(.034,p,10),m,y,g,0,x,v));for(let p of[-t,t])for(let m of[-t,t])f(n,p,n/2,m);for(let p of[.03,n])f(t*2,0,p,-t,0,kn/2),f(t*2,0,p,t,0,kn/2),h.push(zt(gi(.034,t*2,10),-t,p,0,kn/2),zt(gi(.034,t*2,10),t,p,0,kn/2));for(let p of[-t/3,t/3])f(n,p,n/2,-t),h.push(zt(gi(.026,n,8),-t,n/2,p),zt(gi(.026,n,8),t,n/2,p));h.push(zt(gi(.026,t*2,8),0,n*.5,-t,0,0,kn/2),zt(gi(.026,t*2,8),t,n*.5,0,kn/2),zt(gi(.026,t*2,8),-t,n*.5,0,kn/2));let d=new _t(Ut(h),jt({color:12042189,metalness:1,roughness:.3}));return d.castShadow=!0,e.add(d),{root:e,S:t,shake:0,step(p,m){this.shake*=Math.exp(-p*5),e.position.x=Math.sin(m*52)*this.shake*.05,e.rotation.z=Math.sin(m*41)*this.shake*.006}}}function ox(i){let e=[],t=(l,c,h=.014)=>{let f=new N().subVectors(c,l),d=new cs(h,h,f.length(),8);d.applyQuaternion(new ln().setFromUnitVectors(new N(0,1,0),f.clone().normalize())),e.push(d.translate((l.x+c.x)/2,(l.y+c.y)/2,(l.z+c.z)/2))},n=(l,c,h)=>new N(l,c,h);for(let l of[-.21,.21])t(n(l,-.1,0),n(l,.86,0)),t(n(l*.86,-.08,.05),n(l*.86,.62,.05));for(let l of[-.08,.12,.86])t(n(-.21,l,0),n(.21,l,0));t(n(-.18,-.06,.05),n(.18,-.06,.05));let s=jt({color:10134452,metalness:1,roughness:.32}),r=new _n,a=new _t(Ut(e),s),o=new _t(Ut([Lt(.4,.38,.03,.012,1).translate(0,.3,.03),Lt(.42,.24,.022,.01,1).translate(0,.72,0)]),jt({color:3093567,metalness:.85,roughness:.42}));return a.castShadow=o.castShadow=!0,r.add(a,o),r.visible=!1,i.add(r),r}function lx(i){let e={t:zn,k:{value:0},s:{value:new _e(1,1)},c:{value:new Ae(2.2,.18,.14)}},t=new _t(new bt(1,1).rotateX(-kn/2),new Tt({transparent:!0,depthWrite:!1,blending:Un,polygonOffset:!0,polygonOffsetFactor:-3,uniforms:e,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,k;uniform vec2 s;uniform vec3 c;varying vec2 u;void main(){vec2 p=(u-.5)*s,d=s*.5-abs(p);float e=min(d.x,d.y);float b=exp(-e*e*160.)*1.5+smoothstep(.0,.5,e)*.10;float st=smoothstep(.46,.5,abs(fract((p.x+p.y)*1.1-t*.8)-.5)*1.02)*0.+step(.62,fract((p.x+p.y)*.9-t*.7))*.22;float w=step(1.-k,1.-abs(u.x-.5)*2.)*.0+k*.22;gl_FragColor=vec4(c*(b+st+w)*(.75+.25*sin(t*22.)),1.);}"}));return t.visible=!1,i.add(t),t}var ae=i=>document.getElementById(i),Ge=(i,e,t)=>Math.min(t,Math.max(e,i)),Hi=i=>(i=Ge(i,0,1),i*i*(3-2*i)),$n=(i,e,t)=>i+(e-i)*t,Gn=Math.PI,Ou=new URLSearchParams(location.search),Dn=(...i)=>new N(...i),Bl=window.RR_ASSETS||{},xx=i=>{let e=atob(Bl[i]),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer};try{window.createImageBitmap=void 0}catch{}var Pu="ringside-ramp-v1",fo=window.RampNative,_r=10,xi=_r-1,de={wins:0,champion:!1,credits:0,leader:0,power:0,recruits:0,mute:!1,view:"auto",tag:0,cage:0,royal:0};function DS(){try{let i=JSON.parse(fo?fo.getItem(Pu):localStorage.getItem(Pu));if(!i)return;for(let e of Object.keys(de))typeof i[e]==typeof de[e]&&(de[e]=i[e]);de.wins=Ge(Math.floor(de.wins)||0,0,_r),de.credits=Ge(Math.floor(de.credits)||0,0,999999),de.leader=Ge(Math.floor(de.leader)||0,0,2),de.power=Ge(Math.floor(de.power)||0,0,12),de.recruits=Ge(Math.floor(de.recruits)||0,0,8);for(let e of["tag","cage","royal"])de[e]=Ge(Math.floor(de[e])||0,0,9999);["auto","duo","single"].includes(de.view)||(de.view="auto"),de.champion=de.champion&&de.wins===_r,de.wins===_r&&!de.champion&&(de.wins=xi)}catch{}}function Gl(){try{let i=JSON.stringify(de);fo?fo.setItem(Pu,i):localStorage.setItem(Pu,i)}catch{}}DS();var wr=[{name:"Crimson Vex",kind:"vex",role:"All-rounder",power:1,agility:1,fin:"CRIMSON DRIVER"},{name:"Volt Ace",kind:"volt",role:"High flyer",power:.91,agility:1.25,fin:"VOLTAGE DROP"},{name:"Gold Rush",kind:"gold",role:"Powerhouse",power:1.2,agility:.9,fin:"GOLD STANDARD"}],sa=[{name:"The Iron King",kind:"king"},{name:"Gutter Jack",kind:"jack"},{name:"Titan Maul",kind:"titan"},{name:"The Phantom",kind:"phantom"}],Up=i=>i>=xi?sa[0]:sa[1+i%3],zp=i=>i<3?0:i<7?1:2,Iu=()=>Math.min(de.wins,xi),hn=()=>wr[u.who],Zs=()=>u.type==="career"&&u.challenge>=xi,Wl={tag:{name:"TAG TEAM",about:"You and a partner against two bosses. Tag out before you go down; whoever is resting recovers.",pay:150},cage:{name:"STEEL CAGE",about:"One on one with no way out and no faction. Every grapple sends the boss into the steel.",pay:130},royal:{name:"BATTLE ROYAL",about:"Build a faction on the ramp, then throw every rival over the top rope. The boss comes in last.",pay:170}},aa=()=>{let i=u.type;if(i==="career"){let e=Iu();return{c:e,foe:Up(e)}}return{c:Math.min(de.wins,8),foe:sa[1+de[i]%3],foe2:i==="tag"?sa[0]:null}},na=()=>u.type==="tag"||u.type==="cage",po=()=>u.type!=="career",bx=i=>Wl[i].pay+Math.min(de.wins,8)*12,yx=i=>po()?Wl[u.type].name:i>=xi?"CHAMPIONSHIP":`MATCH ${i+1} / ${_r}`,Lu=i=>65+de[i]*45,$e=new nu({canvas:ae("c"),antialias:!1,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:Ou.has("cap")});$e.toneMapping=al;$e.toneMappingExposure=1;$e.shadowMap.enabled=!0;$e.shadowMap.type=Gr;$e.autoClear=!1;$e.info.autoReset=!1;var Ct=new Ca;Ct.fog=new ko(ro,.0125);var Bi=new on(50,1,.1,220),ea=new on(45,1,.1,220),vx=new on;vx.layers.set(1);var Rt=new Br(16773599,900,40,.5,.55,1.6);Rt.castShadow=!0;Rt.shadow.mapSize.set(1536,1536);Rt.shadow.bias=-3e-4;Rt.shadow.normalBias=.012;Rt.shadow.radius=3;Ct.add(Rt,Rt.target);var ql=new Bs(4892415,2.6),Xl=new Bs(16726610,2.4),ia=new Bs(14673663,.75);ql.position.set(-6,4,-7);Xl.position.set(6,4,-7);ia.position.set(0,5,9);Ct.add(ql,Xl,ia,new el(9413336,2759204,.55));Ct.traverse(i=>{i.isLight&&i.layers.enable(1)});{let i=new Ca;i.background=new Ae(.012,.016,.03);let e=(n,s,r,a,o,l,c)=>{let h=new _t(new bt(l,c),new In({color:new Ae(n).multiplyScalar(s),side:dn}));h.position.set(r,a,o),h.lookAt(0,0,0),i.add(h)};for(let n=-2;n<3;n++)e(16773340,9,n*3.2,8,-2,1.5,1),e(16773340,7,n*3.2,8,3,1.5,1);e(3116287,3.2,-9,2,-3,2.2,5),e(16720964,3.2,9,2,-3,2.2,5),e(9417983,1,0,3,10,9,1.6),e(16732256,1.1,0,3,-10,9,3);let t=new ja($e);Ct.environment=t.fromScene(i,.03).texture,Ct.environmentIntensity=.42}var Bn,Ru,Ol=.9,oo=!1,Au=new $a(new Tt({uniforms:{m:{value:null},split:{value:0},t:zn,fl:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D m;uniform float split,t,fl;varying vec2 u;void main(){vec3 c=texture2D(m,u).rgb;vec2 q=u;if(split>.5)q.y=fract(u.y*2.);vec2 d=q-.5;c*=1.-dot(d,d)*.62;c+=fl*vec3(1.,.95,.88);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
gl_FragColor.rgb=mix(vec3(dot(gl_FragColor.rgb,vec3(.3,.59,.11))),gl_FragColor.rgb,1.10);
#include <colorspace_fragment>
}`})),Qt=1,Ln=1,ho=!1;function Kl(){Qt=innerWidth,Ln=innerHeight;let i=Ou.get("view")||de.view;ho=i==="duo"||i!=="single"&&Math.min(Qt,Ln)>=560,document.body.classList.toggle("duo",ho);let e=Math.min(devicePixelRatio||1,2)*Ol;$e.setPixelRatio(e),$e.setSize(Qt,Ln,!1);let t=Math.round(Qt*e),n=Math.round(Ln*e);Bn?.dispose(),Bn=new pn(t,n,{type:wn,samples:4}),Ru?.dispose(),Ru=new Qa(new _e(t/2,n/2),.24,.42,2.1),Ru.setSize(t/1.5,n/1.5)}var cx=["vex","volt","gold","king","redc","steel"],Du={},NS={vex:2.03,volt:1.98,gold:2.04,king:2.26,jack:1.98,titan:2.35,phantom:2.05},ta=new Float32Array(ri),Pi=[],_x=(i,e)=>t=>{let n=t.image,s=ao(1024,1024,c=>c.drawImage(n,0,0,1024,1024)),r=s.getContext("2d"),a=r.getImageData(0,0,1024,1024),o=a.data;for(let c=0;c<o.length;c+=4){let h=o[c],f=o[c+1],d=o[c+2],p=Math.max(h,f,d),m=Math.min(h,f,d),y=(p-m)/(p||1),g=0;if(i==="volt"?d>h*1.35&&y>.25?g=1:h>200&&f>170&&d<120&&(g=2):h>95&&f>h*.62&&d<f*.62&&y>.5&&(g=1),g){let x=p/(g===2?255:i==="volt"?150:225),v=g===2?e[1]:e[0];o[c]=Math.min(255,v[0]*x),o[c+1]=Math.min(255,v[1]*x),o[c+2]=Math.min(255,v[2]*x)}}r.putImageData(a,0,0);let l=new Ds(s);return l.colorSpace=nn,l.flipY=t.flipY,l.wrapS=t.wrapS,l.wrapT=t.wrapT,l.anisotropy=4,l},Mp=(i,e,t)=>({map:_x("volt",i),hair:e,tone:t}),Sp=(i,e,t)=>({map:_x("gold",i),hair:e,tone:t}),FS=(()=>{let i=Sp([[214,222,235]],16777215,16049884),e=Mp([[116,40,168],[255,120,220]],5913130,15784136),t=Sp([[226,52,60]],16777215,16777215),n=Mp([[30,142,60],[240,250,240]],14200944,16777215),s=Sp([[70,170,240]],16777215,16771548),r=Mp([[214,96,16],[30,30,34]],2759188,14466212);return[e,i,n,t,r,s,e,i,n].map((a,o)=>a)})(),uo=class{constructor(e){this.kind=e,this.root=au(Du[e]),this.parts={},this.root.traverse(t=>{t.isMesh&&(t.frustumCulled=!1,t.layers.enable(1),(this.parts[t.name]??=[]).push(t))}),Ct.add(this.root),this.rig=new pu(this.root),this.cur=new Float32Array(ri),this.from=new Float32Array(ri),this.fade=1,this.mode="idle",this.t=Se()*2,this.ph=Se()*6,this.shot=null,this.shotT=0,this.lod=-1,this.on=!0,this.setLod(0),Pi.push(this)}setLod(e){if(e!==this.lod){this.lod=e;for(let[t,n]of Object.entries(this.parts)){let s=t.match(/_lod(\d)$/),a=(s?+s[1]:0)===e&&!(this.noBelt&&t.startsWith("belt"));for(let o of n)o.visible=a,o.castShadow=a&&!t.startsWith("hair")}}}dispose(){Ct.remove(this.root),Pi.splice(Pi.indexOf(this),1);for(let e of Object.values(this.parts))for(let t of e){t.geometry.dispose(),t.skeleton.dispose();let n=t.material;for(let s of["map","normalMap","roughnessMap","metalnessMap","aoMap"])n[s]?.dispose();n.dispose()}}belt(e){this.noBelt=!e;let t=this.lod;this.lod=-1,this.setLod(t)}show(e){this.on=e,this.root.visible=e,e||(this.shot=null,this.mode="idle",this.fade=1)}variant(e){for(let[t,n]of Object.entries(this.parts))for(let s of n){let r=t.startsWith("hair");s.material=(e.cache??={})[r?"h":"b"]??=(()=>{let a=s.material.clone();return r?a.color.set(e.hair):(a.map=e.map(s.material.map),a.color.set(e.tone||16777215)),a})()}}blend(){this.from.set(this.cur),this.fade=0}set(e){this.mode!==e&&(this.mode=e,this.shot||this.blend(),Mt[e]&&!Mt[e].loop&&(this.t=0))}play(e,t=1,n=!1){this.shot=Mt[e],this.shotT=0,this.rate=t,this.hold=n,this.blend()}stop(){this.shot&&(this.shot=null,this.blend())}update(e,t=0){if(!this.on)return;this.t+=e,this.fade=Math.min(1,this.fade+e/.11),this.shot&&(this.shotT+=e*this.rate,this.shotT>=this.shot.dur&&!this.hold&&(this.shot=null,this.blend())),this.shot?this.shot.sample(this.shotT,ta):this.mode==="run"?(this.ph+=e*t*2.05,pr(this.ph,ta)):this.mode==="walk"?(this.ph+=e*Math.max(1.2,Math.abs(t))*3,gu(this.ph,ta,this.guard??1,t<0?-1:1)):Mt[this.mode].sample(this.t,ta);let n=Hi(this.fade);for(let s=0;s<ri;s++)this.cur[s]=this.from[s]+(ta[s]-this.from[s])*n;this.rig.apply(this.cur)}},Mx=20,Sr=12,u={type:"career",who:de.leader,foe:sa[1],boss2:null,phase:"load",challenge:0,choices:0,warnMax:1.05,defeatedBy:"",paused:!1,progress:0,px:0,tx:0,count:3,mult:1,meter:0,bossHP:0,bossMax:0,ringTime:0,clock:0,factionHP:0,ringMax:0,ringStart:0,ringX:0,ringTarget:0,cool:0,warning:0,warningX:0,stun:0,hold:0,entrance:0,slam:0,nextSlam:0,nextJab:0,finT:0,won:!1,finishTime:0,defeated:0,slow:1,shake:0,flash:0,combo:0,lunger:0,credits:0},$s,Gi,li,lo,Ce=[],Nu=[],Rp=[],xo=[],Jn,H,ws,ts=[],Mr=[],Ot;var US=i=>{if(i===0)return[0,0];let e=Math.ceil((Math.sqrt(8*i+1)-1)/2-1e-4),t=0,n=1,s=i-1;for(;s>=n+1;)s-=n+1,n++;return[(s-n/2)*1.18,n*1.22]},xt=(i,e="")=>{let t=ae("toast");t.textContent=i,t.className=e,t.offsetWidth,t.classList.add("pop")},Vi=()=>{try{fo?.activateAudio()}catch{}bn.mute(de.mute),bn.start(()=>Bl["voice.mp3"]?xx("voice.mp3"):fetch("assets/voice.mp3").then(i=>i.arrayBuffer())),bn.resume(),u.phase==="menu"&&bn.theme(hn().kind,.3)},kt=i=>bn.fx(i),St=(i,e)=>bn.say(i,e),ku=i=>{if(i>=.3)try{fo?.haptic()}catch{}},Js=700,rn={p:new Float32Array(Js*3),v:new Float32Array(Js*3),c:new Float32Array(Js*3),l:new Float32Array(Js),s:new Float32Array(Js),i:0,g:new Float32Array(Js)},bo=new Zt;bo.setAttribute("position",new Vt(rn.p,3));bo.setAttribute("col",new Vt(rn.c,3));bo.setAttribute("l",new Vt(rn.l,1));bo.setAttribute("s",new Vt(rn.s,1));var Op=new Ls(bo,new Tt({transparent:!0,depthWrite:!1,blending:Un,uniforms:{h:{value:800}},vertexShader:"attribute vec3 col;attribute float l,s;uniform float h;varying vec3 c;varying float a;void main(){c=col;a=clamp(l*2.5,0.,1.);vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=l>0.?min(h*.2,s*h/-v.z):0.;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(c*a*(exp(-d*d*5.)),1.);}"}));Op.frustumCulled=!1;Ct.add(Op);function Nn(i,e,t,n,s=5,r=[3,2.1,1.1],a=.05,o=.55,l=9){for(let c=0;c<n;c++){let h=rn.i++%Js,f=Se()*6.283,d=Se()*2-.6,p=s*(.3+Se()*.7);rn.p.set([i,e,t],h*3),rn.v.set([Math.cos(f)*p*.8,d*p*.8+s*.25,Math.sin(f)*p*.8],h*3),rn.c.set(r,h*3),rn.l[h]=o*(.5+Se()*.6),rn.s[h]=a*(.5+Se()),rn.g[h]=l}}function zS(){for(let i=0;i<5;i++){let e=rn.i++%Js;rn.p.set([(Se()-.5)*9,7+Se()*2,(Se()-.5)*9],e*3),rn.v.set([(Se()-.5)*2,-1.2-Se(),(Se()-.5)*2],e*3),rn.c.set([[1.6,1.1,.2],[1.5,.15,.25],[1.2,1.3,1.5],[.2,.9,1.6]][i%4],e*3),rn.l[e]=4.5,rn.s[e]=.075,rn.g[e]=.15}}function OS(i){for(let e=0;e<Js;e++)if(!(rn.l[e]<=0)){rn.l[e]-=i;for(let t=0;t<3;t++)rn.p[e*3+t]+=rn.v[e*3+t]*i;rn.v[e*3+1]-=rn.g[e]*i}for(let e of["position","col","l","s"])bo.attributes[e].needsUpdate=!0;Ri.k+=i*2.2,Ri.visible=Ri.k<1,Ri.visible&&(Ri.scale.setScalar(.4+Ri.k*3.4),Ri.material.uniforms.k.value=Ri.k)}var Ri=new _t(new bt(2,2).rotateX(-Gn/2),new Tt({transparent:!0,depthWrite:!1,blending:Un,uniforms:{k:{value:0},c:{value:new Ae(2.4,1.7,1)}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;uniform vec3 c;varying vec2 u;void main(){float d=length(u);gl_FragColor=vec4(c*exp(-pow((d-.85)*9.,2.))*(1.-k),1.);}"}));Ri.k=1;Ct.add(Ri);function ra(i,e,t,n=[2.4,1.7,1]){Ri.position.set(i,e+.03,t),Ri.k=0,Ri.material.uniforms.c.value.setRGB(...n)}var kl=new ls(new bt(1.7,1.7).rotateX(-Gn/2),new Tt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float d=dot(u,u);gl_FragColor=vec4(0.,0.,.01,.62*exp(-d*4.2)*smoothstep(1.,.6,d));}"}),48);kl.frustumCulled=!1;Ct.add(kl);var co=new _t(new bt(3,3).rotateX(-Gn/2),new Tt({transparent:!0,depthWrite:!1,blending:Un,polygonOffset:!0,polygonOffsetFactor:-3,uniforms:{t:zn,k:{value:0},c:{value:new Ae(2.2,.18,.14)}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,k;uniform vec3 c;varying vec2 u;void main(){float d=length(u);float a=atan(u.y,u.x);float r=exp(-pow((d-.88)*22.,2.))*1.8+exp(-pow((d-k)*20.,2.))*1.4+smoothstep(.9,.3,d)*.22+step(.94,sin(a*24.+t*5.))*step(.70,d)*step(d,.82)*1.1;gl_FragColor=vec4(c*r*(.75+.25*sin(t*24.)),1.);}"}));co.visible=!1;Ct.add(co);function Cn(i=.5){u.shake=Math.max(u.shake,i),kt(i>.8?"big":"hit"),ku(i)}var Sx=ao(1024,576,()=>{}),Bu=new Ds(Sx);Bu.colorSpace=nn;Bu.anisotropy=8;var Cu={},mo={},Fu=!1;function hx(i,e,t,n,s){Fu=!0;let r=Pi.map(f=>f.on),a=[],o=BS(i);a.push(o.root.position.clone(),o.root.rotation.y),o.setLod(0);for(let f of Pi)f.root.visible=f===o;o.root.position.set(0,300,0),o.root.rotation.y=s.yaw||0,o.shot=null,o.fade=1,o.from.fill(0),Mt[e].sample(s.t||0,o.cur),o.rig.apply(o.cur);let l=Ct.fog;Ct.fog=null,$e.setPixelRatio(1),$e.setSize(t,n,!1),$e.setRenderTarget(null),$e.setClearColor(0,0),$e.setViewport(0,0,t,n),$e.setScissorTest(!1),$e.clear();let c=new on(24,t/n,.1,30);c.position.set(s.x||0,300+s.y,s.z),c.lookAt(s.lx||0,300+s.ly,0),Rt.position.set(2.4,305,4),Rt.target.position.set(0,301,0),Rt.target.updateMatrixWorld(),Rt.intensity=300,$e.render(Ct,c);let h=ao(t,n,f=>f.drawImage($e.domElement,0,0));return Ct.fog=l,o.root.position.copy(a[0]),o.root.rotation.y=a[1],Pi.forEach((f,d)=>f.root.visible=r[d]),h}function kS(i){let e=NS[i],t=wr.some(n=>n.kind===i);Cu[i]??=hx(i,t?"flex":"bossIdle",640,660,{x:t?.35:-.3,y:e*.785,z:e*2.12,ly:e*.705}),mo[i]??=hx(i,"bossIdle",160,160,{x:.12,y:e*.893,z:e*.9,ly:e*.893}).toDataURL()}function Cp(...i){let e=Ot.crowdMat.visible;Ot.crowdMat.visible=!1,i.forEach(kS),Ot.crowdMat.visible=e,Fu&&(Fu=!1,Kl())}var BS=i=>H?.kind===i?H:u.boss2?.kind===i?u.boss2:i==="king"?Jn:Nu.find(e=>e.kind===i);function wx(i="versus",e="",t=""){let n=Sx.getContext("2d"),s=1024,r=576,a=n.createLinearGradient(0,0,s,r);a.addColorStop(0,"#2b0410"),a.addColorStop(.5,"#0a0b14"),a.addColorStop(1,"#33230a"),n.globalAlpha=1,n.fillStyle=a,n.fillRect(0,0,s,r),n.save(),n.translate(s/2,r/2);for(let c=0;c<40;c++)n.rotate(Gn/20),n.fillStyle=c%2?"rgba(255,60,80,.10)":"rgba(255,200,90,.08)",n.beginPath(),n.moveTo(0,0),n.lineTo(900,-34),n.lineTo(900,34),n.fill();n.restore();let o=hn(),l=u.foe;if(i==="versus"){n.drawImage(Cu[o.kind],-70,20,540,560),n.drawImage(Cu[l.kind],540,-6,580,600);let c=n.createLinearGradient(0,r*.55,0,r);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,.88)"),n.fillStyle=c,n.fillRect(0,0,s,r),Yt(n,"VS",s/2,r*.46,190,{fill:ki}),Yt(n,o.name.toUpperCase(),s*.25,r*.86,78,{fill:Ul,max:430}),Yt(n,l.name.toUpperCase(),s*.75,r*.86,78,{fill:ki,max:450}),Yt(n,Zs()?"WORLD CHAMPIONSHIP":yx(u.challenge),s/2,50,58)}else{let c=Cu[i==="win"?o.kind:l.kind];n.drawImage(c,s*.42,-20,620,640),Yt(n,e,s*.3,r*.4,150,{fill:i==="win"?ki:Ul,max:540}),Yt(n,t,s*.3,r*.66,78,{max:540})}Bu.needsUpdate=!0}var Pp;function GS(){for(let i of ts)Ct.remove(i.root),i.l.userData.dispose(),i.r.userData.dispose();ts=[],Mr=[];for(let i=0;i<6;i++){let e=i%2,t=9+i*12,n=2+i%3,s=new _n,r=_p("recruit","+"+n,"RECRUITS",Pp),a=_p("power","1.5X","POWER",Pp);r.position.x=e?2.12:-2.12,a.position.x=-r.position.x,s.add(r,a),s.position.z=mn-t,Ct.add(s),ts.push({z:t,index:i,root:s,l:e?a:r,r:e?r:a,recruitLeft:!e,inc:n,mult:1.5,done:!1,k:0}),Mr.push({z:t+6,n:3+Math.floor(i*.45)+Math.floor(u.challenge/4),done:!1,i,t:0,members:[]})}for(let i of xo)i.show(!1)}var HS=.68,VS=1.1,WS=1.25,ux=null,Uu;async function Tx(i){let e=Bl[i+".glb"]?await Uu.parseAsync(xx(i+".glb"),""):await Uu.loadAsync("assets/"+i+".glb"),t=Math.min(8,$e.capabilities.getMaxAnisotropy());return e.scene.traverse(n=>{if(n.isMesh){n.receiveShadow=!0;let s=n.material;if(s.name==="hair")s.alphaToCoverage=!0,s.envMapIntensity=.6;else{s.envMapIntensity=1;for(let r of["map","normalMap","roughnessMap"])s[r]&&(s[r].anisotropy=t);s.normalScale?.set(1.15,1.15)}}}),e.scene}var qS=async i=>{if(H.kind===i)return;let e=H;if(i==="king")H=Jn;else{let t=await Tx(i);Du[i]=t,H=new uo(i),delete Du[i]}H.show(!1),e.show(!1),e!==Jn&&e.dispose()};function Ax(){u.boss2&&(H===Jn&&([H,u.boss2]=[u.boss2,H]),u.boss2.show(!1),u.boss2=null)}function Gu(){return ux??=(async()=>{Ax();let i=aa();await qS(i.foe.kind),Cp(wr[de.leader].kind,i.foe.kind),i.foe2&&Cp(i.foe2.kind)})().finally(()=>ux=null)}var wp=!1;async function kp(i="career"){if(wp)return;wp=!0;let e=u.phase==="finish"&&!u.won&&i===u.type;u.type=i,u.who=de.leader,document.body.classList.add("busy"),bn.prepare(wr[u.who].kind);try{do await Gu();while(H.kind!==aa().foe.kind);XS(e)}finally{wp=!1,document.body.classList.remove("busy")}}function Ex(){let i=aa(),e=u.challenge=i.c;u.foe=i.foe,u.who=de.leader;let t=zp(e),n=i.foe,s=hn(),r=Zs();Ce=[0,1,2].map(a=>Nu[(de.leader+a)%3]).concat(Rp),Ot.setVenue(t),Ot.setMatch({hero:s.name.toUpperCase(),boss:n.name.toUpperCase(),title:r}),ae("bossname").textContent=n.name.toUpperCase(),ae("match").innerHTML=po()?Wl[u.type].name.replace(" ","<br>"):r?"TITLE<br>MATCH":`MATCH<br>${e+1} / ${_r}`,ae("pk").src=mo[n.kind],ae("pv").src=mo[s.kind],wx()}function XS(i){Ex();let e=aa();for(let t of Ce)t.show(!1);document.body.classList.remove("cine");for(let t of Ce)t.e0=null,t.toss=null,t.away=t.up=t.out=!1,t.root.scale.setScalar(1);for(let t of xo)t.ko=!1,t.show(!1);er=!0,Object.assign(u,{paused:!1,progress:0,px:0,tx:0,count:na()?u.type==="tag"?2:1:3+de.recruits,mult:na()?2:1,meter:0,choices:0,bossMax:0,bossHP:0,factionHP:0,ringMax:0,earned:0,settled:!1,crowned:!1,koByFin:!1,roared:!1,wound:!1,jabAt:0,ringTime:0,cool:0,warning:0,stun:0,hold:0,entrance:0,slam:0,finT:0,move:null,won:!1,finishTime:0,defeated:0,slow:1,slowT:0,shake:0,flash:0,combo:0,ringX:0,ringTarget:0,pin:null,kicked:!1,bossDown:0,groggy:!1,grab:0,atkN:0,warnKind:"slam",spent:!1,jumped:!1,mark:!1,wind:0,winded:!1,dark:0,chant:4,foes:[],queue:0,royal:!1,sent:0,outs:0,benchHP:0,bench2HP:0,bench2Max:0,tagCool:0,nextTag:15,hot:0,tagged:!1,thrown:!1,chairFly:null}),u.bossMax=u.bossHP=Math.round((1080+u.challenge*150+(Zs()?350:0))*({tag:.75,cage:.95,royal:.85}[u.type]||1)),GS(),H.ghost=!1,H.show(!0),H.stop(),H.belt(!0),H.mode="bossIdle",H.root.position.set(0,De,-1.6),H.root.rotation.set(0,0,0),ws.visible=li.visible=!1,Gi.root.visible=!1,e.foe2&&(u.boss2=Jn,Jn.belt(!0),Jn.show(!0),Jn.stop(),Jn.root.position.set(2.7,De,-3.86),Jn.root.rotation.set(0,0,0),Jn.mode="apron",u.bench2HP=u.bench2Max=u.bossMax),Ce.forEach((t,n)=>{t.stop(),t.show(n<Math.min(u.count,Sr)),t.at=null,t.down=0,t.atk=null,t.mode="run",t.root.rotation.set(0,Gn,0)}),On.value=.35,ae("menu").hidden=ae("panel").hidden=ae("paused").hidden=!0,ae("result").hidden=!0,i?Rx():KS()}function KS(){u.phase="walkout",document.body.dataset.phase="walkout",ae("hud").hidden=!0,ae("hint").hidden=!0;for(let i of ts)i.root.visible=!1;u.walk={i:-1,t:0,cast:[]},Hu()}function Hu(){let i=u.walk;for(let r of i.cast)r.show(!1),r.stop(),r.guard=void 0;if(li.visible=!1,i.i++,i.t=0,i.pyro=0,er=!0,i.i>1)return Rx();let e=i.i===1,t=e?hn().kind:H.kind;i.kind=t,i.ours=e,i.cast=e?Ce.slice(0,u.type==="tag"?2:u.type==="cage"?1:3):[H,...u.boss2?[u.boss2]:[]],i.cast.forEach((r,a)=>{r.show(!0),r.stop(),r.mode="walk",r.guard=0,r.root.position.set(a?a%2?1.25:-1.25:0,0,js+.9+(a?1:0)),!e&&i.cast.length>1&&r.root.position.set(a?.95:-.95,0,js+1),e&&i.cast.length===2&&r.root.position.set(a?.95:-.95,0,js+1),r.root.rotation.set(0,Gn,0)});let n=(e?wr:sa).filter(r=>i.cast.some(a=>a.kind===r.kind)&&(i.cast.length===2||r.kind===t)).map(r=>r.name.toUpperCase());$s.set(t,n.join(" & "),i.cast.length===2?"TAG TEAM":void 0),ae("card").hidden=!1,ae("cname").textContent=n.join(" & "),ae("cname").className=e?"m r":"m g",ae("csub").textContent=i.cast.length===2?"Tag team partners":Tu[t].sub.toLowerCase().replace(/^./,r=>r.toUpperCase()),bn.theme(t,.62);let s=.5;s+=St("i_"+t,{delay:s}),St(t,{delay:s+.05}),e?(St("c_yeah",{gain:.5,delay:1.1}),St("c_"+t,{gain:.45,delay:3.6})):St("c_boo",{gain:.35,delay:1.6}),On.value=e?.85:.55}function fx(i){let e=$s.hue,t=[e.r*3+.7,e.g*3+.6,e.b*3+.5];for(let n of[-1,1])for(let s=0;s<(i?3:1);s++)Nn(n*(2.6+s*1.5),.2,js-1.4,i?60:36,i?11:8,t,.075,1,7);kt("pyro"),u.shake=Math.max(u.shake,.5),ku(.5),u.flash=.1}function jS(i){let e=u.walk,t=e.t+=i,n=js-5.2;u.dark=t<.5?1:Math.max(0,1-(t-.5)/.5)*.8+.22,$s.step(zn.value,Hi((t-.35)/.4)),e.pyro===0&&t>.75&&(e.pyro=1,fx(!0)),e.cast.forEach((s,r)=>{let a=s.root.position,o=t>.8&&a.z>n+(r&&e.cast.length>2?1.5:0);o?(a.z-=i*1.95,s.set("walk")):t<=.8?s.set("idle"):s.posed||(s.set(s.kind===e.kind||e.cast.length===2?Tu[s.kind].pose:r%2?"victory":"flex"),e.pyro===1&&(e.pyro=2,fx(!1),On.value=1,St(e.ours?"c_yeah":"c_ooh",{gain:.45}))),s.update(i,o?1.95:0)}),H.on&&H.kind==="jack"&&Jp(H),t>5.6&&Hu()}function Rx(){ae("card").hidden=!0,u.walk=null,u.dark=0,$s.step(zn.value,.35),Rt.color.set(16773599),ql.color.set(4892415),Xl.color.set(16726610);for(let i of ts)i.root.visible=!0;H.show(!0),H.stop(),H.guard=void 0,H.mode="bossIdle",H.root.position.set(0,De,u.type==="royal"?-3.86:-1.6),H.root.rotation.set(0,0,0),u.boss2&&(Jn.show(!0),Jn.root.position.set(2.7,De,-3.86),Jn.root.rotation.set(0,0,0),Jn.set("apron")),Ce.forEach((i,e)=>{i.stop(),i.guard=void 0,i.show(e<Math.min(u.count,Sr)),i.at=null,i.mode="run",i.root.rotation.set(0,Gn,0)}),er=!0,ae("hud").hidden=!1,On.value=.4,bn.theme(hn().kind,.42),na()?(u.progress=Fl,Ce.forEach((i,e)=>i.at=[e?.9:0,9.5+e]),Cx()):(u.phase="ramp",document.body.dataset.phase="ramp",ae("hint").hidden=!1,xt(yx(u.challenge),"gold"),kt("bell"))}function Cx(){u.phase="entrance",u.entrance=0,Ce.forEach((e,t)=>{t>=u.count?(e.stop(),e.show(!1)):e.shot&&e.stop()}),document.body.dataset.phase="entrance",xt(po()?Wl[u.type].name:"ENTER THE RING","red"),kt("bell"),On.value=.7;let i=Zs()?"title":po()?u.type:"";i&&St(i,{delay:.35}),u.type==="cage"&&(Gi.root.visible=!0)}function YS(i){i.done=!0,u.choices++,ae("hint").hidden=!0;let e=u.px<0,t=e===i.recruitLeft;i.pick=e?i.l:i.r,i.other=e?i.r:i.l;let n=e?-2.12:2.12;if(t){let s=Math.min(Mx-u.count,i.inc),r=u.count;u.count+=s;for(let a=r;a<Math.min(u.count,Sr);a++){let o=Ce[a];o.show(!0),o.mode="run",o.at=[n+(Se()-.5)*1.5,mn-i.z+.4+Se()]}xt(s?"+"+s+" RECRUITS":"FACTION FULL","cyan"),Np("squad")}else u.mult=Math.min(4,u.mult*i.mult),xt(u.mult.toFixed(1)+"X POWER","gold"),Np("power");Nn(n,1.3,mn-i.z,60,6,t?[.4,2.2,3.4]:[3.2,1.9,.4],.06,.7,3),u.flash=.1,u.meter=Ge(u.meter+12,0,100),kt("gate"),ku(.3)}function JS(i){i.done=!0,i.t=0,u.hold=1.05;let e=u.count*u.mult*(1+de.power*.1)*hn().power,t=Math.min(i.i<1?u.count-1:u.count,Math.max(0,Math.ceil(i.n-e*HS)));u.count=Math.max(0,u.count-t),u.meter=Ge(u.meter+18,0,100),u.defeated+=i.n;let n=["clothesline","dropkick","uppercut","cross"];Ce.filter(s=>s.on).slice(0,5).forEach((s,r)=>{s.play(n[(r+i.i)%4],r===0?1.05:.95+Se()*.2)}),i.loss=t}function Vu(i,e){if(!["ramp","ring"].includes(u.phase))return;u.won=i;let t=Zs(),n=po();u.repeat=de.champion,u.earned=n?i?bx(u.type):15:i?85+u.challenge*12+(t?220:0):12+u.defeated*2,de.credits+=u.earned,i&&(n?de[u.type]++:t?(de.champion=!0,de.wins=_r):de.wins=Math.min(xi,de.wins+1)),Gl(),ae("hint").hidden=!0,u.phase="finish",u.finishTime=0,u.warning=0,u.pin=null,u.royal=!1,u.bossDown=0,H.ghost=!1,Ku(),document.body.classList.remove("cine"),document.body.dataset.phase="finish",On.value=1;for(let s of Ce)s.atk=null;if(i)u.finishTime=e?2:2.75,kt("bell");else{xt(u.count<=0?"FACTION WIPED OUT":"YOU LOSE");for(let s of Ce)s.on&&!s.toss&&s.play("knockdown",1,!0);for(let s of u.foes)s.a.set("victory");St("c_boo",{gain:.6}),bn.theme(H.kind,.5),(u.type!=="royal"||H.root.position.z>-3)&&H.set("victory")}}function jl(){if(u.phase!=="ring"||u.paused||u.cool>0||u.finT||u.pin||u.bossDown>0&&!u.royal)return!1;Vi(),u.cool=.42/hn().agility;let i=["jab","cross","uppercut","dropkick","clothesline"][(u.combo+1)%5];if(u.royal){let e=ju(0);return!e||Math.abs(e.a.root.position.x-Ce[0].root.position.x)>2.4?!1:(u.combo++,Hl(Ce[0],i,!0,e,1.15),!0)}return H.ghost?!1:Math.abs(u.ringX-H.root.position.x)>2.9?(xt("MOVE CLOSER"),!1):(u.combo++,Hl(Ce[u.lunger=0],i,!0),!0)}var Qs=i=>Math.atan2(Math.sin(i),Math.cos(i)),Bp=()=>(4.4+(na()?9:u.count)*.55)*u.mult*(1+de.power*.1)*hn().power,Gp=.42,Px=.35;function Wu(i=u.warnKind){let e=u.ringX,t=u.warningX;return i==="chair"?e*Math.sign(t)>-.35:i==="quake"?Math.abs(e)<2.15:Math.abs(e-t)<1.3}var Hp=()=>u.bossDown>0&&!u.groggy&&!u.kicked&&u.bossHP<=u.bossMax*Px;function Ix(){return u.pin?["HOLD!",!0,!0]:u.royal?zx()?["THROW OUT",!0,!0]:["SHOVE",u.grab<=0,!1]:u.groggy?["THROW OUT",!0,!0]:u.bossDown>0?Hp()?["PIN!",!0,!0]:["GRAPPLE",!1,!1]:u.warning>0?H.ghost?["WAIT...",!1,!1]:[u.warnKind==="quake"?"JUMP":"COUNTER",!u.spent,!u.spent&&u.warning<Gp&&Wu()]:["GRAPPLE",u.grab<=0&&u.slam<=0&&!(u.wind>0),!1]}function Vp(){if(u.phase!=="ring"||u.paused||u.finT)return!1;if(u.pin)return u.pin.hold=Math.min(1,u.pin.hold+.14),Np("act"),ku(.3),!0;if(u.royal){let i=zx();if(i)return Qp(i,Ce[0]),!0;if(u.grab>0)return!1;let e=ju(0);return e?(u.grab=2.6,Ce[0].atk=null,Hl(Ce[0],"clothesline",!0,e,2.6),!0):!1}return u.groggy?(u.groggy=!1,u.bossDown=0,Lx("over")):u.bossDown>0?Hp()?nw():!1:u.warning>0?ZS():$S()}function ZS(){if(H.ghost||u.spent)return!1;if(u.warning>Gp)return u.spent=!0,xt("TOO SOON"),!1;if(!Wu())return!1;let i=Ce[0],e=H.root.position;if(u.warnKind==="quake")return u.jumped=!0,u.spent=!0,i.atk=null,i.play("hop",.95),kt("whoosh"),!0;let t=u.warnKind==="chair";u.warning=0,u.wound=!1,u.spent=!0,u.slam=0,i.atk=null,i.down=0;let n=e.x-i.root.position.x,s=e.z-i.root.position.z,r=Math.hypot(n,s)||1,a=1.25;r>a&&(i.root.position.x+=n*(1-a/r),i.root.position.z+=s*(1-a/r)),i.root.rotation.y=Math.atan2(n,s),i.play("counter",1.15),kt("counter"),t&&(kt("chair"),pw(n/r,s/r)),St("reversal",{delay:.12}),St("c_ooh",{gain:.6}),xt("COUNTER!","cyan"),u.slowT=.45,u.camHold=!0,u.side=Math.abs(n)>.15?Math.sign(n):i.root.position.x>0?-1:1,u.flash=.12,u.meter=Ge(u.meter+22,0,100),Cn(1),Nn(e.x-n/r*.3,De+1.7,e.z-s/r*.3,60,8,[.5,2.4,3.2]);let o=Bp()*2.4;return u.bossHP=Math.max(0,u.bossHP-o),H.play("knockdown",1,!0),u.nextSlam=u.ringTime+3.6,u.nextJab=u.ringTime+3,u.bossHP<=0?qp():Wp(1.9),!0}function $S(){return u.grab>0||u.wind>0||u.slam>0||H.ghost||u.tagging>0?!1:Math.abs(u.ringX-H.root.position.x)>2.4?(xt("MOVE CLOSER"),!1):Lx(u.type==="cage"?"cage":hn().kind)}function Lx(i){let e=pp[i],t=Ce[0],n=t.root.position,s=H.root.position;u.move=e,u.finT=1e-4,u.finHit=!1,u.grab=6.5,u.jabAt=0,u.warning=0,u.wound=!1,t.atk=null,t.down=0,t.stop(),H.stop();for(let r of Ce)r.atk=null;return u.from={a:n.clone(),b:s.clone(),ya:t.root.rotation.y,yb:H.root.rotation.y},oi.side=Math.abs(s.x)>.4?Math.sign(s.x):Se()>.5?1:-1,oi.wall=oi.side*Ei,oi.x=Ge(s.x,-1.7,1.7),oi.z=Ge(s.z+1.2,.35,1.5),u.side=i==="cage"||i==="over"?-oi.side:oi.x>0?-1:1,u.camHold=!0,kt("slap"),!0}function QS(i,e){let t=i===pp.cage;if(u.shake=1,t&&(kt("cage"),Gi.shake=1.4,Ot.ropes.value=1.4),i.over){Cn(1),xt("OVER THE TOP!","gold"),St("c_yeah",{gain:.8});return}Cn(1),ra(e.x,De,e.z),Nn(e.x,De+(t?1.3:.2),e.z,60,7),t||Ot.dent.value.set(e.x,e.z,.24,.2),xt(i.name,"gold"),St("c_ooh",{gain:.5}),u.meter=Ge(u.meter+14,0,100),u.bossHP=Math.max(0,u.bossHP-Bp()*(t?4.2:3.2)*(u.hot>0?1.5:1))}function ew(i,e){let t=H.root.position,n={};if(u.finT=0,u.move=null,i.att(i.dur,e.cur,oi),e.cur[at.pyaw]-=i.spin||0,e.mode="idle",e.shot=null,e.blend(),i.over){H.play("down",1,!0),H.fade=1,u.outs++,Vu(!0,!0);return}i.vic(i.dur,H.cur,n,oi),H.cur[at.ppitch]=Qs(H.cur[at.ppitch]),H.root.rotation.y=Qs(H.root.rotation.y+H.cur[at.pyaw]),H.cur[at.pyaw]=0,H.cur[at.py]=.115,t.y=De,t.x=Ge(t.x,-2.7,2.7),t.z=Ge(t.z,-2.6,2.6),H.play("down",1,!0),u.ringX=Ge(e.root.position.x,-2.7,2.7),u.nextSlam=Math.max(u.nextSlam,u.ringTime+2.6),u.nextJab=u.ringTime+2.4,Wp(1.5)}function Wp(i){if(u.kicked=!1,u.warning=0,u.wound=!1,u.jabAt=0,u.jumped=!1,u.bossHP<=0)return qp();u.bossDown=i,Hp()&&xt("PIN HIM?","cyan")}function qp(){u.kicked=!1,u.warning=0,u.wound=!1,u.jabAt=0,u.slam=0,Ku(),u.bossHP=0,Cn(1);let i=H.root.position;u.type==="royal"?(u.groggy=!0,u.bossDown=6,H.stop(),H.set("stagger"),xt("THROW HIM OUT!","gold")):(u.bossDown=5,H.shot!==Mt.down&&H.shot!==Mt.knockdown&&H.play("knockdown",1,!0),ra(i.x,De,i.z),xt("PIN HIM!","gold")),St("c_yeah",{gain:.5})}function tw(){u.bossDown=0,u.kicked=!1,u.groggy=!1,u.stun=1,u.bossHP<=0&&(u.bossHP=Math.round(u.bossMax*.14),xt("HE'S UP!","red"));let i=H.root.position;u.type!=="royal"&&H.play("getup",.95),u.nextSlam=Math.max(Math.min(u.nextSlam,u.ringTime+1.5),u.ringTime+1.2),u.nextJab=Math.max(u.nextJab,u.ringTime+1.1)}var Eu=[.78,-.95],Tp=[.62,1.34,2.06];function nw(){let i=Ce[0],e=u.bossHP/u.bossMax/Px,t=H.kind==="king"&&u.type==="career"&&!u.winded;i.atk=null,i.down=0,i.stop(),u.pin={t:0,hold:1,drain:e>0?.3+e*1:0,saved:t},u.bossDown=9,H.shot!==Mt.down&&H.play("down",1,!0);for(let n of Ce)n!==i&&(n.atk=null);return!0}function iw(i){let e=u.pin,t=Ce[0],n=H.root.position,s=H.root.rotation.y,r=Math.cos(s),a=Math.sin(s),o=e.t,l=t.root.position,c=1-Math.exp(-i*11);e.t+=i,l.x+=(n.x+r*Eu[0]+a*Eu[1]-l.x)*c,l.z+=(n.z-a*Eu[0]+r*Eu[1]-l.z)*c,l.y=De,t.root.rotation.y+=Qs(s-Gn/2-t.root.rotation.y)*c,t.set(e.t<.16?"walk":"pin"),t.update(i,2),o>.3&&(e.hold=Math.max(0,e.hold-e.drain*i)),On.value=Math.min(1,.6+e.t*.2),Tp.forEach((f,d)=>{o<f&&e.t>=f&&!(d===2&&e.saved)&&(xt(["1","2","3!"][d],"count"),St(["one","two","three"][d],{gain:.9}),St(["c_one","c_two","c_three"][d],{gain:.8}),Cn(.5),Ot.dent.value.set(n.x+.8,n.z+.3,.06,.05))});let h=Ce[0].on;if(t.on=!1,Xu(i),t.on=h,e.t>=Tp[2]&&!e.saved)return u.koByFin=!0,Vu(!0);(e.hold<=0||e.saved&&e.t>=Tp[2]-.12)&&sw()}function sw(){let i=Ce[0],e=u.pin.saved;u.pin=null,u.kicked=!0,H.play("kickout",1),H.hold=!0,i.stop(),i.play("thrownOff",1),i.root.position.x=Ge(i.root.position.x,-2.7,2.7),u.ringX=u.ringTarget=i.root.position.x,xt("KICK OUT!","red"),Cn(.7),St("c_ooh",{gain:.8}),u.bossDown=.55,e&&(u.bossHP=Math.max(u.bossHP,1))}function Xp(){if(u.type!=="tag"||u.phase!=="ring"||u.paused||u.finT||u.pin||u.tagCool>0||u.benchHP<=0||Ce[0].down>0)return!1;let i=u.factionHP<u.ringMax*.4;return Dx(),u.meter=Ge(u.meter+8,0,100),i?(u.hot=5,xt("HOT TAG!","gold"),St("c_yeah",{gain:.7})):xt("TAG!","cyan"),St("tagin"),!0}function Dx(){[Ce[0],Ce[1]]=[Ce[1],Ce[0]],[u.factionHP,u.benchHP]=[u.benchHP,u.factionHP],u.who=wr.findIndex(t=>t.kind===Ce[0].kind),ae("pv").src=mo[hn().kind];let[i,e]=Ce;i.atk=e.atk=null,i.down=e.down=0,i.stop(),e.stop(),i.play("hop",1.1),kt("slap"),u.tagCool=2.5,u.ringX=Ge(i.root.position.x,-2.7,2.7)}function rw(){[H,u.boss2]=[u.boss2,H],[u.bossHP,u.bench2HP]=[u.bench2HP,u.bossHP],[u.bossMax,u.bench2Max]=[u.bench2Max,u.bossMax],u.tagged=!0,u.tagging=.9,u.nextTag=u.ringTime+17,u.boss2.stop(),H.stop(),H.play("hop",1),kt("slap"),u.foe=sa.find(i=>i.kind===H.kind),ae("bossname").textContent=u.foe.name.toUpperCase(),ae("pk").src=mo[H.kind],xt(u.foe.name.toUpperCase()+" IN!","red"),u.nextSlam=u.ringTime+2.6,u.nextJab=u.ringTime+2}var aw={jab:.17,cross:.24,uppercut:.28,dropkick:.46,clothesline:.28},ow={jab:1,cross:1.05,uppercut:.85,dropkick:1.45,clothesline:.95};function Hl(i,e,t,n,s=1){!i||!i.on||i.down>0||i.atk&&!(t&&i.atk.hit&&i.atk.t>i.atk.ht+.14)||(i.play(e,t?1.5:1.1),i.atk={mv:e,foe:n,k:s,t:0,hit:!1,player:t,from:i.root.position.clone(),dur:Mt[e].dur/(t?1.5:1.1),ht:aw[e]/(t?1.5:1.1)})}function qu(){if(u.paused||u.meter<100)return!1;if(u.phase==="ramp"){let e=Mr.find(t=>!t.done&&t.z-u.progress<13);return u.meter=0,e?(e.z=u.progress+1.4,xt("FACTION SLAM!","gold")):(u.count=Math.min(Mx,u.count+2),xt("FACTION BOOST!","cyan")),!0}if(u.phase!=="ring"||u.finT||u.pin||u.wind>0||u.groggy||H.ghost)return!1;if(u.royal)return xw();u.meter=0,u.finT=1e-4,u.move=null,u.bossDown=0,u.jabAt=0,Ku(),u.warning=0,u.warnMove=0,H.stop(),H.down=0;for(let e of Ce)e.atk=null,e.stop(),e.down=0;let i=Ce[0];return i.root.rotation.set(0,Gn,0),oi.x=Ge(H.root.position.x,-.4,.4),i.root.position.set(oi.x,De,oi.z),u.finHit=!1,On.value=1,document.body.classList.add("cine"),xt(hn().fin,"red"),kt("warn"),!0}function Kp(i){if(u.phase!=="ring")return;if(u.factionHP=Math.max(0,u.factionHP-i),u.type==="tag"){if(u.factionHP>0)return;if(u.benchHP>0){Dx(),xt("PARTNER IN!","cyan"),St("tagin"),u.lastOne=!0;return}}let e=Math.max(0,Math.ceil(u.factionHP/u.ringMax*u.ringStart));e<u.count&&u.type!=="tag"&&(u.count=e),u.factionHP<=0&&(u.count=0,Vu(!1))}function lw(i,e,t,n,s){u.bossDown>0||u.wind>0||(u.bossHP=Math.max(0,u.bossHP-i*(u.hot>0?1.5:1)),Nn(e,t,n,s?26:12,s?6:4),u.bossHP<=0&&!u.finT&&qp())}var Ip=[2.75,3.86],Nx=[[0,1.75],[-1.35,2.05],[1.35,2.05],[-2.5,2.6],[2.5,2.6]],jp=[[-3.1,5],[3.1,5],[-1.9,5.6],[1.9,5.6],[-4.9,3],[4.9,2.6],[0,6.1]];function Ci(i,e,t,n){let s=H.root.position,r=i-s.x,a=e-s.z,o=Math.hypot(r,a),l=o>.02?Math.min(1,t*n/o):0;s.x+=r*l,s.z+=a*l,H.spd=o*l/Math.max(n,.001)}function Yp(i){if(u.paused)return;u.slowT=Math.max(0,u.slowT-i),u.slow+=((u.finT?Yl().slow.find(s=>u.finT>s[0]&&u.finT<s[1])?.[2]??1:u.slowT>0?.3:1)-u.slow)*Math.min(1,i*14);let e=i*u.slow;u.clock+=e,zn.value+=e,u.cool=Math.max(0,u.cool-e),u.stun=Math.max(0,u.stun-e),u.shake=Math.max(0,u.shake-i*2.2),u.flash=Math.max(0,u.flash-i*1.6),u.slam=Math.max(0,u.slam-e),OS(e),Ot.beams(zn.value),Ot.ropes.value*=Math.exp(-e*4),Ot.dent.value.z*=Math.exp(-e*7),Ot.dent.value.w*=Math.exp(-e*5),bn.crowd(On.value),Gi&&Gi.step(e,u.clock);let t=H.root.position;for(let s of ts)s.done&&(s.k+=e*1.5,s.pick.userData.u.k.value=Ge(s.k,0,1.2),s.other.userData.u.off.value=Ge(s.k*1.4,0,1),s.root.position.y=-3.3*Hi((s.k-.12)/.75),s.root.visible=s.k<1);if(u.phase==="menu"){Ce.forEach((s,r)=>s.update(e)),H.update(e);return}if(u.phase==="walkout")return jS(e);u.dark=Math.max(0,u.dark-e*2.4);{let s=u.phase==="ring"&&(u.finT&&u.move&&!(u.move.over&&u.finT>1)||u.slowT>0||u.bossDown>.5&&u.camHold);s||(u.camHold=!1),u.camK=(u.camK||0)+((s?1:0)-(u.camK||0))*(1-Math.exp(-i*(s?9:4)))}u.grab=Math.max(0,u.grab-e),u.tagCool=Math.max(0,u.tagCool-e),u.hot=Math.max(0,u.hot-e),mw(e),u.boss2&&(u.boss2.set("apron"),u.boss2.update(e));let n=0;if(u.phase==="ramp"){if(u.px+=(Ge(u.tx,-2.85,2.85)-u.px)*Math.min(1,e*11),u.hold>0)u.hold-=e;else{let r=u.progress;n=7.3+Math.min(2,u.challenge*.11),u.progress=Math.min(Fl,r+e*n);for(let a of ts)!a.done&&r<a.z&&u.progress>=a.z&&YS(a);for(let a of Mr)!a.done&&u.progress>=a.z-1.5&&JS(a);u.progress>=Fl-1&&Cx()}u.type==="royal"?(H.mode="apron",H.spd=0):(H.mode="walk",H.guard=.25,Ci(Math.sin(u.clock*.55)*2.2,-1.2+Math.sin(u.clock*1.1)*.5,1.7,e),H.root.rotation.y=Math.cos(u.clock*.55)*1),Ce.forEach((r,a)=>{if(!r.on)return;if(a>=Math.min(u.count,Sr)){r.shot||(r.play("knockdown",1,!0),r.gone=0),r.gone=(r.gone||0)+e,r.gone>1.4&&(r.show(!1),r.gone=0),r.update(e);return}let[o,l]=US(a),c=Ge(u.px+o,-3.95,3.95),h=mn-u.progress+l;r.at||(r.at=[c,h]);let f=1-Math.exp(-e*(a?7:14)),d=r.at[0];r.at[0]+=(c-d)*f,r.at[1]+=(h-r.at[1])*(1-Math.exp(-e*9)),r.at[1]-=n*e*Math.exp(-e*9)*.88,r.root.position.set(r.at[0],0,r.at[1]),r.root.rotation.y=Gn-Ge((r.at[0]-d)/Math.max(e,.001)*.07,-.5,.5),r.set(u.hold>0?"idle":"run"),r.update(e,n)});let s=0;for(let r of Mr){let a=r.z-u.progress;if(a>18||r.done&&r.t>1.8)continue;r.done&&(r.t+=e);let o=Math.min(r.n,5);for(let l=0;l<o;l++){if(!r.members[l]){let d=xo.find(p=>!p.on);if(!d)break;d.show(!0),d.stop(),d.mode="run",r.members[l]=d}let c=r.members[l],h=Math.floor(l/3),f=Ge(1-a/22,0,1);if(r.done){let d=.26+l*.1;if(!c.ko&&r.t>d){c.ko=!0,c.play("knockdown",1+Se()*.2,!0);let p=c.root.position;Nn(p.x,1.45,p.z+.35,16,5),c.vx=(Se()-.5)*3.2,c.vz=-4.2-Se()*2,Cn(l?.35:.75)}if(c.ko){let p=Math.exp(-r.t*2.6);c.root.position.x=Ge(c.root.position.x+c.vx*p*e,-3.9,3.9),c.root.position.z+=c.vz*p*e*1.6}else c.set("idle");c.update(e)}else{let d=Ge(u.px,-2.4,2.4)*f;c.root.scale.setScalar(Ge((18.4-a)/1.2,.05,1)),c.root.position.set(Ge(d+(l%3-1)*1.35+(h?.5:0),-3.9,3.9),0,mn-r.z+1.1-Math.max(0,a)*.62-h*1.25-1),c.root.rotation.y=0,c.set("run"),c.update(e,5.5)}}if(r.done&&r.t>.95&&!r.said&&(r.said=!0,xt(r.loss?"FACTION \u2212"+r.loss:"RIVALS CLEARED",r.loss?"":"gold"),u.count<=0&&Vu(!1)),r.t>1.75)for(let l of r.members)l&&(l.ko=!1,l.show(!1))}}else if(u.phase==="entrance"){u.entrance+=e;let s=u.entrance;if(Gi.root.visible){let r=Gi.root.position.y;Gi.root.position.y=De+$n(9,0,Hi((s-.1)/1.5)),r>De+.02&&Gi.root.position.y<=De+.02&&(kt("cage"),Gi.shake=1,u.shake=.7)}for(let r of Mr)for(let a of r.members)a?.on&&(a.ko=!1,a.show(!1));if(Ce.forEach((r,a)=>{if(!r.on)return;let o=a<5,[l,c]=u.type==="tag"&&a===1?Ip:o?Nx[a]:jp[(a-5)%7],h=a*.13,f=Hi((s-h)/1.35);r.e0??=r.at?[...r.at]:[0,6];let d=$n(r.e0[0],l,Hi(f*1.3)),p=$n(r.e0[1],c,f),m=Ei+.45,y=0;o&&(y=p<m?De:p<m+.9?De*Hi((m+.9-p)/.9):0);let g=o?Math.max(0,1-Math.abs(p-Ei)/1)*.95:0;r.root.position.set(d,y+g*(1-(1-Math.abs(p-Ei))*0),p),r.root.rotation.y=Gn,r.set(f<.97?"run":"idle"),r.update(e,f<.97?6:0)}),u.type!=="royal"&&(H.mode="bossIdle",Ci(0,-1.7,2.5,e),H.root.rotation.y*=.9,s>.5&&!u.roared&&(u.roared=!0,H.play("roar",.95))),s>2.5){u.phase="ring",document.body.dataset.phase="ring",u.ringTime=0,u.nextSlam=2.8,u.grab=2.5,u.wound=!1,bn.quiet(1.2),u.jabAt=0,u.nextJab=1.5,u.ringX=u.ringTarget=0,u.ringStart=u.count,u.ringMax=u.factionHP=u.type==="cage"?150:u.type==="tag"?105:100+u.count*5,u.type==="tag"&&(u.benchHP=u.ringMax),u.type==="royal"&&(u.royal=!0,u.queue=u.rivals=8+Math.floor(u.challenge/3)),xt("FIGHT!","gold"),kt("bell"),u.roared=!1;for(let r of Ce)r.e0=null}}else u.phase==="ring"&&!u.finT&&dw(e);u.phase==="ring"&&vw(e),u.finT?_w(e):u.phase==="finish"&&Sw(e),u.finT||H.update(e,H.spd)}function Xu(i){Ce.forEach((e,t)=>{if(!e.on)return;let n=t<5;if(t>=Math.min(u.count,Sr)){e.out||(e.out=!0,e.atk=null,e.play("knockdown",1,!0),u.type==="royal"&&n&&(e.toss=Ox(e))),e.toss&&$p(e,i),e.update(i);return}e.out=!1;let s=e.root.position,[r,a]=n?Nx[t]:jp[(t-5)%7],o=n?Ge(u.ringX*(t?.8:1)+r*(1-Math.abs(u.ringX)*.1),-3,3):r,l=a;if(u.type==="tag"&&t===1){let g=1-Math.exp(-i*5);s.x+=(Ip[0]-s.x)*g,s.z+=(Ip[1]-s.z)*g,s.y=De,e.root.rotation.y=Gn,e.set(u.benchHP>0?"apron":"stagger"),e.update(i);return}if(u.pin&&n&&t===0)return;let c=u.royal&&n?ju(t):null;if(c){let g=c.a.root.position,x=t%2?1:-1;o=t?Ge(g.x+x*(t>2?1:.4),-3,3):u.ringX,l=Ge(g.z+1.05,t?.15:.6,2.5)}else t===0&&H.root.position.z>1&&!H.ghost&&u.bossDown>0&&(l=.45);if(n&&u.finT&&!Yl().quick){s.set(...[[-4.9,0,5.3],[4.9,0,5.3],[-5.4,0,3.6],[5.4,0,3.6]][t-1]),s.y=$t,e.stop(),e.down=0,e.root.rotation.y=Math.atan2(-s.x,-s.z),e.set("victory"),e.update(i),e.away=!0;return}if(e.away&&(e.away=!1,s.set(r*1.5,De,2.8)),e.down>0){e.down-=i,e.down<=1.05&&!e.up&&(e.up=!0,e.play("getup")),e.down<=0&&(e.up=!1),e.update(i);return}if(e.atk){let g=e.atk,x=g.foe?g.foe.a:H,v=x.root.position;g.t+=i;let A=v.x-g.from.x,_=v.z-g.from.z,R=Math.hypot(A,_)||1,T=ow[g.mv]+.15,b=v.x-A/R*T,w=v.z-_/R*T,z=g.t<g.ht?Hi(g.t/g.ht):1-Hi((g.t-g.ht-.1)/(g.dur-g.ht-.1));if(s.x=$n(g.from.x,b,z),s.z=$n(g.from.z,w,z),e.root.rotation.y=Math.atan2(A,_),!g.hit&&g.t>=g.ht){g.hit=!0;let C=(g.player?Bp()*VS:(1.6+u.count*.3)*u.mult*(1+de.power*.08)*WS)*g.k;u.meter=Ge(u.meter+(g.player?5:1.5),0,100),g.foe?bw(g.foe,C,g,A/R,_/R):u.bossDown>0||u.wind>0||H.ghost||((u.warning<=0&&u.slam<=0&&!H.shot||H.shot===Mt.hit||H.shot===Mt.hitGut)&&H.play(g.mv==="jab"||g.mv==="dropkick"?"hitGut":"hit"),v.x+=A/R*.12,v.z=Math.max(-2.7,v.z+_/R*.16),lw(C,v.x-A/R*.35,De+(g.mv==="dropkick"?1.35:1.8),v.z-_/R*.35,g.player)),Cn(g.player?.38:.16)}g.t>=g.dur&&(e.atk=null),e.update(i);return}let h=1-Math.exp(-i*(t?6:10)),f=(o-s.x)*h,d=(l-s.z)*h;s.x+=f,s.z+=d,s.y=n?De:Math.abs(s.x)<4.1&&s.z>5?0:$t;let p=Math.hypot(f,d)/Math.max(i,.001),m=(c?c.a:H).root.position,y=Math.atan2(m.x-s.x,m.z-s.z);e.root.rotation.y+=Qs(y-e.root.rotation.y)*Math.min(1,i*14),e.set(n?p>.7?"walk":"idle":On.value>.8||t%2?"victory":"idle"),e.guard=1,e.update(i,p)})}function Ap(i,e,t=1.9){for(let[n,s]of Ce.entries())s.on&&n<(u.type==="tag"?1:3)&&n<u.count&&Math.abs(s.root.position.x-i)<e&&(s.atk=null,s.play("knockdown",1,!0),s.down=t,s.up=!1)}var Fx={slam:{w:1.05,d:18,say:"DODGE!"},chair:{w:1.35,d:21,say:"CHAIR!"},quake:{w:1.35,d:17,say:"RING SHAKER!"},vanish:{w:1.95,d:20,say:"VANISHED!"}},cw={jack:"chair",titan:"quake",phantom:"vanish"};function hw(){let i=u.atkN++%2===1&&cw[H.kind]||"slam",e=Fx[i],t=u.winded?.86:1;u.warnKind=i,u.warning=u.warnMax=(e.w-u.challenge*.03)*t,u.spent=u.jumped=u.wound=!1,u.mark=i!=="vanish",u.warningX=i==="chair"?u.ringX<0?-1.4:1.4:i==="quake"?0:u.ringX,xt(e.say,"red"),kt("warn")}function zu(i,e){Nn(i,De+1.1,e,90,3.2,[1,.35,2.2],.16,.8,-1),Nn(i,De+.5,e,50,2.4,[.35,.12,.8],.22,1,-.6)}function uw(i,e){let t=H.root.position,n=u.warnKind,s=u.warning,r=u.warnMax-s,a=!u.wound;if(u.wound=!0,n==="slam")a&&H.play("windup",1,!0),s<.3?Ci(u.warningX*.9,.45,11,i):Ci(t.x,-2.2,1.5,i),e();else if(n==="chair"){a&&H.play("chairWind",.95/u.warnMax,!0),r>.18&&Jp(H);let o=Math.sign(u.warningX);s<.36?Ci(o*.95,.3,9,i):Ci(o*.3,-1.5,2.2,i),H.root.rotation.y+=Qs(Math.atan2(o*1,2.4)-H.root.rotation.y)*Math.min(1,i*8)}else if(n==="quake"){a&&H.play("quakeUp",1.05/u.warnMax,!0),r<.5&&Ci(0,-.35,3.2,i),H.root.rotation.y*=.9;let o=u.warnMax*.27;t.y=De+(s<o?4*.95*(1-s/o)*(s/o):0)}else{a&&(H.play("fold",1.1,!0),u.dark=0);let o=r>.45&&s>.7;r>.3&&s>.7&&(u.dark=Math.min(.75,u.dark+i*5)),o&&!H.ghost&&(H.ghost=!0,zu(t.x,t.z),kt("vanish"),St("c_ooh",{gain:.4})),!o&&H.ghost&&(H.ghost=!1,u.mark=!0,u.warningX=Ge(u.ringX,-2.6,2.6),t.set(u.warningX,De,3),H.root.rotation.y=Gn,zu(t.x,t.z),kt("appear"),xt("BEHIND YOU!","red"),H.play("windup",1.25,!0)),!H.ghost&&s<.25&&Ci(u.warningX,2.55,6,i)}}function fw(){let i=u.warnKind,e=u.warningX,t=Wu(i)&&!(i==="quake"&&u.jumped),n=H.root.position;if(u.wound=!1,u.slam=.8,u.mark=!1,n.y=De,i==="slam"||i==="vanish")H.play("slam"),ra(e,De,1.75,[3,.8,.4]),Nn(e,De+.1,1.75,40,7,[2.6,1.3,.8]),Ot.dent.value.set(e,1.75,.2,.16),Ot.ropes.value=1,Cn(1);else if(i==="chair")H.play("chairSwing"),kt("whoosh"),t?(kt("chair"),Cn(1)):Cn(.3),Nn(Math.sign(e)*1.2,De+1.4,1.3,t?50:10,6,[2.4,2.4,2.8]);else{H.play("quakeLand"),ra(n.x,De,n.z,[3,1.3,.4]);for(let s=0;s<8;s++){let r=s*.785;Nn(n.x+Math.cos(r)*1.5,De+.1,n.z+Math.sin(r)*1.5,10,5,[2.2,1.4,.8])}Ot.dent.value.set(n.x,n.z,.34,.42),Ot.ropes.value=2.2,Cn(1.5)}t?(xt({slam:"BOSS SLAM!",chair:"CHAIR SHOT!",quake:"RING SHAKER!",vanish:"BLINDSIDED!"}[i]),i==="quake"?Ap(0,2.3):i==="chair"?Ap(e,1.9):Ap(e,1.7),St("c_ooh",{gain:.6}),Kp(Fx[i].d+u.challenge*1.4)):(u.meter=Ge(u.meter+(u.jumped?24:18),0,100),xt(u.jumped?"JUMPED IT!":"DODGED!","cyan")),u.nextSlam=u.ringTime+(2.9-u.challenge*.09)*(u.winded?.75:1)}function dw(i){let e=H.root.position;u.ringTime+=i,On.value+=((u.warning>0?.75:.45)-On.value)*i*2,u.ringX+=(Ge(u.ringTarget,-2.7,2.7)-u.ringX)*Math.min(1,i*8);let t=()=>{let s=Math.atan2(u.ringX-e.x,1.75-e.z);H.root.rotation.y+=Qs(s-H.root.rotation.y)*Math.min(1,i*7)};if(H.spd=0,u.type==="tag"&&(u.benchHP=u.benchHP>0?Math.min(u.ringMax,u.benchHP+i*2.4):0,u.bench2HP>0&&(u.bench2HP=Math.min(u.bench2Max*.85,u.bench2HP+i*u.bench2Max*.007))),u.pin)return iw(i);if(u.royal)return yw(i);let n=e.z>1;if(u.bossDown>0)u.bossDown-=i,n&&!u.groggy&&(e.z+=(1.75-e.z)*Math.min(1,i*6)),u.groggy&&(H.set("stagger"),Ci(e.x*.98,-.4,1,i),t()),u.bossDown<=0&&tw();else if(u.wind>0){let s=i/1.7;u.wind-=i,H.root.rotation.y*=.94,u.bossHP=Math.min(u.bossMax,u.bossHP+u.bossMax*.24*s),Se()<.6&&Nn(e.x+(Se()-.5)*.8,De+Se()*1.8,e.z,3,2.4,[3,1.7,.3],.07,.6,-3),u.wind<=0&&(u.nextSlam=u.ringTime+.9)}else if(H.kind==="king"&&u.type==="career"&&!u.winded&&u.stun<=0&&u.warning<=0&&u.slam<=0&&u.bossHP<=u.bossMax*.32){u.winded=!0,u.wind=1.75,H.play("roar",.9),xt("SECOND WIND!","gold"),St("wind",{delay:.2}),St("c_boo",{gain:.4,delay:.8}),kt("pyro"),ra(e.x,De,e.z,[3,2,.5]),u.shake=.8;for(let s of Ce)s.on&&s.atk&&(s.atk=null)}else if(u.stun>0)H.mode="stagger",H.shot!==Mt.getup&&Ci(Ge(e.x,-2.6,2.6),Math.min(e.z,.2),1.6,i),t();else if(u.warning>0)u.warning-=i,u.warning<=0?fw():uw(i,t);else if(u.slam>0)H.mode="bossIdle",li.visible&&!u.chairFly&&(H.shot===Mt.chairSwing&&Jp(H),u.slam<.35&&Ku()),e.z>1&&u.slam<.12&&(zu(e.x,e.z),e.set(Ge(e.x*.4,-1.5,1.5),De,-1.1),zu(e.x,e.z),kt("vanish"),H.stop());else if(u.tagging>0){if(u.tagging-=i,Ci(.6,-1.2,5.5,i),H.root.rotation.y*=.9,H.mode="walk",u.boss2){let s=u.boss2.root.position,r=1-Math.exp(-i*6);s.x+=(2.7-s.x)*r,s.z+=(-3.86-s.z)*r,s.y=De,u.boss2.root.rotation.y*=.8}}else e.z>1&&(e.z-=i*3),Ci(Ge(u.ringX+Math.sin(u.ringTime*1.3)*.9,-2.6,2.6),-.55+Math.sin(u.ringTime*.9)*.45,(1.45+u.challenge*.07)*(u.winded?1.25:1),i),t(),H.mode=H.spd>.5?"walk":"bossIdle",H.guard=.9,u.boss2&&u.bench2HP>0&&!H.shot&&(u.ringTime>u.nextTag||!u.tagged&&u.bossHP<u.bossMax*.5)?rw():u.ringTime>=u.nextSlam&&!H.shot?hw():u.ringTime>=u.nextJab&&!H.shot&&Math.abs(u.ringX-e.x)<2.4&&(u.nextJab=u.ringTime+(2.2-u.challenge*.05)*(u.winded?.75:1),H.play("bossPunch",1.05),u.jabAt=.33);if(u.boss2&&!(u.tagging>0)){let s=u.boss2.root.position,r=1-Math.exp(-i*6);s.x+=(2.7-s.x)*r,s.z+=(-3.86-s.z)*r,s.y=De}if(u.jabAt>0&&(u.jabAt-=i,e.z=Math.min(.7,e.z+i*3.2),u.jabAt<=0)){let s=Ce[!na()&&u.count>1&&Se()>.5?1+(Se()>.5&&u.count>2?1:0):0];s.on&&!s.atk&&s.down<=0&&(s.play("hit"),Nn(s.root.position.x,De+1.7,s.root.position.z-.3,10,4)),Kp((2.2+u.challenge*.3)*(na()?1.5:1)),Cn(.35)}if(u.phase==="ring"){if(!na()&&u.stun<=0&&u.warning<=0&&u.slam<=0&&u.bossDown<=0&&!(u.wind>0)&&Math.floor(u.ringTime/.8)>Math.floor((u.ringTime-i)/.8)){u.auto=(u.auto||0)+1;let s=Math.min(u.count,5);if(s>1){let r=Ce[1+u.auto%(Math.min(s,5)-1)];Hl(r,["cross","dropkick","clothesline","jab","uppercut"][u.auto%5],!1)}}Xu(i)}}var Ux=new ln,dx=new Xn;function Jp(i){let e=i.root,t=i.rig.B.hand_r,n=i.rig.B.hand_l;li.visible=!0,u.chairFly=null;let s=Dn().copy(n.p).sub(t.p);li.quaternion.setFromUnitVectors(Dn(0,1,0),Dn().copy(t.p).sub(i.rig.B.lowerarm_r.p).normalize().add(Dn(0,.35,.25)).normalize()).premultiply(Ux.setFromAxisAngle(Dn(0,1,0),e.rotation.y)),li.position.copy(t.p).applyAxisAngle(Dn(0,1,0),e.rotation.y).add(e.position)}function pw(i,e){li.visible=!0,u.chairFly={v:Dn(i*3.4+1.2,4.6,e*3.4),w:Dn(9,4,6),t:0}}function Ku(){li?.visible&&!u.chairFly&&(u.chairFly={v:Dn(0,.6,-.6),w:Dn(4,1,2),t:0})}function mw(i){let e=u.chairFly;if(!e||!li.visible)return;e.t+=i;let t=li.position,n=Math.abs(t.x)<4&&Math.abs(t.z)<4?De:$t;t.y>n+.05||e.v.y>0?(e.v.y-=9.8*i,t.addScaledVector(e.v,i),li.quaternion.multiply(Ux.setFromEuler(dx.set(e.w.x*i,e.w.y*i,e.w.z*i)))):(e.down||(e.down=!0,e.t>.25&&kt("chair"),li.quaternion.setFromEuler(dx.set(-Gn/2,0,e.w.z))),t.y=n+.05),e.t>1.8&&(li.visible=!1,u.chairFly=null)}var Zp=()=>u.foes.filter(i=>i.st==="fight"||i.st==="groggy");function ju(i){let e=Zp();if(!e.length)return null;if(i)return e[(i-1)%e.length];let t=u.ringX;return e.reduce((n,s)=>Math.abs(s.a.root.position.x-t)-(s.st==="groggy"?.6:0)<Math.abs(n.a.root.position.x-t)-(n.st==="groggy"?.6:0)?s:n)}function zx(){let i=Ce[0].root.position;return u.foes.filter(e=>e.st==="groggy"&&Math.hypot(e.a.root.position.x-i.x,e.a.root.position.z-i.z)<2.3).sort((e,t)=>e.a.root.position.distanceTo(i)-t.a.root.position.distanceTo(i))[0]}function gw(){let i=xo.find(n=>!n.on);if(!i)return;i.show(!0),i.stop(),i.ko=!1,i.toss=null,i.root.scale.setScalar(1);let e=u.sent++%2?1:-1,t=78+u.challenge*11;i.root.position.set(e*(1.2+Se()),$t,-5.4),i.root.rotation.y=0,u.foes.push({a:i,s:e,hp:t,max:t,st:"in",t:0,cd:.9+Se()*1.4,off:(Se()-.5)*1.2}),u.queue--}var Ox=(i,e)=>({t:0,x:i.root.position.x,z:i.root.position.z,s:e||Math.sign(i.root.position.x)||1});function $p(i,e){let t=i.toss,n=i.root.position;t.t+=e;let s=Math.min(1,t.t/.85);n.x=$n(t.x,t.s*(4.95+Math.abs(t.z)*.1),s),n.z=$n(t.z,Ge(t.z,-2.4,2),s),n.y=$n(De,$t,s*s)+4*1.35*s*(1-s),i.root.rotation.y+=e*(s<1?7*t.s:0),s>=1&&!t.hit&&(t.hit=!0,Cn(.5),Nn(n.x,$t+.1,n.z,14,4)),t.t>2.2&&i.show(!1)}function Qp(i,e){if(i.st="out",i.t=0,i.a.play("knockdown",1.1,!0),i.a.toss=Ox(i.a),u.outs++,u.defeated++,Ot.ropes.value=1.4,kt("whoosh"),Cn(.6),e){e.atk=null,e.play("clothesline",1.3);let n=e.root.position,s=i.a.root.position;e.root.rotation.y=Math.atan2(s.x-n.x,s.z-n.z)}u.meter=Ge(u.meter+(e===Ce[0]?14:5),0,100);let t=u.queue+u.foes.filter(n=>n.st!=="out").length;xt(t?"ELIMINATED! "+t+" LEFT":"RING CLEARED!","gold"),(e===Ce[0]||!t)&&St("out"),St("c_ooh",{gain:.35})}function xw(){let i=Ce[0].root.position,e=Zp().sort((t,n)=>t.a.root.position.distanceTo(i)-n.a.root.position.distanceTo(i)).slice(0,3);return e.length?(u.meter=0,Ce[0].atk=null,Ce[0].play("clothesline",1),e.forEach(t=>Qp(t,null)),xt("CLEAR THE RING!","red"),Cn(1.4),u.flash=.12,u.slowT=.4,ra(i.x,De,i.z),St("c_awesome",{gain:.6}),!0):!1}function bw(i,e,t,n,s){if(i.st!=="fight"&&i.st!=="groggy")return;let r=i.a.root.position;i.hp-=e,Nn(r.x-n*.3,De+1.6,r.z-s*.3,t.player?18:8,5),r.x=Ge(r.x+n*.14,-3,3),r.z=Ge(r.z+s*.14,-3,2.4),i.st==="fight"&&(i.a.play(t.mv==="jab"?"hitGut":"hit"),i.cd=Math.max(i.cd,.45),i.hp<=0&&(i.st="groggy",i.t=0,i.a.stop(),i.a.set("stagger")))}function yw(i){H.set("apron"),H.root.position.set(0,De,-3.86),H.root.rotation.y=0,H.spd=0,On.value=Math.max(On.value,.6),u.queue>0&&u.foes.filter(t=>t.st!=="out").length<4&&u.ringTime>(u.foeAt||0)&&(u.foeAt=u.ringTime+.7,gw());for(let t of u.foes){let n=t.a,s=n.root.position;t.t+=i;let r=0;if(t.st==="in"){let a=Math.min(1,t.t/1);s.z=$n(-5.4,-2.3,a),s.y=$n($t,De,Hi(a*2))+Math.sin(Gn*Ge((a-.25)/.6,0,1))*.95,n.set("run"),r=4,a>=1&&(s.y=De,t.st="fight")}else if(t.st==="fight"){let a=Math.min(u.count,5),o=Ce[0],l=1e9;for(let p=0;p<a;p++){let m=Ce[p];if(!m.on||m.out)continue;let y=m.root.position.distanceTo(s)+(p?.5:0);y<l&&(l=y,o=m)}let c=o.root.position,h=c.x+t.off-s.x,f=c.z-1-s.z,d=Math.hypot(h,f);if(!n.shot&&d>.15){let p=Math.min(d,1.7*i);s.x+=h/d*p,s.z+=f/d*p,r=1.7}for(let p of u.foes)if(p!==t&&(p.st==="fight"||p.st==="groggy")){let m=p.a.root.position,y=s.x-m.x,g=s.z-m.z,x=Math.hypot(y,g)||.01;x<.85&&(s.x+=y/x*i*1.6,s.z+=g/x*i*1)}if(s.x=Ge(s.x,-3,3),s.z=Ge(s.z,-3,2),n.root.rotation.y+=Qs(Math.atan2(c.x-s.x,c.z-s.z)-n.root.rotation.y)*Math.min(1,i*9),t.cd-=i,t.hitAt>0){if(t.hitAt-=i,t.hitAt<=0&&c.distanceTo(s)<1.75&&o.down<=0&&(o.atk||o.play("hit"),Nn(c.x,De+1.6,c.z-.2,8,4),Cn(.2),Kp((o===Ce[0]?2.1:1.4)+u.challenge*.2),u.phase!=="ring"))return}else t.cd<=0&&c.distanceTo(s)<1.6&&!n.shot&&(t.cd=1.7+Se()*1.5,t.hitAt=.26,n.play(["cross","clothesline","uppercut"][Math.floor(Se()*3)],1));n.guard=.8,n.set(r?"walk":"idle")}else t.st==="groggy"?(n.set("stagger"),t.t>4.2&&(t.st="fight",t.hp=t.max*.4)):$p(n,i);n.update(i,r)}for(let t of u.foes)t.st==="out"&&!t.a.on&&(t.gone=!0);u.foes=u.foes.filter(t=>!t.gone);let e=Math.min(u.count,5);for(let t=1;t<e;t++){let n=Ce[t],s=ju(t);if(!s||!n.on||n.down>0||(n.cd=(n.cd??Se())-i,n.cd>0||n.atk||n.shot))continue;let r=n.root.position.distanceTo(s.a.root.position)<1.6;s.st==="groggy"?s.t>2&&r&&(Qp(s,n),n.cd=1.4):r&&(Hl(n,["cross","clothesline","jab","uppercut"][Math.floor(Se()*4)],!1,s),n.cd=1.3+Se()*.8)}u.queue<=0&&!u.foes.some(t=>t.st!=="out")&&(u.royal=!1,H.play("hop",1),u.tagging=.8,u.grab=3,u.nextSlam=u.ringTime+1.8,u.nextJab=u.ringTime+1.2,xt(u.foe.name.toUpperCase()+" ENTERS!","red"),St(H.kind,{delay:.3}),St("c_boo",{gain:.5,delay:.6}),kt("bell")),Xu(i)}function vw(i){if(!u.royal)for(let e of u.foes)e.a.on&&(e.a.toss&&$p(e.a,i),e.a.update(i));if(!(u.finT&&!u.move)&&(u.chant-=i,u.chant<=0)){u.chant=8+Se()*5;let e=u.factionHP<u.ringMax*.4;St("c_"+hn().kind,{gain:e?.6:.42}),Se()<.35&&St("c_"+hn().kind,{gain:.4,delay:2})}}var oi={x:0,z:.75,side:1,wall:Ei},em=()=>Xg[hn().kind],Yl=()=>u.move||em();function _w(i){let e=Ce[0],t=Yl(),n=t.quick,s=u.finT;u.finT+=i;let r=u.finT;if(Kg(t,e.rig,H.rig,r,ta,oi,De),n&&r<.24){let o=Hi(r/.24),l=u.from;e.root.position.lerpVectors(l.a,Dn().copy(e.root.position),o),H.root.position.lerpVectors(l.b,Dn().copy(H.root.position),o),e.root.rotation.y=Gn+Qs(l.ya-Gn)*(1-o),H.root.rotation.y=Qs(l.yb)*(1-o)}for(let[o,l,c]of t.marks)if(s<o&&r>=o){let h=H.root.position;Cn(l),Nn(h.x,De+c,h.z+.3,22,5)}e.cur.set(ta);let a=H.root.position;if(Mw(i),!u.finHit&&r>=t.hit){if(u.finHit=!0,n)return QS(t,a);Cn(1.6),u.flash=.14,St("c_ooh",{gain:.7}),St("c_awesome",{gain:.6,delay:1.4}),ra(a.x,De,a.z,[3.2,2.2,1.2]),Nn(a.x,De+.15,a.z,120,9,[3,2,1.1],.06,.8),Ot.dent.value.set(a.x,a.z,.3,.3),Ot.ropes.value=1.6,u.bossHP=Math.max(0,u.bossHP-u.bossMax*.16-20),xt(hn().fin+"!","gold")}if(n&&r>=t.dur)return ew(t,e);r>=t.dur&&(u.finT=0,document.body.classList.remove("cine"),t.att(t.dur,e.cur),e.fade=1,e.blend(),e.mode="idle",e.shot=null,H.root.position.y=De,H.root.position.z=Ge(a.z,-2.6,2.6),t.vic(t.dur,H.cur,{}),H.cur[1]=.115,H.root.position.x=Ge(a.x,-2.6,2.6),H.from.set(H.cur),H.play("down",1,!0),u.nextSlam=u.ringTime+4,u.nextJab=u.ringTime+3.4,Wp(1.7))}function Mw(i){let e=Ce[0],t=e.on;e.on=!1;let n=H.root.position;Xu(i),e.on=t}function Sw(i){u.finishTime+=i;let e=u.finishTime,t=Ce[0],n=H.root.position;u.won?(H.shot===Mt.knockdown&&H.shotT>1.1&&H.play("down",1,!0),Ce.forEach((s,r)=>{if(!s.on)return;let a=s.root.position;if(r===0)if(e<3.1)s.update(i);else{if(!u.crowned){u.crowned=!0,H.show(!1),u.boss2?.show(!1),bn.theme(hn().kind,.6);{let h=.1;Zs()?St(u.repeat?"still":"new",{delay:h}):(h+=St("winner",{delay:h}),St(hn().kind,{delay:h})),St("c_yeah",{gain:.8})}let c=Zs();ws.visible=c,xt(c?u.repeat?"STILL CHAMPION!":"NEW WORLD CHAMPION!":"YOU WIN!","gold"),kt("win"),kt("bell"),wx("win",c?"CHAMPION":"WINNER",hn().name.toUpperCase()),s.root.position.set(0,De,.25),s.root.rotation.y=0,s.mode=c?"title":"victory",s.shot=null,s.fade=1,u.flash=.18}s.root.rotation.y=Math.sin(e*.4)*.2,s.update(i);let o=s.rig.B.hand_l.p,l=s.rig.B.hand_r.p;ws.position.copy(o).add(l).multiplyScalar(.5).applyAxisAngle(Dn(0,1,0),s.root.rotation.y).add(a),ws.rotation.set(-.1,s.root.rotation.y,0)}else{let o=r<5,l=e>=3.1,c=o?(l?[[-1.15,-.5],[1.15,-.5],[-2.1,-.9],[2.1,-.9]]:[[-4.9,5.3],[4.9,5.3],[-5.4,3.6],[5.4,3.6]])[r-1]:jp[(r-5)%7];a.set(c[0],o&&l?De:Math.abs(c[0])<4.1&&c[1]>5?0:$t,c[1]),s.away=!1,s.root.rotation.y=l&&o?0:Math.atan2(-a.x,-a.z),s.set(r%2?"victory":r%3?"flex":"victory"),s.down=0,s.shot===Mt.knockdown&&s.stop(),s.update(i)}}),e>3.2&&zS(),e>(Zs()?6.6:5.6)&&Lp()):(Ce.forEach(s=>s.on&&s.update(i)),H.set("victory"),Ci(0,0,1,i),H.root.rotation.y*=.95,e>2.8&&Lp())}function Lp(){if(u.settled)return;u.settled=!0;let i=u.won,e=Zs(),t=u.foe,n=po(),s=aa().foe2,r=n&&u.type==="tag"?"the champions\u2019 team":t.name;ae("rtitle").className=i?"m g":"m r",ae("rtitle").textContent=i?e?u.repeat?"STILL CHAMPION":"NEW CHAMPION":"MATCH WON":"DEFEATED",ae("rsub").textContent=n?i?{tag:wr[de.leader].name+" and partner win the tag team match",cage:hn().name+" beats "+t.name+" inside the steel",royal:hn().name+" is the last one standing"}[u.type]:{tag:"The boss team wins. Try tagging out sooner.",cage:t.name+" wins inside the steel.",royal:"Your faction was thrown out."}[u.type]:i?e?hn().name+" holds the World Championship":de.wins===xi?"Title match unlocked: The Iron King is next":hn().name+" beats "+t.name+" \u2022 "+de.wins+" / "+_r+" wins":e?"The Iron King keeps the title. Rematch any time.":t.name+" wins. Rematch the same opponent.",ae("rstats").innerHTML=[u.type==="royal"?["Thrown out",u.outs]:n?["Match won",de[u.type]]:["Rivals beaten",u.defeated],["Faction",u.count],["Power",u.mult.toFixed(1)+"\xD7"],["Credits","+"+u.earned]].map(([a,o])=>`<div><b>${o}</b><span>${a}</span></div>`).join(""),ae("again").textContent=n?i?"PLAY AGAIN":"REMATCH":i?e?"DEFEND TITLE":de.wins===xi?"CHAMPIONSHIP":"NEXT MATCH":"REMATCH",ae("result").classList.toggle("lost",!(i&&e)),ae("result").hidden=!1,kt(i?"win":"bell"),i&&Gu().catch(tm)}var tm=i=>{console.error(i),xt("LOADING FAILED")},et=Dn(),tt=Dn(),es=Dn(),br=Dn(),er=!0;function yr(i,e=1){let t=u.shake*u.shake*.1*e,n=u.clock*47;i.position.x+=Math.sin(n*1.3)*t,i.position.y+=Math.sin(n*1.7+1)*t,i.rotateZ(Math.sin(n*1.1)*t*.12)}var Rn=(i,e,t,n,s)=>{i.fov=n,i.aspect=s,i.position.copy(e),i.lookAt(t),i.updateProjectionMatrix()};function px(i,e){let t=Math.min(u.count,Sr)>6?3:Math.min(u.count,Sr)>3?2:1,n=(e<1?5.3:4.5)+t*1,s=mn-u.progress;et.set(u.px*.45,(e<1?3.05:2.75)+t*.22,s+n),tt.set(u.px*.3,e<1?1.15:1.35,s-7),er&&(es.copy(et),br.copy(tt));let r=.16;es.x+=(et.x-es.x)*r,es.y+=(et.y-es.y)*.05,es.z+=(et.z-es.z)*(Math.abs(et.z-es.z)>6?1:.5),br.x+=(tt.x-br.x)*r,br.y=tt.y,br.z=tt.z-0,Rn(i,es,br,e<1?58:47,e),yr(i,.7)}function Dp(i,e){let t=e<1,n=H.root.position;if(u.phase==="ramp"){let o=u.clock*.12;et.set(Math.sin(o)*2.2,2.75,6.2),tt.set(n.x*.55,1.55,n.z),Rn(i,et,tt,t?52:40,e);return}if(u.phase==="entrance"){let o=Hi(u.entrance/2.3);et.set($n(2.5,0,o),$n(1.6,t?4.5:3.1,o),$n(8.6,t?10.3:8,o)),tt.set(0,$n(1.7,1.45,o),$n(-1.5,-.1,o)),Rn(i,et,tt,t?52:42,e);return}if(u.pin){let o=H.root.rotation.y,l=Math.cos(o),c=Math.sin(o),h=.2*l-.5*c,f=-.2*c-.5*l;et.set(Ge(n.x+(n.x>0?-2.3:2.3),-3,3),1.65,Math.min(3.1,n.z+3)),tt.set(n.x+h,.85,n.z+f),Rn(i,et,tt,t?60:48,e),yr(i);return}if(u.finT&&!Yl().quick){let o=em().cam(u.finT,{a:Ce[0].root.position,p:et,l:tt,O:oi},t);Rn(i,et,tt,o,e),yr(i,1.3);return}if(u.phase==="finish"){let o=u.finishTime;if(!u.won)et.set(Math.sin(o*.2)*1.2,1.5,n.z+3.4),tt.set(n.x,1.75,n.z),Rn(i,et,tt,t?64:56,e);else if(o>3.1){let l=o-3.1;et.set(Math.sin(l*.3)*1.5,1.15+l*.03,3.15),tt.set(0,1.9,.2),Rn(i,et,tt,t?64:52,e)}else et.set(Ge(n.x+2.3,-3,3),1.75,Math.min(3.1,n.z+3.3)),tt.set(n.x+.2,.85,n.z-.5),Rn(i,et,tt,t?62:50,e);yr(i);return}if(u.move?.over&&u.finT>1){et.set(-oi.side*1.2,2.2,6.4),tt.set(n.x*.8,Math.max(.6,n.y+.8),n.z),Rn(i,et,tt,t?58:46,e),yr(i);return}let s=(u.ringX+(u.royal?0:n.x))*.28;et.set(s,(t?4:3.5)+(u.royal?.5:0),(t?8.6:7.2)+(u.royal?.6:0)),tt.set(s*1.1,t?1.15:1.25,-.2),er&&(i.userData.p=et.clone());let r=i.userData.p??=et.clone();r.lerp(et,.12);let a=u.camK||0;if(a>.01){let o=Ce[0].root.position,l=(o.x+n.x)/2,c=(o.z+n.z)/2,h=u.side||1;es.set(Ge(l+h*3.1,-3.3,3.3),1.75,Math.min(3.25,c+3.3)),br.set(l,1.12,c),et.lerpVectors(r,es,a),tt.lerp(br,a)}else et.copy(r);Rn(i,et,tt,$n(t?50:43,t?62:46,a),e),yr(i,.8)}function ww(i,e){let t=H.root.position;if(u.phase==="entrance")return Dp(i,e);if(u.finT&&!Yl().quick){let[r,a]=em().wide;return et.set(-2.6,3,6.6),tt.set(0,r,-.1),Rn(i,et,tt,a,e)}if(u.pin)return et.set(t.x-3.4,3,t.z+3.2),tt.set(t.x,.7,t.z),Rn(i,et,tt,44,e);if(u.phase==="finish"&&u.won&&u.finishTime>3.1)return et.set(-2.4,3.3,7.4),tt.set(0,2,.5),Rn(i,et,tt,40,e);let n=(u.ringX+t.x)/2,s=Math.sin(u.clock*.21);et.set(n*.4-5.6,3.05,.2+s*1.7),tt.set(n,1.35,.35),Rn(i,et,tt,37,e),yr(i,.6)}function Tw(i,e){let t=u.clock*.25;et.set(Math.sin(t)*.55,1.45,3.35),tt.set(0,e<1?1.42:1.5,-1.5),Rn(i,et,tt,e<1?50:40,e)}function mx(i,e){let t=u.walk,n=t.cast[0].root.position,s=t.t,r=e<1,a=t.cast.length>1?.9:0,o=t.cast.length===2?0:n.x;if(s<1.35){let l=s/1.35;et.set(1-l*.6,1.6+l*.3,js-(r?17:11)+l*1.6),tt.set(0,r?3.6:3.3,js),Rn(i,et,tt,r?64:52,e)}else if(s<3.35)et.set(o+1.1,1.3,n.z-3.5-a),tt.set(o,r?.98:1,n.z),Rn(i,et,tt,r?50:46,e);else{let l=(s-3.35)/2.2;et.set(o-1.5+l*.7,.75,n.z-3.3-a),tt.set(o,r?1.15:1.1,n.z),Rn(i,et,tt,r?58:50,e)}yr(i,.6)}function Aw(i,e){let t=u.walk,n=t.cast[0].root.position.z,s=t.t;et.set(-2.6+s*.2,2.5,n-6.6),tt.set(0,.35,n+.6),Rn(i,et,tt,e<1?60:44,e)}function Ew(i,e,t){if(u.phase==="walkout"){let n=u.walk.cast[0].root.position,s=u.walk.t>.6;Rt.position.set(2.6,8.5,n.z-5.5),Rt.target.position.set(0,.9,n.z),Rt.angle=.42,Rt.intensity=s?430:40,Rt.color.set(16777215).lerp($s.hue,.22),ql.color.copy($s.hue),Xl.color.copy($s.hue),ia.intensity=s?.7:.1,Rt.target.updateMatrixWorld();return}if(i){if(Rt.position.set(2.4,9.2,4.6),Rt.target.position.set(0,.6,0),Rt.angle=.62,Rt.intensity=300,ia.intensity=.55,u.finT){let n=Ce[0].root.position;Rt.target.position.set(n.x*.6,.6+(n.y-De)*.6,Math.min(0,n.z)*.6)}}else Rt.position.set(e*.4+1.6,9.5,t+4),Rt.target.position.set(e*.4,.2,t-3.2),Rt.angle=.72,Rt.intensity=330,ia.intensity=.45;Rt.target.updateMatrixWorld()}function Ys(i,e,t,n,s,r,a){let o=$e.getPixelRatio();Ew(r,r?0:u.px,r?0:mn-u.progress),ia.position.set(i.position.x,5,i.position.z).sub(tt.set(0,0,r?0:u.walk?u.walk.cast[0].root.position.z:mn-u.progress)),ql.position.z=Xl.position.z=u.walk?7:-7,r&&(ia.intensity=.95+(u.finT?Math.max(0,Ce[0].root.position.y-De)*.7:0));{let l=r&&i===ea&&((u.camK||0)>.08||u.pin),c=H.root.position,h=Ce[0].root.position,f=l?Math.min(i.position.distanceTo(c),i.position.distanceTo(h))+.25:0;for(let d=1;d<Ce.length;d++){let p=Ce[d];p.on&&(p.root.visible=!(l&&p.root.position.distanceTo(i.position)<f))}}for(let l of Pi)if(l.on){let c=l.root.position.distanceTo(i.position)*i.fov/46;l.setLod(c<5?0:c<11?1:2)}if(a){let l=vx;l.fov=i.fov,l.aspect=i.aspect,l.near=.1,l.far=120,l.updateProjectionMatrix(),l.position.set(i.position.x,-i.position.y,i.position.z),i.getWorldDirection(tt),l.up.set(0,1,0),l.lookAt(i.position.x+tt.x,-(i.position.y+tt.y),i.position.z+tt.z),l.updateMatrixWorld(),Ot.reflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),$e.shadowMap.autoUpdate=!1,Ot.reflK.value=0;let c=Ct.background;$e.setRenderTarget(Ot.refl),$e.setScissorTest(!1),$e.setClearColor(131848,1),$e.clear(),$e.render(Ct,l),$e.shadowMap.autoUpdate=!0,Ot.reflK.value=1}else Ot.reflK.value=a===!1?0:1;Bn.viewport.set(e*o,t*o,n*o,s*o),Bn.scissor.set(e*o,t*o,n*o,s*o),Bn.scissorTest=!0,$e.setRenderTarget(Bn),Op.material.uniforms.h.value=s*o,$e.render(Ct,i)}function Rw(){let i=new ze,e=0;for(let t of Pi){if(!t.on||t.ghost||e>=48)continue;let n=t.root.position,s=t.rig.B.pelvis.p,r=Math.cos(t.root.rotation.y),a=Math.sin(t.root.rotation.y),o=Math.abs(n.z)<Ei+.5&&Math.abs(n.x)<Ei+.5?De:n.y<-.1||Math.abs(n.x)>4.4?$t:0,l=Math.max(0,n.y+s.y-o-1),c=Ge(1-l*.45,.2,1)*(s.y<.6&&n.y-o<.6?1.35:1);i.makeScale(c,1,c).setPosition(n.x+s.x*r+s.z*a,o+.014,n.z-s.x*a+s.z*r),kl.setMatrixAt(e++,i)}kl.count=e,kl.instanceMatrix.needsUpdate=!0}function kx(){Rw();let i=u.warnKind==="chair"||u.warnKind==="quake",e=u.warning>0&&u.mark,t=e&&u.warning<Gp&&!u.spent&&Wu();if($e.toneMappingExposure=1-.62*u.dark,lo.visible=e&&i,lo.visible){let s=lo.material.uniforms,r=u.warnKind==="chair"?3.95:4.3;lo.scale.set(r,1,u.warnKind==="chair"?3.4:6.4),lo.position.set(u.warnKind==="chair"?Math.sign(u.warningX)*(3.6-r/2):0,De+.02,u.warnKind==="chair"?1.6:.1),s.s.value.set(r,u.warnKind==="chair"?3.4:6.4),s.k.value=Ge(1-u.warning/u.warnMax,0,1),s.c.value.setRGB(...t?[.3,2.2,2.6]:[2.2,.18,.14])}co.material.uniforms.c.value.setRGB(...t?[.3,2.2,2.6]:[2.2,.18,.14]),co.visible=e&&!i,co.position.set(u.warningX,De+.02,1.75),co.material.uniforms.k.value=Ge(1-u.warning/u.warnMax,0,1)*.88;for(let s of Pi)s.root.visible=s.on&&!s.ghost;$s.root.visible=u.phase==="walkout"||u.phase==="ramp"&&u.progress<8,$e.info.reset(),$e.setRenderTarget(Bn),Bn.scissorTest=!1,Bn.viewport.set(0,0,Bn.width,Bn.height),$e.setClearColor(263436,1),$e.clear();let n=u.phase==="ramp";if(u.phase==="menu")Tw(Bi,Qt/Ln),Ys(Bi,0,0,Qt,Ln,!0,!1);else if(u.phase==="walkout")if(ho){let s=Math.floor(Ln/2);mx(Bi,Qt/(Ln-s)),Ys(Bi,0,s,Qt,Ln-s,!1,!oo),Aw(ea,Qt/s),Ys(ea,0,0,Qt,s,!1,!oo)}else mx(Bi,Qt/Ln),Ys(Bi,0,0,Qt,Ln,!1,!oo);else if(ho){let s=Math.floor(Ln/2),r=Ln-s;n?(px(Bi,Qt/r),Ys(Bi,0,s,Qt,r,!1,!oo)):(ww(Bi,Qt/r),Ys(Bi,0,s,Qt,r,!0,!1)),Dp(ea,Qt/s),Ys(ea,0,0,Qt,s,!0,!1)}else n?(px(Bi,Qt/Ln),Ys(Bi,0,0,Qt,Ln,!1,!oo)):(Dp(ea,Qt/Ln),Ys(ea,0,0,Qt,Ln,!0,!1));er=!1,Bn.scissorTest=!1,Bn.viewport.set(0,0,Bn.width,Bn.height),Ru.render($e,null,Bn,0,!1),$e.setRenderTarget(null),$e.setViewport(0,0,Qt,Ln),$e.setScissorTest(!1),Au.material.uniforms.m.value=Bn.texture,Au.material.uniforms.split.value=ho&&u.phase!=="menu"?1:0,Au.material.uniforms.fl.value=u.flash,Au.render($e),Cw()}var Np=i=>{let e=ae(i);e.classList.remove("pulse"),e.offsetWidth,e.classList.add("pulse")},gx="";function Cw(){let i=u.phase==="ring"?Ix():["GRAPPLE",!1,!1],e=u.royal?u.queue+Zp().length+u.foes.filter(o=>o.st==="in").length:0,t=[u.phase,u.count,u.mult,u.progress|0,Math.ceil(u.bossHP),u.meter|0,Math.ceil(u.factionHP),u.finT>0,e,...i,u.type,Math.ceil(u.benchHP),u.tagCool>0,u.pin?u.pin.hold.toFixed(2):"",Math.ceil(u.grab*4),u.wind>0].join();if(t===gx)return;gx=t,ae("squad").querySelector("b").textContent=u.count,ae("power").querySelector("b").textContent=u.mult.toFixed(1)+"\xD7",ae("fill").style.width=u.progress/Fl*100+"%";let n=u.royal?e/u.rivals:u.bossMax?u.bossHP/u.bossMax:1;ae("hp").style.width=n*100+"%",ae("hpg").style.width=n*100+"%",ae("hpn").textContent=u.royal?e+" left":Math.ceil(n*100)+"%";let s=u.royal?"THROW THEM OUT":u.foe.name.toUpperCase();ae("bossname").textContent!==s&&(ae("bossname").textContent=s),ae("fh").style.width=(u.ringMax&&u.phase!=="ramp"?u.factionHP/u.ringMax*100:100)+"%",ae("fin").style.setProperty("--m",u.meter/100),ae("fin").classList.toggle("ready",u.meter>=100),ae("meter").textContent=u.meter>=100?"READY":Math.floor(u.meter)+"%",ae("fin").disabled=u.meter<100||!["ramp","ring"].includes(u.phase)||u.finT>0;let r=ae("act");ae("actn").textContent=i[0],r.classList.toggle("hot",i[2]),r.classList.toggle("dim",!i[1]),r.style.setProperty("--m",u.pin?u.pin.hold:i[2]?1:u.grab>0&&(i[0]==="GRAPPLE"||i[0]==="SHOVE")?1-u.grab/(i[0]==="SHOVE"?2.6:5.2):0),r.dataset.k=i[0].slice(0,4);let a=ae("tag");a.hidden=!(u.type==="tag"&&u.phase==="ring"),a.hidden||(ae("tagn").textContent=u.benchHP>0?Math.ceil(u.benchHP/u.ringMax*100)+"%":"OUT",a.classList.toggle("dim",u.benchHP<=0||u.tagCool>0),a.classList.toggle("hot",u.benchHP>0&&u.factionHP<u.ringMax*.4))}async function Pw(){Kl(),Uu=new ou,Uu.setMeshoptDecoder(Ig);let i=0,e=()=>{ae("loadbar").style.width=++i/(cx.length+3)*100+"%"};await Promise.all(cx.map(async n=>{Du[n]=await Tx(n),e()})),Ot=sx(Ct,Bu),$s=rx(Ct),Gi=ax(Ct),li=ox(Ct),lo=lx(Ct);let t=await new Or().loadAsync(Bl["crowd.webp"]?"data:image/webp;base64,"+Bl["crowd.webp"]:"assets/crowd.webp");t.anisotropy=4,t.generateMipmaps=!0,Ot.crowdMat.uniforms.map.value=t,e(),Pp=new ui({color:5988978,metalness:1,roughness:.32});for(let n=0;n<Sr;n++){let s=new uo(["vex","volt","gold"][n<3?n:1+n%2]);n>2&&s.variant(FS[n-3]),(n<3?Nu:Rp).push(s)}Ce=[...Nu,...Rp],H=Jn=new uo("king");for(let n=0;n<10;n++)xo.push(new uo(n%2?"steel":"redc"));for(let n of Pi)n.show(!1);{let n=H.parts.belt[0],s=n.geometry.clone(),r=s.attributes.position,a=new Float32Array(r.count*3),o=Dn();H.show(!0),H.root.position.set(0,0,0),H.cur.set(H.cur.fill(0)),H.root.updateMatrixWorld(!0);for(let l=0;l<r.count;l++){o.fromBufferAttribute(r,l).applyMatrix4(n.bindMatrix);let c=n.skeleton.boneInverses;o.set(0,0,0),n.getVertexPosition(l,o),a.set([o.x,o.y,o.z],l*3)}s.setAttribute("position",new Vt(a,3)),s.deleteAttribute("skinIndex"),s.deleteAttribute("skinWeight"),s.computeVertexNormals(),s.center(),ws=new _t(s,n.material),ws.castShadow=!0,ws.visible=!1,Ct.add(ws),H.show(!1)}Ot.crowdMat.visible=!1;{for(let o of Pi)o.root.visible=!1;let n=ws;n.visible=!0,n.position.set(0,300,0),$e.setSize(512,256,!1),$e.setClearColor(0,0),$e.clear();let s=new on(20,2,.1,30);s.position.set(0,300.05,1.55),s.lookAt(0,300,0),Rt.position.set(1.5,303,3),Rt.target.position.set(0,300,0),Rt.target.updateMatrixWorld(),Rt.intensity=160;let r=Ct.fog;Ct.fog=null,$e.render(Ct,s);let a=$e.domElement.toDataURL();for(let o of document.querySelectorAll(".belt"))o.src=a;Ct.fog=r,n.visible=!1}Ot.crowdMat.visible=!0,Fu=!0;for(let n of Pi)n.show(!1);e(),Cp("vex","volt","gold"),await Gu(),e(),go(),ae("loading").hidden=!0,window.RR.ready=!0,Ou.has("cap")||requestAnimationFrame(Bx)}function go(){u.phase="menu",u.type="career",u.who=de.leader,u.paused=!1,u.walk=null,u.dark=0,u.pin=null,u.move=null,u.royal=!1,Ax(),H.ghost=!1,Gi.root.visible=li.visible=!1,ae("card").hidden=!0,u.challenge=Iu();for(let i of Ce)i.guard=void 0;bn.state==="running"&&bn.theme(hn().kind,.3),ae("paused").hidden=ae("panel").hidden=!0;for(let i of ts)Ct.remove(i.root),i.l.userData.dispose(),i.r.userData.dispose();ts=[],Mr=[];for(let i of xo)i.ko=!1;H.kind===aa().foe.kind&&Ex(),Yu(),u.finT=0,er=!0,document.body.classList.remove("cine"),document.body.dataset.phase="menu",ae("menu").hidden=!1,ae("hud").hidden=!0,ae("result").hidden=!0,ws.visible=!1;for(let i of Pi)i.stop(),i.show(!1);[[0,0,-1.1,0,"flex"],[1,-1.15,-1.95,.25,"idle"],[2,1.15,-1.95,-.25,"bossIdle"]].forEach(([i,e,t,n,s])=>{let r=Ce[i];r.show(!0),r.mode=s,r.root.position.set(e,De,t),r.root.rotation.y=n}),On.value=.4}var Fp=0,zl=0;function Bx(i){requestAnimationFrame(Bx);let e=(i-Fp)/1e3;Fp=i;let t=Math.min(.05,e);document.hidden||(Lw(t),Yp(t),kx(),Ep+=(1/Math.max(e,.004)-Ep)*.05,e>1/45?zl++:zl=Math.max(0,zl-.5),zl>45&&(zl=0,Ol>.55?(Ol=Math.max(.55,Ol-.12),Kl()):oo=!0),Ou.has("fps")&&(ae("fps").textContent=Ep.toFixed(0)+" fps  "+$e.info.render.calls+" calls  "+($e.info.render.triangles/1e3|0)+"k tris  q"+Ol.toFixed(2)))}var Ep=60;function Yu(){let i=wu[zp(Iu())],e=Iu();ae("wallet").textContent=de.credits+" credits",ae("layout").textContent="View: "+{auto:"Auto",duo:"Duo",single:"Single"}[de.view],ae("sound").textContent=de.mute?"Sound off":"Sound on",ae("matchtitle").textContent=de.champion?"WORLD CHAMPION":e===xi?"CHAMPIONSHIP MATCH":"ROAD TO GLORY",ae("summary").textContent=`${i.name} \u2022 ${de.wins}/10 wins \u2022 vs ${Up(e).name}`,ae("go").textContent=de.champion?"DEFEND TITLE":e===xi?"CHAMPIONSHIP":"PLAY",ae("menubelt").hidden=e<xi}function Vl(i){ae("panel").hidden=!1,ae("paneltitle").textContent=i==="roster"?"FACTION ROSTER":i==="special"?"SPECIAL MATCHES":"ROAD TO GLORY",ae("panelcontent").innerHTML=i==="special"?'<p>Extra matches for credits. They never change your ten-match career.</p><div id="special">'+Object.entries(Wl).map(([e,t])=>{let n=u.type;u.type=e;let s=aa();return u.type=n,`<button data-match="${e}" class="plate"><span class="m g">${t.name}</span><small>${t.about}</small><b>vs ${s.foe.name}${s.foe2?" & "+s.foe2.name:""}</b><b>${bx(e)} credits \u2022 Won ${de[e]}</b></button>`}).join("")+"</div>":i==="roster"?'<div id="roster">'+wr.map((e,t)=>`<button data-hero="${t}" class="plate ${de.leader===t?"sel":""}"><img src="${mo[e.kind]}" alt=""><span>${e.name}<small>${e.role} \u2022 Finisher: ${e.fin[0]+e.fin.slice(1).toLowerCase()}</small></span><b>${de.leader===t?"LEADER":"SELECT"}</b></button>`).join("")+`</div><h3>TRAINING <span>${de.credits} credits</span></h3><div id="upgrade">`+[["power","POWER","+10% damage",de.power,12],["recruits","FACTION","+1 starter",de.recruits,8]].map(([e,t,n,s,r])=>`<button class="plate" data-up="${e}" ${s>=r||de.credits<Lu(e)?"disabled":""}>${t}<small>${n} \u2022 Lv ${s}</small><b>${s>=r?"MAX":Lu(e)+" credits"}</b></button>`).join("")+"</div>":'<p>Ten matches to the top. Win nine to earn the tenth: a championship fight with The Iron King. Defeats do not advance your record.</p><div id="career">'+Array.from({length:xi},(e,t)=>`<div class="${t<de.wins?"won":t===de.wins?"next":""}"><b>${t<de.wins?"\u2713":t+1}</b><small>${Up(t).name}</small></div>`).join("")+`<div class="titlematch ${de.wins<xi?"locked":""}">${de.champion?"WORLD CHAMPION":de.wins===xi?"10 \u2022 TITLE MATCH UNLOCKED":"\u{1F512} 10 \u2022 CHAMPIONSHIP"}</div></div><p>Matches 1\u20133: Indie Circuit<br>Matches 4\u20137: Regional Arena<br>Matches 8\u20139 and the championship: World Stadium</p>`}var Iw=["walkout","ramp","entrance","ring","finish"];function yo(i){!Iw.includes(u.phase)||u.settled||(u.paused=i,ae("paused").hidden=!i)}ae("showroster").onclick=()=>Vl("roster");ae("showcareer").onclick=()=>Vl("career");ae("showspecial").onclick=()=>Vl("special");ae("closepanel").onclick=()=>{ae("panel").hidden=!0,Yu()};ae("panelcontent").onclick=i=>{let e=i.target.closest("button");if(e){if(e.dataset.match)return im(e.dataset.match);if(e.dataset.hero!==void 0)de.leader=+e.dataset.hero,Gl(),go(),Vl("roster");else{let t=e.dataset.up;["power","recruits"].includes(t)&&de.credits>=Lu(t)&&de[t]<(t==="power"?12:8)&&(de.credits-=Lu(t),de[t]++,Gl(),Vl("roster"))}}};ae("layout").onclick=()=>{de.view={auto:"duo",duo:"single",single:"auto"}[de.view],Gl(),er=!0,Kl(),Yu()};ae("sound").onclick=()=>{de.mute=!de.mute,Vi(),Gl(),Yu()};var Zn=null,Ju=!1,nm=()=>!u.paused&&["ramp","entrance","ring"].includes(u.phase),Jl=i=>{u.phase==="ramp"?u.tx=Ge(i,-2.85,2.85):u.phase==="ring"&&(u.ringTarget=Ge(i,-2.7,2.7))},Gx=i=>Zn={x:i,x0:Zn?.x0??i,far:Zn?.far,v:u.phase==="ramp"?u.tx:u.ringTarget,phase:u.phase};ae("c").addEventListener("pointerdown",i=>{if(Vi(),u.phase==="walkout"){!u.paused&&u.walk.t>.25&&Hu();return}if(u.phase==="finish"&&u.won&&u.finishTime>3.7)return Lp();if(nm()){Zn=null,Gx(i.clientX);try{ae("c").setPointerCapture(i.pointerId)}catch{}}});ae("c").addEventListener("pointermove",i=>{!Zn||!nm()||(Zn.phase!==u.phase&&Gx(i.clientX),Math.abs(i.clientX-Zn.x0)>7&&(Zn.far=!0),Zn.far&&Jl(Zn.v+(i.clientX-Zn.x)/Math.min(Qt,620)*8.5))});ae("c").addEventListener("pointerup",i=>{Zn&&!Zn.far&&nm()&&Jl((i.clientX/Qt-.5)*7),Zn=null});for(let i of["pointercancel","lostpointercapture"])ae("c").addEventListener(i,()=>Zn=null);var vr={};addEventListener("keydown",i=>{let e=i.key.toLowerCase();["arrowleft","arrowright"," ","escape"].includes(e)&&!i.target.closest?.("button")&&i.preventDefault(),vr[e]=!0,!i.repeat&&(e==="escape"&&yo(!u.paused),e===" "&&u.phase!=="menu"&&(Vi(),qu()),e==="x"&&(Vi(),jl()),e==="c"&&(Vi(),Vp()),e==="t"&&(Vi(),Xp()))});addEventListener("keyup",i=>vr[i.key.toLowerCase()]=!1);function Lw(i){if(u.paused)return;let e=(vr.arrowright||vr.d?1:0)-(vr.arrowleft||vr.a?1:0);e&&Jl((u.phase==="ramp"?u.tx:u.ringTarget)+e*i*8),Ju&&jl()}var im=i=>{Vi(),kp(i).catch(tm)};ae("go").onclick=()=>im("career");ae("again").onclick=()=>im(u.type);ae("act").onclick=()=>{Vi(),Vp()};ae("tag").onclick=()=>{Vi(),Xp()};ae("home").onclick=ae("quit").onclick=()=>{go(),Gu().then(()=>{u.phase==="menu"&&go()}).catch(tm)};ae("strike").onclick=()=>jl();ae("strike").addEventListener("pointerdown",()=>Ju=!0);for(let i of["pointerup","pointercancel","lostpointercapture","pointerleave"])ae("strike").addEventListener(i,()=>Ju=!1);ae("fin").onclick=()=>{Vi(),qu()};ae("pause").onclick=()=>yo(!u.paused);ae("resume").onclick=()=>{Vi(),yo(!1)};addEventListener("blur",()=>{Zn=null,Ju=!1;for(let i in vr)vr[i]=!1});addEventListener("resize",()=>{er=!0,Kl()});document.addEventListener("visibilitychange",()=>{Fp=performance.now(),document.hidden?(yo(!0),bn.suspend()):bn.resume()});document.addEventListener("ramp-save-error",()=>xt("SAVE COULD NOT COMPLETE"));ae("c").addEventListener("webglcontextlost",i=>{i.preventDefault(),yo(!0);let e=()=>{document.hidden?document.addEventListener("visibilitychange",e,{once:!0}):location.reload()};setTimeout(e,300)});window.RR={G:u,sound:bn,foes:()=>u.foes.map(i=>({st:i.st,x:i.a.root.position.x,z:i.a.root.position.z})),kids:()=>[H,u.boss2,...Ce].filter(Boolean).map(i=>[i.kind,i.on,!!i.ghost,...i.root.position.toArray()]),lead:()=>Ce[0].root.position,step:Yp,draw:kx,start:i=>kp(i),strike:jl,finisher:qu,menu:go,steer:Jl,info:()=>({...$e.info.render,fans:Ot.fans,textures:$e.info.memory.textures}),gates:()=>ts.map(i=>({z:i.z,recruitLeft:i.recruitLeft,done:i.done})),ready:!1};window.ringsideRamp={start:i=>kp(i),step(i){Number.isFinite(i)&&i>=0&&i<=.1&&Yp(i)},strike:jl,finisher:qu,action:Vp,tag:Xp,skip(){u.phase==="walkout"&&Hu()},steer(i){Number.isFinite(i)&&Jl(i)},pause:yo,menu:go,get ready(){return RR.ready},get audio(){return bn.state},get state(){return{phase:u.phase==="finish"&&u.settled?u.won?"win":"lose":u.phase,paused:u.paused,progress:u.progress,px:u.px,count:u.count,mult:u.mult,meter:u.meter,bossHP:u.bossHP,bossMax:u.bossMax,ringTime:u.ringTime,ringX:u.ringX,factionHP:u.factionHP,ringMaxHP:u.ringMax,challenge:u.challenge,type:u.type,button:Ix()[0],bossDown:u.bossDown,pin:u.pin?{t:u.pin.t,hold:u.pin.hold}:null,warnKind:u.warnKind,royal:u.royal,rivalsLeft:u.royal?u.queue+u.foes.filter(i=>i.st!=="out").length:0,benchHP:u.benchHP,grab:u.grab,winded:u.winded,boss:u.foe.name,bossModel:H.kind,leaderModel:Ce[0].kind,warning:u.warning,warningX:u.warningX,gateChoices:u.choices,defeated:u.defeated,duo:ho,save:{...de},gates:ts.map(i=>({z:-i.z,index:i.index,done:i.done})),bossX:H.root.position.x,bossZ:H.root.position.z,rivals:Mr.map(i=>({done:i.done,z:-i.z-Math.max(0,i.z-u.progress)*.62})),arena:wu[zp(u.challenge)].name}}};Pw().catch(i=>{ae("loadmsg").textContent="Could not start: "+i.message,console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
