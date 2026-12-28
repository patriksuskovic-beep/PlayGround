(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Cl="180",qu=0,rc=1,$u=2,Ah=1,Rh=2,ai=3,Si=0,sn=1,Wt=2,Mi=0,_s=1,hr=2,ac=3,oc=4,Zu=5,Ni=100,Ku=101,Ju=102,ju=103,Qu=104,ed=200,td=201,nd=202,id=203,Co=204,Po=205,sd=206,rd=207,ad=208,od=209,ld=210,cd=211,hd=212,ud=213,dd=214,Lo=0,Io=1,Do=2,Ss=3,Uo=4,No=5,Fo=6,Oo=7,Ch=0,fd=1,pd=2,yi=0,md=1,gd=2,xd=3,Ph=4,_d=5,vd=6,Md=7,Lh=300,ws=301,Es=302,zo=303,Bo=304,Aa=306,ur=1e3,Oi=1001,ko=1002,_n=1003,yd=1004,Ar=1005,Vn=1006,ka=1007,zi=1008,Zn=1009,Ih=1010,Dh=1011,dr=1012,Pl=1013,Bi=1014,Wn=1015,Sr=1016,Ll=1017,Il=1018,fr=1020,Uh=35902,Nh=35899,Fh=1021,Oh=1022,Bn=1023,pr=1026,mr=1027,Dl=1028,Ul=1029,zh=1030,Nl=1031,Fl=1033,ca=33776,ha=33777,ua=33778,da=33779,Ho=35840,Go=35841,Vo=35842,Wo=35843,Xo=36196,Yo=37492,qo=37496,$o=37808,Zo=37809,Ko=37810,Jo=37811,jo=37812,Qo=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,al=37820,ol=37821,ll=36492,cl=36494,hl=36495,ul=36283,dl=36284,fl=36285,pl=36286,Sd=3200,wd=3201,Bh=0,Ed=1,xi="",Bt="srgb",bs="srgb-linear",xa="linear",Tt="srgb",Zi=7680,lc=519,bd=512,Td=513,Ad=514,kh=515,Rd=516,Cd=517,Pd=518,Ld=519,ml=35044,cc="300 es",Xn=2e3,_a=2001;class Ns{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hc=1234567;const sr=Math.PI/180,Ts=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Ol(i,e){return(i%e+e)%e}function Id(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Dd(i,e,t){return i!==e?(t-i)/(e-i):0}function rr(i,e,t){return(1-t)*i+t*e}function Ud(i,e,t,n){return rr(i,e,1-Math.exp(-t*n))}function Nd(i,e=1){return e-Math.abs(Ol(i,e*2)-e)}function Fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Od(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function zd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bd(i,e){return i+Math.random()*(e-i)}function kd(i){return i*(.5-Math.random())}function Hd(i){i!==void 0&&(hc=i);let e=hc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gd(i){return i*sr}function Vd(i){return i*Ts}function Wd(i){return(i&i-1)===0&&i!==0}function Xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),h=a(t/2),l=r((e+n)/2),c=a((e+n)/2),d=r((e-n)/2),m=a((e-n)/2),u=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*c,h*d,h*m,o*l);break;case"YZY":i.set(h*m,o*c,h*d,o*l);break;case"ZXZ":i.set(h*d,h*m,o*c,o*l);break;case"XZX":i.set(o*c,h*g,h*u,o*l);break;case"YXY":i.set(h*u,o*c,h*g,o*l);break;case"ZYZ":i.set(h*g,h*u,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function On(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const $d={DEG2RAD:sr,RAD2DEG:Ts,generateUUID:qn,clamp:ut,euclideanModulo:Ol,mapLinear:Id,inverseLerp:Dd,lerp:rr,damp:Ud,pingpong:Nd,smoothstep:Fd,smootherstep:Od,randInt:zd,randFloat:Bd,randFloatSpread:kd,seededRandom:Hd,degToRad:Gd,radToDeg:Vd,isPowerOfTwo:Wd,ceilPowerOfTwo:Xd,floorPowerOfTwo:Yd,setQuaternionFromProperEuler:qd,normalize:yt,denormalize:On};class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],l=n[s+1],c=n[s+2],d=n[s+3];const m=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=h,e[t+1]=l,e[t+2]=c,e[t+3]=d;return}if(o===1){e[t+0]=m,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(d!==x||h!==m||l!==u||c!==g){let f=1-o;const p=h*m+l*u+c*g+d*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const A=Math.sqrt(v),P=Math.atan2(A,p*M);f=Math.sin(f*P)/A,o=Math.sin(o*P)/A}const _=o*M;if(h=h*f+m*_,l=l*f+u*_,c=c*f+g*_,d=d*f+x*_,f===1-o){const A=1/Math.sqrt(h*h+l*l+c*c+d*d);h*=A,l*=A,c*=A,d*=A}}e[t]=h,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],h=n[s+1],l=n[s+2],c=n[s+3],d=r[a],m=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+c*d+h*u-l*m,e[t+1]=h*g+c*m+l*d-o*u,e[t+2]=l*g+c*u+o*m-h*d,e[t+3]=c*g-o*d-h*m-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,l=o(n/2),c=o(s/2),d=o(r/2),m=h(n/2),u=h(s/2),g=h(r/2);switch(a){case"XYZ":this._x=m*c*d+l*u*g,this._y=l*u*d-m*c*g,this._z=l*c*g+m*u*d,this._w=l*c*d-m*u*g;break;case"YXZ":this._x=m*c*d+l*u*g,this._y=l*u*d-m*c*g,this._z=l*c*g-m*u*d,this._w=l*c*d+m*u*g;break;case"ZXY":this._x=m*c*d-l*u*g,this._y=l*u*d+m*c*g,this._z=l*c*g+m*u*d,this._w=l*c*d-m*u*g;break;case"ZYX":this._x=m*c*d-l*u*g,this._y=l*u*d+m*c*g,this._z=l*c*g-m*u*d,this._w=l*c*d+m*u*g;break;case"YZX":this._x=m*c*d+l*u*g,this._y=l*u*d+m*c*g,this._z=l*c*g-m*u*d,this._w=l*c*d-m*u*g;break;case"XZY":this._x=m*c*d-l*u*g,this._y=l*u*d-m*c*g,this._z=l*c*g+m*u*d,this._w=l*c*d+m*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],l=t[2],c=t[6],d=t[10],m=n+o+d;if(m>0){const u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(c-h)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(c-h)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(h+c)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(h+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+s*l-r*h,this._y=s*c+a*h+r*o-n*l,this._z=r*c+a*l+n*h-s*o,this._w=a*c-n*o-s*h-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const h=1-o*o;if(h<=Number.EPSILON){const u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}const l=Math.sqrt(h),c=Math.atan2(l,o),d=Math.sin((1-t)*c)/l,m=Math.sin(t*c)/l;return this._w=a*d+this._w*m,this._x=n*d+this._x*m,this._y=s*d+this._y*m,this._z=r*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,l=2*(a*s-o*n),c=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+h*l+a*d-o*c,this.y=n+h*c+o*l-r*d,this.z=s+h*d+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ha.copy(this).projectOnVector(e),this.sub(Ha)}reflect(e){return this.sub(Ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ha=new D,uc=new zn;class at{constructor(e,t,n,s,r,a,o,h,l){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,l)}set(e,t,n,s,r,a,o,h,l){const c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=h,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],l=n[1],c=n[4],d=n[7],m=n[2],u=n[5],g=n[8],x=s[0],f=s[3],p=s[6],M=s[1],v=s[4],_=s[7],A=s[2],P=s[5],I=s[8];return r[0]=a*x+o*M+h*A,r[3]=a*f+o*v+h*P,r[6]=a*p+o*_+h*I,r[1]=l*x+c*M+d*A,r[4]=l*f+c*v+d*P,r[7]=l*p+c*_+d*I,r[2]=m*x+u*M+g*A,r[5]=m*f+u*v+g*P,r[8]=m*p+u*_+g*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*r*c+n*o*h+s*r*l-s*a*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8],d=c*a-o*l,m=o*h-c*r,u=l*r-a*h,g=t*d+n*m+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(s*l-c*n)*x,e[2]=(o*n-s*a)*x,e[3]=m*x,e[4]=(c*t-s*h)*x,e[5]=(s*r-o*t)*x,e[6]=u*x,e[7]=(n*h-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*a+l*o)+a+e,-s*l,s*h,-s*(-l*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ga=new at;function Hh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){const i=va("canvas");return i.style.display="block",i}const dc={};function gr(i){i in dc||(dc[i]=!0,console.warn(i))}function Kd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const fc=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){const i={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bs]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}const vt=Jd();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ki;class jd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ki===void 0&&(Ki=va("canvas")),Ki.width=e.width,Ki.height=e.height;const s=Ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=va("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qd=0;class zl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Va(s[a].image)):r.push(Va(s[a]))}else r=Va(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ef=0;const Wa=new D;class Qt extends Ns{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=Oi,s=Oi,r=Vn,a=zi,o=Bn,h=Zn,l=Qt.DEFAULT_ANISOTROPY,c=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=qn(),this.name="",this.source=new zl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Lh;Qt.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,n=0,s=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,l=h[0],c=h[4],d=h[8],m=h[1],u=h[5],g=h[9],x=h[2],f=h[6],p=h[10];if(Math.abs(c-m)<.01&&Math.abs(d-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(c+m)<.1&&Math.abs(d+x)<.1&&Math.abs(g+f)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,_=(u+1)/2,A=(p+1)/2,P=(c+m)/4,I=(d+x)/4,C=(g+f)/4;return v>_&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=P/n,r=I/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=P/s,r=C/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=I/r,s=C/r),this.set(n,s,r,t),this}let M=Math.sqrt((f-g)*(f-g)+(d-x)*(d-x)+(m-c)*(m-c));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(d-x)/M,this.z=(m-c)/M,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tf extends Ns{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Qt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new zl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends tf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Gh extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nf extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),Cr.subVectors(this.max,Hs),Ji.subVectors(e.a,Hs),ji.subVectors(e.b,Hs),Qi.subVectors(e.c,Hs),ui.subVectors(ji,Ji),di.subVectors(Qi,ji),Ai.subVectors(Ji,Qi);let t=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ai.z,Ai.y,ui.z,0,-ui.x,di.z,0,-di.x,Ai.z,0,-Ai.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ai.y,Ai.x,0];return!Xa(t,Ji,ji,Qi,Cr)||(t=[1,0,0,0,1,0,0,0,1],!Xa(t,Ji,ji,Qi,Cr))?!1:(Pr.crossVectors(ui,di),t=[Pr.x,Pr.y,Pr.z],Xa(t,Ji,ji,Qi,Cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ei=[new D,new D,new D,new D,new D,new D,new D,new D],Pn=new D,Rr=new Wi,Ji=new D,ji=new D,Qi=new D,ui=new D,di=new D,Ai=new D,Hs=new D,Cr=new D,Pr=new D,Ri=new D;function Xa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);const o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),h=e.dot(Ri),l=t.dot(Ri),c=n.dot(Ri);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}const sf=new Wi,Gs=new D,Ya=new D;class Fs{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):sf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);const t=Gs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(Ya)),this.expandByPoint(Gs.copy(e.center).sub(Ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ti=new D,qa=new D,Lr=new D,fi=new D,$a=new D,Ir=new D,Za=new D;class Vh{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qa.copy(e).add(t).multiplyScalar(.5),Lr.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(qa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Lr),o=fi.dot(this.direction),h=-fi.dot(Lr),l=fi.lengthSq(),c=Math.abs(1-a*a);let d,m,u,g;if(c>0)if(d=a*h-o,m=a*o-h,g=r*c,d>=0)if(m>=-g)if(m<=g){const x=1/c;d*=x,m*=x,u=d*(d+a*m+2*o)+m*(a*d+m+2*h)+l}else m=r,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*h)+l;else m=-r,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*h)+l;else m<=-g?(d=Math.max(0,-(-a*r+o)),m=d>0?-r:Math.min(Math.max(-r,-h),r),u=-d*d+m*(m+2*h)+l):m<=g?(d=0,m=Math.min(Math.max(-r,-h),r),u=m*(m+2*h)+l):(d=Math.max(0,-(a*r+o)),m=d>0?r:Math.min(Math.max(-r,-h),r),u=-d*d+m*(m+2*h)+l);else m=a>0?-r:r,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(qa).addScaledVector(Lr,m),u}intersectSphere(e,t){ti.subVectors(e.center,this.origin);const n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h;const l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,m=this.origin;return l>=0?(n=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(n=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),c>=0?(r=(e.min.y-m.y)*c,a=(e.max.y-m.y)*c):(r=(e.max.y-m.y)*c,a=(e.min.y-m.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-m.z)*d,h=(e.max.z-m.z)*d):(o=(e.max.z-m.z)*d,h=(e.min.z-m.z)*d),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,s,r){$a.subVectors(t,e),Ir.subVectors(n,e),Za.crossVectors($a,Ir);let a=this.direction.dot(Za),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fi.subVectors(this.origin,e);const h=o*this.direction.dot(Ir.crossVectors(fi,Ir));if(h<0)return null;const l=o*this.direction.dot($a.cross(fi));if(l<0||h+l>a)return null;const c=-o*fi.dot(Za);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,n,s,r,a,o,h,l,c,d,m,u,g,x,f){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,l,c,d,m,u,g,x,f)}set(e,t,n,s,r,a,o,h,l,c,d,m,u,g,x,f){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=h,p[2]=l,p[6]=c,p[10]=d,p[14]=m,p[3]=u,p[7]=g,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),a=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),l=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const m=a*c,u=a*d,g=o*c,x=o*d;t[0]=h*c,t[4]=-h*d,t[8]=l,t[1]=u+g*l,t[5]=m-x*l,t[9]=-o*h,t[2]=x-m*l,t[6]=g+u*l,t[10]=a*h}else if(e.order==="YXZ"){const m=h*c,u=h*d,g=l*c,x=l*d;t[0]=m+x*o,t[4]=g*o-u,t[8]=a*l,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=u*o-g,t[6]=x+m*o,t[10]=a*h}else if(e.order==="ZXY"){const m=h*c,u=h*d,g=l*c,x=l*d;t[0]=m-x*o,t[4]=-a*d,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*c,t[9]=x-m*o,t[2]=-a*l,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){const m=a*c,u=a*d,g=o*c,x=o*d;t[0]=h*c,t[4]=g*l-u,t[8]=m*l+x,t[1]=h*d,t[5]=x*l+m,t[9]=u*l-g,t[2]=-l,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){const m=a*h,u=a*l,g=o*h,x=o*l;t[0]=h*c,t[4]=x-m*d,t[8]=g*d+u,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*d+g,t[10]=m-x*d}else if(e.order==="XZY"){const m=a*h,u=a*l,g=o*h,x=o*l;t[0]=h*c,t[4]=-d,t[8]=l*c,t[1]=m*d+x,t[5]=a*c,t[9]=u*d-g,t[2]=g*d-u,t[6]=o*c,t[10]=x*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rf,e,af)}lookAt(e,t,n){const s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),pi.crossVectors(n,mn),pi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),pi.crossVectors(n,mn)),pi.normalize(),Dr.crossVectors(mn,pi),s[0]=pi.x,s[4]=Dr.x,s[8]=mn.x,s[1]=pi.y,s[5]=Dr.y,s[9]=mn.y,s[2]=pi.z,s[6]=Dr.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],l=n[12],c=n[1],d=n[5],m=n[9],u=n[13],g=n[2],x=n[6],f=n[10],p=n[14],M=n[3],v=n[7],_=n[11],A=n[15],P=s[0],I=s[4],C=s[8],E=s[12],y=s[1],L=s[5],O=s[9],X=s[13],Z=s[2],N=s[6],B=s[10],W=s[14],H=s[3],ae=s[7],Q=s[11],J=s[15];return r[0]=a*P+o*y+h*Z+l*H,r[4]=a*I+o*L+h*N+l*ae,r[8]=a*C+o*O+h*B+l*Q,r[12]=a*E+o*X+h*W+l*J,r[1]=c*P+d*y+m*Z+u*H,r[5]=c*I+d*L+m*N+u*ae,r[9]=c*C+d*O+m*B+u*Q,r[13]=c*E+d*X+m*W+u*J,r[2]=g*P+x*y+f*Z+p*H,r[6]=g*I+x*L+f*N+p*ae,r[10]=g*C+x*O+f*B+p*Q,r[14]=g*E+x*X+f*W+p*J,r[3]=M*P+v*y+_*Z+A*H,r[7]=M*I+v*L+_*N+A*ae,r[11]=M*C+v*O+_*B+A*Q,r[15]=M*E+v*X+_*W+A*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],l=e[13],c=e[2],d=e[6],m=e[10],u=e[14],g=e[3],x=e[7],f=e[11],p=e[15];return g*(+r*h*d-s*l*d-r*o*m+n*l*m+s*o*u-n*h*u)+x*(+t*h*u-t*l*m+r*a*m-s*a*u+s*l*c-r*h*c)+f*(+t*l*d-t*o*u-r*a*d+n*a*u+r*o*c-n*l*c)+p*(-s*o*c-t*h*d+t*o*m+s*a*d-n*a*m+n*h*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8],d=e[9],m=e[10],u=e[11],g=e[12],x=e[13],f=e[14],p=e[15],M=d*f*l-x*m*l+x*h*u-o*f*u-d*h*p+o*m*p,v=g*m*l-c*f*l-g*h*u+a*f*u+c*h*p-a*m*p,_=c*x*l-g*d*l+g*o*u-a*x*u-c*o*p+a*d*p,A=g*d*h-c*x*h-g*o*m+a*x*m+c*o*f-a*d*f,P=t*M+n*v+s*_+r*A;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return e[0]=M*I,e[1]=(x*m*r-d*f*r-x*s*u+n*f*u+d*s*p-n*m*p)*I,e[2]=(o*f*r-x*h*r+x*s*l-n*f*l-o*s*p+n*h*p)*I,e[3]=(d*h*r-o*m*r-d*s*l+n*m*l+o*s*u-n*h*u)*I,e[4]=v*I,e[5]=(c*f*r-g*m*r+g*s*u-t*f*u-c*s*p+t*m*p)*I,e[6]=(g*h*r-a*f*r-g*s*l+t*f*l+a*s*p-t*h*p)*I,e[7]=(a*m*r-c*h*r+c*s*l-t*m*l-a*s*u+t*h*u)*I,e[8]=_*I,e[9]=(g*d*r-c*x*r-g*n*u+t*x*u+c*n*p-t*d*p)*I,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*p+t*o*p)*I,e[11]=(c*o*r-a*d*r-c*n*l+t*d*l+a*n*u-t*o*u)*I,e[12]=A*I,e[13]=(c*x*s-g*d*s+g*n*m-t*x*m-c*n*f+t*d*f)*I,e[14]=(g*o*s-a*x*s-g*n*h+t*x*h+a*n*f-t*o*f)*I,e[15]=(a*d*s-c*o*s+c*n*h-t*d*h-a*n*m+t*o*m)*I,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-s*h,l*h+s*o,0,l*o+s*h,c*o+n,c*h-s*a,0,l*h-s*o,c*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,l=r+r,c=a+a,d=o+o,m=r*l,u=r*c,g=r*d,x=a*c,f=a*d,p=o*d,M=h*l,v=h*c,_=h*d,A=n.x,P=n.y,I=n.z;return s[0]=(1-(x+p))*A,s[1]=(u+_)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(u-_)*P,s[5]=(1-(m+p))*P,s[6]=(f+M)*P,s[7]=0,s[8]=(g+v)*I,s[9]=(f-M)*I,s[10]=(1-(m+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=es.set(s[0],s[1],s[2]).length();const a=es.set(s[4],s[5],s[6]).length(),o=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ln.copy(this);const l=1/r,c=1/a,d=1/o;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=c,Ln.elements[5]*=c,Ln.elements[6]*=c,Ln.elements[8]*=d,Ln.elements[9]*=d,Ln.elements[10]*=d,t.setFromRotationMatrix(Ln),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Xn,h=!1){const l=this.elements,c=2*r/(t-e),d=2*r/(n-s),m=(t+e)/(t-e),u=(n+s)/(n-s);let g,x;if(h)g=r/(a-r),x=a*r/(a-r);else if(o===Xn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===_a)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,h=!1){const l=this.elements,c=2/(t-e),d=2/(n-s),m=-(t+e)/(t-e),u=-(n+s)/(n-s);let g,x;if(h)g=1/(a-r),x=a/(a-r);else if(o===Xn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===_a)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const es=new D,Ln=new pt,rf=new D(0,0,0),af=new D(1,1,1),pi=new D,Dr=new D,mn=new D,mc=new pt,gc=new zn;class vn{constructor(e=0,t=0,n=0,s=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],l=s[5],c=s[9],d=s[2],m=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gc.setFromEuler(this),this.setFromQuaternion(gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class Wh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let of=0;const xc=new D,ts=new zn,ni=new pt,Ur=new D,Vs=new D,lf=new D,cf=new zn,_c=new D(1,0,0),vc=new D(0,1,0),Mc=new D(0,0,1),yc={type:"added"},hf={type:"removed"},ns={type:"childadded",child:null},Ka={type:"childremoved",child:null};class Ft extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new D,t=new vn,n=new zn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new at}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(_c,e)}rotateY(e){return this.rotateOnAxis(vc,e)}rotateZ(e){return this.rotateOnAxis(Mc,e)}translateOnAxis(e,t){return xc.copy(e).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_c,e)}translateY(e){return this.translateOnAxis(vc,e)}translateZ(e){return this.translateOnAxis(Mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ur.copy(e):Ur.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Vs,Ur,this.up):ni.lookAt(Ur,Vs,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(ni),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yc),ns.child=e,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hf),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yc),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,lf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,cf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){const d=h[l];r(e.shapes,d)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){const o=a(e.geometries),h=a(e.materials),l=a(e.textures),c=a(e.images),d=a(e.shapes),m=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const h=[];for(const l in o){const c=o[l];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ft.DEFAULT_UP=new D(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new D,ii=new D,Ja=new D,si=new D,is=new D,ss=new D,Sc=new D,ja=new D,Qa=new D,eo=new D,to=new At,no=new At,io=new At;class bn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),ii.subVectors(n,t),Ja.subVectors(e,t);const a=In.dot(In),o=In.dot(ii),h=In.dot(Ja),l=ii.dot(ii),c=ii.dot(Ja),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const m=1/d,u=(l*h-o*c)*m,g=(a*c-o*h)*m;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,si)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,si.x),h.addScaledVector(a,si.y),h.addScaledVector(o,si.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return to.setScalar(0),no.setScalar(0),io.setScalar(0),to.fromBufferAttribute(e,t),no.fromBufferAttribute(e,n),io.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(to,r.x),a.addScaledVector(no,r.y),a.addScaledVector(io,r.z),a}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),ii.subVectors(e,t),In.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),In.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;is.subVectors(s,n),ss.subVectors(r,n),ja.subVectors(e,n);const h=is.dot(ja),l=ss.dot(ja);if(h<=0&&l<=0)return t.copy(n);Qa.subVectors(e,s);const c=is.dot(Qa),d=ss.dot(Qa);if(c>=0&&d<=c)return t.copy(s);const m=h*d-c*l;if(m<=0&&h>=0&&c<=0)return a=h/(h-c),t.copy(n).addScaledVector(is,a);eo.subVectors(e,r);const u=is.dot(eo),g=ss.dot(eo);if(g>=0&&u<=g)return t.copy(r);const x=u*l-h*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ss,o);const f=c*g-u*d;if(f<=0&&d-c>=0&&u-g>=0)return Sc.subVectors(r,s),o=(d-c)/(d-c+(u-g)),t.copy(s).addScaledVector(Sc,o);const p=1/(f+x+m);return a=x*p,o=m*p,t.copy(n).addScaledVector(is,a).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function so(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=Ol(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=so(a,r,e+1/3),this.g=so(a,r,e),this.b=so(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const n=Xh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return vt.workingToColorSpace(jt.copy(this),e),Math.round(ut(jt.r*255,0,255))*65536+Math.round(ut(jt.g*255,0,255))*256+Math.round(ut(jt.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(jt.copy(this),t);const n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let h,l;const c=(o+a)/2;if(o===a)h=0,l=0;else{const d=a-o;switch(l=c<=.5?d/(a+o):d/(2-a-o),a){case n:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-n)/d+2;break;case r:h=(n-s)/d+4;break}h/=6}return e.h=h,e.s=l,e.l=c,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Bt){vt.workingToColorSpace(jt.copy(this),e);const t=jt.r,n=jt.g,s=jt.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Nr);const n=rr(mi.h,Nr.h,t),s=rr(mi.s,Nr.s,t),r=rr(mi.l,Nr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new Ge;Ge.NAMES=Xh;let uf=0;class Xi extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=_s,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Po,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Co&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const h=r[o];delete h.metadata,a.push(h)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class St extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vt=new D,Fr=new ve;let df=0;class un{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ml,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix3(e),this.setXY(t,Fr.x,Fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ml&&(e.usage=this.usage),e}}class Yh extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class qh extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class gt extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ff=0;const Sn=new pt,ro=new Ft,rs=new D,gn=new Wi,Ws=new Wi,qt=new D;class Ut extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hh(e)?qh:Yh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(gn.min,Ws.min),gn.expandByPoint(qt),qt.addVectors(gn.max,Ws.max),gn.expandByPoint(qt)):(gn.expandByPoint(Ws.min),gn.expandByPoint(Ws.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)qt.fromBufferAttribute(o,l),h&&(rs.fromBufferAttribute(e,l),qt.add(rs)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],h=[];for(let C=0;C<n.count;C++)o[C]=new D,h[C]=new D;const l=new D,c=new D,d=new D,m=new ve,u=new ve,g=new ve,x=new D,f=new D;function p(C,E,y){l.fromBufferAttribute(n,C),c.fromBufferAttribute(n,E),d.fromBufferAttribute(n,y),m.fromBufferAttribute(r,C),u.fromBufferAttribute(r,E),g.fromBufferAttribute(r,y),c.sub(l),d.sub(l),u.sub(m),g.sub(m);const L=1/(u.x*g.y-g.x*u.y);isFinite(L)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(L),f.copy(d).multiplyScalar(u.x).addScaledVector(c,-g.x).multiplyScalar(L),o[C].add(x),o[E].add(x),o[y].add(x),h[C].add(f),h[E].add(f),h[y].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,E=M.length;C<E;++C){const y=M[C],L=y.start,O=y.count;for(let X=L,Z=L+O;X<Z;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const v=new D,_=new D,A=new D,P=new D;function I(C){A.fromBufferAttribute(s,C),P.copy(A);const E=o[C];v.copy(E),v.sub(A.multiplyScalar(A.dot(E))).normalize(),_.crossVectors(P,E);const L=_.dot(h[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,L)}for(let C=0,E=M.length;C<E;++C){const y=M[C],L=y.start,O=y.count;for(let X=L,Z=L+O;X<Z;X+=3)I(e.getX(X+0)),I(e.getX(X+1)),I(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);const s=new D,r=new D,a=new D,o=new D,h=new D,l=new D,c=new D,d=new D;if(e)for(let m=0,u=e.count;m<u;m+=3){const g=e.getX(m+0),x=e.getX(m+1),f=e.getX(m+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(n,g),h.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),o.add(c),h.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let m=0,u=t.count;m<u;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(m+0,c.x,c.y,c.z),n.setXYZ(m+1,c.x,c.y,c.z),n.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,h){const l=o.array,c=o.itemSize,d=o.normalized,m=new l.constructor(h.length*c);let u=0,g=0;for(let x=0,f=h.length;x<f;x++){o.isInterleavedBufferAttribute?u=h[x]*o.data.stride+o.offset:u=h[x]*c;for(let p=0;p<c;p++)m[g++]=l[u++]}return new un(m,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,s=this.attributes;for(const o in s){const h=s[o],l=e(h,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const h=[],l=r[o];for(let c=0,d=l.length;c<d;c++){const m=l[c],u=e(m,n);h.push(u)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,h=a.length;o<h;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const l=n[h];e.data.attributes[h]=l.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const l=this.morphAttributes[h],c=[];for(let d=0,m=l.length;d<m;d++){const u=l[d];c.push(u.toJSON(e.data))}c.length>0&&(s[h]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const c=s[l];this.setAttribute(l,c.clone(t))}const r=e.morphAttributes;for(const l in r){const c=[],d=r[l];for(let m=0,u=d.length;m<u;m++)c.push(d[m].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,c=a.length;l<c;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wc=new pt,Ci=new Vh,Or=new Fs,Ec=new D,zr=new D,Br=new D,kr=new D,ao=new D,Hr=new D,bc=new D,Gr=new D;class mt extends Ft{constructor(e=new Ut,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Hr.set(0,0,0);for(let h=0,l=r.length;h<l;h++){const c=o[h],d=r[h];c!==0&&(ao.fromBufferAttribute(d,e),a?Hr.addScaledVector(ao,c):Hr.addScaledVector(ao.sub(t),c))}t.add(Hr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(Or.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Or,Ec)===null||Ci.origin.distanceToSquared(Ec)>(e.far-e.near)**2))&&(wc.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(wc),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,m=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=m.length;g<x;g++){const f=m[g],p=a[f.materialIndex],M=Math.max(f.start,u.start),v=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let _=M,A=v;_<A;_+=3){const P=o.getX(_),I=o.getX(_+1),C=o.getX(_+2);s=Vr(this,p,e,n,l,c,d,P,I,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let f=g,p=x;f<p;f+=3){const M=o.getX(f),v=o.getX(f+1),_=o.getX(f+2);s=Vr(this,a,e,n,l,c,d,M,v,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,x=m.length;g<x;g++){const f=m[g],p=a[f.materialIndex],M=Math.max(f.start,u.start),v=Math.min(h.count,Math.min(f.start+f.count,u.start+u.count));for(let _=M,A=v;_<A;_+=3){const P=_,I=_+1,C=_+2;s=Vr(this,p,e,n,l,c,d,P,I,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(h.count,u.start+u.count);for(let f=g,p=x;f<p;f+=3){const M=f,v=f+1,_=f+2;s=Vr(this,a,e,n,l,c,d,M,v,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}}function pf(i,e,t,n,s,r,a,o){let h;if(e.side===sn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===Si,o),h===null)return null;Gr.copy(o),Gr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Gr);return l<t.near||l>t.far?null:{distance:l,point:Gr.clone(),object:i}}function Vr(i,e,t,n,s,r,a,o,h,l){i.getVertexPosition(o,zr),i.getVertexPosition(h,Br),i.getVertexPosition(l,kr);const c=pf(i,e,t,n,zr,Br,kr,bc);if(c){const d=new D;bn.getBarycoord(bc,zr,Br,kr,d),s&&(c.uv=bn.getInterpolatedAttribute(s,o,h,l,d,new ve)),r&&(c.uv1=bn.getInterpolatedAttribute(r,o,h,l,d,new ve)),a&&(c.normal=bn.getInterpolatedAttribute(a,o,h,l,d,new D),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const m={a:o,b:h,c:l,normal:new D,materialIndex:0};bn.getNormal(zr,Br,kr,m.normal),c.face=m,c.barycoord=d}return c}class Jn extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const h=[],l=[],c=[],d=[];let m=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(d,2));function g(x,f,p,M,v,_,A,P,I,C,E){const y=_/I,L=A/C,O=_/2,X=A/2,Z=P/2,N=I+1,B=C+1;let W=0,H=0;const ae=new D;for(let Q=0;Q<B;Q++){const J=Q*L-X;for(let De=0;De<N;De++){const We=De*y-O;ae[x]=We*M,ae[f]=J*v,ae[p]=Z,l.push(ae.x,ae.y,ae.z),ae[x]=0,ae[f]=0,ae[p]=P>0?1:-1,c.push(ae.x,ae.y,ae.z),d.push(De/I),d.push(1-Q/C),W+=1}}for(let Q=0;Q<C;Q++)for(let J=0;J<I;J++){const De=m+J+N*Q,We=m+J+N*(Q+1),lt=m+(J+1)+N*(Q+1),st=m+(J+1)+N*Q;h.push(De,We,st),h.push(We,lt,st),H+=6}o.addGroup(u,H,E),u+=H,m+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function As(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function nn(i){const e={};for(let t=0;t<i.length;t++){const n=As(i[t]);for(const s in n)e[s]=n[s]}return e}function mf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $h(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const gf={clone:As,merge:nn};var xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=_f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=mf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Zh extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new D,Tc=new ve,Ac=new ve;class ln extends Zh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,Tc,Ac),t.subVectors(Ac,Tc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/l,s*=a.width/h,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const as=-90,os=1;class vf extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(as,os,e,t);s.layers=this.layers,this.add(s);const r=new ln(as,os,e,t);r.layers=this.layers,this.add(r);const a=new ln(as,os,e,t);a.layers=this.layers,this.add(a);const o=new ln(as,os,e,t);o.layers=this.layers,this.add(o);const h=new ln(as,os,e,t);h.layers=this.layers,this.add(h);const l=new ln(as,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(const l of t)this.remove(l);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,h,l,c]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(d,m,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kh extends Qt{constructor(e=[],t=ws,n,s,r,a,o,h,l,c){super(e,t,n,s,r,a,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mf extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Mi});r.uniforms.tEquirect.value=t;const a=new mt(s,r),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=Vn),new vf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Pe extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yf={type:"move"};class oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const f=t.getJointPose(x,n),p=this._getHandJoint(l,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}const c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],m=c.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&m>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yf)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Bl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=n}clone(){return new Bl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Sf extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class wf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ml,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const tn=new D;class Ma{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ma(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class kl extends Xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ls;const Xs=new D,cs=new D,hs=new D,us=new ve,Ys=new ve,Jh=new pt,Wr=new D,qs=new D,Xr=new D,Rc=new ve,lo=new ve,Cc=new ve;class jh extends Ft{constructor(e=new kl){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new Ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wf(t,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new Ma(n,3,0,!1)),ls.setAttribute("uv",new Ma(n,2,3,!1))}this.geometry=ls,this.material=e,this.center=new ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),Jh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Yr(Wr.set(-.5,-.5,0),hs,a,cs,s,r),Yr(qs.set(.5,-.5,0),hs,a,cs,s,r),Yr(Xr.set(.5,.5,0),hs,a,cs,s,r),Rc.set(0,0),lo.set(1,0),Cc.set(1,1);let o=e.ray.intersectTriangle(Wr,qs,Xr,!1,Xs);if(o===null&&(Yr(qs.set(-.5,.5,0),hs,a,cs,s,r),lo.set(0,1),o=e.ray.intersectTriangle(Wr,Xr,qs,!1,Xs),o===null))return;const h=e.ray.origin.distanceTo(Xs);h<e.near||h>e.far||t.push({distance:h,point:Xs.clone(),uv:bn.getInterpolation(Xs,Wr,qs,Xr,Rc,lo,Cc,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Yr(i,e,t,n,s,r){us.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ys.x=r*us.x-s*us.y,Ys.y=s*us.x+r*us.y):Ys.copy(us),i.copy(e),i.x+=Ys.x,i.y+=Ys.y,i.applyMatrix4(Jh)}class Ef extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,h,l=_n,c=_n,d,m){super(null,a,o,h,l,c,s,r,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pc extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ds=new pt,Lc=new pt,qr=[],Ic=new Wi,bf=new pt,$s=new mt,Zs=new Fs;class Hn extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Ic.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(Ic)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Zs.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),e.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Lc.multiplyMatrices(n,ds),$s.matrixWorld=Lc,$s.raycast(e,qr);for(let a=0,o=qr.length;a<o;a++){const h=qr[a];h.instanceId=r,h.object=this,t.push(h)}qr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ef(new Float32Array(s*this.count),s,this.count,Dl,Wn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,h=s*e;r[h]=o,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const co=new D,Tf=new D,Af=new at;class Di{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=co.subVectors(n,t).cross(Tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Af.getNormalMatrix(e),s=this.coplanarPoint(co).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new Fs,Rf=new ve(.5,.5),$r=new D;class Hl{constructor(e=new Di,t=new Di,n=new Di,s=new Di,r=new Di,a=new Di){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],h=r[2],l=r[3],c=r[4],d=r[5],m=r[6],u=r[7],g=r[8],x=r[9],f=r[10],p=r[11],M=r[12],v=r[13],_=r[14],A=r[15];if(s[0].setComponents(l-a,u-c,p-g,A-M).normalize(),s[1].setComponents(l+a,u+c,p+g,A+M).normalize(),s[2].setComponents(l+o,u+d,p+x,A+v).normalize(),s[3].setComponents(l-o,u-d,p-x,A-v).normalize(),n)s[4].setComponents(h,m,f,_).normalize(),s[5].setComponents(l-h,u-m,p-f,A-_).normalize();else if(s[4].setComponents(l-h,u-m,p-f,A-_).normalize(),t===Xn)s[5].setComponents(l+h,u+m,p+f,A+_).normalize();else if(t===_a)s[5].setComponents(h,m,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);const t=Rf.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if($r.x=s.normal.x>0?e.max.x:e.min.x,$r.y=s.normal.y>0?e.max.y:e.min.y,$r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hi extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ya=new D,Sa=new D,Dc=new pt,Ks=new Vh,Zr=new Fs,ho=new D,Uc=new D;class Rs extends Ft{constructor(e=new Ut,t=new Hi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ya.fromBufferAttribute(t,s-1),Sa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ya.distanceTo(Sa);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,e.ray.intersectsSphere(Zr)===!1)return;Dc.copy(s).invert(),Ks.copy(e.ray).applyMatrix4(Dc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=this.isLineSegments?2:1,c=n.index,m=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=u,f=g-1;x<f;x+=l){const p=c.getX(x),M=c.getX(x+1),v=Kr(this,e,Ks,h,p,M,x);v&&t.push(v)}if(this.isLineLoop){const x=c.getX(g-1),f=c.getX(u),p=Kr(this,e,Ks,h,x,f,g-1);p&&t.push(p)}}else{const u=Math.max(0,a.start),g=Math.min(m.count,a.start+a.count);for(let x=u,f=g-1;x<f;x+=l){const p=Kr(this,e,Ks,h,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Kr(this,e,Ks,h,g-1,u,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Kr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(ya.fromBufferAttribute(o,s),Sa.fromBufferAttribute(o,r),t.distanceSqToSegment(ya,Sa,ho,Uc)>n)return;ho.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ho);if(!(l<e.near||l>e.far))return{distance:l,point:Uc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Nc=new D,Fc=new D;class Cf extends Rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nc.fromBufferAttribute(t,s),Fc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nc.distanceTo(Fc);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rn extends Qt{constructor(e,t,n,s,r,a,o,h,l){super(e,t,n,s,r,a,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qh extends Qt{constructor(e,t,n=Bi,s,r,a,o=_n,h=_n,l,c=pr,d=1){if(c!==pr&&c!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:t,depth:d};super(m,s,r,a,o,h,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class eu extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gi extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],h=[],l=new D,c=new ve;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let d=0,m=3;d<=t;d++,m+=3){const u=n+d/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[m]/e+1)/2,c.y=(a[m+1]/e+1)/2,h.push(c.x,c.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ue extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};const l=this;s=Math.floor(s),r=Math.floor(r);const c=[],d=[],m=[],u=[];let g=0;const x=[],f=n/2;let p=0;M(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(m,3)),this.setAttribute("uv",new gt(u,2));function M(){const _=new D,A=new D;let P=0;const I=(t-e)/n;for(let C=0;C<=r;C++){const E=[],y=C/r,L=y*(t-e)+e;for(let O=0;O<=s;O++){const X=O/s,Z=X*h+o,N=Math.sin(Z),B=Math.cos(Z);A.x=L*N,A.y=-y*n+f,A.z=L*B,d.push(A.x,A.y,A.z),_.set(N,I,B).normalize(),m.push(_.x,_.y,_.z),u.push(X,1-y),E.push(g++)}x.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){const y=x[E][C],L=x[E+1][C],O=x[E+1][C+1],X=x[E][C+1];(e>0||E!==0)&&(c.push(y,L,X),P+=3),(t>0||E!==r-1)&&(c.push(L,O,X),P+=3)}l.addGroup(p,P,0),p+=P}function v(_){const A=g,P=new ve,I=new D;let C=0;const E=_===!0?e:t,y=_===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,f*y,0),m.push(0,y,0),u.push(.5,.5),g++;const L=g;for(let O=0;O<=s;O++){const Z=O/s*h+o,N=Math.cos(Z),B=Math.sin(Z);I.x=E*B,I.y=f*y,I.z=E*N,d.push(I.x,I.y,I.z),m.push(0,y,0),P.x=N*.5+.5,P.y=B*.5*y+.5,u.push(P.x,P.y),g++}for(let O=0;O<s;O++){const X=A+O,Z=L+O;_===!0?c.push(Z,Z+1,X):c.push(Z+1,Z,X),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ue(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wt extends ue{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new wt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ra extends Ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),c(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const v=new D,_=new D,A=new D;for(let P=0;P<t.length;P+=3)u(t[P+0],v),u(t[P+1],_),u(t[P+2],A),h(v,_,A,M)}function h(M,v,_,A){const P=A+1,I=[];for(let C=0;C<=P;C++){I[C]=[];const E=M.clone().lerp(_,C/P),y=v.clone().lerp(_,C/P),L=P-C;for(let O=0;O<=L;O++)O===0&&C===P?I[C][O]=E:I[C][O]=E.clone().lerp(y,O/L)}for(let C=0;C<P;C++)for(let E=0;E<2*(P-C)-1;E++){const y=Math.floor(E/2);E%2===0?(m(I[C][y+1]),m(I[C+1][y]),m(I[C][y])):(m(I[C][y+1]),m(I[C+1][y+1]),m(I[C+1][y]))}}function l(M){const v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function c(){const M=new D;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=f(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;a.push(_,1-A)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){const v=a[M+0],_=a[M+2],A=a[M+4],P=Math.max(v,_,A),I=Math.min(v,_,A);P>.9&&I<.1&&(v<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function m(M){r.push(M.x,M.y,M.z)}function u(M,v){const _=M*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){const M=new D,v=new D,_=new D,A=new D,P=new ve,I=new ve,C=new ve;for(let E=0,y=0;E<r.length;E+=9,y+=6){M.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),P.set(a[y+0],a[y+1]),I.set(a[y+2],a[y+3]),C.set(a[y+4],a[y+5]),A.copy(M).add(v).add(_).divideScalar(3);const L=f(A);x(P,y+0,M,L),x(I,y+2,v,L),x(C,y+4,_,L)}}function x(M,v,_,A){A<0&&M.x===1&&(a[v]=M.x-1),_.x===0&&_.z===0&&(a[v]=A/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ra(e.vertices,e.indices,e.radius,e.details)}}class Gl extends Ra{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gl(e.radius,e.detail)}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,h=r-1,l;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);const c=n[s],m=n[s+1]-c,u=(a-c)/m;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),h=t||(a.isVector2?new ve:new D);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,s=[],r=[],a=[],o=new D,h=new pt;for(let u=0;u<=e;u++){const g=u/e;s[u]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE;const c=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);c<=l&&(l=c,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),m<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ut(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(h.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ut(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(h.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Vl extends jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t=new ve){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=h-this.aX,u=l-this.aY;h=m*c-u*d+this.aX,l=m*d+u*c+this.aY}return n.set(h,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Pf extends Vl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Wl(){let i=0,e=0,t=0,n=0;function s(r,a,o,h){i=r,e=o,t=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,l){s(a,o,l*(o-r),l*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,l,c,d){let m=(a-r)/l-(o-r)/(l+c)+(o-a)/c,u=(o-a)/c-(h-a)/(c+d)+(h-o)/d;m*=c,u*=c,s(a,o,m,u)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Jr=new D,uo=new Wl,fo=new Wl,po=new Wl;class Lf extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let l,c;this.closed||o>0?l=s[(o-1)%r]:(Jr.subVectors(s[0],s[1]).add(s[0]),l=Jr);const d=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(m),u),f=Math.pow(m.distanceToSquared(c),u);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),uo.initNonuniformCatmullRom(l.x,d.x,m.x,c.x,g,x,f),fo.initNonuniformCatmullRom(l.y,d.y,m.y,c.y,g,x,f),po.initNonuniformCatmullRom(l.z,d.z,m.z,c.z,g,x,f)}else this.curveType==="catmullrom"&&(uo.initCatmullRom(l.x,d.x,m.x,c.x,this.tension),fo.initCatmullRom(l.y,d.y,m.y,c.y,this.tension),po.initCatmullRom(l.z,d.z,m.z,c.z,this.tension));return n.set(uo.calc(h),fo.calc(h),po.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Oc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,h=i*o;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*o+r*i+t}function If(i,e){const t=1-i;return t*t*e}function Df(i,e){return 2*(1-i)*i*e}function Uf(i,e){return i*i*e}function ar(i,e,t,n){return If(i,e)+Df(i,t)+Uf(i,n)}function Nf(i,e){const t=1-i;return t*t*t*e}function Ff(i,e){const t=1-i;return 3*t*t*i*e}function Of(i,e){return 3*(1-i)*i*i*e}function zf(i,e){return i*i*i*e}function or(i,e,t,n,s){return Nf(i,e)+Ff(i,t)+Of(i,n)+zf(i,s)}class tu extends jn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(or(e,s.x,r.x,a.x,o.x),or(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bf extends jn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(or(e,s.x,r.x,a.x,o.x),or(e,s.y,r.y,a.y,o.y),or(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nu extends jn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kf extends jn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iu extends jn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hf extends jn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y),ar(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class su extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],l=s[a],c=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Oc(o,h.x,l.x,c.x,d.x),Oc(o,h.y,l.y,c.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ve().fromArray(s))}return this}}var gl=Object.freeze({__proto__:null,ArcCurve:Pf,CatmullRomCurve3:Lf,CubicBezierCurve:tu,CubicBezierCurve3:Bf,EllipseCurve:Vl,LineCurve:nu,LineCurve3:kf,QuadraticBezierCurve:iu,QuadraticBezierCurve3:Hf,SplineCurve:su});class Gf extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],h=o.getLength(),l=h===0?0:1-a/h;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,h=a.getPoints(o);for(let l=0;l<h.length;l++){const c=h[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new gl[s.type]().fromJSON(s))}return this}}class zc extends Gf{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new nu(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new iu(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new tu(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new su(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+o,t+h,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,h){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,s,r,a,o,h),this}absellipse(e,t,n,s,r,a,o,h){const l=new Vl(e,t,n,s,r,a,o,h);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ru extends zc{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new zc().fromJSON(s))}return this}}function Vf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=au(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,h,l;if(n&&(r=$f(i,e,r,t)),i.length>80*t){o=1/0,h=1/0;let c=-1/0,d=-1/0;for(let m=t;m<s;m+=t){const u=i[m],g=i[m+1];u<o&&(o=u),g<h&&(h=g),u>c&&(c=u),g>d&&(d=g)}l=Math.max(c-o,d-h),l=l!==0?32767/l:0}return xr(r,a,t,o,h,l,0),a}function au(i,e,t,n,s){let r;if(s===rp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Bc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Bc(a/n|0,i[a],i[a+1],r);return r&&Cs(r,r.next)&&(vr(r),r=r.next),r}function Vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Cs(t,t.next)||kt(t.prev,t,t.next)===0)){if(vr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Qf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const h=i.prev,l=i.next;if(r?Xf(i,n,s,r):Wf(i)){e.push(h.i,i.i,l.i),vr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Yf(Vi(i),e),xr(i,e,t,n,s,r,2)):a===2&&qf(i,e,t,n,s,r):xr(Vi(i),e,t,n,s,r,1);break}}}function Wf(i){const e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,h=t.y,l=n.y,c=Math.min(s,r,a),d=Math.min(o,h,l),m=Math.max(s,r,a),u=Math.max(o,h,l);let g=n.next;for(;g!==e;){if(g.x>=c&&g.x<=m&&g.y>=d&&g.y<=u&&tr(s,o,r,h,a,l,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(kt(s,r,a)>=0)return!1;const o=s.x,h=r.x,l=a.x,c=s.y,d=r.y,m=a.y,u=Math.min(o,h,l),g=Math.min(c,d,m),x=Math.max(o,h,l),f=Math.max(c,d,m),p=xl(u,g,e,t,n),M=xl(x,f,e,t,n);let v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&tr(o,c,h,d,l,m,v.x,v.y)&&kt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=u&&_.x<=x&&_.y>=g&&_.y<=f&&_!==s&&_!==a&&tr(o,c,h,d,l,m,_.x,_.y)&&kt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&tr(o,c,h,d,l,m,v.x,v.y)&&kt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=f&&_!==s&&_!==a&&tr(o,c,h,d,l,m,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Yf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Cs(n,s)&&lu(n,t,t.next,s)&&_r(n,s)&&_r(s,n)&&(e.push(n.i,t.i,s.i),vr(t),vr(t.next),t=i=s),t=t.next}while(t!==i);return Vi(t)}function qf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&np(a,o)){let h=cu(a,o);a=Vi(a,a.next),h=Vi(h,h.next),xr(a,e,t,n,s,r,0),xr(h,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $f(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,h=r<a-1?e[r+1]*n:i.length,l=au(i,o,h,n,!1);l===l.next&&(l.steiner=!0),s.push(tp(l))}s.sort(Zf);for(let r=0;r<s.length;r++)t=Kf(s[r],t);return t}function Zf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Kf(i,e){const t=Jf(i,e);if(!t)return e;const n=cu(t,i);return Vi(n,n.next),Vi(t,t.next)}function Jf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Cs(i,t))return t;do{if(Cs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,h=a.x,l=a.y;let c=1/0;t=a;do{if(n>=t.x&&t.x>=h&&n!==t.x&&ou(s<l?n:r,s,h,l,s<l?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);_r(t,i)&&(d<c||d===c&&(t.x>a.x||t.x===a.x&&jf(a,t)))&&(a=t,c=d)}t=t.next}while(t!==o);return a}function jf(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function Qf(i,e,t,n){let s=i;do s.z===0&&(s.z=xl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ep(s)}function ep(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let h=t;for(;o>0||h>0&&a;)o!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function xl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ou(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function tr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ou(i,e,t,n,s,r,a,o)}function np(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ip(i,e)&&(_r(i,e)&&_r(e,i)&&sp(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||Cs(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Cs(i,e){return i.x===e.x&&i.y===e.y}function lu(i,e,t,n){const s=Qr(kt(i,e,t)),r=Qr(kt(i,e,n)),a=Qr(kt(t,n,i)),o=Qr(kt(t,n,e));return!!(s!==r&&a!==o||s===0&&jr(i,t,e)||r===0&&jr(i,n,e)||a===0&&jr(t,i,n)||o===0&&jr(t,e,n))}function jr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qr(i){return i>0?1:i<0?-1:0}function ip(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function _r(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function sp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cu(i,e){const t=_l(i.i,i.x,i.y),n=_l(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bc(i,e,t,n){const s=_l(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _l(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ap{static triangulate(e,t,n=2){return Vf(e,t,n)}}class ms{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ms.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];kc(e),Hc(n,e);let a=e.length;t.forEach(kc);for(let h=0;h<t.length;h++)s.push(a),a+=t[h].length,Hc(n,t[h]);const o=ap.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}}function kc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Xl extends Ut{constructor(e=new ru([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,h=e.length;o<h;o++){const l=e[o];a(l)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function a(o){const h=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:op;let v,_=!1,A,P,I,C;p&&(v=p.getSpacedPoints(c),_=!0,m=!1,A=p.computeFrenetFrames(c,!1),P=new D,I=new D,C=new D),m||(f=0,u=0,g=0,x=0);const E=o.extractPoints(l);let y=E.shape;const L=E.holes;if(!ms.isClockWise(y)){y=y.reverse();for(let ie=0,se=L.length;ie<se;ie++){const ne=L[ie];ms.isClockWise(ne)&&(L[ie]=ne.reverse())}}function X(ie){const ne=10000000000000001e-36;let te=ie[0];for(let Me=1;Me<=ie.length;Me++){const de=Me%ie.length,we=ie[de],et=we.x-te.x,je=we.y-te.y,R=et*et+je*je,S=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(te.x),Math.abs(te.y)),V=ne*S*S;if(R<=V){ie.splice(de,1),Me--;continue}te=we}}X(y),L.forEach(X);const Z=L.length,N=y;for(let ie=0;ie<Z;ie++){const se=L[ie];y=y.concat(se)}function B(ie,se,ne){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(se,ne)}const W=y.length;function H(ie,se,ne){let te,Me,de;const we=ie.x-se.x,et=ie.y-se.y,je=ne.x-ie.x,R=ne.y-ie.y,S=we*we+et*et,V=we*R-et*je;if(Math.abs(V)>Number.EPSILON){const K=Math.sqrt(S),ce=Math.sqrt(je*je+R*R),j=se.x-et/K,ke=se.y+we/K,ye=ne.x-R/ce,Oe=ne.y+je/ce,ze=((ye-j)*R-(Oe-ke)*je)/(we*R-et*je);te=j+we*ze-ie.x,Me=ke+et*ze-ie.y;const fe=te*te+Me*Me;if(fe<=2)return new ve(te,Me);de=Math.sqrt(fe/2)}else{let K=!1;we>Number.EPSILON?je>Number.EPSILON&&(K=!0):we<-Number.EPSILON?je<-Number.EPSILON&&(K=!0):Math.sign(et)===Math.sign(R)&&(K=!0),K?(te=-et,Me=we,de=Math.sqrt(S)):(te=we,Me=et,de=Math.sqrt(S/2))}return new ve(te/de,Me/de)}const ae=[];for(let ie=0,se=N.length,ne=se-1,te=ie+1;ie<se;ie++,ne++,te++)ne===se&&(ne=0),te===se&&(te=0),ae[ie]=H(N[ie],N[ne],N[te]);const Q=[];let J,De=ae.concat();for(let ie=0,se=Z;ie<se;ie++){const ne=L[ie];J=[];for(let te=0,Me=ne.length,de=Me-1,we=te+1;te<Me;te++,de++,we++)de===Me&&(de=0),we===Me&&(we=0),J[te]=H(ne[te],ne[de],ne[we]);Q.push(J),De=De.concat(J)}let We;if(f===0)We=ms.triangulateShape(N,L);else{const ie=[],se=[];for(let ne=0;ne<f;ne++){const te=ne/f,Me=u*Math.cos(te*Math.PI/2),de=g*Math.sin(te*Math.PI/2)+x;for(let we=0,et=N.length;we<et;we++){const je=B(N[we],ae[we],de);be(je.x,je.y,-Me),te===0&&ie.push(je)}for(let we=0,et=Z;we<et;we++){const je=L[we];J=Q[we];const R=[];for(let S=0,V=je.length;S<V;S++){const K=B(je[S],J[S],de);be(K.x,K.y,-Me),te===0&&R.push(K)}te===0&&se.push(R)}}We=ms.triangulateShape(ie,se)}const lt=We.length,st=g+x;for(let ie=0;ie<W;ie++){const se=m?B(y[ie],De[ie],st):y[ie];_?(I.copy(A.normals[0]).multiplyScalar(se.x),P.copy(A.binormals[0]).multiplyScalar(se.y),C.copy(v[0]).add(I).add(P),be(C.x,C.y,C.z)):be(se.x,se.y,0)}for(let ie=1;ie<=c;ie++)for(let se=0;se<W;se++){const ne=m?B(y[se],De[se],st):y[se];_?(I.copy(A.normals[ie]).multiplyScalar(ne.x),P.copy(A.binormals[ie]).multiplyScalar(ne.y),C.copy(v[ie]).add(I).add(P),be(C.x,C.y,C.z)):be(ne.x,ne.y,d/c*ie)}for(let ie=f-1;ie>=0;ie--){const se=ie/f,ne=u*Math.cos(se*Math.PI/2),te=g*Math.sin(se*Math.PI/2)+x;for(let Me=0,de=N.length;Me<de;Me++){const we=B(N[Me],ae[Me],te);be(we.x,we.y,d+ne)}for(let Me=0,de=L.length;Me<de;Me++){const we=L[Me];J=Q[Me];for(let et=0,je=we.length;et<je;et++){const R=B(we[et],J[et],te);_?be(R.x,R.y+v[c-1].y,v[c-1].x+ne):be(R.x,R.y,d+ne)}}}Y(),ee();function Y(){const ie=s.length/3;if(m){let se=0,ne=W*se;for(let te=0;te<lt;te++){const Me=We[te];Ae(Me[2]+ne,Me[1]+ne,Me[0]+ne)}se=c+f*2,ne=W*se;for(let te=0;te<lt;te++){const Me=We[te];Ae(Me[0]+ne,Me[1]+ne,Me[2]+ne)}}else{for(let se=0;se<lt;se++){const ne=We[se];Ae(ne[2],ne[1],ne[0])}for(let se=0;se<lt;se++){const ne=We[se];Ae(ne[0]+W*c,ne[1]+W*c,ne[2]+W*c)}}n.addGroup(ie,s.length/3-ie,0)}function ee(){const ie=s.length/3;let se=0;ge(N,se),se+=N.length;for(let ne=0,te=L.length;ne<te;ne++){const Me=L[ne];ge(Me,se),se+=Me.length}n.addGroup(ie,s.length/3-ie,1)}function ge(ie,se){let ne=ie.length;for(;--ne>=0;){const te=ne;let Me=ne-1;Me<0&&(Me=ie.length-1);for(let de=0,we=c+f*2;de<we;de++){const et=W*de,je=W*(de+1),R=se+te+et,S=se+Me+et,V=se+Me+je,K=se+te+je;Ze(R,S,V,K)}}}function be(ie,se,ne){h.push(ie),h.push(se),h.push(ne)}function Ae(ie,se,ne){ct(ie),ct(se),ct(ne);const te=s.length/3,Me=M.generateTopUV(n,s,te-3,te-2,te-1);U(Me[0]),U(Me[1]),U(Me[2])}function Ze(ie,se,ne,te){ct(ie),ct(se),ct(te),ct(se),ct(ne),ct(te);const Me=s.length/3,de=M.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);U(de[0]),U(de[1]),U(de[3]),U(de[1]),U(de[2]),U(de[3])}function ct(ie){s.push(h[ie*3+0]),s.push(h[ie*3+1]),s.push(h[ie*3+2])}function U(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gl[s.type]().fromJSON(s)),new Xl(n,e.options)}}const op={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],h=e[n*3+1],l=e[s*3],c=e[s*3+1];return[new ve(r,a),new ve(o,h),new ve(l,c)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],h=e[t*3+2],l=e[n*3],c=e[n*3+1],d=e[n*3+2],m=e[s*3],u=e[s*3+1],g=e[s*3+2],x=e[r*3],f=e[r*3+1],p=e[r*3+2];return Math.abs(o-c)<Math.abs(a-l)?[new ve(a,1-h),new ve(l,1-d),new ve(m,1-g),new ve(x,1-p)]:[new ve(o,1-h),new ve(c,1-d),new ve(u,1-g),new ve(f,1-p)]}};function lp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ps extends Ra{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ps(e.radius,e.detail)}}class rn extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),l=o+1,c=h+1,d=e/o,m=t/h,u=[],g=[],x=[],f=[];for(let p=0;p<c;p++){const M=p*m-a;for(let v=0;v<l;v++){const _=v*d-r;g.push(_,-M,0),x.push(0,0,1),f.push(v/o),f.push(1-p/h)}}for(let p=0;p<h;p++)for(let M=0;M<o;M++){const v=M+l*p,_=M+l*(p+1),A=M+1+l*(p+1),P=M+1+l*p;u.push(v,_,P),u.push(_,A,P)}this.setIndex(u),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.width,e.height,e.widthSegments,e.heightSegments)}}class wi extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],h=[],l=[],c=[];let d=e;const m=(t-e)/s,u=new D,g=new ve;for(let x=0;x<=s;x++){for(let f=0;f<=n;f++){const p=r+f/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),h.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,c.push(g.x,g.y)}d+=m}for(let x=0;x<s;x++){const f=x*(n+1);for(let p=0;p<n;p++){const M=p+f,v=M,_=M+n+1,A=M+n+2,P=M+1;o.push(v,_,P),o.push(_,A,P)}}this.setIndex(o),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class He extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(a+o,Math.PI);let l=0;const c=[],d=new D,m=new D,u=[],g=[],x=[],f=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&h===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const P=A/t;d.x=-e*Math.cos(s+P*r)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(s+P*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),m.copy(d).normalize(),x.push(m.x,m.y,m.z),f.push(P+_,1-v),M.push(l++)}c.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const v=c[p][M+1],_=c[p][M],A=c[p+1][M],P=c[p+1][M+1];(p!==0||a>0)&&u.push(v,_,P),(p!==n-1||h<Math.PI)&&u.push(_,A,P)}this.setIndex(u),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new He(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zt extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],h=[],l=[],c=new D,d=new D,m=new D;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){const x=g/s*r,f=u/n*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(x),d.y=(e+t*Math.cos(f))*Math.sin(x),d.z=t*Math.sin(f),o.push(d.x,d.y,d.z),c.x=e*Math.cos(x),c.y=e*Math.sin(x),m.subVectors(d,c).normalize(),h.push(m.x,m.y,m.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){const x=(s+1)*u+g-1,f=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,M=(s+1)*u+g;a.push(x,f,M),a.push(f,p,M)}this.setIndex(a),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class nt extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bh,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cp extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hp extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ca extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class up extends Ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const mo=new pt,Gc=new D,Vc=new D;class Yl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hl,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class dp extends Yl{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ts*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class hu extends Ca{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new dp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Wc=new pt,Js=new D,go=new D;class fp extends Yl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Js.setFromMatrixPosition(e.matrixWorld),n.position.copy(Js),go.copy(n.position),go.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(go),n.updateMatrixWorld(),s.makeTranslation(-Js.x,-Js.y,-Js.z),Wc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc,n.coordinateSystem,n.reversedDepth)}}class lr extends Ca{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class uu extends Zh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class pp extends Yl{constructor(){super(new uu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xc extends Ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new pp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class mp extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class gp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Yc(i,e,t,n){const s=xp(n);switch(t){case Fh:return i*e;case Dl:return i*e/s.components*s.byteLength;case Ul:return i*e/s.components*s.byteLength;case zh:return i*e*2/s.components*s.byteLength;case Nl:return i*e*2/s.components*s.byteLength;case Oh:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Fl:return i*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:case Wo:return Math.max(i,16)*Math.max(e,8)/4;case Ho:case Vo:return Math.max(i,8)*Math.max(e,8)/2;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ll:case cl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ul:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xp(i){switch(i){case Zn:case Ih:return{byteLength:1,components:1};case dr:case Dh:case Sr:return{byteLength:2,components:1};case Ll:case Il:return{byteLength:2,components:4};case Bi:case Pl:case Wn:return{byteLength:4,components:1};case Uh:case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cl);function du(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _p(i){const e=new WeakMap;function t(o,h){const l=o.array,c=o.usage,d=l.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,l,c),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,h,l){const c=h.array,d=h.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,c);else{d.sort((u,g)=>u.start-g.start);let m=0;for(let u=1;u<d.length;u++){const g=d[m],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++m,d[m]=x)}d.length=m+1;for(let u=0,g=d.length;u<g;u++){const x=d[u];i.bufferSubData(l,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,h),l.version=o.version}}return{get:s,remove:r,update:a}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gp=`#define PI 3.141592653589793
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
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
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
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
#endif`,x0=`struct PhysicalMaterial {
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
}`,_0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,Bm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,Ym=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:vp,alphahash_pars_fragment:Mp,alphamap_fragment:yp,alphamap_pars_fragment:Sp,alphatest_fragment:wp,alphatest_pars_fragment:Ep,aomap_fragment:bp,aomap_pars_fragment:Tp,batching_pars_vertex:Ap,batching_vertex:Rp,begin_vertex:Cp,beginnormal_vertex:Pp,bsdfs:Lp,iridescence_fragment:Ip,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:zp,color_pars_fragment:Bp,color_pars_vertex:kp,color_vertex:Hp,common:Gp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:Yp,emissivemap_fragment:qp,emissivemap_pars_fragment:$p,colorspace_fragment:Zp,colorspace_pars_fragment:Kp,envmap_fragment:Jp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Qp,envmap_pars_vertex:e0,envmap_physical_pars_fragment:u0,envmap_vertex:t0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:s0,fog_pars_fragment:r0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:o0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:h0,lights_toon_fragment:d0,lights_toon_pars_fragment:f0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:x0,lights_fragment_begin:_0,lights_fragment_maps:v0,lights_fragment_end:M0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:E0,map_fragment:b0,map_pars_fragment:T0,map_particle_fragment:A0,map_particle_pars_fragment:R0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:P0,morphinstance_vertex:L0,morphcolor_vertex:I0,morphnormal_vertex:D0,morphtarget_pars_vertex:U0,morphtarget_vertex:N0,normal_fragment_begin:F0,normal_fragment_maps:O0,normal_pars_fragment:z0,normal_pars_vertex:B0,normal_vertex:k0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:Y0,packing:q0,premultiplied_alpha_fragment:$0,project_vertex:Z0,dithering_fragment:K0,dithering_pars_fragment:J0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:em,shadowmap_pars_vertex:tm,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:am,skinnormal_vertex:om,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:hm,tonemapping_pars_fragment:um,transmission_fragment:dm,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:xm,background_vert:_m,background_frag:vm,backgroundCube_vert:Mm,backgroundCube_frag:ym,cube_vert:Sm,cube_frag:wm,depth_vert:Em,depth_frag:bm,distanceRGBA_vert:Tm,distanceRGBA_frag:Am,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Im,meshbasic_frag:Dm,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:zm,meshnormal_frag:Bm,meshphong_vert:km,meshphong_frag:Hm,meshphysical_vert:Gm,meshphysical_frag:Vm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:Ym,points_frag:qm,shadow_vert:$m,shadow_frag:Zm,sprite_vert:Km,sprite_frag:Jm},Re={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Gn={basic:{uniforms:nn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:nn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:nn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:nn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:nn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:nn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:nn([Re.points,Re.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:nn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:nn([Re.common,Re.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:nn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:nn([Re.sprite,Re.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:nn([Re.common,Re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:nn([Re.lights,Re.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Gn.physical={uniforms:nn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const ea={r:0,b:0,g:0},Li=new vn,jm=new pt;function Qm(i,e,t,n,s,r,a){const o=new Ge(0);let h=r===!0?0:1,l,c,d=null,m=0,u=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1;const A=g(v);A===null?p(o,h):A&&A.isColor&&(p(A,1),_=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(v,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===Aa)?(c===void 0&&(c=new mt(new Jn(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:As(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Li.copy(_.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),c.material.uniforms.envMap.value=A,c.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler(Li)),c.material.toneMapped=vt.getTransfer(A.colorSpace)!==Tt,(d!==A||m!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=A,m=A.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new mt(new rn(2,2),new Kn({name:"BackgroundMaterial",uniforms:As(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=vt.getTransfer(A.colorSpace)!==Tt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||m!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=A,m=A.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(ea,$h(i)),n.buffers.color.setClear(ea.r,ea.g,ea.b,_,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),h=_,p(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,p(o,h)},render:x,addToRenderList:f,dispose:M}}function eg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null);let r=s,a=!1;function o(y,L,O,X,Z){let N=!1;const B=d(X,O,L);r!==B&&(r=B,l(r.object)),N=u(y,X,O,Z),N&&g(y,X,O,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,_(y,L,O,X),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function h(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function c(y){return i.deleteVertexArray(y)}function d(y,L,O){const X=O.wireframe===!0;let Z=n[y.id];Z===void 0&&(Z={},n[y.id]=Z);let N=Z[L.id];N===void 0&&(N={},Z[L.id]=N);let B=N[X];return B===void 0&&(B=m(h()),N[X]=B),B}function m(y){const L=[],O=[],X=[];for(let Z=0;Z<t;Z++)L[Z]=0,O[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:X,object:y,attributes:{},index:null}}function u(y,L,O,X){const Z=r.attributes,N=L.attributes;let B=0;const W=O.getAttributes();for(const H in W)if(W[H].location>=0){const Q=Z[H];let J=N[H];if(J===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),Q===void 0||Q.attribute!==J||J&&Q.data!==J.data)return!0;B++}return r.attributesNum!==B||r.index!==X}function g(y,L,O,X){const Z={},N=L.attributes;let B=0;const W=O.getAttributes();for(const H in W)if(W[H].location>=0){let Q=N[H];Q===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));const J={};J.attribute=Q,Q&&Q.data&&(J.data=Q.data),Z[H]=J,B++}r.attributes=Z,r.attributesNum=B,r.index=X}function x(){const y=r.newAttributes;for(let L=0,O=y.length;L<O;L++)y[L]=0}function f(y){p(y,0)}function p(y,L){const O=r.newAttributes,X=r.enabledAttributes,Z=r.attributeDivisors;O[y]=1,X[y]===0&&(i.enableVertexAttribArray(y),X[y]=1),Z[y]!==L&&(i.vertexAttribDivisor(y,L),Z[y]=L)}function M(){const y=r.newAttributes,L=r.enabledAttributes;for(let O=0,X=L.length;O<X;O++)L[O]!==y[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function v(y,L,O,X,Z,N,B){B===!0?i.vertexAttribIPointer(y,L,O,Z,N):i.vertexAttribPointer(y,L,O,X,Z,N)}function _(y,L,O,X){x();const Z=X.attributes,N=O.getAttributes(),B=L.defaultAttributeValues;for(const W in N){const H=N[W];if(H.location>=0){let ae=Z[W];if(ae===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),ae!==void 0){const Q=ae.normalized,J=ae.itemSize,De=e.get(ae);if(De===void 0)continue;const We=De.buffer,lt=De.type,st=De.bytesPerElement,Y=lt===i.INT||lt===i.UNSIGNED_INT||ae.gpuType===Pl;if(ae.isInterleavedBufferAttribute){const ee=ae.data,ge=ee.stride,be=ae.offset;if(ee.isInstancedInterleavedBuffer){for(let Ae=0;Ae<H.locationSize;Ae++)p(H.location+Ae,ee.meshPerAttribute);y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ae=0;Ae<H.locationSize;Ae++)f(H.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Ae=0;Ae<H.locationSize;Ae++)v(H.location+Ae,J/H.locationSize,lt,Q,ge*st,(be+J/H.locationSize*Ae)*st,Y)}else{if(ae.isInstancedBufferAttribute){for(let ee=0;ee<H.locationSize;ee++)p(H.location+ee,ae.meshPerAttribute);y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ee=0;ee<H.locationSize;ee++)f(H.location+ee);i.bindBuffer(i.ARRAY_BUFFER,We);for(let ee=0;ee<H.locationSize;ee++)v(H.location+ee,J/H.locationSize,lt,Q,J*st,J/H.locationSize*ee*st,Y)}}else if(B!==void 0){const Q=B[W];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(H.location,Q);break;case 3:i.vertexAttrib3fv(H.location,Q);break;case 4:i.vertexAttrib4fv(H.location,Q);break;default:i.vertexAttrib1fv(H.location,Q)}}}}M()}function A(){C();for(const y in n){const L=n[y];for(const O in L){const X=L[O];for(const Z in X)c(X[Z].object),delete X[Z];delete L[O]}delete n[y]}}function P(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const O in L){const X=L[O];for(const Z in X)c(X[Z].object),delete X[Z];delete L[O]}delete n[y.id]}function I(y){for(const L in n){const O=n[L];if(O[y.id]===void 0)continue;const X=O[y.id];for(const Z in X)c(X[Z].object),delete X[Z];delete O[y.id]}}function C(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:f,disableUnusedAttributes:M}}function tg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let g=0;g<d;g++)u+=c[g];t.update(u,n,1)}function h(l,c,d,m){if(d===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)a(l[g],c[g],m[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,c,0,m,0,d);let g=0;for(let x=0;x<d;x++)g+=c[x]*m[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function ng(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Bn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){const C=I===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Zn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Wn&&!C)}function h(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const d=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:P}}function ig(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Di,o=new at,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){const u=d.length!==0||m||n!==0||s;return s=m,n=d.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){t=c(d,m,0)},this.setState=function(d,m,u){const g=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?c(null):l();else{const M=r?0:n,v=M*4;let _=p.clippingState||null;h.value=_,_=c(g,m,v,u);for(let A=0;A!==v;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(d,m,u,g){const x=d!==null?d.length:0;let f=null;if(x!==0){if(f=h.value,g!==!0||f===null){const p=u+x*4,M=m.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<p)&&(f=new Float32Array(p));for(let v=0,_=u;v!==x;++v,_+=4)a.copy(d[v]).applyMatrix4(M,o),a.normal.toArray(f,_),f[_+3]=a.constant}h.value=f,h.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function sg(i){let e=new WeakMap;function t(a,o){return o===zo?a.mapping=ws:o===Bo&&(a.mapping=Es),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===zo||o===Bo)if(e.has(a)){const h=e.get(a).texture;return t(h,a.mapping)}else{const h=a.image;if(h&&h.height>0){const l=new Mf(h.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const gs=4,qc=[.125,.215,.35,.446,.526,.582],Fi=20,xo=new uu,$c=new Ge;let _o=null,vo=0,Mo=0,yo=!1;const Ui=(1+Math.sqrt(5))/2,fs=1/Ui,Zc=[new D(-Ui,fs,0),new D(Ui,fs,0),new D(-fs,0,Ui),new D(fs,0,Ui),new D(0,Ui,-fs),new D(0,Ui,fs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],rg=new D;class Kc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=rg}=r;_o=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_o,vo,Mo),this._renderer.xr.enabled=yo,e.scissorTest=!1,ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ws||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_o=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Sr,format:Bn,colorSpace:bs,depthBuffer:!1},s=Jc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ag(r)),this._blurMaterial=og(r,e,t)}return s}_compileMaterial(e){const t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,xo)}_sceneToCubeUV(e,t,n,s,r){const h=new ln(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,m=d.autoClear,u=d.toneMapping;d.getClearColor($c),d.toneMapping=yi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const x=new St({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),f=new mt(new Jn,x);let p=!1;const M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy($c),p=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(h.up.set(0,l[v],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+c[v],r.y,r.z)):_===1?(h.up.set(0,0,l[v]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+c[v],r.z)):(h.up.set(0,l[v],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+c[v]));const A=this._cubeSize;ta(s,_*A,v>2?A:0,A,A),d.setRenderTarget(s),p&&d.render(f,h),d.render(e,h)}f.geometry.dispose(),f.material.dispose(),d.toneMapping=u,d.autoClear=m,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ws||e.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const h=this._cubeSize;ta(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,xo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zc[(s-r-1)%Zc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const h=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new mt(this._lodPlanes[s],l),m=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Fi-1),x=r/g,f=isFinite(r)?1+Math.floor(c*x):Fi;f>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Fi}`);const p=[];let M=0;for(let I=0;I<Fi;++I){const C=I/x,E=Math.exp(-C*C/2);p.push(E),I===0?M+=E:I<f&&(M+=2*E)}for(let I=0;I<p.length;I++)p[I]=p[I]/M;m.envMap.value=e.texture,m.samples.value=f,m.weights.value=p,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);const{_lodMax:v}=this;m.dTheta.value=g,m.mipInt.value=v-n;const _=this._sizeLods[s],A=3*_*(s>v-gs?s-v+gs:0),P=4*(this._cubeSize-_);ta(t,A,P,3*_,2*_),h.setRenderTarget(t),h.render(d,xo)}}function ag(i){const e=[],t=[],n=[];let s=i;const r=i-gs+1+qc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let h=1/o;a>i-gs?h=qc[a-i+gs-1]:a===0&&(h=0),n.push(h);const l=1/(o-2),c=-l,d=1+l,m=[c,c,d,c,d,d,c,c,d,d,c,d],u=6,g=6,x=3,f=2,p=1,M=new Float32Array(x*g*u),v=new Float32Array(f*g*u),_=new Float32Array(p*g*u);for(let P=0;P<u;P++){const I=P%3*2/3-1,C=P>2?0:-1,E=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];M.set(E,x*g*P),v.set(m,f*g*P);const y=[P,P,P,P,P,P];_.set(y,p*g*P)}const A=new Ut;A.setAttribute("position",new un(M,x)),A.setAttribute("uv",new un(v,f)),A.setAttribute("faceIndex",new un(_,p)),e.push(A),s>gs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jc(i,e,t){const n=new ki(i,e,t);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function og(i,e,t){const n=new Float32Array(Fi),s=new D(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function jc(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Qc(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function lg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const h=o.mapping,l=h===zo||h===Bo,c=h===ws||h===Es;if(l||c){let d=e.get(o);const m=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return t===null&&(t=new Kc(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const u=o.image;return l&&u&&u.height>0||c&&u&&s(u)?(t===null&&(t=new Kc(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let h=0;const l=6;for(let c=0;c<l;c++)o[c]!==void 0&&h++;return h===l}function r(o){const h=o.target;h.removeEventListener("dispose",r);const l=e.get(h);l!==void 0&&(e.delete(h),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function cg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function hg(i,e,t,n){const s={},r=new WeakMap;function a(d){const m=d.target;m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id];const u=r.get(m);u&&(e.remove(u),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(d,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,t.memory.geometries++),m}function h(d){const m=d.attributes;for(const u in m)e.update(m[u],i.ARRAY_BUFFER)}function l(d){const m=[],u=d.index,g=d.attributes.position;let x=0;if(u!==null){const M=u.array;x=u.version;for(let v=0,_=M.length;v<_;v+=3){const A=M[v+0],P=M[v+1],I=M[v+2];m.push(A,P,P,I,I,A)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const A=v+0,P=v+1,I=v+2;m.push(A,P,P,I,I,A)}}else return;const f=new(Hh(m)?qh:Yh)(m,1);f.version=x;const p=r.get(d);p&&e.remove(p),r.set(d,f)}function c(d){const m=r.get(d);if(m){const u=d.index;u!==null&&m.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:h,getWireframeAttribute:c}}function ug(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function h(m,u){i.drawElements(n,u,r,m*a),t.update(u,n,1)}function l(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*a,g),t.update(u,n,g))}function c(m,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let f=0;for(let p=0;p<g;p++)f+=u[p];t.update(f,n,1)}function d(m,u,g,x){if(g===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<m.length;p++)l(m[p]/a,u[p],x[p]);else{f.multiDrawElementsInstancedWEBGL(n,u,0,r,m,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=u[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function dg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fg(i,e,t){const n=new WeakMap,s=new At;function r(a,o,h){const l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let m=n.get(o);if(m===void 0||m.count!==d){let y=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var u=y;m!==void 0&&m.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),f===!0&&(_=3);let A=o.attributes.position.count*_,P=1;A>e.maxTextureSize&&(P=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const I=new Float32Array(A*P*4*d),C=new Gh(I,A,P,d);C.type=Wn,C.needsUpdate=!0;const E=_*4;for(let L=0;L<d;L++){const O=p[L],X=M[L],Z=v[L],N=A*P*4*L;for(let B=0;B<O.count;B++){const W=B*E;g===!0&&(s.fromBufferAttribute(O,B),I[N+W+0]=s.x,I[N+W+1]=s.y,I[N+W+2]=s.z,I[N+W+3]=0),x===!0&&(s.fromBufferAttribute(X,B),I[N+W+4]=s.x,I[N+W+5]=s.y,I[N+W+6]=s.z,I[N+W+7]=0),f===!0&&(s.fromBufferAttribute(Z,B),I[N+W+8]=s.x,I[N+W+9]=s.y,I[N+W+10]=s.z,I[N+W+11]=Z.itemSize===4?s.w:1)}}m={count:d,texture:C,size:new ve(A,P)},n.set(o,m),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let f=0;f<l.length;f++)g+=l[f];const x=o.morphTargetsRelative?1:1-g;h.getUniforms().setValue(i,"morphTargetBaseInfluence",x),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function pg(i,e,t,n){let s=new WeakMap;function r(h){const l=n.render.frame,c=h.geometry,d=e.get(h,c);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==l&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,l))),h.isSkinnedMesh){const m=h.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return d}function a(){s=new WeakMap}function o(h){const l=h.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const fu=new Qt,eh=new Qh(1,1),pu=new Gh,mu=new nf,gu=new Kh,th=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Os(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pa(i,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function _g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function vg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;rh.set(n),i.uniformMatrix2fv(this.addr,!1,rh),Yt(t,n)}}function Mg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;sh.set(n),i.uniformMatrix3fv(this.addr,!1,sh),Yt(t,n)}}function yg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;ih.set(n),i.uniformMatrix4fv(this.addr,!1,ih),Yt(t,n)}}function Sg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function Eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function Tg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function Rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Pg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eh.compareFunction=kh,r=eh):r=fu,t.setTexture2D(e||r,s)}function Lg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mu,s)}function Ig(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||gu,s)}function Dg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pu,s)}function Ug(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return xg;case 35666:return _g;case 35674:return vg;case 35675:return Mg;case 35676:return yg;case 5124:case 35670:return Sg;case 35667:case 35671:return wg;case 35668:case 35672:return Eg;case 35669:case 35673:return bg;case 5125:return Tg;case 36294:return Ag;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ng(i,e){i.uniform1fv(this.addr,e)}function Fg(i,e){const t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function Og(i,e){const t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function zg(i,e){const t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function Bg(i,e){const t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kg(i,e){const t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hg(i,e){const t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gg(i,e){i.uniform1iv(this.addr,e)}function Vg(i,e){i.uniform2iv(this.addr,e)}function Wg(i,e){i.uniform3iv(this.addr,e)}function Xg(i,e){i.uniform4iv(this.addr,e)}function Yg(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function $g(i,e){i.uniform3uiv(this.addr,e)}function Zg(i,e){i.uniform4uiv(this.addr,e)}function Kg(i,e,t){const n=this.cache,s=e.length,r=Pa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||fu,r[a])}function Jg(i,e,t){const n=this.cache,s=e.length,r=Pa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mu,r[a])}function jg(i,e,t){const n=this.cache,s=e.length,r=Pa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||gu,r[a])}function Qg(i,e,t){const n=this.cache,s=e.length,r=Pa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pu,r[a])}function ex(i){switch(i){case 5126:return Ng;case 35664:return Fg;case 35665:return Og;case 35666:return zg;case 35674:return Bg;case 35675:return kg;case 35676:return Hg;case 5124:case 35670:return Gg;case 35667:case 35671:return Vg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return Yg;case 36294:return qg;case 36295:return $g;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}class tx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ug(t.type)}}class nx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ex(t.type)}}class ix{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const So=/(\w+)(\])?(\[|\.)?/g;function ah(i,e){i.seq.push(e),i.map[e.id]=e}function sx(i,e,t){const n=i.name,s=n.length;for(So.lastIndex=0;;){const r=So.exec(n),a=So.lastIndex;let o=r[1];const h=r[2]==="]",l=r[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===s){ah(t,l===void 0?new tx(o,i,e):new nx(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new ix(o),ah(t,d)),t=d}}}class fa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);sx(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function oh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const rx=37297;let ax=0;function ox(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const lh=new at;function lx(i){vt._getMatrix(lh,vt.workingColorSpace,i);const e=`mat3( ${lh.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ch(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ox(i.getShaderSource(e),o)}else return r}function cx(i,e){const t=lx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hx(i,e){let t;switch(e){case md:t="Linear";break;case gd:t="Reinhard";break;case xd:t="Cineon";break;case Ph:t="ACESFilmic";break;case vd:t="AgX";break;case Md:t="Neutral";break;case _d:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const na=new D;function ux(){vt.getLuminanceCoefficients(na);const i=na.x.toFixed(4),e=na.y.toFixed(4),t=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function fx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function px(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function nr(i){return i!==""}function hh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(i){return i.replace(mx,xx)}const gx=new Map;function xx(i,e){let t=ot[e];if(t===void 0){const n=gx.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vl(t)}const _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(_x,vx)}function vx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Mx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ah?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function yx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ws:case Es:e="ENVMAP_TYPE_CUBE";break;case Aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Es&&(e="ENVMAP_MODE_REFRACTION"),e}function wx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ch:e="ENVMAP_BLENDING_MULTIPLY";break;case fd:e="ENVMAP_BLENDING_MIX";break;case pd:e="ENVMAP_BLENDING_ADD";break}return e}function Ex(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bx(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const h=Mx(t),l=yx(t),c=Sx(t),d=wx(t),m=Ex(t),u=dx(t),g=fx(r),x=s.createProgram();let f,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(nr).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(nr).join(`
`),p.length>0&&(p+=`
`)):(f=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),p=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?ot.tonemapping_pars_fragment:"",t.toneMapping!==yi?hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,cx("linearToOutputTexel",t.outputColorSpace),ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nr).join(`
`)),a=vl(a),a=hh(a,t),a=uh(a,t),o=vl(o),o=hh(o,t),o=uh(o,t),a=dh(a),o=dh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+f+a,_=M+p+o,A=oh(s,s.VERTEX_SHADER,v),P=oh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(L){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(A)||"",Z=s.getShaderInfoLog(P)||"",N=O.trim(),B=X.trim(),W=Z.trim();let H=!0,ae=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,P);else{const Q=ch(s,A,"vertex"),J=ch(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+Q+`
`+J)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||W==="")&&(ae=!1);ae&&(L.diagnostics={runnable:H,programLog:N,vertexShader:{log:B,prefix:f},fragmentShader:{log:W,prefix:p}})}s.deleteShader(A),s.deleteShader(P),C=new fa(s,x),E=px(s,x)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,rx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ax++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=P,this}let Tx=0;class Ax{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Rx(e),t.set(e,n)),n}}class Rx{constructor(e){this.id=Tx++,this.code=e,this.usedTimes=0}}function Cx(i,e,t,n,s,r,a){const o=new Wh,h=new Ax,l=new Set,c=[],d=s.logarithmicDepthBuffer,m=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function f(E,y,L,O,X){const Z=O.fog,N=X.geometry,B=E.isMeshStandardMaterial?O.environment:null,W=(E.isMeshStandardMaterial?t:e).get(E.envMap||B),H=W&&W.mapping===Aa?W.image.height:null,ae=g[E.type];E.precision!==null&&(u=s.getMaxPrecision(E.precision),u!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));const Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,J=Q!==void 0?Q.length:0;let De=0;N.morphAttributes.position!==void 0&&(De=1),N.morphAttributes.normal!==void 0&&(De=2),N.morphAttributes.color!==void 0&&(De=3);let We,lt,st,Y;if(ae){const Mt=Gn[ae];We=Mt.vertexShader,lt=Mt.fragmentShader}else We=E.vertexShader,lt=E.fragmentShader,h.update(E),st=h.getVertexShaderID(E),Y=h.getFragmentShaderID(E);const ee=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),be=X.isInstancedMesh===!0,Ae=X.isBatchedMesh===!0,Ze=!!E.map,ct=!!E.matcap,U=!!W,ie=!!E.aoMap,se=!!E.lightMap,ne=!!E.bumpMap,te=!!E.normalMap,Me=!!E.displacementMap,de=!!E.emissiveMap,we=!!E.metalnessMap,et=!!E.roughnessMap,je=E.anisotropy>0,R=E.clearcoat>0,S=E.dispersion>0,V=E.iridescence>0,K=E.sheen>0,ce=E.transmission>0,j=je&&!!E.anisotropyMap,ke=R&&!!E.clearcoatMap,ye=R&&!!E.clearcoatNormalMap,Oe=R&&!!E.clearcoatRoughnessMap,ze=V&&!!E.iridescenceMap,fe=V&&!!E.iridescenceThicknessMap,Ie=K&&!!E.sheenColorMap,Ke=K&&!!E.sheenRoughnessMap,Ve=!!E.specularMap,Ce=!!E.specularColorMap,rt=!!E.specularIntensityMap,z=ce&&!!E.transmissionMap,_e=ce&&!!E.thicknessMap,Ee=!!E.gradientMap,Ne=!!E.alphaMap,pe=E.alphaTest>0,oe=!!E.alphaHash,Be=!!E.extensions;let tt=yi;E.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(tt=i.toneMapping);const Lt={shaderID:ae,shaderType:E.type,shaderName:E.name,vertexShader:We,fragmentShader:lt,defines:E.defines,customVertexShaderID:st,customFragmentShaderID:Y,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:Ae,batchingColor:Ae&&X._colorsTexture!==null,instancing:be,instancingColor:be&&X.instanceColor!==null,instancingMorph:be&&X.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:bs,alphaToCoverage:!!E.alphaToCoverage,map:Ze,matcap:ct,envMap:U,envMapMode:U&&W.mapping,envMapCubeUVHeight:H,aoMap:ie,lightMap:se,bumpMap:ne,normalMap:te,displacementMap:m&&Me,emissiveMap:de,normalMapObjectSpace:te&&E.normalMapType===Ed,normalMapTangentSpace:te&&E.normalMapType===Bh,metalnessMap:we,roughnessMap:et,anisotropy:je,anisotropyMap:j,clearcoat:R,clearcoatMap:ke,clearcoatNormalMap:ye,clearcoatRoughnessMap:Oe,dispersion:S,iridescence:V,iridescenceMap:ze,iridescenceThicknessMap:fe,sheen:K,sheenColorMap:Ie,sheenRoughnessMap:Ke,specularMap:Ve,specularColorMap:Ce,specularIntensityMap:rt,transmission:ce,transmissionMap:z,thicknessMap:_e,gradientMap:Ee,opaque:E.transparent===!1&&E.blending===_s&&E.alphaToCoverage===!1,alphaMap:Ne,alphaTest:pe,alphaHash:oe,combine:E.combine,mapUv:Ze&&x(E.map.channel),aoMapUv:ie&&x(E.aoMap.channel),lightMapUv:se&&x(E.lightMap.channel),bumpMapUv:ne&&x(E.bumpMap.channel),normalMapUv:te&&x(E.normalMap.channel),displacementMapUv:Me&&x(E.displacementMap.channel),emissiveMapUv:de&&x(E.emissiveMap.channel),metalnessMapUv:we&&x(E.metalnessMap.channel),roughnessMapUv:et&&x(E.roughnessMap.channel),anisotropyMapUv:j&&x(E.anisotropyMap.channel),clearcoatMapUv:ke&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:ye&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&x(E.sheenRoughnessMap.channel),specularMapUv:Ve&&x(E.specularMap.channel),specularColorMapUv:Ce&&x(E.specularColorMap.channel),specularIntensityMapUv:rt&&x(E.specularIntensityMap.channel),transmissionMapUv:z&&x(E.transmissionMap.channel),thicknessMapUv:_e&&x(E.thicknessMap.channel),alphaMapUv:Ne&&x(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(te||je),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!N.attributes.uv&&(Ze||Ne),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:X.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:De,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ze&&E.map.isVideoTexture===!0&&vt.getTransfer(E.map.colorSpace)===Tt,decodeVideoTextureEmissive:de&&E.emissiveMap.isVideoTexture===!0&&vt.getTransfer(E.emissiveMap.colorSpace)===Tt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Wt,flipSided:E.side===sn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Be&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&E.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)y.push(L),y.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(M(y,E),v(y,E),y.push(i.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function M(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function v(E,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),E.push(o.mask)}function _(E){const y=g[E.type];let L;if(y){const O=Gn[y];L=gf.clone(O.uniforms)}else L=E.uniforms;return L}function A(E,y){let L;for(let O=0,X=c.length;O<X;O++){const Z=c[O];if(Z.cacheKey===y){L=Z,++L.usedTimes;break}}return L===void 0&&(L=new bx(i,y,E,r),c.push(L)),L}function P(E){if(--E.usedTimes===0){const y=c.indexOf(E);c[y]=c[c.length-1],c.pop(),E.destroy()}}function I(E){h.remove(E)}function C(){h.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:P,releaseShaderCache:I,programs:c,dispose:C}}function Px(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ph(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,m,u,g,x,f){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:m,material:u,groupOrder:g,renderOrder:d.renderOrder,z:x,group:f},i[e]=p):(p.id=d.id,p.object=d,p.geometry=m,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=f),e++,p}function o(d,m,u,g,x,f){const p=a(d,m,u,g,x,f);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):t.push(p)}function h(d,m,u,g,x,f){const p=a(d,m,u,g,x,f);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,m){t.length>1&&t.sort(d||Lx),n.length>1&&n.sort(m||ph),s.length>1&&s.sort(m||ph)}function c(){for(let d=e,m=i.length;d<m;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:c,sort:l}}function Ix(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new mh,i.set(n,[a])):s>=r.length?(a=new mh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Dx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ge};break;case"SpotLight":t={position:new D,direction:new D,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Ux(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Nx=0;function Fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ox(i){const e=new Dx,t=Ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new pt,a=new pt;function o(l){let c=0,d=0,m=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let u=0,g=0,x=0,f=0,p=0,M=0,v=0,_=0,A=0,P=0,I=0;l.sort(Fx);for(let E=0,y=l.length;E<y;E++){const L=l[E],O=L.color,X=L.intensity,Z=L.distance,N=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=O.r*X,d+=O.g*X,m+=O.b*X;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],X);I++}else if(L.isDirectionalLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,H=t.get(L);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.directionalShadow[u]=H,n.directionalShadowMap[u]=N,n.directionalShadowMatrix[u]=L.shadow.matrix,M++}n.directional[u]=B,u++}else if(L.isSpotLight){const B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(O).multiplyScalar(X),B.distance=Z,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[x]=B;const W=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,W.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[x]=W.matrix,L.castShadow){const H=t.get(L);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=N,_++}x++}else if(L.isRectAreaLight){const B=e.get(L);B.color.copy(O).multiplyScalar(X),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[f]=B,f++}else if(L.isPointLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const W=L.shadow,H=t.get(L);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=B,g++}else if(L.isHemisphereLight){const B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(X),B.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[p]=B,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=m;const C=n.hash;(C.directionalLength!==u||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==f||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==A||C.numLightProbes!==I)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+A-P,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=I,C.directionalLength=u,C.pointLength=g,C.spotLength=x,C.rectAreaLength=f,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=A,C.numLightProbes=I,n.version=Nx++)}function h(l,c){let d=0,m=0,u=0,g=0,x=0;const f=c.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),d++}else if(v.isSpotLight){const _=n.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),u++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),a.identity(),r.copy(v.matrixWorld),r.premultiply(f),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const _=n.point[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),m++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(f),x++}}}return{setup:o,setupView:h,state:n}}function gh(i){const e=new Ox(i),t=[],n=[];function s(c){l.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function h(c){e.setupView(t,c)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:a}}function zx(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new gh(i),e.set(s,[o])):r>=a.length?(o=new gh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`;function Hx(i,e,t){let n=new Hl;const s=new ve,r=new ve,a=new At,o=new cp({depthPacking:wd}),h=new hp,l={},c=t.maxTextureSize,d={[Si]:sn,[sn]:Si,[Wt]:Wt},m=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Bx,fragmentShader:kx}),u=m.clone();u.defines.HORIZONTAL_PASS=1;const g=new Ut;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new mt(g,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ah;let p=this.type;this.render=function(P,I,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||P.length===0)return;const E=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Mi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const X=p!==ai&&this.type===ai,Z=p===ai&&this.type!==ai;for(let N=0,B=P.length;N<B;N++){const W=P[N],H=W.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ae=H.getFrameExtents();if(s.multiply(ae),r.copy(H.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ae.x),s.x=r.x*ae.x,H.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ae.y),s.y=r.y*ae.y,H.mapSize.y=r.y)),H.map===null||X===!0||Z===!0){const J=this.type!==ai?{minFilter:_n,magFilter:_n}:{};H.map!==null&&H.map.dispose(),H.map=new ki(s.x,s.y,J),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const Q=H.getViewportCount();for(let J=0;J<Q;J++){const De=H.getViewport(J);a.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),O.viewport(a),H.updateMatrices(W,J),n=H.getFrustum(),_(I,C,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===ai&&M(H,C),H.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(E,y,L)};function M(P,I){const C=e.update(x);m.defines.VSM_SAMPLES!==P.blurSamples&&(m.defines.VSM_SAMPLES=P.blurSamples,u.defines.VSM_SAMPLES=P.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new ki(s.x,s.y)),m.uniforms.shadow_pass.value=P.map.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(I,null,C,m,x,null),u.uniforms.shadow_pass.value=P.mapPass.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(I,null,C,u,x,null)}function v(P,I,C,E){let y=null;const L=C.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(L!==void 0)y=L;else if(y=C.isPointLight===!0?h:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const O=y.uuid,X=I.uuid;let Z=l[O];Z===void 0&&(Z={},l[O]=Z);let N=Z[X];N===void 0&&(N=y.clone(),Z[X]=N,I.addEventListener("dispose",A)),y=N}if(y.visible=I.visible,y.wireframe=I.wireframe,E===ai?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:d[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const O=i.properties.get(y);O.light=C}return y}function _(P,I,C,E,y){if(P.visible===!1)return;if(P.layers.test(I.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===ai)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,P.matrixWorld);const X=e.update(P),Z=P.material;if(Array.isArray(Z)){const N=X.groups;for(let B=0,W=N.length;B<W;B++){const H=N[B],ae=Z[H.materialIndex];if(ae&&ae.visible){const Q=v(P,ae,E,y);P.onBeforeShadow(i,P,I,C,X,Q,H),i.renderBufferDirect(C,null,X,Q,P,H),P.onAfterShadow(i,P,I,C,X,Q,H)}}}else if(Z.visible){const N=v(P,Z,E,y);P.onBeforeShadow(i,P,I,C,X,N,null),i.renderBufferDirect(C,null,X,N,P,null),P.onAfterShadow(i,P,I,C,X,N,null)}}const O=P.children;for(let X=0,Z=O.length;X<Z;X++)_(O[X],I,C,E,y)}function A(P){P.target.removeEventListener("dispose",A);for(const C in l){const E=l[C],y=P.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}const Gx={[Lo]:Io,[Do]:Fo,[Uo]:Oo,[Ss]:No,[Io]:Lo,[Fo]:Do,[Oo]:Uo,[No]:Ss};function Vx(i,e){function t(){let z=!1;const _e=new At;let Ee=null;const Ne=new At(0,0,0,0);return{setMask:function(pe){Ee!==pe&&!z&&(i.colorMask(pe,pe,pe,pe),Ee=pe)},setLocked:function(pe){z=pe},setClear:function(pe,oe,Be,tt,Lt){Lt===!0&&(pe*=tt,oe*=tt,Be*=tt),_e.set(pe,oe,Be,tt),Ne.equals(_e)===!1&&(i.clearColor(pe,oe,Be,tt),Ne.copy(_e))},reset:function(){z=!1,Ee=null,Ne.set(-1,0,0,0)}}}function n(){let z=!1,_e=!1,Ee=null,Ne=null,pe=null;return{setReversed:function(oe){if(_e!==oe){const Be=e.get("EXT_clip_control");oe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),_e=oe;const tt=pe;pe=null,this.setClear(tt)}},getReversed:function(){return _e},setTest:function(oe){oe?ee(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(oe){Ee!==oe&&!z&&(i.depthMask(oe),Ee=oe)},setFunc:function(oe){if(_e&&(oe=Gx[oe]),Ne!==oe){switch(oe){case Lo:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=oe}},setLocked:function(oe){z=oe},setClear:function(oe){pe!==oe&&(_e&&(oe=1-oe),i.clearDepth(oe),pe=oe)},reset:function(){z=!1,Ee=null,Ne=null,pe=null,_e=!1}}}function s(){let z=!1,_e=null,Ee=null,Ne=null,pe=null,oe=null,Be=null,tt=null,Lt=null;return{setTest:function(Mt){z||(Mt?ee(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(Mt){_e!==Mt&&!z&&(i.stencilMask(Mt),_e=Mt)},setFunc:function(Mt,Qn,kn){(Ee!==Mt||Ne!==Qn||pe!==kn)&&(i.stencilFunc(Mt,Qn,kn),Ee=Mt,Ne=Qn,pe=kn)},setOp:function(Mt,Qn,kn){(oe!==Mt||Be!==Qn||tt!==kn)&&(i.stencilOp(Mt,Qn,kn),oe=Mt,Be=Qn,tt=kn)},setLocked:function(Mt){z=Mt},setClear:function(Mt){Lt!==Mt&&(i.clearStencil(Mt),Lt=Mt)},reset:function(){z=!1,_e=null,Ee=null,Ne=null,pe=null,oe=null,Be=null,tt=null,Lt=null}}}const r=new t,a=new n,o=new s,h=new WeakMap,l=new WeakMap;let c={},d={},m=new WeakMap,u=[],g=null,x=!1,f=null,p=null,M=null,v=null,_=null,A=null,P=null,I=new Ge(0,0,0),C=0,E=!1,y=null,L=null,O=null,X=null,Z=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,W=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=W>=2);let ae=null,Q={};const J=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),We=new At().fromArray(J),lt=new At().fromArray(De);function st(z,_e,Ee,Ne){const pe=new Uint8Array(4),oe=i.createTexture();i.bindTexture(z,oe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Ee;Be++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(_e+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return oe}const Y={};Y[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(Ss),ne(!1),te(rc),ee(i.CULL_FACE),ie(Mi);function ee(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function ge(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function be(z,_e){return d[z]!==_e?(i.bindFramebuffer(z,_e),d[z]=_e,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_e),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function Ae(z,_e){let Ee=u,Ne=!1;if(z){Ee=m.get(_e),Ee===void 0&&(Ee=[],m.set(_e,Ee));const pe=z.textures;if(Ee.length!==pe.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Be=pe.length;oe<Be;oe++)Ee[oe]=i.COLOR_ATTACHMENT0+oe;Ee.length=pe.length,Ne=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(Ee)}function Ze(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const ct={[Ni]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[Ju]:i.FUNC_REVERSE_SUBTRACT};ct[ju]=i.MIN,ct[Qu]=i.MAX;const U={[ed]:i.ZERO,[td]:i.ONE,[nd]:i.SRC_COLOR,[Co]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[Po]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[dd]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(z,_e,Ee,Ne,pe,oe,Be,tt,Lt,Mt){if(z===Mi){x===!0&&(ge(i.BLEND),x=!1);return}if(x===!1&&(ee(i.BLEND),x=!0),z!==Zu){if(z!==f||Mt!==E){if((p!==Ni||_!==Ni)&&(i.blendEquation(i.FUNC_ADD),p=Ni,_=Ni),Mt)switch(z){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,v=null,A=null,P=null,I.set(0,0,0),C=0,f=z,E=Mt}return}pe=pe||_e,oe=oe||Ee,Be=Be||Ne,(_e!==p||pe!==_)&&(i.blendEquationSeparate(ct[_e],ct[pe]),p=_e,_=pe),(Ee!==M||Ne!==v||oe!==A||Be!==P)&&(i.blendFuncSeparate(U[Ee],U[Ne],U[oe],U[Be]),M=Ee,v=Ne,A=oe,P=Be),(tt.equals(I)===!1||Lt!==C)&&(i.blendColor(tt.r,tt.g,tt.b,Lt),I.copy(tt),C=Lt),f=z,E=!1}function se(z,_e){z.side===Wt?ge(i.CULL_FACE):ee(i.CULL_FACE);let Ee=z.side===sn;_e&&(Ee=!Ee),ne(Ee),z.blending===_s&&z.transparent===!1?ie(Mi):ie(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const Ne=z.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),de(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function te(z){z!==qu?(ee(i.CULL_FACE),z!==L&&(z===rc?i.cullFace(i.BACK):z===$u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),L=z}function Me(z){z!==O&&(B&&i.lineWidth(z),O=z)}function de(z,_e,Ee){z?(ee(i.POLYGON_OFFSET_FILL),(X!==_e||Z!==Ee)&&(i.polygonOffset(_e,Ee),X=_e,Z=Ee)):ge(i.POLYGON_OFFSET_FILL)}function we(z){z?ee(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function et(z){z===void 0&&(z=i.TEXTURE0+N-1),ae!==z&&(i.activeTexture(z),ae=z)}function je(z,_e,Ee){Ee===void 0&&(ae===null?Ee=i.TEXTURE0+N-1:Ee=ae);let Ne=Q[Ee];Ne===void 0&&(Ne={type:void 0,texture:void 0},Q[Ee]=Ne),(Ne.type!==z||Ne.texture!==_e)&&(ae!==Ee&&(i.activeTexture(Ee),ae=Ee),i.bindTexture(z,_e||Y[z]),Ne.type=z,Ne.texture=_e)}function R(){const z=Q[ae];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Oe(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(z){We.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),We.copy(z))}function Ke(z){lt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),lt.copy(z))}function Ve(z,_e){let Ee=l.get(_e);Ee===void 0&&(Ee=new WeakMap,l.set(_e,Ee));let Ne=Ee.get(z);Ne===void 0&&(Ne=i.getUniformBlockIndex(_e,z.name),Ee.set(z,Ne))}function Ce(z,_e){const Ne=l.get(_e).get(z);h.get(_e)!==Ne&&(i.uniformBlockBinding(_e,Ne,z.__bindingPointIndex),h.set(_e,Ne))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ae=null,Q={},d={},m=new WeakMap,u=[],g=null,x=!1,f=null,p=null,M=null,v=null,_=null,A=null,P=null,I=new Ge(0,0,0),C=0,E=!1,y=null,L=null,O=null,X=null,Z=null,We.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:ge,bindFramebuffer:be,drawBuffers:Ae,useProgram:Ze,setBlending:ie,setMaterial:se,setFlipSided:ne,setCullFace:te,setLineWidth:Me,setPolygonOffset:de,setScissorTest:we,activeTexture:et,bindTexture:je,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:V,texImage2D:ze,texImage3D:fe,updateUBOMapping:Ve,uniformBlockBinding:Ce,texStorage2D:ye,texStorage3D:Oe,texSubImage2D:K,texSubImage3D:ce,compressedTexSubImage2D:j,compressedTexSubImage3D:ke,scissor:Ie,viewport:Ke,reset:rt}}function Wx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,c=new WeakMap;let d;const m=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return u?new OffscreenCanvas(R,S):va("canvas")}function x(R,S,V){let K=1;const ce=je(R);if((ce.width>V||ce.height>V)&&(K=V/Math.max(ce.width,ce.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const j=Math.floor(K*ce.width),ke=Math.floor(K*ce.height);d===void 0&&(d=g(j,ke));const ye=S?g(j,ke):d;return ye.width=j,ye.height=ke,ye.getContext("2d").drawImage(R,0,0,j,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+j+"x"+ke+")."),ye}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function f(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,S,V,K,ce=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=S;if(S===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),S===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){const ke=ce?xa:vt.getTransfer(K);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=ke===Tt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(R,S){let V;return R?S===null||S===Bi||S===fr?V=i.DEPTH24_STENCIL8:S===Wn?V=i.DEPTH32F_STENCIL8:S===dr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Bi||S===fr?V=i.DEPTH_COMPONENT24:S===Wn?V=i.DEPTH_COMPONENT32F:S===dr&&(V=i.DEPTH_COMPONENT16),V}function A(R,S){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==_n&&R.minFilter!==Vn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){const S=R.target;S.removeEventListener("dispose",P),C(S),S.isVideoTexture&&c.delete(S)}function I(R){const S=R.target;S.removeEventListener("dispose",I),y(S)}function C(R){const S=n.get(R);if(S.__webglInit===void 0)return;const V=R.source,K=m.get(V);if(K){const ce=K[S.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&E(R),Object.keys(K).length===0&&m.delete(V)}n.remove(R)}function E(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const V=R.source,K=m.get(V);delete K[S.__cacheKey],a.memory.textures--}function y(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let ce=0;ce<S.__webglFramebuffer[K].length;ce++)i.deleteFramebuffer(S.__webglFramebuffer[K][ce]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=R.textures;for(let K=0,ce=V.length;K<ce;K++){const j=n.get(V[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(V[K])}n.remove(R)}let L=0;function O(){L=0}function X(){const R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function Z(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function N(R,S){const V=n.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,R,S);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function B(R,S){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Y(V,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function W(R,S){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Y(V,R,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function H(R,S){const V=n.get(R);if(R.version>0&&V.__version!==R.version){ee(V,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}const ae={[ur]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},Q={[_n]:i.NEAREST,[yd]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},J={[bd]:i.NEVER,[Ld]:i.ALWAYS,[Td]:i.LESS,[kh]:i.LEQUAL,[Ad]:i.EQUAL,[Pd]:i.GEQUAL,[Rd]:i.GREATER,[Cd]:i.NOTEQUAL};function De(R,S){if(S.type===Wn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Vn||S.magFilter===ka||S.magFilter===Ar||S.magFilter===zi||S.minFilter===Vn||S.minFilter===ka||S.minFilter===Ar||S.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ae[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ae[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ae[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Q[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Q[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,J[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===_n||S.minFilter!==Ar&&S.minFilter!==zi||S.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function We(R,S){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",P));const K=S.source;let ce=m.get(K);ce===void 0&&(ce={},m.set(K,ce));const j=Z(S);if(j!==R.__cacheKey){ce[j]===void 0&&(ce[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ce[j].usedTimes++;const ke=ce[R.__cacheKey];ke!==void 0&&(ce[R.__cacheKey].usedTimes--,ke.usedTimes===0&&E(S)),R.__cacheKey=j,R.__webglTexture=ce[j].texture}return V}function lt(R,S,V){return Math.floor(Math.floor(R/V)/S)}function st(R,S,V,K){const j=R.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,K,S.data);else{j.sort((fe,Ie)=>fe.start-Ie.start);let ke=0;for(let fe=1;fe<j.length;fe++){const Ie=j[ke],Ke=j[fe],Ve=Ie.start+Ie.count,Ce=lt(Ke.start,S.width,4),rt=lt(Ie.start,S.width,4);Ke.start<=Ve+1&&Ce===rt&&lt(Ke.start+Ke.count-1,S.width,4)===Ce?Ie.count=Math.max(Ie.count,Ke.start+Ke.count-Ie.start):(++ke,j[ke]=Ke)}j.length=ke+1;const ye=i.getParameter(i.UNPACK_ROW_LENGTH),Oe=i.getParameter(i.UNPACK_SKIP_PIXELS),ze=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let fe=0,Ie=j.length;fe<Ie;fe++){const Ke=j[fe],Ve=Math.floor(Ke.start/4),Ce=Math.ceil(Ke.count/4),rt=Ve%S.width,z=Math.floor(Ve/S.width),_e=Ce,Ee=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,rt,z,_e,Ee,V,K,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,ze)}}function Y(R,S,V){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);const ce=We(R,S),j=S.source;t.bindTexture(K,R.__webglTexture,i.TEXTURE0+V);const ke=n.get(j);if(j.version!==ke.__version||ce===!0){t.activeTexture(i.TEXTURE0+V);const ye=vt.getPrimaries(vt.workingColorSpace),Oe=S.colorSpace===xi?null:vt.getPrimaries(S.colorSpace),ze=S.colorSpace===xi||ye===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let fe=x(S.image,!1,s.maxTextureSize);fe=et(S,fe);const Ie=r.convert(S.format,S.colorSpace),Ke=r.convert(S.type);let Ve=v(S.internalFormat,Ie,Ke,S.colorSpace,S.isVideoTexture);De(K,S);let Ce;const rt=S.mipmaps,z=S.isVideoTexture!==!0,_e=ke.__version===void 0||ce===!0,Ee=j.dataReady,Ne=A(S,fe);if(S.isDepthTexture)Ve=_(S.format===mr,S.type),_e&&(z?t.texStorage2D(i.TEXTURE_2D,1,Ve,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Ve,fe.width,fe.height,0,Ie,Ke,null));else if(S.isDataTexture)if(rt.length>0){z&&_e&&t.texStorage2D(i.TEXTURE_2D,Ne,Ve,rt[0].width,rt[0].height);for(let pe=0,oe=rt.length;pe<oe;pe++)Ce=rt[pe],z?Ee&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ce.width,Ce.height,Ie,Ke,Ce.data):t.texImage2D(i.TEXTURE_2D,pe,Ve,Ce.width,Ce.height,0,Ie,Ke,Ce.data);S.generateMipmaps=!1}else z?(_e&&t.texStorage2D(i.TEXTURE_2D,Ne,Ve,fe.width,fe.height),Ee&&st(S,fe,Ie,Ke)):t.texImage2D(i.TEXTURE_2D,0,Ve,fe.width,fe.height,0,Ie,Ke,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Ve,rt[0].width,rt[0].height,fe.depth);for(let pe=0,oe=rt.length;pe<oe;pe++)if(Ce=rt[pe],S.format!==Bn)if(Ie!==null)if(z){if(Ee)if(S.layerUpdates.size>0){const Be=Yc(Ce.width,Ce.height,S.format,S.type);for(const tt of S.layerUpdates){const Lt=Ce.data.subarray(tt*Be/Ce.data.BYTES_PER_ELEMENT,(tt+1)*Be/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,tt,Ce.width,Ce.height,1,Ie,Lt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Ce.width,Ce.height,fe.depth,Ie,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,Ve,Ce.width,Ce.height,fe.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Ce.width,Ce.height,fe.depth,Ie,Ke,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,Ve,Ce.width,Ce.height,fe.depth,0,Ie,Ke,Ce.data)}else{z&&_e&&t.texStorage2D(i.TEXTURE_2D,Ne,Ve,rt[0].width,rt[0].height);for(let pe=0,oe=rt.length;pe<oe;pe++)Ce=rt[pe],S.format!==Bn?Ie!==null?z?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Ce.width,Ce.height,Ie,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,Ve,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Ee&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ce.width,Ce.height,Ie,Ke,Ce.data):t.texImage2D(i.TEXTURE_2D,pe,Ve,Ce.width,Ce.height,0,Ie,Ke,Ce.data)}else if(S.isDataArrayTexture)if(z){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Ve,fe.width,fe.height,fe.depth),Ee)if(S.layerUpdates.size>0){const pe=Yc(fe.width,fe.height,S.format,S.type);for(const oe of S.layerUpdates){const Be=fe.data.subarray(oe*pe/fe.data.BYTES_PER_ELEMENT,(oe+1)*pe/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,fe.width,fe.height,1,Ie,Ke,Be)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ie,Ke,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,fe.width,fe.height,fe.depth,0,Ie,Ke,fe.data);else if(S.isData3DTexture)z?(_e&&t.texStorage3D(i.TEXTURE_3D,Ne,Ve,fe.width,fe.height,fe.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ie,Ke,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,fe.width,fe.height,fe.depth,0,Ie,Ke,fe.data);else if(S.isFramebufferTexture){if(_e)if(z)t.texStorage2D(i.TEXTURE_2D,Ne,Ve,fe.width,fe.height);else{let pe=fe.width,oe=fe.height;for(let Be=0;Be<Ne;Be++)t.texImage2D(i.TEXTURE_2D,Be,Ve,pe,oe,0,Ie,Ke,null),pe>>=1,oe>>=1}}else if(rt.length>0){if(z&&_e){const pe=je(rt[0]);t.texStorage2D(i.TEXTURE_2D,Ne,Ve,pe.width,pe.height)}for(let pe=0,oe=rt.length;pe<oe;pe++)Ce=rt[pe],z?Ee&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ie,Ke,Ce):t.texImage2D(i.TEXTURE_2D,pe,Ve,Ie,Ke,Ce);S.generateMipmaps=!1}else if(z){if(_e){const pe=je(fe);t.texStorage2D(i.TEXTURE_2D,Ne,Ve,pe.width,pe.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ke,fe)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ie,Ke,fe);f(S)&&p(K),ke.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ee(R,S,V){if(S.image.length!==6)return;const K=We(R,S),ce=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);const j=n.get(ce);if(ce.version!==j.__version||K===!0){t.activeTexture(i.TEXTURE0+V);const ke=vt.getPrimaries(vt.workingColorSpace),ye=S.colorSpace===xi?null:vt.getPrimaries(S.colorSpace),Oe=S.colorSpace===xi||ke===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);const ze=S.isCompressedTexture||S.image[0].isCompressedTexture,fe=S.image[0]&&S.image[0].isDataTexture,Ie=[];for(let oe=0;oe<6;oe++)!ze&&!fe?Ie[oe]=x(S.image[oe],!0,s.maxCubemapSize):Ie[oe]=fe?S.image[oe].image:S.image[oe],Ie[oe]=et(S,Ie[oe]);const Ke=Ie[0],Ve=r.convert(S.format,S.colorSpace),Ce=r.convert(S.type),rt=v(S.internalFormat,Ve,Ce,S.colorSpace),z=S.isVideoTexture!==!0,_e=j.__version===void 0||K===!0,Ee=ce.dataReady;let Ne=A(S,Ke);De(i.TEXTURE_CUBE_MAP,S);let pe;if(ze){z&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,rt,Ke.width,Ke.height);for(let oe=0;oe<6;oe++){pe=Ie[oe].mipmaps;for(let Be=0;Be<pe.length;Be++){const tt=pe[Be];S.format!==Bn?Ve!==null?z?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,0,0,tt.width,tt.height,Ve,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,rt,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,0,0,tt.width,tt.height,Ve,Ce,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,rt,tt.width,tt.height,0,Ve,Ce,tt.data)}}}else{if(pe=S.mipmaps,z&&_e){pe.length>0&&Ne++;const oe=je(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,rt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(fe){z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ie[oe].width,Ie[oe].height,Ve,Ce,Ie[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,rt,Ie[oe].width,Ie[oe].height,0,Ve,Ce,Ie[oe].data);for(let Be=0;Be<pe.length;Be++){const Lt=pe[Be].image[oe].image;z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,0,0,Lt.width,Lt.height,Ve,Ce,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,rt,Lt.width,Lt.height,0,Ve,Ce,Lt.data)}}else{z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ve,Ce,Ie[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,rt,Ve,Ce,Ie[oe]);for(let Be=0;Be<pe.length;Be++){const tt=pe[Be];z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,0,0,Ve,Ce,tt.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,rt,Ve,Ce,tt.image[oe])}}}f(S)&&p(i.TEXTURE_CUBE_MAP),j.__version=ce.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ge(R,S,V,K,ce,j){const ke=r.convert(V.format,V.colorSpace),ye=r.convert(V.type),Oe=v(V.internalFormat,ke,ye,V.colorSpace),ze=n.get(S),fe=n.get(V);if(fe.__renderTarget=S,!ze.__hasExternalTextures){const Ie=Math.max(1,S.width>>j),Ke=Math.max(1,S.height>>j);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,j,Oe,Ie,Ke,S.depth,0,ke,ye,null):t.texImage2D(ce,j,Oe,Ie,Ke,0,ke,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),de(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ce,fe.__webglTexture,0,Me(S)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ce,fe.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(R,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const K=S.depthTexture,ce=K&&K.isDepthTexture?K.type:null,j=_(S.stencilBuffer,ce),ke=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=Me(S);de(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,j,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,R)}else{const K=S.textures;for(let ce=0;ce<K.length;ce++){const j=K[ce],ke=r.convert(j.format,j.colorSpace),ye=r.convert(j.type),Oe=v(j.internalFormat,ke,ye,j.colorSpace),ze=Me(S);V&&de(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Oe,S.width,S.height):de(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,Oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);const ce=K.__webglTexture,j=Me(S);if(S.depthTexture.format===pr)de(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(S.depthTexture.format===mr)de(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ze(R){const S=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const ce=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",ce)};K.addEventListener("dispose",ce),S.__depthDisposeCallback=ce}S.__boundDepthTexture=K}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const K=R.texture.mipmaps;K&&K.length>0?Ae(S.__webglFramebuffer[0],R):Ae(S.__webglFramebuffer,R)}else if(V){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),be(S.__webglDepthbuffer[K],R,!1);else{const ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,j)}}else{const K=R.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),be(S.__webglDepthbuffer,R,!1);else{const ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(R,S,V){const K=n.get(R);S!==void 0&&ge(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ze(R)}function U(R){const S=R.texture,V=n.get(R),K=n.get(S);R.addEventListener("dispose",I);const ce=R.textures,j=R.isWebGLCubeRenderTarget===!0,ke=ce.length>1;if(ke||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,a.memory.textures++),j){V.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[ye]=[];for(let Oe=0;Oe<S.mipmaps.length;Oe++)V.__webglFramebuffer[ye][Oe]=i.createFramebuffer()}else V.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ye=0;ye<S.mipmaps.length;ye++)V.__webglFramebuffer[ye]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ke)for(let ye=0,Oe=ce.length;ye<Oe;ye++){const ze=n.get(ce[ye]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&de(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ye=0;ye<ce.length;ye++){const Oe=ce[ye];V.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ye]);const ze=r.convert(Oe.format,Oe.colorSpace),fe=r.convert(Oe.type),Ie=v(Oe.internalFormat,ze,fe,Oe.colorSpace,R.isXRRenderTarget===!0),Ke=Me(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,Ie,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,V.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),be(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),De(i.TEXTURE_CUBE_MAP,S);for(let ye=0;ye<6;ye++)if(S.mipmaps&&S.mipmaps.length>0)for(let Oe=0;Oe<S.mipmaps.length;Oe++)ge(V.__webglFramebuffer[ye][Oe],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe);else ge(V.__webglFramebuffer[ye],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);f(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let ye=0,Oe=ce.length;ye<Oe;ye++){const ze=ce[ye],fe=n.get(ze);let Ie=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,fe.__webglTexture),De(Ie,ze),ge(V.__webglFramebuffer,R,ze,i.COLOR_ATTACHMENT0+ye,Ie,0),f(ze)&&p(Ie)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ye=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,K.__webglTexture),De(ye,S),S.mipmaps&&S.mipmaps.length>0)for(let Oe=0;Oe<S.mipmaps.length;Oe++)ge(V.__webglFramebuffer[Oe],R,S,i.COLOR_ATTACHMENT0,ye,Oe);else ge(V.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ye,0);f(S)&&p(ye),t.unbindTexture()}R.depthBuffer&&Ze(R)}function ie(R){const S=R.textures;for(let V=0,K=S.length;V<K;V++){const ce=S[V];if(f(ce)){const j=M(R),ke=n.get(ce).__webglTexture;t.bindTexture(j,ke),p(j),t.unbindTexture()}}}const se=[],ne=[];function te(R){if(R.samples>0){if(de(R)===!1){const S=R.textures,V=R.width,K=R.height;let ce=i.COLOR_BUFFER_BIT;const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(R),ye=S.length>1;if(ye)for(let ze=0;ze<S.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);const Oe=R.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let ze=0;ze<S.length;ze++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[ze]);const fe=n.get(S[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,ce,i.NEAREST),h===!0&&(se.length=0,ne.length=0,se.push(i.COLOR_ATTACHMENT0+ze),R.depthBuffer&&R.resolveDepthBuffer===!1&&(se.push(j),ne.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let ze=0;ze<S.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,ke.__webglColorRenderbuffer[ze]);const fe=n.get(S[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&h){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Me(R){return Math.min(s.maxSamples,R.samples)}function de(R){const S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function we(R){const S=a.render.frame;c.get(R)!==S&&(c.set(R,S),R.update())}function et(R,S){const V=R.colorSpace,K=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==bs&&V!==xi&&(vt.getTransfer(V)===Tt?(K!==Bn||ce!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=O,this.setTexture2D=N,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=ct,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=de}function Xx(i,e){function t(n,s=xi){let r;const a=vt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ih)return i.BYTE;if(n===Dh)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===Fh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===Bn)return i.RGBA;if(n===pr)return i.DEPTH_COMPONENT;if(n===mr)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===zh)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===da)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Go||n===Vo||n===Wo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===Yo||n===qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===Yo)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Zo||n===Ko||n===Jo||n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===dl||n===fl||n===pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qx=`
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

}`;class $x{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Kn({vertexShader:Yx,fragmentShader:qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zx extends Ns{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",h=1,l=null,c=null,d=null,m=null,u=null,g=null;const x=typeof XRWebGLBinding<"u",f=new $x,p={},M=t.getContextAttributes();let v=null,_=null;const A=[],P=[],I=new ve;let C=null;const E=new ln;E.viewport=new At;const y=new ln;y.viewport=new At;const L=[E,y],O=new mp;let X=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=A[Y];return ee===void 0&&(ee=new oo,A[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=A[Y];return ee===void 0&&(ee=new oo,A[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=A[Y];return ee===void 0&&(ee=new oo,A[Y]=ee),ee.getHandSpace()};function N(Y){const ee=P.indexOf(Y.inputSource);if(ee===-1)return;const ge=A[ee];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,l||a),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<A.length;Y++){const ee=P[Y];ee!==null&&(P[Y]=null,A[Y].disconnect(ee))}X=null,Z=null,f.reset();for(const Y in p)delete p[Y];e.setRenderTarget(v),u=null,m=null,d=null,s=null,_=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,be=null,Ae=null;M.depth&&(Ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=M.stencil?mr:pr,be=M.stencil?fr:Bi);const Ze={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};d=this.getBinding(),m=d.createProjectionLayer(Ze),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),_=new ki(m.textureWidth,m.textureHeight,{format:Bn,type:Zn,depthTexture:new Qh(m.textureWidth,m.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new ki(u.framebufferWidth,u.framebufferHeight,{format:Bn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function W(Y){for(let ee=0;ee<Y.removed.length;ee++){const ge=Y.removed[ee],be=P.indexOf(ge);be>=0&&(P[be]=null,A[be].disconnect(ge))}for(let ee=0;ee<Y.added.length;ee++){const ge=Y.added[ee];let be=P.indexOf(ge);if(be===-1){for(let Ze=0;Ze<A.length;Ze++)if(Ze>=P.length){P.push(ge),be=Ze;break}else if(P[Ze]===null){P[Ze]=ge,be=Ze;break}if(be===-1)break}const Ae=A[be];Ae&&Ae.connect(ge)}}const H=new D,ae=new D;function Q(Y,ee,ge){H.setFromMatrixPosition(ee.matrixWorld),ae.setFromMatrixPosition(ge.matrixWorld);const be=H.distanceTo(ae),Ae=ee.projectionMatrix.elements,Ze=ge.projectionMatrix.elements,ct=Ae[14]/(Ae[10]-1),U=Ae[14]/(Ae[10]+1),ie=(Ae[9]+1)/Ae[5],se=(Ae[9]-1)/Ae[5],ne=(Ae[8]-1)/Ae[0],te=(Ze[8]+1)/Ze[0],Me=ct*ne,de=ct*te,we=be/(-ne+te),et=we*-ne;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(et),Y.translateZ(we),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const je=ct+we,R=U+we,S=Me-et,V=de+(be-et),K=ie*U/R*je,ce=se*U/R*je;Y.projectionMatrix.makePerspective(S,V,K,ce,je,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ee=Y.near,ge=Y.far;f.texture!==null&&(f.depthNear>0&&(ee=f.depthNear),f.depthFar>0&&(ge=f.depthFar)),O.near=y.near=E.near=ee,O.far=y.far=E.far=ge,(X!==O.near||Z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),X=O.near,Z=O.far),O.layers.mask=Y.layers.mask|6,E.layers.mask=O.layers.mask&3,y.layers.mask=O.layers.mask&5;const be=Y.parent,Ae=O.cameras;J(O,be);for(let Ze=0;Ze<Ae.length;Ze++)J(Ae[Ze],be);Ae.length===2?Q(O,E,y):O.projectionMatrix.copy(E.projectionMatrix),De(Y,O,be)};function De(Y,ee,ge){ge===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ts*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(m===null&&u===null))return h},this.setFoveation=function(Y){h=Y,m!==null&&(m.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(Y){return p[Y]};let We=null;function lt(Y,ee){if(c=ee.getViewerPose(l||a),g=ee,c!==null){const ge=c.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let be=!1;ge.length!==O.cameras.length&&(O.cameras.length=0,be=!0);for(let U=0;U<ge.length;U++){const ie=ge[U];let se=null;if(u!==null)se=u.getViewport(ie);else{const te=d.getViewSubImage(m,ie);se=te.viewport,U===0&&(e.setRenderTargetTextures(_,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(_))}let ne=L[U];ne===void 0&&(ne=new ln,ne.layers.enable(U),ne.viewport=new At,L[U]=ne),ne.matrix.fromArray(ie.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ie.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(se.x,se.y,se.width,se.height),U===0&&(O.matrix.copy(ne.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),be===!0&&O.cameras.push(ne)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const U=d.getDepthInformation(ge[0]);U&&U.isValid&&U.texture&&f.init(U,s.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let U=0;U<ge.length;U++){const ie=ge[U].camera;if(ie){let se=p[ie];se||(se=new eu,p[ie]=se);const ne=d.getCameraImage(ie);se.sourceTexture=ne}}}}for(let ge=0;ge<A.length;ge++){const be=P[ge],Ae=A[ge];be!==null&&Ae!==void 0&&Ae.update(be,ee,l||a)}We&&We(Y,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const st=new du;st.setAnimationLoop(lt),this.setAnimationLoop=function(Y){We=Y},this.dispose=function(){}}}const Ii=new vn,Kx=new pt;function Jx(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,$h(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),c(f,p)):p.isMeshStandardMaterial?(r(f,p),m(f,p),p.isMeshPhysicalMaterial&&u(f,p,_)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),x(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?h(f,p,M,v):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===sn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===sn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);const M=e.get(p),v=M.envMap,_=M.envMapRotation;v&&(f.envMap.value=v,Ii.copy(_),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),f.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(Ii)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function h(f,p,M,v){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*M,f.scale.value=v*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function m(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function u(f,p,M){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){const M=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jx(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(M,v){const _=v.program;n.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(g(M),_=c(M),s[M.id]=_,M.addEventListener("dispose",f));const A=v.program;n.updateUBOMapping(M,A);const P=e.render.frame;r[M.id]!==P&&(m(M),r[M.id]=P)}function c(M){const v=d();M.__bindingPointIndex=v;const _=i.createBuffer(),A=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(M){const v=s[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let P=0,I=_.length;P<I;P++){const C=Array.isArray(_[P])?_[P]:[_[P]];for(let E=0,y=C.length;E<y;E++){const L=C[E];if(u(L,P,E,A)===!0){const O=L.__offset,X=Array.isArray(L.value)?L.value:[L.value];let Z=0;for(let N=0;N<X.length;N++){const B=X[N],W=x(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,O+Z,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,Z),Z+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,v,_,A){const P=M.value,I=v+"_"+_;if(A[I]===void 0)return typeof P=="number"||typeof P=="boolean"?A[I]=P:A[I]=P.clone(),!0;{const C=A[I];if(typeof P=="number"||typeof P=="boolean"){if(C!==P)return A[I]=P,!0}else if(C.equals(P)===!1)return C.copy(P),!0}return!1}function g(M){const v=M.uniforms;let _=0;const A=16;for(let I=0,C=v.length;I<C;I++){const E=Array.isArray(v[I])?v[I]:[v[I]];for(let y=0,L=E.length;y<L;y++){const O=E[y],X=Array.isArray(O.value)?O.value:[O.value];for(let Z=0,N=X.length;Z<N;Z++){const B=X[Z],W=x(B),H=_%A,ae=H%W.boundary,Q=H+ae;_+=ae,Q!==0&&A-Q<W.storage&&(_+=A-Q),O.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=W.storage}}}const P=_%A;return P>0&&(_+=A-P),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function f(M){const v=M.target;v.removeEventListener("dispose",f);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:h,update:l,dispose:p}}class Qx{constructor(e={}){const{canvas:t=Zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const g=new Uint32Array(4),x=new Int32Array(4);let f=null,p=null;const M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=Bt;let P=0,I=0,C=null,E=-1,y=null;const L=new At,O=new At;let X=null;const Z=new Ge(0);let N=0,B=t.width,W=t.height,H=1,ae=null,Q=null;const J=new At(0,0,B,W),De=new At(0,0,B,W);let We=!1;const lt=new Hl;let st=!1,Y=!1;const ee=new pt,ge=new D,be=new At,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function ct(){return C===null?H:1}let U=n;function ie(b,k){return t.getContext(b,k)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cl}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",pe,!1),U===null){const k="webgl2";if(U=ie(k,b),U===null)throw ie(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let se,ne,te,Me,de,we,et,je,R,S,V,K,ce,j,ke,ye,Oe,ze,fe,Ie,Ke,Ve,Ce,rt;function z(){se=new cg(U),se.init(),Ve=new Xx(U,se),ne=new ng(U,se,e,Ve),te=new Vx(U,se),ne.reversedDepthBuffer&&m&&te.buffers.depth.setReversed(!0),Me=new dg(U),de=new Px,we=new Wx(U,se,te,de,ne,Ve,Me),et=new sg(_),je=new lg(_),R=new _p(U),Ce=new eg(U,R),S=new hg(U,R,Me,Ce),V=new pg(U,S,R,Me),fe=new fg(U,ne,we),ye=new ig(de),K=new Cx(_,et,je,se,ne,Ce,ye),ce=new Jx(_,de),j=new Ix,ke=new zx(se),ze=new Qm(_,et,je,te,V,u,h),Oe=new Hx(_,V,ne),rt=new jx(U,Me,ne,te),Ie=new tg(U,se,Me),Ke=new ug(U,se,Me),Me.programs=K.programs,_.capabilities=ne,_.extensions=se,_.properties=de,_.renderLists=j,_.shadowMap=Oe,_.state=te,_.info=Me}z();const _e=new Zx(_,U);this.xr=_e,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(B,W,!1))},this.getSize=function(b){return b.set(B,W)},this.setSize=function(b,k,q=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=b,W=k,t.width=Math.floor(b*H),t.height=Math.floor(k*H),q===!0&&(t.style.width=b+"px",t.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(B*H,W*H).floor()},this.setDrawingBufferSize=function(b,k,q){B=b,W=k,H=q,t.width=Math.floor(b*q),t.height=Math.floor(k*q),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(J)},this.setViewport=function(b,k,q,$){b.isVector4?J.set(b.x,b.y,b.z,b.w):J.set(b,k,q,$),te.viewport(L.copy(J).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(De)},this.setScissor=function(b,k,q,$){b.isVector4?De.set(b.x,b.y,b.z,b.w):De.set(b,k,q,$),te.scissor(O.copy(De).multiplyScalar(H).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(b){te.setScissorTest(We=b)},this.setOpaqueSort=function(b){ae=b},this.setTransparentSort=function(b){Q=b},this.getClearColor=function(b){return b.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,q=!0){let $=0;if(b){let G=!1;if(C!==null){const xe=C.texture.format;G=xe===Fl||xe===Nl||xe===Ul}if(G){const xe=C.texture.type,Le=xe===Zn||xe===Bi||xe===dr||xe===fr||xe===Ll||xe===Il,Fe=ze.getClearColor(),Ue=ze.getClearAlpha(),qe=Fe.r,Je=Fe.g,Xe=Fe.b;Le?(g[0]=qe,g[1]=Je,g[2]=Xe,g[3]=Ue,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=qe,x[1]=Je,x[2]=Xe,x[3]=Ue,U.clearBufferiv(U.COLOR,0,x))}else $|=U.COLOR_BUFFER_BIT}k&&($|=U.DEPTH_BUFFER_BIT),q&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ze.dispose(),j.dispose(),ke.dispose(),de.dispose(),et.dispose(),je.dispose(),V.dispose(),Ce.dispose(),rt.dispose(),K.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",kn),_e.removeEventListener("sessionend",Ql),bi.stop()};function Ee(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=Me.autoReset,k=Oe.enabled,q=Oe.autoUpdate,$=Oe.needsUpdate,G=Oe.type;z(),Me.autoReset=b,Oe.enabled=k,Oe.autoUpdate=q,Oe.needsUpdate=$,Oe.type=G}function pe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function oe(b){const k=b.target;k.removeEventListener("dispose",oe),Be(k)}function Be(b){tt(b),de.remove(b)}function tt(b){const k=de.get(b).programs;k!==void 0&&(k.forEach(function(q){K.releaseProgram(q)}),b.isShaderMaterial&&K.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,q,$,G,xe){k===null&&(k=Ae);const Le=G.isMesh&&G.matrixWorld.determinant()<0,Fe=Hu(b,k,q,$,G);te.setMaterial($,Le);let Ue=q.index,qe=1;if($.wireframe===!0){if(Ue=S.getWireframeAttribute(q),Ue===void 0)return;qe=2}const Je=q.drawRange,Xe=q.attributes.position;let ft=Je.start*qe,bt=(Je.start+Je.count)*qe;xe!==null&&(ft=Math.max(ft,xe.start*qe),bt=Math.min(bt,(xe.start+xe.count)*qe)),Ue!==null?(ft=Math.max(ft,0),bt=Math.min(bt,Ue.count)):Xe!=null&&(ft=Math.max(ft,0),bt=Math.min(bt,Xe.count));const Ht=bt-ft;if(Ht<0||Ht===1/0)return;Ce.setup(G,$,Fe,q,Ue);let Dt,Rt=Ie;if(Ue!==null&&(Dt=R.get(Ue),Rt=Ke,Rt.setIndex(Dt)),G.isMesh)$.wireframe===!0?(te.setLineWidth($.wireframeLinewidth*ct()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(G.isLine){let Ye=$.linewidth;Ye===void 0&&(Ye=1),te.setLineWidth(Ye*ct()),G.isLineSegments?Rt.setMode(U.LINES):G.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else G.isPoints?Rt.setMode(U.POINTS):G.isSprite&&Rt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Rt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ye=G._multiDrawStarts,Ot=G._multiDrawCounts,xt=G._multiDrawCount,fn=Ue?R.get(Ue).bytesPerElement:1,$i=de.get($).currentProgram.getUniforms();for(let pn=0;pn<xt;pn++)$i.setValue(U,"_gl_DrawID",pn),Rt.render(Ye[pn]/fn,Ot[pn])}else if(G.isInstancedMesh)Rt.renderInstances(ft,Ht,G.count);else if(q.isInstancedBufferGeometry){const Ye=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ot=Math.min(q.instanceCount,Ye);Rt.renderInstances(ft,Ht,Ot)}else Rt.render(ft,Ht)};function Lt(b,k,q){b.transparent===!0&&b.side===Wt&&b.forceSinglePass===!1?(b.side=sn,b.needsUpdate=!0,Tr(b,k,q),b.side=Si,b.needsUpdate=!0,Tr(b,k,q),b.side=Wt):Tr(b,k,q)}this.compile=function(b,k,q=null){q===null&&(q=b),p=ke.get(q),p.init(k),v.push(p),q.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),b!==q&&b.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const $=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const xe=G.material;if(xe)if(Array.isArray(xe))for(let Le=0;Le<xe.length;Le++){const Fe=xe[Le];Lt(Fe,q,G),$.add(Fe)}else Lt(xe,q,G),$.add(xe)}),p=v.pop(),$},this.compileAsync=function(b,k,q=null){const $=this.compile(b,k,q);return new Promise(G=>{function xe(){if($.forEach(function(Le){de.get(Le).currentProgram.isReady()&&$.delete(Le)}),$.size===0){G(b);return}setTimeout(xe,10)}se.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Mt=null;function Qn(b){Mt&&Mt(b)}function kn(){bi.stop()}function Ql(){bi.start()}const bi=new du;bi.setAnimationLoop(Qn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(b){Mt=b,_e.setAnimationLoop(b),b===null?bi.stop():bi.start()},_e.addEventListener("sessionstart",kn),_e.addEventListener("sessionend",Ql),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(k),k=_e.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,k,C),p=ke.get(b,v.length),p.init(k),v.push(p),ee.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),lt.setFromProjectionMatrix(ee,Xn,k.reversedDepth),Y=this.localClippingEnabled,st=ye.init(this.clippingPlanes,Y),f=j.get(b,M.length),f.init(),M.push(f),_e.enabled===!0&&_e.isPresenting===!0){const xe=_.xr.getDepthSensingMesh();xe!==null&&za(xe,k,-1/0,_.sortObjects)}za(b,k,0,_.sortObjects),f.finish(),_.sortObjects===!0&&f.sort(ae,Q),Ze=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Ze&&ze.addToRenderList(f,b),this.info.render.frame++,st===!0&&ye.beginShadows();const q=p.state.shadowsArray;Oe.render(q,b,k),st===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=f.opaque,G=f.transmissive;if(p.setupLights(),k.isArrayCamera){const xe=k.cameras;if(G.length>0)for(let Le=0,Fe=xe.length;Le<Fe;Le++){const Ue=xe[Le];tc($,G,b,Ue)}Ze&&ze.render(b);for(let Le=0,Fe=xe.length;Le<Fe;Le++){const Ue=xe[Le];ec(f,b,Ue,Ue.viewport)}}else G.length>0&&tc($,G,b,k),Ze&&ze.render(b),ec(f,b,k);C!==null&&I===0&&(we.updateMultisampleRenderTarget(C),we.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(_,b,k),Ce.resetDefaultState(),E=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],st===!0&&ye.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?f=M[M.length-1]:f=null};function za(b,k,q,$){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||lt.intersectsSprite(b)){$&&be.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ee);const Le=V.update(b),Fe=b.material;Fe.visible&&f.push(b,Le,Fe,q,be.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||lt.intersectsObject(b))){const Le=V.update(b),Fe=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),be.copy(b.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),be.copy(Le.boundingSphere.center)),be.applyMatrix4(b.matrixWorld).applyMatrix4(ee)),Array.isArray(Fe)){const Ue=Le.groups;for(let qe=0,Je=Ue.length;qe<Je;qe++){const Xe=Ue[qe],ft=Fe[Xe.materialIndex];ft&&ft.visible&&f.push(b,Le,ft,q,be.z,Xe)}}else Fe.visible&&f.push(b,Le,Fe,q,be.z,null)}}const xe=b.children;for(let Le=0,Fe=xe.length;Le<Fe;Le++)za(xe[Le],k,q,$)}function ec(b,k,q,$){const G=b.opaque,xe=b.transmissive,Le=b.transparent;p.setupLightsView(q),st===!0&&ye.setGlobalState(_.clippingPlanes,q),$&&te.viewport(L.copy($)),G.length>0&&br(G,k,q),xe.length>0&&br(xe,k,q),Le.length>0&&br(Le,k,q),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function tc(b,k,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ki(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Sr:Zn,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));const xe=p.state.transmissionRenderTarget[$.id],Le=$.viewport||L;xe.setSize(Le.z*_.transmissionResolutionScale,Le.w*_.transmissionResolutionScale);const Fe=_.getRenderTarget(),Ue=_.getActiveCubeFace(),qe=_.getActiveMipmapLevel();_.setRenderTarget(xe),_.getClearColor(Z),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),Ze&&ze.render(q);const Je=_.toneMapping;_.toneMapping=yi;const Xe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),st===!0&&ye.setGlobalState(_.clippingPlanes,$),br(b,q,$),we.updateMultisampleRenderTarget(xe),we.updateRenderTargetMipmap(xe),se.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let bt=0,Ht=k.length;bt<Ht;bt++){const Dt=k[bt],Rt=Dt.object,Ye=Dt.geometry,Ot=Dt.material,xt=Dt.group;if(Ot.side===Wt&&Rt.layers.test($.layers)){const fn=Ot.side;Ot.side=sn,Ot.needsUpdate=!0,nc(Rt,q,$,Ye,Ot,xt),Ot.side=fn,Ot.needsUpdate=!0,ft=!0}}ft===!0&&(we.updateMultisampleRenderTarget(xe),we.updateRenderTargetMipmap(xe))}_.setRenderTarget(Fe,Ue,qe),_.setClearColor(Z,N),Xe!==void 0&&($.viewport=Xe),_.toneMapping=Je}function br(b,k,q){const $=k.isScene===!0?k.overrideMaterial:null;for(let G=0,xe=b.length;G<xe;G++){const Le=b[G],Fe=Le.object,Ue=Le.geometry,qe=Le.group;let Je=Le.material;Je.allowOverride===!0&&$!==null&&(Je=$),Fe.layers.test(q.layers)&&nc(Fe,k,q,Ue,Je,qe)}}function nc(b,k,q,$,G,xe){b.onBeforeRender(_,k,q,$,G,xe),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(_,k,q,$,b,xe),G.transparent===!0&&G.side===Wt&&G.forceSinglePass===!1?(G.side=sn,G.needsUpdate=!0,_.renderBufferDirect(q,k,$,G,b,xe),G.side=Si,G.needsUpdate=!0,_.renderBufferDirect(q,k,$,G,b,xe),G.side=Wt):_.renderBufferDirect(q,k,$,G,b,xe),b.onAfterRender(_,k,q,$,G,xe)}function Tr(b,k,q){k.isScene!==!0&&(k=Ae);const $=de.get(b),G=p.state.lights,xe=p.state.shadowsArray,Le=G.state.version,Fe=K.getParameters(b,G.state,xe,k,q),Ue=K.getProgramCacheKey(Fe);let qe=$.programs;$.environment=b.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(b.isMeshStandardMaterial?je:et).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,qe===void 0&&(b.addEventListener("dispose",oe),qe=new Map,$.programs=qe);let Je=qe.get(Ue);if(Je!==void 0){if($.currentProgram===Je&&$.lightsStateVersion===Le)return sc(b,Fe),Je}else Fe.uniforms=K.getUniforms(b),b.onBeforeCompile(Fe,_),Je=K.acquireProgram(Fe,Ue),qe.set(Ue,Je),$.uniforms=Fe.uniforms;const Xe=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Xe.clippingPlanes=ye.uniform),sc(b,Fe),$.needsLights=Vu(b),$.lightsStateVersion=Le,$.needsLights&&(Xe.ambientLightColor.value=G.state.ambient,Xe.lightProbe.value=G.state.probe,Xe.directionalLights.value=G.state.directional,Xe.directionalLightShadows.value=G.state.directionalShadow,Xe.spotLights.value=G.state.spot,Xe.spotLightShadows.value=G.state.spotShadow,Xe.rectAreaLights.value=G.state.rectArea,Xe.ltc_1.value=G.state.rectAreaLTC1,Xe.ltc_2.value=G.state.rectAreaLTC2,Xe.pointLights.value=G.state.point,Xe.pointLightShadows.value=G.state.pointShadow,Xe.hemisphereLights.value=G.state.hemi,Xe.directionalShadowMap.value=G.state.directionalShadowMap,Xe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xe.spotShadowMap.value=G.state.spotShadowMap,Xe.spotLightMatrix.value=G.state.spotLightMatrix,Xe.spotLightMap.value=G.state.spotLightMap,Xe.pointShadowMap.value=G.state.pointShadowMap,Xe.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=Je,$.uniformsList=null,Je}function ic(b){if(b.uniformsList===null){const k=b.currentProgram.getUniforms();b.uniformsList=fa.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function sc(b,k){const q=de.get(b);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Hu(b,k,q,$,G){k.isScene!==!0&&(k=Ae),we.resetTextureUnits();const xe=k.fog,Le=$.isMeshStandardMaterial?k.environment:null,Fe=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:bs,Ue=($.isMeshStandardMaterial?je:et).get($.envMap||Le),qe=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Je=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xe=!!q.morphAttributes.position,ft=!!q.morphAttributes.normal,bt=!!q.morphAttributes.color;let Ht=yi;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ht=_.toneMapping);const Dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Rt=Dt!==void 0?Dt.length:0,Ye=de.get($),Ot=p.state.lights;if(st===!0&&(Y===!0||b!==y)){const en=b===y&&$.id===E;ye.setState($,b,en)}let xt=!1;$.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ot.state.version||Ye.outputColorSpace!==Fe||G.isBatchedMesh&&Ye.batching===!1||!G.isBatchedMesh&&Ye.batching===!0||G.isBatchedMesh&&Ye.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ye.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ye.instancing===!1||!G.isInstancedMesh&&Ye.instancing===!0||G.isSkinnedMesh&&Ye.skinning===!1||!G.isSkinnedMesh&&Ye.skinning===!0||G.isInstancedMesh&&Ye.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ye.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ye.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ye.instancingMorph===!1&&G.morphTexture!==null||Ye.envMap!==Ue||$.fog===!0&&Ye.fog!==xe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ye.numPlanes||Ye.numIntersection!==ye.numIntersection)||Ye.vertexAlphas!==qe||Ye.vertexTangents!==Je||Ye.morphTargets!==Xe||Ye.morphNormals!==ft||Ye.morphColors!==bt||Ye.toneMapping!==Ht||Ye.morphTargetsCount!==Rt)&&(xt=!0):(xt=!0,Ye.__version=$.version);let fn=Ye.currentProgram;xt===!0&&(fn=Tr($,k,G));let $i=!1,pn=!1,ks=!1;const zt=fn.getUniforms(),Mn=Ye.uniforms;if(te.useProgram(fn.program)&&($i=!0,pn=!0,ks=!0),$.id!==E&&(E=$.id,pn=!0),$i||y!==b){te.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),zt.setValue(U,"projectionMatrix",b.projectionMatrix),zt.setValue(U,"viewMatrix",b.matrixWorldInverse);const an=zt.map.cameraPosition;an!==void 0&&an.setValue(U,ge.setFromMatrixPosition(b.matrixWorld)),ne.logarithmicDepthBuffer&&zt.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&zt.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,pn=!0,ks=!0)}if(G.isSkinnedMesh){zt.setOptional(U,G,"bindMatrix"),zt.setOptional(U,G,"bindMatrixInverse");const en=G.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),zt.setValue(U,"boneTexture",en.boneTexture,we))}G.isBatchedMesh&&(zt.setOptional(U,G,"batchingTexture"),zt.setValue(U,"batchingTexture",G._matricesTexture,we),zt.setOptional(U,G,"batchingIdTexture"),zt.setValue(U,"batchingIdTexture",G._indirectTexture,we),zt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&zt.setValue(U,"batchingColorTexture",G._colorsTexture,we));const yn=q.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&fe.update(G,q,fn),(pn||Ye.receiveShadow!==G.receiveShadow)&&(Ye.receiveShadow=G.receiveShadow,zt.setValue(U,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Mn.envMap.value=Ue,Mn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(Mn.envMapIntensity.value=k.environmentIntensity),pn&&(zt.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ye.needsLights&&Gu(Mn,ks),xe&&$.fog===!0&&ce.refreshFogUniforms(Mn,xe),ce.refreshMaterialUniforms(Mn,$,H,W,p.state.transmissionRenderTarget[b.id]),fa.upload(U,ic(Ye),Mn,we)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(fa.upload(U,ic(Ye),Mn,we),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&zt.setValue(U,"center",G.center),zt.setValue(U,"modelViewMatrix",G.modelViewMatrix),zt.setValue(U,"normalMatrix",G.normalMatrix),zt.setValue(U,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const en=$.uniformsGroups;for(let an=0,Ba=en.length;an<Ba;an++){const Ti=en[an];rt.update(Ti,fn),rt.bind(Ti,fn)}}return fn}function Gu(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Vu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,k,q){const $=de.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),de.get(b.texture).__webglTexture=k,de.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){const q=de.get(b);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};const Wu=U.createFramebuffer();this.setRenderTarget=function(b,k=0,q=0){C=b,P=k,I=q;let $=!0,G=null,xe=!1,Le=!1;if(b){const Ue=de.get(b);if(Ue.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(Ue.__webglFramebuffer===void 0)we.setupRenderTarget(b);else if(Ue.__hasExternalTextures)we.rebindTextures(b,de.get(b.texture).__webglTexture,de.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Xe=b.depthTexture;if(Ue.__boundDepthTexture!==Xe){if(Xe!==null&&de.has(Xe)&&(b.width!==Xe.image.width||b.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(b)}}const qe=b.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Le=!0);const Je=de.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Je[k])?G=Je[k][q]:G=Je[k],xe=!0):b.samples>0&&we.useMultisampledRTT(b)===!1?G=de.get(b).__webglMultisampledFramebuffer:Array.isArray(Je)?G=Je[q]:G=Je,L.copy(b.viewport),O.copy(b.scissor),X=b.scissorTest}else L.copy(J).multiplyScalar(H).floor(),O.copy(De).multiplyScalar(H).floor(),X=We;if(q!==0&&(G=Wu),te.bindFramebuffer(U.FRAMEBUFFER,G)&&$&&te.drawBuffers(b,G),te.viewport(L),te.scissor(O),te.setScissorTest(X),xe){const Ue=de.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ue.__webglTexture,q)}else if(Le){const Ue=k;for(let qe=0;qe<b.textures.length;qe++){const Je=de.get(b.textures[qe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+qe,Je.__webglTexture,q,Ue)}}else if(b!==null&&q!==0){const Ue=de.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ue.__webglTexture,q)}E=-1},this.readRenderTargetPixels=function(b,k,q,$,G,xe,Le,Fe=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=de.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Ue=Ue[Le]),Ue){te.bindFramebuffer(U.FRAMEBUFFER,Ue);try{const qe=b.textures[Fe],Je=qe.format,Xe=qe.type;if(!ne.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-$&&q>=0&&q<=b.height-G&&(b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Fe),U.readPixels(k,q,$,G,Ve.convert(Je),Ve.convert(Xe),xe))}finally{const qe=C!==null?de.get(C).__webglFramebuffer:null;te.bindFramebuffer(U.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(b,k,q,$,G,xe,Le,Fe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=de.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Ue=Ue[Le]),Ue)if(k>=0&&k<=b.width-$&&q>=0&&q<=b.height-G){te.bindFramebuffer(U.FRAMEBUFFER,Ue);const qe=b.textures[Fe],Je=qe.format,Xe=qe.type;if(!ne.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ft),U.bufferData(U.PIXEL_PACK_BUFFER,xe.byteLength,U.STREAM_READ),b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Fe),U.readPixels(k,q,$,G,Ve.convert(Je),Ve.convert(Xe),0);const bt=C!==null?de.get(C).__webglFramebuffer:null;te.bindFramebuffer(U.FRAMEBUFFER,bt);const Ht=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Kd(U,Ht,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ft),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xe),U.deleteBuffer(ft),U.deleteSync(Ht),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,q=0){const $=Math.pow(2,-q),G=Math.floor(b.image.width*$),xe=Math.floor(b.image.height*$),Le=k!==null?k.x:0,Fe=k!==null?k.y:0;we.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Le,Fe,G,xe),te.unbindTexture()};const Xu=U.createFramebuffer(),Yu=U.createFramebuffer();this.copyTextureToTexture=function(b,k,q=null,$=null,G=0,xe=null){xe===null&&(G!==0?(gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=G,G=0):xe=0);let Le,Fe,Ue,qe,Je,Xe,ft,bt,Ht;const Dt=b.isCompressedTexture?b.mipmaps[xe]:b.image;if(q!==null)Le=q.max.x-q.min.x,Fe=q.max.y-q.min.y,Ue=q.isBox3?q.max.z-q.min.z:1,qe=q.min.x,Je=q.min.y,Xe=q.isBox3?q.min.z:0;else{const yn=Math.pow(2,-G);Le=Math.floor(Dt.width*yn),Fe=Math.floor(Dt.height*yn),b.isDataArrayTexture?Ue=Dt.depth:b.isData3DTexture?Ue=Math.floor(Dt.depth*yn):Ue=1,qe=0,Je=0,Xe=0}$!==null?(ft=$.x,bt=$.y,Ht=$.z):(ft=0,bt=0,Ht=0);const Rt=Ve.convert(k.format),Ye=Ve.convert(k.type);let Ot;k.isData3DTexture?(we.setTexture3D(k,0),Ot=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(we.setTexture2DArray(k,0),Ot=U.TEXTURE_2D_ARRAY):(we.setTexture2D(k,0),Ot=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const xt=U.getParameter(U.UNPACK_ROW_LENGTH),fn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),$i=U.getParameter(U.UNPACK_SKIP_PIXELS),pn=U.getParameter(U.UNPACK_SKIP_ROWS),ks=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Dt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Dt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,qe),U.pixelStorei(U.UNPACK_SKIP_ROWS,Je),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xe);const zt=b.isDataArrayTexture||b.isData3DTexture,Mn=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){const yn=de.get(b),en=de.get(k),an=de.get(yn.__renderTarget),Ba=de.get(en.__renderTarget);te.bindFramebuffer(U.READ_FRAMEBUFFER,an.__webglFramebuffer),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ba.__webglFramebuffer);for(let Ti=0;Ti<Ue;Ti++)zt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.get(b).__webglTexture,G,Xe+Ti),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.get(k).__webglTexture,xe,Ht+Ti)),U.blitFramebuffer(qe,Je,Le,Fe,ft,bt,Le,Fe,U.DEPTH_BUFFER_BIT,U.NEAREST);te.bindFramebuffer(U.READ_FRAMEBUFFER,null),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||de.has(b)){const yn=de.get(b),en=de.get(k);te.bindFramebuffer(U.READ_FRAMEBUFFER,Xu),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Yu);for(let an=0;an<Ue;an++)zt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yn.__webglTexture,G,Xe+an):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yn.__webglTexture,G),Mn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,en.__webglTexture,xe,Ht+an):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,en.__webglTexture,xe),G!==0?U.blitFramebuffer(qe,Je,Le,Fe,ft,bt,Le,Fe,U.COLOR_BUFFER_BIT,U.NEAREST):Mn?U.copyTexSubImage3D(Ot,xe,ft,bt,Ht+an,qe,Je,Le,Fe):U.copyTexSubImage2D(Ot,xe,ft,bt,qe,Je,Le,Fe);te.bindFramebuffer(U.READ_FRAMEBUFFER,null),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Mn?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Ot,xe,ft,bt,Ht,Le,Fe,Ue,Rt,Ye,Dt.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Ot,xe,ft,bt,Ht,Le,Fe,Ue,Rt,Dt.data):U.texSubImage3D(Ot,xe,ft,bt,Ht,Le,Fe,Ue,Rt,Ye,Dt):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xe,ft,bt,Le,Fe,Rt,Ye,Dt.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xe,ft,bt,Dt.width,Dt.height,Rt,Dt.data):U.texSubImage2D(U.TEXTURE_2D,xe,ft,bt,Le,Fe,Rt,Ye,Dt);U.pixelStorei(U.UNPACK_ROW_LENGTH,xt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,$i),U.pixelStorei(U.UNPACK_SKIP_ROWS,pn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ks),xe===0&&k.generateMipmaps&&U.generateMipmap(Ot),te.unbindTexture()},this.initRenderTarget=function(b){de.get(b).__webglFramebuffer===void 0&&we.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?we.setTextureCube(b,0):b.isData3DTexture?we.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?we.setTexture2DArray(b,0):we.setTexture2D(b,0),te.unbindTexture()},this.resetState=function(){P=0,I=0,C=null,te.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}const ht={rx:75,rz:61,cz:-2},An=7,La=9,ia=.92,Ls={C:{id:"C",name:"Hull Plate",cost:22,weight:7,hp:14,desc:"Riveted frame. Light, cheap, connects modules."},A:{id:"A",name:"Armor Plate",cost:55,weight:20,hp:24,armor:1,desc:"Reinforced hide. +4% bite resistance (max 40%) and a tougher hull."},E:{id:"E",name:"Engine",cost:140,weight:24,hp:12,power:1,desc:"+Power and acceleration. Adds weight and heat."},F:{id:"F",name:"Fuel Tank",cost:60,weight:13,hp:10,fuel:72,desc:"+72 L of fuel capacity."},W:{id:"W",name:"All-Terrain Wheel",cost:45,weight:9,hp:9,wheels:1,desc:"More wheels improve steering response. Needs 4+."},S:{id:"S",name:"Driver Seat",cost:45,weight:6,hp:8,seats:1,desc:"Required. The ranger rides here."},B:{id:"B",name:"Battery",cost:60,weight:11,hp:8,battery:52,desc:"+52 kWh for lights and the tranq turret."},L:{id:"L",name:"Searchlight",cost:45,weight:4,hp:5,lights:1,desc:"Forward flood lamp. Drains battery when lit in storms."},H:{id:"H",name:"Winch",cost:85,weight:11,hp:9,winch:1,desc:"Required to haul tranquilized dinosaurs back into their paddock."},M:{id:"M",name:"Medical Bay",cost:90,weight:9,hp:9,medical:1,desc:"Required to stabilize and evacuate injured guests."},T:{id:"T",name:"Tranq Turret",cost:170,weight:18,hp:11,turrets:1,darts:4,desc:"Required. Fires auto-aimed tranquilizer darts. 4 darts, 4s recharge per dart."},R:{id:"R",name:"Cooler",cost:50,weight:7,hp:7,coolers:1,desc:"Radiator fan. Improves engine cooling."}},e_=["C","A","E","F","W","S","B","L","H","M","T","R"],t_=["..LHL..","..CAC..","..CEC..",".WSECW.",".WCFCW.",".WCBCW.","..CMC..","..ATA..","..CRC.."],Mr=t_.join("").split(""),xu=1900,n_={C:"HULL",A:"ARMOR",E:"ENGINE",F:"FUEL",W:"WHEEL",S:"SEAT",B:"BATTERY",L:"LIGHT",H:"WINCH",M:"MED BAY",T:"TRANQ TURRET",R:"COOLER"};function $l(i){const e={cost:0,weight:0,hp:0,power:0,wheels:0,seats:0,fuelTanks:0,batteries:0,lights:0,winch:0,medical:0,turrets:0,armor:0,coolers:0,fuelBonus:0,batteryBonus:0,dartBonus:0,counts:{}};i.forEach(a=>{if(!a||a===".")return;const o=Ls[a];o&&(e.counts[a]=(e.counts[a]||0)+1,e.cost+=o.cost||0,e.weight+=o.weight||0,e.hp+=o.hp||0,e.power+=o.power||0,e.wheels+=o.wheels||0,e.seats+=o.seats||0,e.fuelTanks+=o.fuel||0,e.batteries+=o.battery||0,e.lights+=o.lights||0,e.winch+=o.winch||0,e.medical+=o.medical||0,e.turrets+=o.turrets||0,e.armor+=o.armor||0,e.coolers+=o.coolers||0,e.dartBonus+=o.darts||0)}),e.maxSpeed=Math.max(5.5,8.2+e.power*2.6-e.weight*.01),e.speedKmh=Math.round(e.maxSpeed*3.6*1.12),e.accel=Math.max(2.2,3.6+e.power*4.2-e.weight*.02),e.handling=Math.max(.9,1.65+e.wheels*.075-e.weight*.0011),e.fuelCap=38+e.fuelBonus,e.batteryCap=58+e.batteryBonus,e.dartCap=e.dartBonus,e.damageReduction=Math.min(.4,e.armor*.04),e.heatFactor=.78+e.power*.22,e.cooling=e.coolers*.6,e.maxHp=e.hp;const t=i.map((a,o)=>a&&a!=="."?o:-1).filter(a=>a>=0),n=i.findIndex(a=>a==="S");let s=!0;if(n>=0){const a=new Set([n]),o=[n];for(;o.length;){const h=o.shift(),l=Math.floor(h/An),c=h%An;[[l-1,c],[l+1,c],[l,c-1],[l,c+1]].forEach(([d,m])=>{if(d<0||d>=La||m<0||m>=An)return;const u=d*An+m;!a.has(u)&&i[u]&&i[u]!=="."&&(a.add(u),o.push(u))})}s=t.every(h=>a.has(h))}const r=[{key:"seat",label:"Driver seat",ok:e.seats===1,hint:"Install exactly one seat"},{key:"engine",label:"Engine",ok:e.power>=1,hint:"Needs at least 1 engine"},{key:"fuel",label:"Fuel tank",ok:e.fuelTanks>=1,hint:"Needs a fuel tank"},{key:"wheels",label:"4+ wheels",ok:e.wheels>=4,hint:"Install at least 4 wheels"},{key:"battery",label:"Battery",ok:e.batteries>=1,hint:"Needs a battery"},{key:"turret",label:"Tranq turret",ok:e.turrets>=1,hint:"Needed to stop loose dinos"},{key:"winch",label:"Winch",ok:e.winch>=1,hint:"Needed to recover dinos"},{key:"medical",label:"Medical bay",ok:e.medical>=1,hint:"Needed to evacuate guests"},{key:"connected",label:"All modules linked",ok:s,hint:"Modules must touch the seat network"}];return e.checks=r,e.valid=r.every(a=>a.ok),e}const Cn=[{id:"herb",name:"HERBIVORE VALLEY",code:"PADDOCK 01",x:-29,z:-3,r:16,gateAngle:1.05,signY:5.2,color:"#67b56b",breachAngles:[.2,.65,1.15,1.6,2.1,2.55]},{id:"raptor",name:"RAPTOR CONTAINMENT",code:"PADDOCK 02",x:29,z:-3,r:14.2,gateAngle:2.2,signY:5,color:"#e7a13c",breachAngles:[.9,1.4,1.85,2.35,2.85]},{id:"trex",name:"T-REX KINGDOM",code:"PADDOCK 03",x:0,z:-35,r:16.2,gateAngle:Math.PI/2,signY:5.6,color:"#f26a3d",breachAngles:[.75,1.15,1.57,2,2.4]}],cn={service:{x:-43.6,z:32.3},spawn:{x:-44,z:29.2,heading:Math.PI/2},powerConsole:{x:-45,z:-30.2},aviary:{x:47,z:-35},helipad:{x:59,z:21},volcano:{x:-45,z:-82}},Ms=[{id:"south",width:5.4,pts:[[-62,29.2],[-32,29.2],[0,29.2],[32,29.2],[62,29.2]]},{id:"west",width:4.8,pts:[[-50,29.2],[-50,10],[-49.4,-8],[-49.4,-22.5],[-46.6,-27.5]]},{id:"east",width:4.8,pts:[[50,29.2],[50,8],[50,-13],[50,-24.5]]},{id:"center",width:4.6,pts:[[0,29.2],[0,10],[0,-12.8]]},{id:"garage",width:4.6,pts:[[-50,29.2],[-48.4,33.2]]},{id:"visitor",width:4.8,pts:[[43,29.2],[43,35.6]]},{id:"aviary",width:4.4,pts:[[50,-24.5],[48.2,-27.2],[47,-30.6]]}],xh=[{x:38.5,z:31.6,label:"Visitor Plaza"},{x:10.5,z:29.2,label:"South Boulevard"},{x:-28.5,z:29.2,label:"South Boulevard"},{x:50,z:5,label:"East Lane"}],i_=[{id:"trex",species:"trex",name:"Rexy",paddock:"trex",darts:4,aggressive:!0,damage:38,speed:4.8,runSpeed:5.4,attackRange:6.4,detect:27,height:8.2,size:1,threat:.38},{id:"raptor1",species:"raptor",name:"Blue",paddock:"raptor",darts:2,aggressive:!0,damage:14,speed:5.2,runSpeed:6.7,attackRange:3.3,detect:23,height:3.6,size:1,threat:.18,variant:0},{id:"raptor2",species:"raptor",name:"Echo",paddock:"raptor",darts:2,aggressive:!0,damage:14,speed:5.2,runSpeed:6.7,attackRange:3.3,detect:23,height:3.6,size:1,threat:.18,variant:1},{id:"raptor3",species:"raptor",name:"Delta",paddock:"raptor",darts:2,aggressive:!0,damage:14,speed:5.2,runSpeed:6.7,attackRange:3.3,detect:23,height:3.6,size:1,threat:.18,variant:2},{id:"trike1",species:"trike",name:"Cera",paddock:"herb",darts:2,aggressive:!1,damage:0,speed:2.6,runSpeed:3.9,attackRange:0,detect:0,height:4.6,size:1,threat:.13},{id:"trike2",species:"trike",name:"Tank",paddock:"herb",darts:2,aggressive:!1,damage:0,speed:2.4,runSpeed:3.7,attackRange:0,detect:0,height:4.6,size:1,threat:.13},{id:"brachio1",species:"brachio",name:"Atlas",paddock:"herb",darts:3,aggressive:!1,damage:0,speed:1.9,runSpeed:2.8,attackRange:0,detect:0,height:12.5,size:1,threat:.2}],s_={fence:{label:"FENCE BREACH",color:"#ffb02e",reward:220,seconds:2.4},power:{label:"GRID FAILURE",color:"#ffe04a",reward:240,seconds:2.8},med:{label:"GUEST INJURED",color:"#48d7ff",reward:170,seconds:2},dino:{label:"DINO LOOSE",color:"#ff4b3e",reward:320,seconds:2.6},service:{label:"SERVICE BAY",color:"#9bd46a",reward:0,seconds:2.4}},zs=210,js=new D;function wn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),h=Math.PI/4;js.copy(e),js[n]=0,js.normalize();const l=.5*a/(a+o),c=1-js.angleTo(i)/h;return Math.sign(js[t])===1?c*l:o/(a+o)+l+l*(1-c)}class $t extends Jn{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const h=new D,l=new D,c=new D(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,m=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,x=new D,f=.5/a;for(let p=0,M=0;p<d.length;p+=3,M+=2)switch(h.fromArray(d,p),l.copy(h),l.x-=Math.sign(l.x)*f,l.y-=Math.sign(l.y)*f,l.z-=Math.sign(l.z)*f,l.normalize(),d[p+0]=c.x*Math.sign(h.x)+l.x*r,d[p+1]=c.y*Math.sign(h.y)+l.y*r,d[p+2]=c.z*Math.sign(h.z)+l.z*r,m[p+0]=l.x,m[p+1]=l.y,m[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),u[M+0]=wn(x,l,"z","y",r,n),u[M+1]=1-wn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),u[M+0]=1-wn(x,l,"z","y",r,n),u[M+1]=1-wn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),u[M+0]=1-wn(x,l,"x","z",r,e),u[M+1]=wn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),u[M+0]=1-wn(x,l,"x","z",r,e),u[M+1]=1-wn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),u[M+0]=1-wn(x,l,"x","y",r,e),u[M+1]=1-wn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),u[M+0]=wn(x,l,"x","y",r,e),u[M+1]=1-wn(x,l,"y","x",r,t);break}}static fromJSON(e){return new $t(e.width,e.height,e.depth,e.segments,e.radius)}}const re=(i,e={})=>new nt({color:i,roughness:.72,metalness:.08,...e}),it=(i,e={})=>new nt({color:i,roughness:.86,metalness:.02,flatShading:!0,...e}),Te={under:re(1909798,{metalness:.55,roughness:.5}),hull:re(4546881,{roughness:.58,metalness:.22}),hullTop:re(3361845,{roughness:.62,metalness:.25}),armor:re(3359032,{roughness:.5,metalness:.45}),armorTop:re(4413002,{roughness:.45,metalness:.5}),dark:re(2239278,{roughness:.5,metalness:.5}),steel:re(8029576,{roughness:.35,metalness:.75}),tire:re(1317147,{roughness:.92,metalness:.02}),rim:re(10331811,{roughness:.36,metalness:.7}),amber:re(14917939,{roughness:.46,metalness:.3}),orange:re(13794604,{roughness:.5,metalness:.25}),red:re(11879216,{roughness:.5,metalness:.2}),redDark:re(8006688,{roughness:.6}),white:re(15197140,{roughness:.55,metalness:.1}),medRed:re(13580846,{roughness:.5,emissive:5379087,emissiveIntensity:.35}),batteryTop:re(14265654,{roughness:.5,metalness:.25}),blueGrey:re(6058112,{roughness:.45,metalness:.45}),seat:re(9133106,{roughness:.85}),khaki:re(13086326,{roughness:.8}),vest:re(5200963,{roughness:.85}),skin:re(14197114,{roughness:.8}),rangerHat:re(3951155,{roughness:.85}),cyan:re(6287557,{roughness:.3,metalness:.3,emissive:2405517,emissiveIntensity:.65}),cable:re(12102274,{roughness:.45,metalness:.55}),glass:re(9098456,{roughness:.15,metalness:.3,emissive:2317154,emissiveIntensity:.3})},_t=(i,e,t,n=.07)=>new $t(i,e,t,2,Math.min(n,Math.min(i,e,t)*.42)),le=(i,e,t)=>new Jn(i,e,t);function w(i,e,t,n=0,s=0,r=0,a=0,o=0,h=0,l=!0){const c=new mt(e,t);return c.position.set(n,s,r),c.rotation.set(a,o,h),c.castShadow=l,c.receiveShadow=!0,i.add(c),c}function r_(i,e="#ffb02e"){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d");n.clearRect(0,0,128,128);const s=n.createRadialGradient(64,64,30,64,64,62);s.addColorStop(0,e+"88"),s.addColorStop(1,e+"00"),n.fillStyle=s,n.fillRect(0,0,128,128),n.beginPath(),n.arc(64,64,45,0,Math.PI*2),n.fillStyle="#0b1517",n.fill(),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.save(),n.translate(64,64),n.strokeStyle=e,n.fillStyle=e,n.lineWidth=6,n.lineCap="round",n.lineJoin="round",i==="fence"?(n.beginPath(),n.moveTo(-22,-18),n.lineTo(-22,22),n.moveTo(22,-18),n.lineTo(22,22),n.moveTo(-22,-8),n.lineTo(-7,-8),n.moveTo(-7,-8),n.lineTo(-1,-18),n.moveTo(22,6),n.lineTo(9,6),n.moveTo(9,6),n.lineTo(2,17),n.stroke()):i==="power"?(n.beginPath(),n.moveTo(5,-27),n.lineTo(-16,4),n.lineTo(-2,4),n.lineTo(-7,27),n.lineTo(17,-5),n.lineTo(3,-5),n.closePath(),n.fill()):i==="med"?(n.fillRect(-8,-22,16,44),n.fillRect(-22,-8,44,16)):i==="dino"?(n.beginPath(),n.ellipse(0,10,17,14,0,0,Math.PI*2),n.fill(),[[-19,-9],[-7,-21],[9,-21],[20,-8]].forEach(([a,o])=>{n.beginPath(),n.ellipse(a,o,6.5,10,a*.015,0,Math.PI*2),n.fill()})):i==="sleep"?(n.font='800 38px "Barlow Condensed", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("Zz",0,2)):i==="service"?(n.rotate(-Math.PI/4),n.fillRect(-5,-8,10,36),n.beginPath(),n.arc(0,-14,13,.55,Math.PI*2-.55),n.lineTo(0,-14),n.closePath(),n.fill(),n.fillStyle="#0b1517",n.beginPath(),n.arc(0,-17,7.5,0,Math.PI*2),n.fill()):i==="guest"&&(n.beginPath(),n.arc(0,-15,9,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(-16,22),n.quadraticCurveTo(-16,-2,0,-2),n.quadraticCurveTo(16,-2,16,22),n.closePath(),n.fill()),n.restore();const r=new Rn(t);return r.colorSpace=Bt,r}function a_(i,e){const t=new kl({map:r_(i,e),transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),n=new jh(t);return n.scale.set(2.6,2.6,1),n.renderOrder=30,n}function o_(i,e={}){const t=e.width||512,n=e.height||160,s=document.createElement("canvas");s.width=t,s.height=n;const r=s.getContext("2d");r.fillStyle=e.bg||"#13211d",r.fillRect(0,0,t,n),e.border&&(r.strokeStyle=e.border,r.lineWidth=8,r.strokeRect(4,4,t-8,n-8)),e.accent&&(r.fillStyle=e.accent,r.fillRect(0,0,14,n));const a=Array.isArray(i)?i:[i],o=e.fontSize||Math.floor(n*.42);a.forEach((l,c)=>{const d=c>0&&a.length>1;r.font=d?`600 ${e.subSize||Math.floor(o*.38)}px "JetBrains Mono", monospace`:`800 ${o}px "Barlow Condensed", sans-serif`,r.fillStyle=d?e.subColor||"#c9d3bd":e.color||"#f4f0dd",r.textAlign=e.align||"left",r.textBaseline="middle";const m=e.align==="center"?t/2:e.padX??42,u=a.length===1?n/2+2:c===0?n*.38:n*.73;r.fillText(l,m,u)});const h=new Rn(s);return h.colorSpace=Bt,h.anisotropy=4,h}function ys(i,e,t,n={}){const s=new Pe,r=o_(i,{...n,width:512,height:Math.round(512*t/e)}),a=new mt(new rn(e,t),new St({map:r,toneMapped:!1}));s.add(a);const o=new mt(new Jn(e*1.03,t*1.06,.1),re(1581343,{roughness:.7}));return o.position.z=-.07,s.add(o),s}function _u(i,e,t="#ffb02e"){const n=document.createElement("canvas");n.width=640,n.height=148;const s=n.getContext("2d"),r=22;s.beginPath(),s.roundRect(6,14,628,118,r),s.fillStyle="rgba(7,15,17,0.86)",s.fill(),s.lineWidth=3,s.strokeStyle="rgba(255,255,255,0.14)",s.stroke(),s.fillStyle=t,s.beginPath(),s.roundRect(24,34,10,78,5),s.fill(),s.font='800 48px "Barlow Condensed", sans-serif',s.fillStyle="#f6f2df",s.textAlign="left",s.textBaseline="middle",s.fillText(i,52,60),s.font='600 22px "JetBrains Mono", monospace',s.fillStyle="#a9bdb4",s.fillText(e,53,102);const a=new Rn(n);a.colorSpace=Bt;const o=new jh(new kl({map:a,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.scale.set(8.6,2,1),o.renderOrder=12,o}function _h(i="#e4a42f",e="#16201e",t=2){const n=document.createElement("canvas");n.width=128,n.height=32;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,128,32),s.fillStyle=i;for(let a=-32;a<160;a+=48)s.beginPath(),s.moveTo(a,32),s.lineTo(a+24,32),s.lineTo(a+56,0),s.lineTo(a+32,0),s.closePath(),s.fill();const r=new Rn(n);return r.colorSpace=Bt,r.wrapS=r.wrapT=ur,r.repeat.set(t,1),r}function vu(i){const e=new Pe,t=new Pe;e.add(t);const n=[],s=[],r=[],a=[];let o=null;i.forEach((l,c)=>{if(!l||l===".")return;const d=c%An,m=Math.floor(c/An),u=(d-(An-1)/2)*ia,g=((La-1)/2-m)*ia;if(l==="W"){const x=new Pe;x.position.set(u,.45,g);const f=new Pe;x.add(f);const p=w(f,new ue(.45,.45,.36,14,1),Te.tire,0,0,0,0,0,Math.PI/2);p.castShadow=!0,w(f,new ue(.245,.245,.375,12,1),Te.rim,0,0,0,0,0,Math.PI/2),w(f,new ue(.09,.09,.39,8,1),Te.dark,0,0,0,0,0,Math.PI/2);for(let v=0;v<5;v++){const _=v/5*Math.PI*2;w(f,le(.385,.055,.075),Te.dark,0,Math.cos(_)*.16,Math.sin(_)*.16,0,0,0,!1)}const M=d<3?1:-1;w(f,new ue(.08,.08,.34,6),Te.dark,0,0,M*.24,Math.PI/2,0,0,!1),e.add(x),n.push({steer:x,spin:f,front:m<=4,x:u,z:g});return}switch(w(t,_t(ia*.9,.14,ia*.9,.04),Te.under,u,.5,g),l){case"C":{w(t,_t(.84,.56,.84,.09),Te.hull,u,.84,g),w(t,_t(.62,.05,.62,.02),Te.hullTop,u,1.14,g,0,0,0,!1),w(t,le(.5,.025,.09),Te.amber,u,1.17,g+.22,0,0,0,!1);break}case"A":{w(t,_t(.88,.6,.88,.07),Te.armor,u,.87,g),w(t,_t(.72,.07,.72,.025),Te.armorTop,u,1.2,g,0,0,0,!1),[[-.28,-.28],[.28,-.28],[-.28,.28],[.28,.28]].forEach(([x,f])=>{w(t,new ue(.045,.05,.05,6),Te.steel,u+x,1.255,g+f,0,0,0,!1)}),w(t,le(.12,.04,.45),Te.amber,u,1.25,g,0,0,0,!1);break}case"E":{w(t,_t(.82,.68,.82,.07),Te.dark,u,.92,g),w(t,_t(.68,.17,.62,.06),Te.orange,u,1.32,g,0,0,0,!1);for(let x=-1;x<=1;x++)w(t,le(.52,.045,.075),Te.dark,u,1.42,g+x*.17,0,0,0,!1);w(t,new ue(.055,.055,.5,7),Te.steel,u+.39,1.08,g-.12,0,0,0,!1),w(t,new ue(.09,.09,.09,8),Te.steel,u-.18,1.46,g-.18,0,0,0,!1);break}case"F":{w(t,new ue(.365,.365,.76,14,1),Te.red,u,.99,g,Math.PI/2,0,0),w(t,new ue(.32,.32,.07,12,1),Te.redDark,u,.99,g+.39,Math.PI/2,0,0,!1),w(t,new ue(.32,.32,.07,12,1),Te.redDark,u,.99,g-.39,Math.PI/2,0,0,!1),[-.21,.21].forEach(x=>w(t,le(.86,.72,.085),Te.dark,u,.99,g+x,0,0,0,!1)),w(t,new ue(.075,.075,.07,8),Te.amber,u+.15,1.37,g+.18,0,0,0,!1);break}case"S":{w(t,_t(.72,.22,.78,.07),Te.dark,u,.88,g),w(t,_t(.64,.16,.6,.07),Te.seat,u,1.06,g-.02),w(t,_t(.64,.7,.18,.08),Te.seat,u,1.38,g-.38),w(t,_t(.32,.2,.15,.06),Te.seat,u,1.84,g-.42);const x=new Pe;x.position.set(u,1.12,g-.03),t.add(x),w(x,_t(.36,.46,.26,.09),Te.khaki,0,.25,0),w(x,_t(.4,.3,.3,.09),Te.vest,0,.34,-.01),w(x,new He(.15,10,8),Te.skin,0,.66,.02),w(x,new ue(.26,.28,.035,12),Te.rangerHat,0,.775,.02),w(x,new ue(.13,.155,.12,10),Te.rangerHat,0,.85,.02),w(x,le(.11,.11,.34),Te.khaki,-.235,.34,.16,.45,0,.14),w(x,le(.11,.11,.34),Te.khaki,.235,.34,.16,.45,0,-.14),w(t,new Zt(.17,.032,6,14),Te.dark,u,1.44,g+.36,-.38,0,0,!1),w(t,new ue(.025,.025,.3,6),Te.dark,u,1.28,g+.46,1.2,0,0,!1);break}case"B":{w(t,_t(.78,.54,.8,.06),Te.dark,u,.87,g),w(t,_t(.68,.06,.7,.02),Te.batteryTop,u,1.17,g,0,0,0,!1),w(t,new ue(.065,.065,.13,8),Te.medRed,u-.23,1.255,g+.08,0,0,0,!1),w(t,new ue(.065,.065,.13,8),Te.steel,u+.23,1.255,g+.08,0,0,0,!1),w(t,le(.45,.035,.09),Te.dark,u,1.215,g-.18,0,0,0,!1),w(t,le(.07,.06,.035),new St({color:6750110}),u+.2,1.01,g+.41,0,0,0,!1);break}case"L":{w(t,_t(.6,.22,.6,.06),Te.dark,u,1.04,g),w(t,new ue(.065,.075,.3,7),Te.dark,u,1.26,g-.05),w(t,_t(.5,.36,.4,.11),Te.blueGrey,u,1.5,g-.03),w(t,le(.46,.055,.08),Te.dark,u,1.72,g-.06,0,0,0,!1);const x=new nt({color:16773565,emissive:16764774,emissiveIntensity:.45,roughness:.25});r.push(x),w(t,new ue(.16,.16,.075,14),x,u,1.5,g+.19,Math.PI/2,0,0,!1),w(t,new Zt(.17,.035,6,14),Te.dark,u,1.5,g+.215,0,0,0,!1);break}case"H":{w(t,_t(.8,.24,.8,.06),Te.amber,u,1.02,g),w(t,le(.06,.44,.5),Te.dark,u-.34,1.34,g),w(t,le(.06,.44,.5),Te.dark,u+.34,1.34,g),w(t,new ue(.16,.16,.58,10),Te.steel,u,1.34,g,0,0,Math.PI/2),[-.18,0,.18].forEach(x=>w(t,new Zt(.17,.032,5,10),Te.cable,u+x,1.34,g,0,Math.PI/2,0,!1)),w(t,new ue(.025,.025,.44,5),Te.steel,u,1.08,g+.43,.45,0,0,!1),w(t,new Zt(.105,.035,6,12,Math.PI*1.55),Te.steel,u,.87,g+.5,0,.2,2.6,!1);break}case"M":{w(t,_t(.86,.66,.86,.08),Te.white,u,.9,g),w(t,_t(.885,.1,.885,.03),Te.medRed,u,.64,g,0,0,0,!1),w(t,le(.48,.055,.15),Te.medRed,u,1.25,g,0,0,0,!1),w(t,le(.15,.055,.48),Te.medRed,u,1.25,g,0,0,0,!1),w(t,le(.07,.4,.52),Te.steel,u-.45,1,g,0,0,0,!1),w(t,le(.07,.4,.52),Te.steel,u+.45,1,g,0,0,0,!1);{const x=new nt({color:16756782,emissive:16747023,emissiveIntensity:2.2,roughness:.3});a.push(x),w(t,new ue(.075,.09,.08,8),Te.dark,u+.28,1.28,g-.28,0,0,0,!1),w(t,new ue(.07,.08,.14,8),x,u+.28,1.39,g-.28,0,0,0,!1),w(t,new He(.075,8,5,0,Math.PI*2,0,Math.PI/2),x,u+.28,1.46,g-.28,0,0,0,!1)}break}case"T":{w(t,new ue(.34,.38,.16,12),Te.dark,u,1.1,g),w(t,new ue(.14,.18,.26,8),Te.steel,u,1.29,g),o=new Pe,o.position.set(u,1.5,g),t.add(o),w(o,_t(.5,.28,.64,.09),Te.blueGrey,0,0,.04),w(o,_t(.3,.08,.4,.03),Te.armorTop,0,.17,.04),[-.13,.13].forEach(x=>{w(o,new ue(.052,.062,.68,8),Te.dark,x,.03,.44,Math.PI/2,0,0),w(o,new ue(.066,.066,.075,8),Te.cyan,x,.03,.78,Math.PI/2,0,0,!1)}),w(o,le(.11,.11,.26),Te.dark,.13,.23,.08,0,0,0,!1),w(o,new He(.05,8,6),Te.medRed,.13,.23,.22,0,0,0,!1),w(o,new ue(.12,.12,.15,10),Te.amber,-.33,0,-.02,0,0,Math.PI/2),w(o,new ue(.018,.018,.45,5),Te.dark,-.18,.4,-.15,0,0,0,!1);break}case"R":{w(t,_t(.8,.4,.8,.08),Te.blueGrey,u,.96,g),w(t,le(.82,.05,.2),Te.cyan,u,1.18,g-.28,0,0,0,!1),w(t,new Zt(.3,.055,6,16),Te.dark,u,1.19,g+.06,Math.PI/2,0,0,!1);const x=new Pe;x.position.set(u,1.18,g+.06),t.add(x);for(let f=0;f<4;f++){const p=w(x,le(.5,.024,.085),Te.steel,0,0,0,0,0,0,!1);p.rotation.y=f/4*Math.PI+.25}w(x,new ue(.07,.07,.06,8),Te.amber,0,.02,0,0,0,0,!1),s.push(x);break}default:w(t,_t(.84,.56,.84,.09),Te.hull,u,.84,g)}});const h=new hu(16769704,0,46,Math.PI*.27,.7,1.2);return h.position.set(0,1.55,3.4),h.target.position.set(0,.1,22),e.add(h,h.target),e.traverse(l=>{l.isMesh&&(l.frustumCulled=!0)}),{root:e,body:t,wheels:n,fans:s,lensMats:r,strobeMats:a,turretHead:o,spot:h}}function Ia(){return{tails:[],legs:[],neck:[],jaws:[],eyes:[]}}function Mu(i,e){const{bodyMat:t,darkMat:n,bellyMat:s,chestZ:r,size:a,tailLens:o,tailRad:h,bodyScale:l}=e,c=new Pe;i.bodyPivot.add(c);const[d,m,u]=l;w(c,new He(1,10,8),t,0,0,-.1*a,0,0,0).scale.set(d,m,u),w(c,new He(1,9,6),s,0,-m*.42,-.08*a,0,0,0,!1).scale.set(d*.76,m*.64,u*.82),w(c,new He(1,9,7),t,0,m*.12,r,0,0,0).scale.set(d*.88,m*.92,u*.62);for(let f=0;f<4;f++)w(c,le(d*.9-f*.04,.07*a,u*.11),n,0,m*.94,r*.7-f*u*.48,0,0,0,!1);let g=i.bodyPivot,x=-u*.9-.1*a;o.forEach((f,p)=>{const M=new Pe;M.position.set(0,p===0?.05*a:-.03*a,p===0?x:-o[p-1]),g.add(M);const v=h[p],_=h[p+1];w(M,new He(1,7,5),p%2?n:t,0,0,-f*.48,0,0,0).scale.set((v+_)*.5,(v+_)*.44,f*.64),i.tails.push({pivot:M,baseY:0,i:p}),g=M})}function yu(i,e,t,n,s,r,a){const o=new Pe;o.position.set(e,t,a.hipZ),i.bodyPivot.add(o),w(o,new He(1,8,6),n,0,-a.thighY,a.thighZ,.16,0,0).scale.set(a.thighR,a.thighLen,a.thighD),w(o,le(a.thighR*.5,a.thighLen*1.1,a.thighD*.5),s,0,-a.thighY,a.thighZ,.16,0,0,!1);const h=new Pe;h.position.set(0,a.kneeY,a.kneeZ),o.add(h),w(h,new He(a.kneeR,8,6),s,0,0,0,0,0,0,!1),w(h,le(a.shinW,a.shinLen,a.shinD),n,0,-a.shinLen*.48,.03*a.shinLen),w(h,le(a.shinW*.72,a.shinLen*.8,a.shinD*.6),s,0,-a.shinLen*.5,-a.shinD*.2,0,0,0,!1);const l=new Pe;l.position.set(0,a.ankleY,0),h.add(l),w(l,new $t(a.footW,a.footH,a.footL,2,a.footH*.3),n,0,-a.footDrop,a.footL*.28),[-.3,0,.3].forEach(c=>{w(l,new wt(a.clawR,a.clawL,5),r,c*a.footW,-a.footDrop-a.footH*.1,a.footL*.72,Math.PI/2,0,0,!1)}),i.legs.push({hip:o,knee:h,ankle:l,side:Math.sign(e)})}function l_(i){const e=new Pe,t=new Pe;e.add(t);const n=Ia();n.kind="biped",n.baseY=3.05,n.stride=1.5,n.radius=2.6,n.eyeH=4.9;const s=it(5005367),r=it(2898982),a=it(12034156),o=it(15721670,{roughness:.5}),h=it(3025184),l=it(9256516),c=new nt({color:16764743,emissive:16753183,emissiveIntensity:2.4,roughness:.3});n.eyeMat=c;const d=new Pe;d.position.y=n.baseY,t.add(d),n.bodyPivot=d,Mu(n,{bodyMat:s,darkMat:r,bellyMat:a,chestZ:1.45,size:1,tailLens:[1.12,1.05,.95,.85,.74],tailRad:[.72,.62,.5,.38,.27,.15],bodyScale:[1.38,1.26,2.1]});const m=new Pe;m.position.set(0,.45,2.2),d.add(m),w(m,new He(1,9,7),s,0,.3,.34,-.5,0,0).scale.set(.74,.95,.8);const u=new Pe;u.position.set(0,.78,1.02),m.add(u),w(u,new He(1,9,7),s,0,0,.18).scale.set(.68,.62,.82),w(u,new $t(1.02,.56,1.2,2,.14),s,0,.03,.96,-.04,0,0),w(u,new $t(.86,.11,1.1,2,.05),r,0,.27,.88,-.04,0,0,!1),[-1,1].forEach(x=>{w(u,new $t(.3,.2,.48,2,.07),r,x*.37,.36,.58,.12,x*.15,x*-.12),w(u,new He(.105,8,6),c,x*.51,.24,.69,0,0,0,!1),w(u,new He(.055,6,5),it(1446413),x*.555,.265,.74,0,0,0,!1),w(u,le(.12,.035,.16),it(1909528),x*.26,.22,1.48,0,0,0,!1);for(let f=0;f<4;f++)w(u,new wt(.055+(f===1?.018:0),.26,5),o,x*(.4-f*.045),-.27,.68+f*.26,Math.PI,0,0,!1)}),w(u,new wt(.075,.2,4),r,0,.36,.24,.25,0,0,!1);const g=new Pe;return g.position.set(0,-.25,.26),u.add(g),w(g,new $t(.76,.24,1.62,2,.08),s,0,-.1,.78,.03,0,0),w(g,new $t(.66,.1,1.45,2,.04),a,0,-.23,.76,.03,0,0,!1),w(g,new He(1,7,5),l,0,-.02,.6,0,0,0,!1).scale.set(.25,.06,.6),[-1,1].forEach(x=>{for(let f=0;f<4;f++)w(g,new wt(.05+(f===2?.012:0),.22,5),o,x*(.33-f*.035),.06,.58+f*.25,0,0,0,!1)}),n.jaws.push({mesh:g,base:.02}),n.neck.push(m),n.head=u,n.neckBase=m,[-1,1].forEach(x=>{const f=new Pe;f.position.set(x*1.22,.18,1.72),d.add(f),w(f,new $t(.22,.2,.5,2,.06),s,0,-.04,.15,.35,x*-.25,0),w(f,new $t(.16,.16,.36,2,.05),r,0,-.22,.36,.7,0,0),[-.06,.06].forEach(p=>w(f,new wt(.035,.17,4),h,p,-.36,.52,1.9,0,0,!1))}),[-1,1].forEach(x=>yu(n,x*.93,-.05,s,r,h,{hipZ:-.4,thighY:.5,thighZ:.13,thighR:.63,thighLen:1.02,thighD:.82,kneeY:-1.32,kneeZ:.1,kneeR:.27,shinW:.4,shinLen:1.3,shinD:.5,ankleY:-1.22,footW:.6,footH:.32,footL:1.05,footDrop:.3,clawR:.085,clawL:.36})),n.legs[0].hip.rotation.x=0,e.userData.parts=n,e.userData.kind="trex",e}function c_(i){const e=i.variant||0,t=[{body:5270397,dark:2965068,belly:13621714,accent:15327948},{body:4089428,dark:2243634,belly:13879710,accent:14857806},{body:8150329,dark:4666399,belly:14470052,accent:14182202}][e%3],n=new Pe,s=new Pe;n.add(s);const r=Ia();r.kind="biped",r.baseY=1.24,r.stride=3.2,r.radius=.9,r.eyeH=2.1;const a=it(t.body),o=it(t.dark),h=it(t.belly),l=it(t.accent,{roughness:.7}),c=it(15787981,{roughness:.5}),d=it(2564891),m=it(9125446),u=new nt({color:16765773,emissive:16756768,emissiveIntensity:2.2,roughness:.3});r.eyeMat=u;const g=new Pe;g.position.y=r.baseY,s.add(g),r.bodyPivot=g,Mu(r,{bodyMat:a,darkMat:o,bellyMat:h,chestZ:.62,size:.45,tailLens:[.6,.56,.5,.44,.38,.3],tailRad:[.23,.2,.165,.13,.1,.065,.03],bodyScale:[.44,.5,.88]});const x=new Pe;x.position.set(0,.26,.88),g.add(x),w(x,new He(1,8,6),a,0,.23,.16,-.35,0,0).scale.set(.22,.42,.24);const f=new Pe;f.position.set(0,.5,.28),x.add(f),w(f,new He(1,8,6),a,0,.04,.1).scale.set(.26,.25,.34),w(f,new $t(.22,.19,.46,2,.05),a,0,.02,.42,.02,0,0),w(f,new $t(.2,.06,.38,2,.02),l,0,.13,.36,0,0,0,!1),[-1,1].forEach(M=>{w(f,new He(.06,7,5),u,M*.205,.11,.24,0,0,0,!1),w(f,new He(.03,5,4),it(1052684),M*.24,.12,.27,0,0,0,!1);for(let v=0;v<3;v++)w(f,new wt(.025,.11,4),c,M*.09,-.08,.33+v*.13,Math.PI,0,0,!1);w(f,new wt(.075,.46,4),l,M*.14,.25,-.16,-1.02,0,M*.28,!1)});const p=new Pe;return p.position.set(0,-.09,.2),f.add(p),w(p,new $t(.18,.09,.48,2,.03),a,0,-.03,.26),w(p,new He(1,6,4),m,0,0,.22,0,0,0,!1).scale.set(.07,.025,.2),r.jaws.push({mesh:p,base:.03}),r.neck.push(x),r.head=f,r.neckBase=x,[-1,1].forEach(M=>{const v=new Pe;v.position.set(M*.4,.08,.58),g.add(v),w(v,new $t(.1,.1,.28,2,.03),a,0,-.03,.1,.45,M*-.18,0),w(v,new $t(.085,.085,.24,2,.03),o,0,-.15,.27,.85,0,0),[-.1,0,.1].forEach(_=>w(v,new wt(.02,.13,4),d,_,-.25,.38,1.9,0,0,!1));for(let _=0;_<3;_++)w(v,new wt(.055,.3,4),l,M*.03,-.08,-.04-_*.07,-.9-_*.1,0,M*.15,!1)}),[-1,1].forEach(M=>yu(r,M*.32,-.05,a,o,d,{hipZ:-.12,thighY:.2,thighZ:.08,thighR:.24,thighLen:.43,thighD:.36,kneeY:-.46,kneeZ:.13,kneeR:.12,shinW:.13,shinLen:.5,shinD:.17,ankleY:-.43,footW:.2,footH:.11,footL:.45,footDrop:.12,clawR:.035,clawL:.17})),r.legs.forEach(M=>{const v=M.side;w(M.ankle,new wt(.035,.2,5),d,-v*.13,.06,.08,2.5,0,v*.2,!1)}),n.userData.parts=r,n.userData.kind="raptor",n}function h_(i){const e=new Pe,t=new Pe;e.add(t);const n=Ia();n.kind="quad",n.baseY=1.62,n.stride=1.8,n.radius=1.8,n.eyeH=3.6;const s=it(7565647),r=it(4934454),a=it(12166778),o=it(11889726),h=it(7224369),l=it(14997166,{roughness:.55}),c=new nt({color:16764754,emissive:16753696,emissiveIntensity:1.6,roughness:.3});n.eyeMat=c;const d=new Pe;d.position.y=n.baseY,t.add(d),n.bodyPivot=d,w(d,new He(1,10,8),s,0,0,-.22).scale.set(.96,.9,1.5),w(d,new He(1,9,7),s,0,.22,.4).scale.set(1,1.02,.95),w(d,new He(1,8,6),a,0,-.42,-.15,0,0,0,!1).scale.set(.72,.6,1.24);for(let f=0;f<4;f++)w(d,le(.22,.08,.55),r,f%2?.32:-.3,.9,1-f*.62,0,.12,.06,!1);let m=d,u=.72;for(let f=0;f<4;f++){const p=new Pe;p.position.set(0,f===0?.05:0,f===0?-1.62:-u),m.add(p);const M=.46-f*.1;w(p,new He(1,7,5),f%2?r:s,0,0,-u*.48).scale.set(M,M*.85,u*.72),n.tails.push({pivot:p,baseY:0,i:f}),m=p,u*=.86}const g=new Pe;g.position.set(0,.42,1.18),d.add(g),w(g,new ue(1.22,1.1,.16,16,1),o,0,.42,.06,Math.PI/2,0,0).scale.set(1,1.04,1.1),w(g,new Zt(1.11,.1,6,20),h,0,.42,.16,0,0,0,!1).scale.set(1,1.04,1);for(let f=0;f<7;f++){const p=.35+f/6*(Math.PI-.7);w(g,new wt(.12,.34,5),l,Math.cos(p)*1.22,.42+Math.sin(p)*1.27,.14,0,0,p-Math.PI/2,!1)}return[-.45,.45].forEach(f=>w(g,new ue(.22,.22,.02,10),r,f,.72,.16,Math.PI/2,0,0,!1)),w(g,new He(1,9,7),s,0,.08,.68).scale.set(.63,.58,.8),w(g,new wt(.3,.66,6),l,0,-.1,1.42,Math.PI/2+.12,0,0),w(g,new wt(.2,.42,6),r,0,-.16,1.5,Math.PI/2+.22,0,0,!1).scale.set(.9,1,.5),[-1,1].forEach(f=>{w(g,new wt(.125,1.05,7),l,f*.43,.5,.76,1.02,0,f*-.24),w(g,new wt(.09,.38,6),l,f*.56,.06,.7,.9,0,f*-.7),w(g,new He(.082,8,6),c,f*.5,.2,.93,0,0,0,!1),w(g,new He(.045,6,5),it(1315084),f*.53,.21,.97,0,0,0,!1)}),n.head=g,n.neck.push(g),[[-.66,.78],[.66,.78],[-.68,-.95],[.68,-.95]].forEach(([f,p],M)=>{const v=new Pe;v.position.set(f,-.1,p),d.add(v),w(v,new He(1,7,5),s,0,-.25,0).scale.set(.31,.48,.37),w(v,new ue(.23,.29,.72,8,1),r,0,-.84,0),w(v,new ue(.31,.33,.24,9,1),s,0,-1.29,.04),[-1,0,1].forEach(_=>w(v,new wt(.075,.18,5),l,_*.16,-1.39,.3,Math.PI/2,0,0,!1)),n.legs.push({hip:v,side:M<2?1:-1,front:M<2,baseY:0})}),e.userData.parts=n,e.userData.kind="trike",e}function u_(i){const e=new Pe,t=new Pe;e.add(t);const n=Ia();n.kind="brachio",n.baseY=4.5,n.stride=.9,n.radius=2.8,n.eyeH=11.2;const s=it(6454133),r=it(4413783),a=it(11907995),o=it(5138017),h=it(13944994),l=new nt({color:1709584,roughness:.35,emissive:0,emissiveIntensity:0});n.eyeMat=l;const c=new Pe;c.position.y=n.baseY,t.add(c),n.bodyPivot=c,w(c,new He(1,11,8),s,0,.1,-.25).scale.set(1.78,1.62,2.78),w(c,new He(1,10,7),s,0,.55,1.72).scale.set(1.42,1.48,1.42),w(c,new He(1,9,6),a,0,-.6,-.15,0,0,0,!1).scale.set(1.38,1.02,2.3),[[.8,1.25,.4,.5],[-.9,1.15,-.5,.6],[.45,1.45,-1.5,.48],[-.6,1.3,1.3,.42],[1.1,.8,2.5,.36],[-1.2,.75,2.1,.4]].forEach(([f,p,M,v])=>{w(c,new He(v,6,4),o,f,p,M,0,0,0,!1).scale.set(1,.28,1.15)});let d=c,m=1.05;for(let f=0;f<5;f++){const p=new Pe;p.position.set(0,f===0?.15:-.02,f===0?-2.78:-m),d.add(p);const M=.72-f*.13;w(p,new He(1,7,5),f%2?o:s,0,0,-m*.48).scale.set(M,M*.82,m*.68),n.tails.push({pivot:p,baseY:0,i:f}),d=p,m*=.9}[[-1.1,1.78],[1.1,1.78],[-1.14,-1.55],[1.14,-1.55]].forEach(([f,p],M)=>{const v=new Pe;v.position.set(f,-.1,p),c.add(v),w(v,new He(1,8,6),s,0,0,0).scale.set(.53,.65,.55),w(v,new ue(.35,.43,2.05,8,1),s,0,-1.05,0),w(v,new ue(.27,.33,2,8,1),r,0,-3.02,0),w(v,new ue(.42,.46,.32,9,1),s,0,-4.12,.06),[-1,0,1].forEach(_=>w(v,new wt(.085,.2,5),h,_*.2,-4.23,.38,Math.PI/2,0,0,!1)),n.legs.push({hip:v,side:M%2?1:-1,front:M<2,phase:M===0||M===3?0:Math.PI})});let u=c;const g=[.62,.5,.405,.325,.26,.21];for(let f=0;f<5;f++){const p=new Pe;p.position.set(0,f===0?1.45:.98,f===0?2.55:0),f===0?p.rotation.x=.52:p.rotation.x=-.085,u.add(p),w(p,new ue(g[f+1]*.95,g[f],1.04,8,1),s,0,.5,0),w(p,new He(g[f+1]*1.02,7,5),s,0,.98,0,0,0,0,!1),n.neck.push(p),u=p}const x=new Pe;return x.position.set(0,1,0),u.add(x),w(x,new He(1,9,7),s,0,.1,.16).scale.set(.36,.29,.52),w(x,new $t(.46,.3,.68,2,.1),s,0,0,.46,.08,0,0),w(x,new He(1,8,5),s,0,.33,.08).scale.set(.28,.22,.28),w(x,new He(1,7,5),it(3952717),0,.08,.76,0,0,0,!1).scale.set(.16,.1,.1),[-1,1].forEach(f=>{w(x,new He(.06,7,5),l,f*.29,.16,.3,0,0,0,!1),w(x,new He(.025,5,4),it(855307),f*.305,.18,.33,0,0,0,!1),w(x,le(.05,.035,.1),it(2502701),f*.16,.13,.76,0,0,0,!1)}),n.head=x,e.userData.parts=n,e.userData.kind="brachio",e}function d_(i){let e;return i.species==="trex"?e=l_():i.species==="raptor"?e=c_(i):i.species==="trike"?e=h_():e=u_(),e.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.receiveShadow=!1)}),e.userData.parts.def=i,e}function ir(i,e,t,n){const s=i.group,r=s.userData.parts;if(!r)return;const a=r.def.species;e=Math.max(0,Math.min(1.15,e)),i.phase=(i.phase||0)+t*(a==="trex"?2.9:a==="raptor"?6.4:a==="trike"?3.3:2)*(.16+e);const o=i.phase;i.roarAnim=Math.max(0,(i.roarAnim||0)-t*.85);const h=a==="brachio"||a==="trike"?0:(i.biteAnim||0)*.55+i.roarAnim*.42+Math.max(0,Math.sin(n*.7+(i.seed||0)))*.025;r.jaws[0]&&(r.jaws[0].mesh.rotation.x=r.jaws[0].base+h),r.kind==="biped"?(r.legs.forEach(c=>{const d=c.side>0?0:Math.PI,m=Math.sin(o+d);c.hip.rotation.x=m*.58*e,c.knee.rotation.x=Math.max(0,Math.sin(o+d+.85))*.75*e,c.ankle.rotation.x=-Math.max(0,Math.sin(o+d+.45))*.45*e}),r.tails.forEach((c,d)=>{c.pivot.rotation.y=Math.sin(n*1.15-d*.55+o*.22)*(.085+d*.035)*(.55+e*.55)}),r.bodyPivot.rotation.z=Math.sin(o)*.03*e,r.bodyPivot.rotation.x=.015*Math.sin(n*1.2+(i.seed||0))+e*.035-(i.biteAnim||0)*.12,i.lying||(r.bodyPivot.position.y=r.baseY+Math.abs(Math.sin(o))*(a==="trex"?.1:.045)*e+Math.sin(n*1.3+(i.seed||0))*.025),r.neckBase&&(r.neckBase.rotation.x=-.05+Math.sin(n*.8+(i.seed||0))*.05-(i.biteAnim||0)*.28-i.roarAnim*.2,r.neckBase.rotation.y=Math.sin(n*.46+(i.seed||0))*.13),r.head&&(r.head.rotation.x=Math.sin(n*1.1+(i.seed||0)*1.7)*.05+(i.biteAnim||0)*.2)):r.kind==="trike"?(r.legs.forEach(c=>{const d=(c.front?0:Math.PI)+(c.side>0?0:Math.PI);c.hip.rotation.x=Math.sin(o+d)*.34*e}),r.tails.forEach((c,d)=>{c.pivot.rotation.y=Math.sin(n*1.4-d*.5+o*.25)*(.07+d*.035)*(.6+e*.6)}),r.bodyPivot.rotation.z=Math.sin(o)*.035*e,r.bodyPivot.rotation.x=Math.sin(n*.9+(i.seed||0))*.015,i.lying||(r.bodyPivot.position.y=r.baseY+Math.abs(Math.sin(o))*.045*e+Math.sin(n*1.1+(i.seed||0))*.02),r.head&&(r.head.rotation.y=Math.sin(n*.42+(i.seed||0))*.16,r.head.rotation.x=Math.sin(n*.7+(i.seed||0))*.045+i.roarAnim*.14,r.head.rotation.z=Math.sin(n*.55+(i.seed||0)*2)*.025)):r.kind==="brachio"&&(r.legs.forEach(c=>{c.hip.rotation.x=Math.sin(o+(c.phase||0))*.23*e,c.hip.rotation.z=0}),r.tails.forEach((c,d)=>{c.pivot.rotation.y=Math.sin(n*.75-d*.45+o*.18)*(.08+d*.035)*(.55+e*.45)}),r.bodyPivot.rotation.z=Math.sin(o)*.016*e,r.bodyPivot.rotation.x=Math.sin(n*.55)*.01,i.lying||(r.bodyPivot.position.y=r.baseY+Math.abs(Math.sin(o))*.07*e+Math.sin(n*.7+(i.seed||0))*.035),r.neck.forEach((c,d)=>{d>0&&(c.rotation.x=-.085+Math.sin(n*.5+d*.5+(i.seed||0))*.025),c.rotation.z=Math.sin(n*.36-d*.36+(i.seed||0))*.028*(d+1)*.5,c.rotation.y=Math.sin(n*.3+d*.3)*.045}),r.head&&(r.head.rotation.x=Math.sin(n*.62+(i.seed||0))*.06+i.roarAnim*.12,r.head.rotation.z=Math.sin(n*.44+(i.seed||0))*.04)),r.eyeMat&&a!=="brachio"&&(r.eyeMat.emissiveIntensity=(i.eyeBoost||0)>.01?2.4+i.eyeBoost*2.5+Math.sin(n*6)*.5:a==="trex"?2.1:1.5);const l=i.lying?1:0;i.lyingAmt=i.lyingAmt??0,i.lyingAmt+=(l-i.lyingAmt)*Math.min(1,t*3.2),i.rig=i.rig||s.children[0],i.rig.rotation.z=i.lyingAmt*(a==="trex"||a==="raptor"?1.38:a==="trike"?1.25:1.35),i.rig.position.y=i.lyingAmt*(a==="raptor"?.36:a==="trike"?.45:.3)}function f_(i=0){const e=new Pe,t=[8014645,5073516,11897421,7297917][i%4],n=it(t),s=it(t,{side:Wt,roughness:.8}),r=it(14468490),a=it(11812911);w(e,new He(1,7,5),n,0,0,0).scale.set(.22,.2,.7),w(e,new wt(.11,.72,5),r,0,.02,.85,Math.PI/2,0,0),w(e,new wt(.1,.48,4),a,0,.12,-.32,-.9,0,0);const h=new Ut;h.setAttribute("position",new gt([0,0,.28,0,0,-.25,1.9,0,.2,1.9,0,.2,0,0,-.25,1.25,0,-.62],3)),h.computeVertexNormals();const l=new Pe;l.position.set(.12,.08,0),e.add(l),w(l,h,s,0,0,0);const c=new Pe;c.position.set(-.12,.08,0),e.add(c);const d=w(c,h,s,0,0,0);return d.scale.x=-1,s.side=Wt,e.userData.wings=[l,c],e}function p_(i=0){const e=[14247483,4098965,14725694,13193325,7245134,14603970,9069480,4023951],t=it(e[i%e.length],{roughness:.9}),n=it([3423302,5851192,2830131,6183504][i%4],{roughness:.9}),s=[14724227,11104075,8014898,15779488,13603944],r=it(s[i%s.length],{roughness:.85}),a=new Pe,o=new Pe;a.add(o),w(o,le(.15,.7,.17),n,-.11,.37,0),w(o,le(.15,.7,.17),n,.11,.37,0),w(o,_t(.44,.58,.26,.08),t,0,1.02,0);const h=new Pe;h.position.set(-.27,1.26,0),o.add(h),w(h,le(.11,.5,.13),t,0,-.23,0);const l=new Pe;return l.position.set(.27,1.26,0),o.add(l),w(l,le(.11,.5,.13),t,0,-.23,0),w(o,new He(.16,8,6),r,0,1.48,0),i%3===0?(w(o,new He(.17,8,5,0,Math.PI*2,0,Math.PI*.55),it(11680818),0,1.52,0),w(o,new Jn(.34,.035,.3),it(11680818),0,1.54,.1)):w(o,new He(.17,8,5,0,Math.PI*2,0,Math.PI*.58),it([2760986,4863012,1907223,8084018][i%4]),0,1.54,-.02),i%4===1&&w(o,_t(.3,.34,.16,.05),it(11622966),0,1.06,-.2),a.userData={bodyG:o,armL:h,armR:l,seed:i},a.scale.setScalar(.95+i%5*.035),a}function wo(i=13998644){const e=new Pe,t=re(i,{roughness:.5,metalness:.25}),n=re(2107178,{roughness:.6,metalness:.4});w(e,_t(2.2,.6,4.2,.12),t,0,.9,0),w(e,_t(2,.55,2,.1),t,0,1.42,-.95),w(e,_t(2.05,.5,1.5,.12),re(2307131,{roughness:.2,metalness:.4,emissive:1849924,emissiveIntensity:.25}),0,1.46,.2,-.06,0,0),w(e,_t(2,.14,2.25,.04),n,0,1.1,-1),w(e,le(2.1,.13,.2),n,0,.68,2.16),w(e,le(.35,.3,.04),re(16773296,{emissive:16766837,emissiveIntensity:.7}),-.72,.95,2.12,0,0,0,!1),w(e,le(.35,.3,.04),re(16773296,{emissive:16766837,emissiveIntensity:.7}),.72,.95,2.12,0,0,0,!1);const s=new ue(.48,.48,.36,12);return[[-1.1,1.35],[1.1,1.35],[-1.1,-1.35],[1.1,-1.35]].forEach(([r,a])=>{w(e,s,n,r,.48,a,0,0,Math.PI/2),w(e,new ue(.23,.23,.38,8),re(12103834,{metalness:.5,roughness:.4}),r,.48,a,0,0,Math.PI/2,!1)}),w(e,s,n,0,1.32,-2.08,0,0,Math.PI/2),e.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),e}function m_(){const i=new Pe,e=re(4151878,{roughness:.45,metalness:.35}),t=re(1910056,{roughness:.5,metalness:.5}),n=re(2177860,{roughness:.15,metalness:.5,emissive:1323578,emissiveIntensity:.5});return w(i,new He(1,10,7),e,0,1.8,.2).scale.set(1.05,1.05,1.75),w(i,new He(1,9,6),n,0,1.9,1.32).scale.set(.85,.72,.82),w(i,new ue(.2,.38,4.3,7),e,0,2.05,-2.65,Math.PI/2,0,0),w(i,le(.12,1.45,.85),e,0,2.6,-4.72,.25,0,0),w(i,new ue(.12,.16,.5,6),t,0,2.42,.25),w(i,le(11.5,.07,.34),t,0,2.74,.25),w(i,le(.34,.07,11.5),t,0,2.74,.25),w(i,new ue(.07,.07,1,6),t,0,2.3,-5.1,Math.PI/2,0,0),w(i,new ue(1.15,.36,.16,8),re(12149807,{roughness:.6}),0,.25,.2),[-.85,.85].forEach(s=>{w(i,new ue(.05,.05,1.5,5),t,s,.42,1.1,.2,0,s*.28),w(i,new ue(.05,.05,1.5,5),t,s,.42,-.8,-.2,0,s*.28)}),i.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0)}),i}function Bs(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function sa(i,e,t=1,n={}){const s=Bs(t),r=document.createElement("canvas");r.width=r.height=256;const a=r.getContext("2d");a.fillStyle=i,a.fillRect(0,0,256,256);for(let h=0;h<(n.count||480);h++){a.fillStyle=e[Math.floor(s()*e.length)],a.globalAlpha=.12+s()*.24;const l=3+s()*(n.blot||22);a.beginPath(),a.ellipse(s()*256,s()*256,l,l*(.4+s()*.7),s()*6.28,0,Math.PI*2),a.fill()}if(n.speck)for(let h=0;h<1e3;h++)a.globalAlpha=.1+s()*.2,a.fillStyle=e[Math.floor(s()*e.length)],a.fillRect(s()*256,s()*256,1+s()*2,1+s()*3);a.globalAlpha=1;const o=new Rn(r);return o.wrapS=o.wrapT=ur,o.colorSpace=Bt,o}function g_(i,e=1){const t=1+.045*Math.sin(3*i+.7)+.028*Math.sin(5*i+2.1)+.018*Math.sin(9*i+.3);return{x:Math.cos(i)*ht.rx*t*e,z:ht.cz+Math.sin(i)*ht.rz*t*e}}function Qs(i,e,t=.94){const n=i/(ht.rx*t),s=(e-ht.cz)/(ht.rz*t);return n*n+s*s<=1}function Eo(i=1,e=160){const t=[];for(let n=0;n<e;n++)t.push(g_(n/e*Math.PI*2,i));return t}function vh(i,e){const t=new ru;i.forEach((s,r)=>r===0?t.moveTo(s.x,-s.z):t.lineTo(s.x,-s.z)),t.closePath();const n=new Xl(t,{depth:e,bevelEnabled:!1,curveSegments:1,steps:1});return n.rotateX(-Math.PI/2),n}function Su(i,e,t,n,s,r){const a=s-t,o=r-n,h=i-t,l=e-n,c=a*a+o*o||1,d=Math.max(0,Math.min(1,(h*a+l*o)/c)),m=i-(t+a*d),u=e-(n+o*d);return{d:Math.hypot(m,u),t:d}}function wu(i,e){let t=1e9;for(const n of Ms)for(let s=0;s<n.pts.length-1;s++){const r=n.pts[s],a=n.pts[s+1],{d:o}=Su(i,e,r[0],r[1],a[0],a[1]);o<t&&(t=o)}return t}function x_(i,e){for(const t of Ms)for(let n=0;n<t.pts.length-1;n++){const s=t.pts[n],r=t.pts[n+1],{d:a}=Su(i,e,s[0],s[1],r[0],r[1]);if(a<=t.width*.5+.15)return!0}return!1}function Mh(i){const e=i.width,t=i.pts,n=[],s=[],r=[];let a=0;for(let h=0;h<t.length;h++){const l=t[h],c=t[Math.max(0,h-1)],d=t[Math.min(t.length-1,h+1)];let m=d[0]-c[0],u=d[1]-c[1];const g=Math.hypot(m,u)||1;m/=g,u/=g;const x=-u,f=m;if(h>0&&(a+=Math.hypot(l[0]-t[h-1][0],l[1]-t[h-1][1])),n.push(l[0]+x*e/2,0,l[1]+f*e/2,l[0]-x*e/2,0,l[1]-f*e/2),s.push(0,a/6,1,a/6),h<t.length-1){const p=h*2;r.push(p,p+1,p+2,p+1,p+3,p+2)}}const o=new Ut;return o.setAttribute("position",new gt(n,3)),o.setAttribute("uv",new gt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}const __=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,v_=`
precision highp float;
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uSunGlow;
uniform float uStorm;
uniform float uTime;
varying vec3 vDir;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y * 1.25 + 0.06, 0.0, 1.0);
  vec3 col = mix(uHorizon, uTop, pow(h, 0.62));
  // storm cloud bands
  float cl = noise(vec2(atan(d.x, d.z) * 2.2 + uTime * 0.015, d.y * 4.0 - uTime * 0.02));
  cl = smoothstep(0.42, 0.82, cl) * smoothstep(0.02, 0.35, d.y);
  vec3 cloudCol = mix(vec3(0.82, 0.86, 0.88), vec3(0.18, 0.23, 0.28), uStorm);
  col = mix(col, cloudCol, cl * mix(0.34, 0.58, uStorm));
  // warm haze near horizon
  float horizon = pow(1.0 - clamp(d.y, 0.0, 1.0), 7.0);
  col += uSunColor * horizon * 0.20 * (1.0 - uStorm * 0.85) * uSunGlow;
  // sun
  vec3 sd = normalize(uSunDir);
  float s = max(dot(d, sd), 0.0);
  float disc = smoothstep(0.9992, 0.9998, s);
  col += uSunColor * (pow(s, 220.0) * 1.6 + pow(s, 18.0) * 0.38) * uSunGlow * (1.0 - uStorm * 0.9);
  col = mix(col, uSunColor * 1.25, disc * uSunGlow * (1.0 - uStorm));
  gl_FragColor = vec4(col, 1.0);
}`,M_=`
uniform float uTime;
varying vec2 vPos;
varying float vWave;
void main() {
  vec3 p = position;
  float w = sin(p.x * 0.085 + uTime * 0.75) * 0.26 + sin(p.y * 0.13 - uTime * 0.58) * 0.18 + sin((p.x + p.y) * 0.045 + uTime * 0.36) * 0.22;
  p.z += w;
  vWave = w;
  vPos = p.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,y_=`
precision highp float;
uniform float uTime;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uFoam;
uniform float uStorm;
uniform vec2 uCenter;
varying vec2 vPos;
varying float vWave;
void main() {
  float dx = (vPos.x - uCenter.x) / 84.0;
  float dz = (vPos.y - uCenter.y) / 68.0;
  float d = length(vec2(dx, dz));
  float shore = 1.0 - smoothstep(0.82, 1.42, d);
  vec3 col = mix(uDeep, uShallow, shore * 0.92);
  float ripple = sin(vPos.x * 0.55 + uTime * 1.05 + sin(vPos.y * 0.3 + uTime * 0.5) * 1.6) * 0.5 + 0.5;
  float ripple2 = sin(vPos.y * 0.72 - uTime * 0.85 + sin(vPos.x * 0.25) * 1.3) * 0.5 + 0.5;
  col += vec3(0.25, 0.38, 0.38) * (ripple * ripple2) * 0.16;
  col += vec3(0.06, 0.10, 0.12) * smoothstep(0.35, 0.9, vWave + 0.25);
  float ang = atan(vPos.y - uCenter.y, vPos.x - uCenter.x);
  float band = smoothstep(0.075, 0.0, abs(d - 0.955));
  float breakUp = 0.55 + 0.45 * sin(ang * 46.0 + uTime * 1.7 + sin(ang * 7.0) * 2.0);
  float foam = band * breakUp;
  float band2 = smoothstep(0.045, 0.0, abs(d - 0.895));
  foam += band2 * (0.4 + 0.6 * sin(ang * 34.0 - uTime * 1.3)) * 0.45;
  col = mix(col, uFoam, clamp(foam, 0.0, 1.0) * (0.62 + 0.2 * uStorm));
  col *= mix(1.0, 0.58, uStorm);
  gl_FragColor = vec4(col, 1.0);
}`;function S_(i){const e={sky:null,ocean:null,sun:null,hemi:null,rain:null,flash:0,lightningTimer:3.5,lightningBolt:null,lightningLife:0,threats:[],focus:new D(0,0,0),windowMats:[],lampMats:[],windTurbines:[],pteros:[],clouds:null,visitorUpdate:null,workshop:null,workshopLights:null,gridPowered:!0,onThunder:null,storm:0,mode:"title"},t=new Kn({uniforms:{uTop:{value:new Ge(1194594)},uHorizon:{value:new Ge(15964757)},uSunDir:{value:new D(-.52,.2,-.8).normalize()},uSunColor:{value:new Ge(16765066)},uSunGlow:{value:1},uStorm:{value:0},uTime:{value:0}},vertexShader:__,fragmentShader:v_,side:sn,depthWrite:!1,fog:!1}),n=new mt(new He(420,32,18),t);n.frustumCulled=!1,n.renderOrder=-10,i.add(n),e.sky=n;const s=new up(11129064,4673850,1.15);i.add(s),e.hemi=s;const r=new Xc(16765594,2.9);r.position.set(62,52,38),r.target.position.set(0,0,-8),r.castShadow=!0;const a=window.innerWidth<900?1024:2048;r.shadow.mapSize.set(a,a),r.shadow.camera.left=-82,r.shadow.camera.right=82,r.shadow.camera.top=82,r.shadow.camera.bottom=-82,r.shadow.camera.near=15,r.shadow.camera.far=240,r.shadow.bias=-5e-4,r.shadow.normalBias=.035,i.add(r,r.target),e.sun=r;const o=new Xc(7120072,.42);o.position.set(-50,35,-60),i.add(o),e.fill=o,i.fog=new Bl(14659196,68,245);const h=new Kn({uniforms:{uTime:{value:0},uDeep:{value:new Ge(671832)},uShallow:{value:new Ge(2136474)},uFoam:{value:new Ge(15267052)},uStorm:{value:0},uCenter:{value:new ve(0,ht.cz)}},vertexShader:M_,fragmentShader:y_,fog:!1}),l=new mt(new rn(640,640,110,110),h);l.rotation.x=-Math.PI/2,l.position.y=-1.88,l.receiveShadow=!1,i.add(l),e.ocean=l;const c=sa("#537b3c",["#456d34","#628d48","#3c6332","#6b9149","#4f7a3a"],11,{blot:20,count:700});c.repeat.set(.105,.105);const d=new nt({map:c,color:16777215,roughness:1,metalness:0}),m=sa("#756651",["#5e5342","#88765c","#514738","#9a876a"],21,{blot:14,count:480});m.repeat.set(.1,.22);const u=new nt({map:m,color:16777215,roughness:1}),g=vh(Eo(1,180),2.8),x=new mt(g,[d,u]);x.position.y=-2.8,x.receiveShadow=!0,x.castShadow=!1,i.add(x);const f=sa("#d8c08d",["#c5aa75","#e4cf9f","#b89c68","#e8d6ad"],31,{blot:12,count:450,speck:!0});f.repeat.set(.085,.085);const p=new nt({map:f,color:16777215,roughness:1}),M=new nt({color:11836013,roughness:1}),v=new mt(vh(Eo(1.075,180),.55),[p,M]);v.position.y=-1.48,v.receiveShadow=!0,i.add(v);const _=Eo(1.088,160).map(Y=>new D(Y.x,-1.83,Y.z));_.push(_[0].clone());const A=new Ut().setFromPoints(_),P=new Rs(A,new Hi({color:15267052,transparent:!0,opacity:.5,toneMapped:!1}));i.add(P),e.foamLine=P;const I=sa("#4c5357",["#41484c","#555d61","#3a4145","#62696b"],77,{blot:10,count:600,speck:!0});I.repeat.set(1,1);const C=new nt({map:I,color:14672870,roughness:.9,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),E=new nt({color:8878945,roughness:1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),y=new Pe;i.add(y),Ms.forEach(Y=>{const ee={...Y,width:Y.width+1.15},ge=new mt(Mh(ee),E);ge.position.y=.018,ge.receiveShadow=!0,y.add(ge);const be=new mt(Mh(Y),C);be.position.y=.035,be.receiveShadow=!0,y.add(be)}),Ms.forEach(Y=>{[-1,1].forEach(ee=>{const ge=Y.pts,be=Y.width/2-.26,Ae=[];for(let U=0;U<ge.length;U++){const ie=ge[U],se=ge[Math.max(0,U-1)],ne=ge[Math.min(ge.length-1,U+1)];let te=ne[0]-se[0],Me=ne[1]-se[1];const de=Math.hypot(te,Me)||1;te/=de,Me/=de,Ae.push(ie[0]-Me*be*ee,.056,ie[1]+te*be*ee)}const Ze=new Ut().setFromPoints(Ae.map((U,ie)=>ie%3===0?new D(U,Ae[ie+1],Ae[ie+2]):null).filter(Boolean)),ct=new Rs(Ze,new Hi({color:14275256,transparent:!0,opacity:.42}));y.add(ct)})});const L=[];Ms.forEach(Y=>{const ee=Y.pts;for(let ge=0;ge<ee.length-1;ge++){const be=ee[ge],Ae=ee[ge+1],Ze=Math.hypot(Ae[0]-be[0],Ae[1]-be[1]),ct=(Ae[0]-be[0])/Ze,U=(Ae[1]-be[1])/Ze,ie=Math.atan2(ct,U);for(let se=2.2;se<Ze-1.6;se+=3.8){const ne=new pt,te=new zn().setFromEuler(new vn(0,ie,0));ne.compose(new D(be[0]+ct*se,.062,be[1]+U*se),te,new D(1,1,1)),L.push(ne)}}});const O=new Hn(le(.13,.016,1.55),new nt({color:15783802,roughness:.8,emissive:9071130,emissiveIntensity:.15}),L.length);L.forEach((Y,ee)=>O.setMatrixAt(ee,Y)),O.receiveShadow=!0,y.add(O);const X=new nt({color:4610636,roughness:1,flatShading:!0}),Z=new nt({color:3689283,roughness:1,flatShading:!0}),N=(Y,ee,ge,be,Ae=X,Ze=Z)=>{const ct=new Pe;ct.position.set(Y,-2,ee);const U=new mt(new ue(ge*.55,ge,be*.55,9,2),Ae);U.position.y=be*.275;const ie=new mt(new ue(ge*.2,ge*.55,be*.5,8,1),Ze);return ie.position.y=be*.55+be*.25,U.rotation.y=.4,ie.rotation.y=1.1,ct.add(U,ie),i.add(ct),ct};N(56,-96,30,27),N(88,-60,22,18),N(-92,-54,24,21),N(22,-108,26,20);const B=new Pe;B.position.set(-47,-2,-87);const W=new nt({color:5199944,roughness:1,flatShading:!0}),H=new nt({color:4147260,roughness:.98,flatShading:!0}),ae=new nt({color:3423540,roughness:.95,flatShading:!0}),Q=new mt(new ue(19.5,33,17,12,2),W);Q.position.y=8.5,Q.rotation.y=.3;const J=new mt(new ue(10.5,19.5,13,11,1),H);J.position.y=17+6.5,J.rotation.y=.9;const De=new mt(new ue(6.6,10.5,9,10,1),ae);De.position.y=30+4.5,De.rotation.y=.1;const We=new St({color:16742954,toneMapped:!1}),lt=new mt(new Gi(5.5,16),We);lt.rotation.x=-Math.PI/2,lt.position.y=39.08,[Q,J,De].forEach(Y=>{Y.receiveShadow=!1,Y.castShadow=!1,B.add(Y)}),B.add(lt);for(let Y=0;Y<3;Y++){const ee=-.5+Y*.55,ge=new mt(new Jn(.45,9+Y*2,.3),new St({color:16738850,toneMapped:!1,transparent:!0,opacity:.7}));ge.position.set(Math.cos(ee)*11.2,25-Y*2.2,-Math.sin(ee)*11.2+4.5),ge.rotation.set(-.62,ee+.2,.22),B.add(ge)}i.add(B),e.volcano=B,e.lavaMat=We,e.smokePuffs=[];const st=new St({color:7041654,transparent:!0,opacity:.3,depthWrite:!1});for(let Y=0;Y<9;Y++){const ee=new mt(new He(1,7,5),st.clone());ee.position.set(-47+(Math.random()-.5)*3,37+Y*2.4,-87),ee.userData={phase:Y/9,drift:.4+Math.random()*.6},i.add(ee),e.smokePuffs.push(ee)}return e.scene=i,e.scene=i,e}function bo(i,e,t,n,s,r){const a=(i-t)/s,o=(e-n)/r;return a*a+o*o<1}function ra(i={}){const e=i.padMargin??2,t=!!i.allowPaddocks;return function(s,r,a=!0){for(const o of Cn){const h=Math.hypot(s-o.x,r-o.z);if(a&&!t&&h<o.r+2.6)return!0}return!!(wu(s,r)<e+1.5||bo(s,r,-48,38.8,10.2,7.2)||bo(s,r,43,40.6,12.6,9.2)||Math.hypot(s-43,r-33.5)<8||bo(s,r,-51,-39,10.2,8)||Math.hypot(s- -45.3,r- -30.3)<4.8||Math.hypot(s-47,r- -35)<12.2||Math.hypot(s-59,r-21)<7.5||Math.hypot(s- -43.4,r-32.2)<3.8)}}function w_(){const n=[],s=[];for(let a=0;a<=6;a++){const o=a/6,h=o*3.6,l=.34*o-.62*o*o,c=Math.sin(Math.min(1,o*1.15)*Math.PI)*.55*.62+.03;if(n.push(-c,l-.16*o,h,0,l+.06,h,c,l-.16*o,h),a<6){const d=a*3,m=d+3;s.push(d,m,d+1,d+1,m,m+1,d+1,m+1,d+2,d+2,m+1,m+2)}}const r=new Ut;return r.setAttribute("position",new gt(n,3)),r.setIndex(s),r.computeVertexNormals(),r}function E_(i){const e=i.scene,t=Bs(90210),n=ra({allowPaddocks:!1,padMargin:2.4});ra({allowPaddocks:!0,padMargin:.9});const s=[];[[35.1,35.5],[50.8,35.3],[43.8,30.4],[-55.4,34.8],[-40.7,34.9],[38.6,-23.4],[-41.5,-25]].forEach(([N,B])=>{Qs(N,B,.97)&&wu(N,B)>3.3&&s.push({x:N,z:B,h:5+t()*1.4,lean:(t()-.5)*.22,rot:t()*6.28})});for(let N=0;N<1500&&s.length<50;N++){const B=t()*Math.PI*2,W=.22+Math.sqrt(t())*.75,H=Math.cos(B)*ht.rx*W,ae=ht.cz+Math.sin(B)*ht.rz*W;Qs(H,ae,.965)&&(n(H,ae)||Math.hypot(H-cn.volcano.x,ae-cn.volcano.z)<16||s.some(Q=>Math.hypot(Q.x-H,Q.z-ae)<3.2)||s.push({x:H,z:ae,h:4.4+t()*2.3,lean:(t()-.5)*.24,rot:t()*6.28}))}const r=new ue(.14,.28,1,6,4);{const N=r.attributes.position;for(let B=0;B<N.count;B++){const W=N.getY(B)+.5;N.setX(B,N.getX(B)+Math.sin(W*Math.PI)*.25+W*W*.35)}r.computeVertexNormals()}const a=new nt({color:16777215,roughness:.95}),o=new Hn(r,a,s.length);o.castShadow=!0,o.receiveShadow=!0;const h=new nt({color:16777215,roughness:.82,side:Wt,flatShading:!0}),l=new Hn(w_(),h,s.length*7);l.castShadow=!0;const c=new Ft,d=new Ge;s.forEach((N,B)=>{c.position.set(N.x,N.h/2,N.z),c.rotation.set(0,N.rot,N.lean),c.scale.set(1,N.h,1),c.updateMatrix(),o.setMatrixAt(B,c.matrix),o.setColorAt(B,d.setHex(B%3===0?8086858:B%3===1?9270612:6969152));const W=N.x+Math.cos(N.rot)*Math.sin(N.lean)*N.h*.5+N.h*.08*N.h*.12,H=N.h-.1,ae=N.z-Math.sin(N.rot)*Math.sin(N.lean)*N.h*.5;for(let Q=0;Q<7;Q++){const J=Q/7*Math.PI*2+N.rot+(t()-.5)*.35,De=.95+(t()-.5)*.24-Q%2*.12;c.position.set(W,H,ae),c.rotation.set(De,J,(t()-.5)*.2,"YXZ");const We=.82+t()*.35;c.scale.set(We,We,We),c.updateMatrix(),l.setMatrixAt(B*7+Q,c.matrix),l.setColorAt(B*7+Q,d.setHSL(.28+t()*.05,.42+t()*.12,.25+t()*.1))}}),o.instanceColor&&(o.instanceColor.needsUpdate=!0),l.instanceColor&&(l.instanceColor.needsUpdate=!0),e.add(o,l),i.palms={trunks:o,leaves:l,count:s.length};const m=[];for(let N=0;N<2400&&m.length<150;N++){const B=t()*Math.PI*2,W=.3+Math.sqrt(t())*.67,H=Math.cos(B)*ht.rx*W,ae=ht.cz+Math.sin(B)*ht.rz*W;!Qs(H,ae,.975)||n(H,ae)||Math.hypot(H-cn.volcano.x,ae-cn.volcano.z)<18||m.some(J=>Math.hypot(J.x-H,J.z-ae)<2.5)||(H/ht.rx)**2+((ae-ht.cz)/ht.rz)**2<.35&&t()>.36||m.push({x:H,z:ae,h:2.6+t()*3.2,r:1.7+t()*1.7,rot:t()*6.28})}const u=new ue(.22,.38,1,6),g=new Hn(u,new nt({color:7033917,roughness:1}),m.length);g.castShadow=!0;const x=new Ps(1,1),f=new nt({color:16777215,roughness:.94,flatShading:!0}),p=new Hn(x,f,m.length*2);p.castShadow=!0,m.forEach((N,B)=>{c.position.set(N.x,N.h/2,N.z),c.rotation.set(0,N.rot,0),c.scale.set(1,N.h,1),c.updateMatrix(),g.setMatrixAt(B,c.matrix);for(let W=0;W<2;W++){const H=W===0?[0,N.h+N.r*.45,0,1,.82,1]:[(t()-.5)*N.r*.9,N.h+N.r*.1,(t()-.5)*N.r*.9,.74,.62,.74];c.position.set(N.x+H[0],H[1],N.z+H[2]),c.rotation.set(t()*.4,t()*6.28,t()*.4),c.scale.set(N.r*H[3],N.r*H[4],N.r*H[5]),c.updateMatrix(),p.setMatrixAt(B*2+W,c.matrix),W===0?p.setColorAt(B*2+W,d.setHSL(.25+t()*.07,.36+t()*.15,.22+t()*.11)):p.setColorAt(B*2+W,d.setHSL(.27+t()*.06,.4+t()*.12,.26+t()*.1))}}),p.instanceColor&&(p.instanceColor.needsUpdate=!0),e.add(g,p),i.jungle={trunks:g,canopy:p,count:m.length};const M=[],v=ra({allowPaddocks:!0,padMargin:.6});for(let N=0;N<3200&&M.length<230;N++){const B=t()*Math.PI*2,W=Math.sqrt(t())*.94,H=Math.cos(B)*ht.rx*W,ae=ht.cz+Math.sin(B)*ht.rz*W;Qs(H,ae,.96)&&(v(H,ae)||Math.hypot(H-43,ae-33.5)<7||M.push({x:H,z:ae,s:.45+t()*.9,h:.55+t()*.6,rot:t()*6.28}))}const _=new Ps(1,0),A=new nt({color:16777215,roughness:.95,flatShading:!0}),P=new Hn(_,A,M.length*2);P.castShadow=!0,M.forEach((N,B)=>{for(let W=0;W<2;W++)c.position.set(N.x+(W?N.s*.45:0),N.h*(W?.7:1),N.z+(W?N.s*.2:0)),c.rotation.set(t()*.6,N.rot+W,t()*.5),c.scale.set(N.s*(W?.72:1),N.h*(W?.68:.9),N.s*(W?.72:1)),c.updateMatrix(),P.setMatrixAt(B*2+W,c.matrix),P.setColorAt(B*2+W,d.setHSL(.27+t()*.08,.4+t()*.15,.2+t()*.12))}),P.instanceColor&&(P.instanceColor.needsUpdate=!0),e.add(P),i.bushes={mesh:P,count:M.length};const I=[],C=ra({allowPaddocks:!0,padMargin:1.5});for(let N=0;N<900&&I.length<46;N++){const B=t()*Math.PI*2,W=Math.sqrt(t())*.97,H=Math.cos(B)*ht.rx*W,ae=ht.cz+Math.sin(B)*ht.rz*W;Qs(H,ae,.965)&&(C(H,ae)||Math.hypot(H-43,ae-33.5)<7||I.push({x:H,z:ae,s:.5+t()*1.35,rot:t()*6.28}))}[[-35.2,-8.2,.75],[-31.8,-9.2,.5],[29.5,-5,.9],[7.2,-35.8,1],[-8.2,-30.5,.8]].forEach(([N,B,W])=>I.push({x:N,z:B,s:W,rot:t()*6}));const E=new nt({color:16777215,roughness:.96,flatShading:!0}),y=new Hn(new Gl(1,0),E,I.length);y.castShadow=!0,y.receiveShadow=!0,I.forEach((N,B)=>{c.position.set(N.x,N.s*.38,N.z),c.rotation.set(t()*1.2,N.rot,t()*1.2),c.scale.set(N.s*(.9+t()*.45),N.s*(.62+t()*.35),N.s*(.9+t()*.4)),c.updateMatrix(),y.setMatrixAt(B,c.matrix),y.setColorAt(B,d.setHSL(.09,.08+t()*.1,.34+t()*.14))}),y.instanceColor&&(y.instanceColor.needsUpdate=!0),e.add(y),i.rocks={mesh:y,count:I.length};const L=new Pe,O=new nt({color:2852753,roughness:.12,metalness:.35,emissive:734528,emissiveIntensity:.25}),X=new mt(new Gi(1,24),O);X.rotation.x=-Math.PI/2,X.scale.set(3.6,2.8,1),X.position.set(-33.8,.055,-8.2),L.add(X);const Z=new mt(new wi(.98,1.6,28),new nt({color:8023632,roughness:1}));Z.rotation.x=-Math.PI/2,Z.scale.set(3.6,2.8,1),Z.position.set(-33.8,.04,-8.2),L.add(Z),e.add(L),i.pond=X}function b_(i){const e=i.scene,t=Bs(4411),n=new nt({color:16777215,roughness:1,flatShading:!0,transparent:!0,opacity:.92}),s=[];for(let f=0;f<13;f++){const p=f/13*Math.PI*2+t()*.4,M=80+t()*90;s.push({baseX:Math.cos(p)*M,z:-20+Math.sin(p)*M*.8,y:44+t()*14,s:5+t()*5,phase:t()*10})}const r=new Hn(new Ps(1,1),n,s.length*3);r.frustumCulled=!1;const a=new Ft;e.add(r),i.clouds={mesh:r,clouds:s,dummy:a},i.pteros=[];for(let f=0;f<4;f++){const p=f_(f);e.add(p),p.scale.setScalar(1.15+f%2*.25),i.pteros.push({group:p,wings:p.userData.wings,radius:8.2+f*1.9,speed:.28+f%3*.055,phase:f*1.7+.4,height:12.8+f*1.35,dir:f%2?1:-1,flap:7.5+f*.8})}const o=560,h=new Float32Array(o*2*3),l=[];for(let f=0;f<o;f++)l.push({x:(t()-.5)*70,y:t()*34,z:(t()-.5)*70,s:26+t()*14});const c=new Ut;c.setAttribute("position",new un(h,3));const d=new Hi({color:12902638,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),m=new Cf(c,d);m.frustumCulled=!1,m.visible=!1,e.add(m),i.rain={mesh:m,drops:l,geometry:c,material:d,DROPS:o};const u=new Ut;u.setAttribute("position",new un(new Float32Array(72),3));const g=new Hi({color:15267327,transparent:!0,opacity:.95,toneMapped:!1}),x=new Rs(u,g);x.visible=!1,x.frustumCulled=!1,e.add(x),i.lightningBolt=x}const Ct=i=>new Ge(i),Dn=(i,e,t)=>i+(e-i)*t,T_=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),To={title:{top:Ct(1194595),horizon:Ct(15964757),fog:Ct(14260840),sun:Ct(16764822),sunI:3.05,hemiSky:Ct(10995944),hemiGround:Ct(5589050),hemiI:1,sunPos:new D(62,34,40),sunDir:new D(-.52,.19,-.8),sunGlow:1.25,deep:Ct(802133),shallow:Ct(2398869),foam:Ct(16769730)},shift:{top:Ct(1789818),horizon:Ct(15316094),fog:Ct(13937279),sun:Ct(16765596),sunI:2.75,hemiSky:Ct(10996964),hemiGround:Ct(4870972),hemiI:1.08,sunPos:new D(58,48,36),sunDir:new D(.35,.38,-.86),sunGlow:.9,deep:Ct(737113),shallow:Ct(2070937),foam:Ct(15267052)},storm:{top:Ct(1055784),horizon:Ct(6190204),fog:Ct(5137259),sun:Ct(10467272),sunI:.95,hemiSky:Ct(8034477),hemiGround:Ct(3095355),hemiI:.9,sunPos:new D(34,74,20),sunDir:new D(-.2,.5,-.8),deep:Ct(531240),shallow:Ct(2312530),foam:Ct(12175562)}},Ml=new Ge,A_=new Ge;function R_(i,e,t,n){const s=n.mode==="title",r=s?0:T_(n.storm||0);i.storm=r;const a=To.shift,o=To.storm,h=To.title,l=Ml.copy(a.top).lerp(o.top,r),c=A_.copy(a.horizon).lerp(o.horizon,r);s&&(l.copy(h.top),c.copy(h.horizon));const d=new Ge().copy(a.fog).lerp(o.fog,r);s&&d.copy(h.fog),i.scene.fog.color.copy(d),i.scene.fog.near=s?70:Dn(62,38,r),i.scene.fog.far=s?250:Dn(238,185,r);const m=i.flash||0;i.sky.material.uniforms.uTop.value.copy(l),i.sky.material.uniforms.uHorizon.value.copy(c),i.sky.material.uniforms.uStorm.value=r,i.sky.material.uniforms.uTime.value=t,i.sky.material.uniforms.uSunColor.value.copy(a.sun).lerp(o.sun,r),s&&i.sky.material.uniforms.uSunColor.value.copy(h.sun),i.sky.material.uniforms.uSunGlow.value=s?h.sunGlow:Dn(a.sunGlow,0,r);const u=i.sky.material.uniforms.uSunDir.value;s?u.copy(h.sunDir):u.copy(a.sunDir).lerp(o.sunDir,r).normalize(),i.sky.position.copy(n.camera.position);const g=new Ge().copy(a.sun).lerp(o.sun,r);s&&g.copy(h.sun),i.sun.color.copy(g),i.sun.intensity=(s?h.sunI:Dn(a.sunI,o.sunI,r))+m*3.8;const x=new D().copy(a.sunPos).lerp(o.sunPos,r);s&&x.copy(h.sunPos),i.sun.position.copy(x),i.hemi.color.copy(a.hemiSky).lerp(o.hemiSky,r),s&&i.hemi.color.copy(h.hemiSky),i.hemi.groundColor.copy(a.hemiGround).lerp(o.hemiGround,r),s&&i.hemi.groundColor.copy(h.hemiGround),i.hemi.intensity=(s?h.hemiI:Dn(a.hemiI,o.hemiI,r))+m*1.3,i.fill&&(i.fill.intensity=Dn(.42,.3,r)+m*.8);const f=i.ocean.material.uniforms;f.uTime.value=t,f.uStorm.value=r,f.uDeep.value.copy(a.deep).lerp(o.deep,r),f.uShallow.value.copy(a.shallow).lerp(o.shallow,r),f.uFoam.value.copy(a.foam).lerp(o.foam,r),s&&(f.uDeep.value.copy(h.deep),f.uShallow.value.copy(h.shallow),f.uFoam.value.copy(h.foam)),i.foamLine&&(i.foamLine.material.opacity=s?.62:Dn(.48,.3,r));const p=s?.3:Dn(.28,1.25,r)+m*.4;i.windowMats.forEach(v=>{v.emissiveIntensity=p});const M=s?1.3:Dn(.7,2.8,r);i.lampMats.forEach(v=>{v.emissiveIntensity=M}),i.parkLights&&i.parkLights.forEach(v=>{v.userData.base=v.userData.base??v.intensity,v.intensity=v.userData.base*(s?.9:Dn(.35,1,r))})}function C_(i,e,t,n){const s=i.storm,r=i.clouds;if(r){const o=r.dummy,h=new Ge().setHex(15921126).lerp(Ml.setHex(4938341),s);r.mesh.material.color.copy(h),r.mesh.material.opacity=Dn(.82,.98,s);const l=190;r.clouds.forEach((c,d)=>{const m=((c.baseX+t*(2.2+d%3*.45))%l+l*1.5)%l-l*.5;for(let u=0;u<3;u++){const g=u===0?0:u===1?c.s*1.05:-c.s*.95,x=u===0?0:u===1?-c.s*.14:c.s*.12;o.position.set(m+g,c.y+x,c.z+(u===2?c.s*.4:0)),o.rotation.set(0,c.phase+u,0),o.scale.set(c.s*(u===0?1.25:.95),c.s*(u===0?.5:.42),c.s*.8),o.updateMatrix(),r.mesh.setMatrixAt(d*3+u,o.matrix)}}),r.mesh.instanceMatrix.needsUpdate=!0}const a={x:47,z:-35};if(i.pteros.forEach((o,h)=>{const l=t*o.speed*o.dir+o.phase,c=o.radius+Math.sin(t*.23+h)*.7,d=a.x+Math.cos(l)*c*1.18,m=a.z+Math.sin(l)*c*.9,u=o.height+Math.sin(t*.65+h*1.3)*.9;o.group.position.set(d,u,m);const g=-Math.sin(l)*o.dir,x=Math.cos(l)*o.dir*.78;o.group.rotation.y=Math.atan2(g,x),o.group.rotation.z=-Math.sin(l)*.18*o.dir;const f=Math.sin(t*o.flap+h)*.62;o.wings[0].rotation.z=f,o.wings[1].rotation.z=-f}),i.smokePuffs){i.smokePuffs.forEach((h,l)=>{const c=((t*.055+h.userData.phase)%1+1)%1;h.position.set(-47+c*16*h.userData.drift+Math.sin(t*.5+l)*1.6,37.5+c*30,-87-c*5+Math.cos(t*.3+l)*1.6);const d=2.1+c*6.5;h.scale.set(d*1.25,d*.85,d*1.1),h.material.opacity=(1-c)*.42*(.55+i.storm*.4),h.material.color.setHex(7897222).lerp(Ml.setHex(3752778),i.storm),h.rotation.y=t*.1+l});const o=.68+.32*Math.sin(t*2.1)+i.flash*.5;i.lavaMat.color.setRGB(1,.38+o*.2,.1+o*.08)}}function P_(i){i.flash=1,i.lightningLife=.22;const e=i.lightningBolt;if(!e)return;const t=Math.random()<.34,n=t?-42+Math.random()*8:-55+Math.random()*110,s=t?-29+Math.random()*6:-55+Math.random()*50,r=e.geometry.attributes.position,a=12;let o=n,h=43,l=s;for(let c=0;c<a;c++)r.setXYZ(c,o,h,l),h-=43/(a-1),o+=(Math.random()-.5)*5.5,l+=(Math.random()-.5)*3.5,c===a-1&&(o=n+(Math.random()-.5)*2,l=s+(Math.random()-.5)*2,h=.2,r.setXYZ(c,o,h,l));r.needsUpdate=!0,e.geometry.setDrawRange(0,a),e.visible=!0,e.position.set(0,0,0)}function L_(i,e,t,n){i.flash=Math.max(0,(i.flash||0)-e*4.6),i.lightningLife>0&&(i.lightningLife-=e,i.lightningBolt&&(i.lightningBolt.material.opacity=Math.max(0,i.lightningLife/.22)*(.55+Math.random()*.45),i.lightningLife<=0&&(i.lightningBolt.visible=!1)));const s=n.mode==="island",r=i.storm;s&&r>.42?(i.lightningTimer-=e,i.lightningTimer<=0&&(i.lightningTimer=4.5+Math.random()*6.5,P_(i),i.onThunder&&i.onThunder())):s||(i.lightningTimer=Math.min(i.lightningTimer,2.2));const a=i.rain;if(a){const o=s?r:0;if(a.mesh.visible=o>.1,a.mesh.visible){const h=n.focus||{x:0,z:0},l=a.geometry.attributes.position,c=6.5*o;for(let d=0;d<a.DROPS;d++){const m=a.drops[d];m.x===void 0&&(m.x=h.x+(Math.random()-.5)*62,m.z=h.z+(Math.random()-.5)*62),m.y-=m.s*(.75+o*.5)*e,m.x+=c*e,(m.y<.4||Math.abs(m.x-h.x)>36||Math.abs(m.z-h.z)>36)&&(m.x=h.x+(Math.random()-.5)*56-c*.6,m.z=h.z+(Math.random()-.5)*56,m.y=20+Math.random()*16),l.setXYZ(d*2,m.x,m.y,m.z),l.setXYZ(d*2+1,m.x-c*.075,m.y+1.15+o*.3,m.z)}l.needsUpdate=!0,a.material.opacity=Math.min(.62,o*.62)}}}function I_(i,e,t,n){const s=i.workshop;if(!s)return;s.group.visible=n;const r=s.lights,a=1-Math.exp(-e*6),o=n?1:0;r.key.intensity+=((o?760:0)-r.key.intensity)*a,r.rim.intensity+=((o?85:0)-r.rim.intensity)*a,r.warm.intensity+=((o?95:0)-r.warm.intensity)*a,r.fill.intensity+=((o?105:0)-r.fill.intensity)*a,n&&(s.pools[0].opacity=.56+Math.sin(t*1.3)*.05,s.pools[1].opacity=.48+Math.cos(t*1.1)*.06)}function D_(i,e,t,n){R_(i,e,t,n),C_(i,e,t),L_(i,e,t,n),I_(i,e,t,n.mode==="garage")}function yh(i="rgba(255,190,96,0.55)",e="rgba(255,190,96,0)"){const t=document.createElement("canvas");t.width=t.height=256;const n=t.getContext("2d"),s=n.createRadialGradient(128,128,8,128,128,126);s.addColorStop(0,i),s.addColorStop(1,e),n.fillStyle=s,n.fillRect(0,0,256,256);const r=new Rn(t);return r.colorSpace=Bt,r}function U_(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d"),t=e.createRadialGradient(128,128,20,128,128,124);return t.addColorStop(0,"rgba(0,0,0,0.72)"),t.addColorStop(.6,"rgba(0,0,0,0.4)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,256,256),new Rn(i)}function N_(i){const e=new Pe;e.position.set(0,100,-170),e.visible=!1,i.add(e);const t=re(1779498,{roughness:.48,metalness:.62}),n=w(e,new ue(12.2,12.5,.5,56),t,0,-.27,0);n.receiveShadow=!1,w(e,new ue(9.4,9.4,.52,48),re(2240821,{roughness:.42,metalness:.6}),0,-.262,0),w(e,new Zt(12.2,.16,8,72),re(12880428,{roughness:.35,metalness:.75,emissive:4860936,emissiveIntensity:.7}),0,0,0,Math.PI/2,0,0,!1),w(e,new Zt(9.55,.045,6,64),new St({color:5754821,toneMapped:!1,transparent:!0,opacity:.55}),0,.012,0,Math.PI/2,0,0,!1),w(e,new Zt(5.7,.035,6,56),new St({color:5754821,toneMapped:!1,transparent:!0,opacity:.32}),0,.012,0,Math.PI/2,0,0,!1);for(let x=0;x<36;x++){const f=x/36*Math.PI*2;w(e,le(1.3,.05,.42),x%2?re(13865772,{roughness:.6,metalness:.2}):re(1252382,{roughness:.7}),Math.sin(f)*11.55,.014,Math.cos(f)*11.55,0,f+Math.PI/2,0,!1)}for(let x=-4;x<=4;x++)w(e,le(.035,.02,7.5),new St({color:7920081,transparent:!0,opacity:.17,toneMapped:!1}),x*.9,.012,0,0,0,0,!1),w(e,le(8.1,.02,.035),new St({color:7920081,transparent:!0,opacity:.17,toneMapped:!1}),0,.012,x*.9,0,0,0,!1);const s=w(e,new rn(10.4,13.2),new St({map:U_(),transparent:!0,depthWrite:!1,opacity:.88}),0,.016,0,-Math.PI/2,0,0,!1),r=new St({map:yh(),transparent:!0,depthWrite:!1,blending:hr,opacity:.65});w(e,new rn(15,15),r,-2,.018,0,-Math.PI/2,0,0,!1);const a=new St({map:yh("rgba(64,206,201,0.32)","rgba(64,206,201,0)"),transparent:!0,depthWrite:!1,blending:hr,opacity:.6});w(e,new rn(18,14),a,4,.02,-3,-Math.PI/2,0,0,!1);const o=re(792345,{roughness:.86,metalness:.25});w(e,le(34,14,.8),o,0,6.2,-11.2);for(let x=-3;x<=3;x++)w(e,le(.16,12,.2),re(1780783,{roughness:.7,metalness:.4}),x*4.7,5.6,-10.72);w(e,le(27,.16,.3),re(2571070,{roughness:.6,metalness:.5}),0,1,-10.7),[-9.4,9.4].forEach((x,f)=>{w(e,le(.18,9.4,.12),new St({color:f?16757308:5363405,toneMapped:!1}),x,6.2,-10.66,0,0,0,!1)});const h=ys(["RANGER VEHICLE BAY","ISLA NUBLAR  ·  RESPONSE DIVISION  ·  B-01"],11.6,2.55,{width:1024,height:225,accent:"#ffb02e",bg:"#0d191b",fontSize:84,subSize:24,color:"#f5f0dd",subColor:"#93aaa3",padX:54});h.position.set(0,8.8,-10.5),e.add(h);const l=re(2372921,{roughness:.55,metalness:.55}),c=re(16754734,{roughness:.45,metalness:.3,emissive:7027208,emissiveIntensity:.6});[-12.6,12.6].forEach(x=>{w(e,le(.7,10.2,.7),l,x,5.1,-7.4),w(e,le(.86,.22,.86),c,x,1.2,-7.4),w(e,le(.86,.22,.86),c,x,8.8,-7.4),w(e,le(.86,.22,.86),c,x,10.1,-7.4)}),w(e,le(26,.55,.6),l,0,10,-7.4),w(e,le(26,.13,.16),new St({color:16760405,toneMapped:!1}),0,9.66,-7.2,0,0,0,!1),[-5.5,0,5.5].forEach(x=>{w(e,new wt(.75,1,12,1,!0),re(1713190,{roughness:.5,metalness:.6,side:Wt}),x,9.15,-1.5,Math.PI,0,0,!1),w(e,new Gi(.6,16),new St({color:16766348,toneMapped:!1}),x,8.68,-1.5,Math.PI/2,0,0,!1),w(e,new ue(.035,.035,1,5),l,x,9.6,-1.5,0,0,0,!1)});const d=new hu(16769718,0,46,.62,.55,1.3);d.position.set(8,11,9),d.target.position.set(0,1.2,0),e.add(d,d.target);const m=new lr(5362639,0,30,1.7);m.position.set(-8,5,-6.5),e.add(m);const u=new lr(16750648,0,26,1.7);u.position.set(7,3.5,-7),e.add(u);const g=new lr(16773592,0,28,1.6);return g.position.set(4,4.5,10),e.add(g),{group:e,lights:{key:d,rim:m,warm:u,fill:g},blob:s,pools:[r,a]}}const F_=new D(0,1,0);function O_(i,e){let t=i-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function z_(i){const e=new ue(.085,.12,2.25,7),t=new ue(.055,.055,1,6),n=new nt({color:16777215,roughness:.55,metalness:.45}),s=new St({color:16777215,toneMapped:!1}),r=re(3292994,{roughness:.5,metalness:.55});new Ft;const a=new pt().compose(new D(0,-60,0),new zn,new D(.001,.001,.001)),o=Cn.map(f=>{const p=Math.round(Math.PI*2*f.r/2.08),M=Math.PI*2/p,v=.13,_=[],A=[],P=[],I=new Set,C=[];for(let J=0;J<p;J++){const De=J*M;C.push(De);const We={x:f.x+Math.cos(De)*f.r,z:f.z+Math.sin(De)*f.r};_.push(new pt().compose(new D(We.x,1.12,We.z),new zn,new D(1,1,1)))}for(let J=0;J<p;J++){const De=J*M,We=(J+1)*M,lt=(De+We)/2,st=new D(f.x+Math.cos(De)*f.r,0,f.z+Math.sin(De)*f.r),Y=new D(f.x+Math.cos(We)*f.r,0,f.z+Math.sin(We)*f.r),ee=st.distanceTo(Y),ge=Y.clone().sub(st).normalize(),be=new zn().setFromUnitVectors(F_,ge),Ae=Math.abs(O_(lt,f.gateAngle))<v;Ae&&I.add(J);for(let Ze=0;Ze<2;Ze++){const ct=Ze===0?.72:1.46,U=st.clone().add(Y).multiplyScalar(.5);U.y=ct;const ie=new pt().compose(U,be,new D(1,ee,1));P.push({index:A.length,section:J,template:ie,gate:Ae}),A.push(ie)}}const E=new Hn(e,n,p),y=new Hn(t,s,p*2);E.castShadow=!0,E.receiveShadow=!0,y.frustumCulled=!1,i.add(E,y);const L=f.gateAngle,O=[-.115,.115].map(J=>({x:f.x+Math.cos(L+J)*(f.r+.15),z:f.z+Math.sin(L+J)*(f.r+.15)})),X=new nt({color:16760125,emissive:16751130,emissiveIntensity:2,roughness:.35});O.forEach(J=>{w(i,new ue(.2,.27,3.7,7),r,J.x,1.85,J.z),w(i,new ue(.33,.33,.22,8),re(1976105,{roughness:.5,metalness:.5}),J.x,.12,J.z),w(i,new He(.2,8,6),X,J.x,3.92,J.z,0,0,0,!1),w(i,new ue(.07,.07,.62,6),r,J.x,3.64,J.z,0,0,0,!1)});const Z=O[0],N=O[1],B=Math.hypot(N.x-Z.x,N.z-Z.z),W=w(i,le(.28,.22,B+.5),r,(Z.x+N.x)/2,3.42,(Z.z+N.z)/2);W.rotation.y=Math.atan2(N.x-Z.x,N.z-Z.z);const H=w(i,le(1.8,.46,.12),re(14852398,{roughness:.5,metalness:.25,emissive:7029256,emissiveIntensity:.45}),(Z.x+N.x)/2,3.42,(Z.z+N.z)/2);H.rotation.y=W.rotation.y;const ae=_u(f.name,`${f.code} · 10,000 VOLTS`,f.color);ae.position.set(f.x+Math.cos(L)*(f.r+1.35),f.signY+.4,f.z+Math.sin(L)*(f.r+1.35)),ae.scale.set(9.4,2.18,1),i.add(ae);const Q={def:f,id:f.id,x:f.x,z:f.z,r:f.r,N:p,step:M,angles:C,postTpl:_,railTpl:A,railSection:P,gateSections:I,postMesh:E,railMesh:y,capMat:X,sign:ae,breached:!1,powered:!0,breachAngle:f.gateAngle+.8,brokenSections:new Set,brokenPosts:new Set,center:new D(f.x,0,f.z)};return Q.applyGeometry=()=>{for(let J=0;J<p;J++)if(Q.brokenPosts.has(J)){const De=new zn().setFromEuler(new vn(.25*Math.sin(J*3.1+1),J,.55*(J%2?1:-1))),We=new pt().compose(new D(Q.postTpl[J].elements[12],.42,Q.postTpl[J].elements[14]),De,new D(.94,.36,.94));Q.postMesh.setMatrixAt(J,We)}else Q.postMesh.setMatrixAt(J,Q.postTpl[J]);E.instanceMatrix.needsUpdate=!0;for(const J of Q.railSection){const De=J.section,We=Q.gateSections.has(De)||Q.brokenSections.has(De);Q.railMesh.setMatrixAt(J.index,We?a:J.template)}y.instanceMatrix.needsUpdate=!0,Q.brokenPosts.clear(),Q.brokenSections.forEach(J=>{Q.gateSections.has(J)||(Q.brokenPosts.add(J),Q.brokenPosts.add((J+1)%p))});for(let J=0;J<p;J++)if(Q.brokenPosts.has(J)){const De=new zn().setFromEuler(new vn(.22*Math.sin(J*3.1+1),J,.5*(J%2?1:-1))),We=new pt().compose(new D(Q.postTpl[J].elements[12],.4,Q.postTpl[J].elements[14]),De,new D(.94,.34,.94));Q.postMesh.setMatrixAt(J,We)}E.instanceMatrix.needsUpdate=!0},Q.applyState=(J,De)=>{if(Q.breached=J,Q.brokenSections.clear(),Q.brokenPosts.clear(),J){Q.breachAngle=De;const We=(De%(Math.PI*2)+Math.PI*2)%(Math.PI*2)/M,lt=Math.round(We-.5);[lt-1,lt,lt+1].forEach(st=>{const Y=(st%p+p)%p;Q.gateSections.has(Y)||Q.brokenSections.add(Y)})}Q.applyGeometry()},Q.setPowered=J=>{Q.powered=J},Q.reset=()=>{Q.setPowered(!0),Q.applyState(!1)},Q.applyState(!1),Q.colorPosts=new Ge,Q.colorRails=new Ge,Q}),h=new Ge(13206559),l=new Ge(16770154),c=new Ge(4207401),d=new Ge(10135970),m=new Ge(4806748),u=new Ge(12142895),g=new Ge;function x(f){o.forEach((p,M)=>{for(const v of p.railSection){let _;if(p.gateSections.has(v.section)||p.brokenSections.has(v.section))_=c;else if(p.powered){const A=.5+.5*Math.sin(f*5.2+v.section*.72+v.index*.31),P=Math.sin(f*23+v.index*1.7)>.93?.35:1;_=g.copy(h).lerp(l,A).multiplyScalar(.82+.25*A),_.multiplyScalar(P)}else _=c;p.railMesh.setColorAt(v.index,_)}p.railMesh.instanceColor.needsUpdate=!0;for(let v=0;v<p.N;v++){let _;p.brokenPosts.has(v)?_=u:p.powered?_=g.copy(d).lerp(l,.11+.07*Math.sin(f*5+v)):_=m,p.postMesh.setColorAt(v,_)}if(p.postMesh.instanceColor.needsUpdate=!0,p.powered){const v=.55+.45*Math.sin(f*4.8+M);p.capMat.color.setRGB(1,.62+v*.2,.16+v*.15),p.capMat.emissiveIntensity=1.2+v*2}else p.capMat.color.setHex(8727586),p.capMat.emissive.setHex(3804682),p.capMat.emissiveIntensity=.6+.25*Math.sin(f*7+M)})}return{paddocks:o,updateFences:x}}function B_(i,e,t,n=.62){const s=Bs(i),r=document.createElement("canvas");r.width=512,r.height=256;const a=r.getContext("2d");a.fillStyle="#0c1416",a.fillRect(0,0,512,256);const o=10,h=7,l=(512-o*2-h*(e-1))/e,c=(256-o*2-h*(t-1))/t;for(let m=0;m<t;m++)for(let u=0;u<e;u++){const g=o+u*(l+h),x=o+m*(c+h);if(s()<n){const p=s()<.78,M=a.createLinearGradient(g,x,g,x+c);p?(M.addColorStop(0,"#ffe3a1"),M.addColorStop(1,"#f2a94a")):(M.addColorStop(0,"#b7f0ee"),M.addColorStop(1,"#5faab7")),a.fillStyle=M}else{const p=a.createLinearGradient(g,x,g+l,x+c);p.addColorStop(0,s()<.5?"#1c343b":"#13272d"),p.addColorStop(1,s()<.5?"#254852":"#0e1d23"),a.fillStyle=p}a.fillRect(g,x,l,c),a.globalAlpha=.16,a.fillStyle="#e9fbff",a.beginPath(),a.moveTo(g+l*.15,x+c),a.lineTo(g+l*.45,x),a.lineTo(g+l*.62,x),a.lineTo(g+l*.3,x+c),a.closePath(),a.fill(),a.globalAlpha=1}a.strokeStyle="#1c2628",a.lineWidth=5,a.strokeRect(3,3,506,250);const d=new Rn(r);return d.colorSpace=Bt,d.anisotropy=4,d}function k_(i="#2a3437"){const e=document.createElement("canvas");e.width=512,e.height=256;const t=e.getContext("2d");t.fillStyle=i,t.fillRect(0,0,512,256);for(let s=0;s<12;s++)t.fillStyle=s%2?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.16)",t.fillRect(0,s*21+6,512,9);t.strokeStyle="#0f1719",t.lineWidth=10,t.strokeRect(5,5,502,246),t.save(),t.beginPath(),t.rect(10,214,492,32),t.clip(),t.fillStyle="#e6a42f",t.fillRect(0,214,512,32),t.fillStyle="#151d1e";for(let s=-40;s<600;s+=46)t.beginPath(),t.moveTo(s,246),t.lineTo(s+22,246),t.lineTo(s+46,214),t.lineTo(s+24,214),t.closePath(),t.fill();t.restore(),t.fillStyle="#e6a42f",t.fillRect(20,26,12,174),t.fillRect(480,26,12,174),t.fillStyle="rgba(255,255,255,0.2)",t.fillRect(58,52,150,5),t.fillRect(58,68,120,5);const n=new Rn(e);return n.colorSpace=Bt,n}function H_(){const i=document.createElement("canvas");i.width=512,i.height=256;const e=i.getContext("2d");e.fillStyle="#20292b",e.fillRect(0,0,512,256),e.strokeStyle="#f0ad2d",e.lineWidth=14,e.strokeRect(10,10,492,236),e.fillStyle="#f3b43c",e.font='800 86px "Barlow Condensed", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("SERVICE BAY",256,92),e.fillStyle="#e7e3d2",e.font='700 31px "JetBrains Mono", monospace',e.fillText("HOLD  E  ·  $60",256,162),e.fillStyle="#9cb0a4",e.font='600 24px "JetBrains Mono", monospace',e.fillText("REFUEL  /  RECHARGE  /  REPAIR",256,208);const t=new Rn(i);return t.colorSpace=Bt,t}function G_(i,e,t,n,s,r=.6){const a=B_(i,e,t,r);return{mat:new nt({map:a,emissiveMap:a,emissive:16777215,emissiveIntensity:.32,roughness:.28,metalness:.25}),tex:a}}function ri(i,e,t,n,s,r,a,o,h,l,c=0,d=.6){const{mat:m}=G_(t,n,s,r,a,d);return e.windowMats.push(m),w(i,new rn(r,a),m,o,h,l,0,c,0,!1)}function V_(i){const e=i.scene,t={windTurbines:[],signals:[],lights:[],flames:[],screenMat:null,spout:null};i.parkLights=t.lights,i.lampMats=i.lampMats||[],i.windowMats=i.windowMats||[];const n=new nt({color:16773576,emissive:16764790,emissiveIntensity:1,roughness:.3});i.lampMats.push(n);const s=new nt({color:16757575,emissive:16742943,emissiveIntensity:2.4,roughness:.4});i.lampMats.push(s),t.flameMat=s;const r=re(7370867,{roughness:.95}),a=re(2503221,{roughness:.55,metalness:.5}),o=re(8161416,{roughness:.4,metalness:.65}),h=(l,c,d,m,u,g)=>{const x=new lr(m,u,g,1.8);return x.position.set(l,c,d),x.userData.base=u,e.add(x),t.lights.push(x),x};{const u=new Pe;u.position.set(-48,0,38.8),e.add(u);const g=re(6056547,{roughness:.88}),x=re(3424831,{roughness:.8});w(u,le(15,.45,8.6+.4),r,0,.22,0),w(u,le(15,4.1,8.6),g,0,2.45,0),w(u,le(15+.5,.34,8.6+.5),x,0,4.5,0);const f=w(u,new ue(4.62,4.62,15+.7,16,1),re(3098949,{roughness:.62,metalness:.35}),0,4.78,0,0,0,Math.PI/2);f.scale.y=.37,f.scale.x=.37;for(let C=-3;C<=3;C++)w(u,new Zt(4.66,.07,4,18,Math.PI),re(2307892,{roughness:.6,metalness:.4}),C*2.25,4.78,0,0,Math.PI/2,0,!1).scale.set(1,1,.37);const p=k_("#2c383b");w(u,new rn(6.8,3.45),new nt({map:p,roughness:.55,metalness:.35}),0,1.95,-8.6/2-.03,0,Math.PI,0,!1),w(u,le(7.2,.22,.28),re(14917675,{roughness:.5,metalness:.25}),0,3.74,-8.6/2-.08),w(u,le(.28,3.7,.28),a,-3.58,1.92,-8.6/2-.06),w(u,le(.28,3.7,.28),a,3.58,1.92,-8.6/2-.06);const M=ys(["RANGER HQ","VEHICLE BAY B-01  ·  RESPONSE DIVISION"],5.6,1.35,{width:768,height:185,accent:"#ffb02e",bg:"#13201f",fontSize:78,subSize:21,padX:46,color:"#f5efdc",subColor:"#a9bdb3"});M.position.set(4.55,3.55,-8.6/2-.06),M.rotation.y=Math.PI,u.add(M),ri(u,i,101,3,2,2.9,1.55,-5.6,2.75,-8.6/2-.04,Math.PI,.74),ri(u,i,102,3,1,2.6,.95,4.7,1.55,-8.6/2-.04,Math.PI,.6),ri(u,i,103,2,2,2.8,1.6,-15/2-.04,2.65,.4,-Math.PI/2,.7),ri(u,i,104,2,2,3.2,1.6,15/2+.04,2.65,-.3,Math.PI/2,.66),w(u,le(.1,.1,1),a,0,4.15,-8.6/2-.45,.3,0,0,!1),w(u,le(1.1,.16,.38),a,0,4.25,-8.6/2-.9,.25,0,0,!1),w(u,le(.95,.06,.28),n,0,4.16,-8.6/2-.94,.25,0,0,!1),w(u,new ue(.05,.08,4.4,6),o,6.2,8.9,1.7);const v=new St({color:16730678,toneMapped:!1});w(u,new He(.14,8,6),v,6.2,11.15,1.7,0,0,0,!1),t.signals.push({mat:v,phase:0,speed:3.1});const _=new St({color:16756782,toneMapped:!1});w(u,new He(.15,8,6),_,-6.9,4.88,-3.9,0,0,0,!1),t.signals.push({mat:_,phase:1.4,speed:5.2}),w(u,le(3,2.5,5.6),re(4608847,{roughness:.85}),8.6,1.3,1);const A=re(1324885,{roughness:.25,metalness:.55,emissive:665922,emissiveIntensity:.45});for(let C=0;C<3;C++)w(u,le(1.6,.08,3.9),A,8.6,3.25+C*.03,-.55+C*.95,0,0,-.5,!1);w(u,le(3.4,.35,5.9),x,8.6,2.62,1),w(e,le(15.6,.06,3.3),re(7501679,{roughness:.95}),-48,.03,33.15).receiveShadow=!0;const P=H_();w(e,new rn(4.6,2.3),new St({map:P,transparent:!1,toneMapped:!0}),-43.6,.075,32.3,-Math.PI/2,0,0,!1);for(let C=-3;C<=3;C++)w(e,le(1.15,.02,.14),re(14787885,{roughness:.6,emissive:6964232,emissiveIntensity:.4}),-48+C*2.2,.066,31.56,0,0,0,!1);t.signals.push({mat:_.clone(),phase:.8,speed:4});const I=wo(13208626);I.position.set(-38.2,.07,32.6),I.rotation.y=Math.PI+.42,I.scale.setScalar(.88),e.add(I),h(-48,6.2,32.8,16766619,180,26)}{const d=new Pe;d.position.set(43,0,41.5),e.add(d);const m=re(13285006,{roughness:.9}),u=re(6572079,{roughness:.85}),g=re(9273708,{roughness:.95}),x=new nt({color:7164975,roughness:1,flatShading:!0}),f=new nt({color:5849893,roughness:1,flatShading:!0});w(d,le(20.2,.7,6.7),g,0,.35,1),w(d,le(19.8,4,6.3),m,0,2.58,1),w(d,le(20.1,.25,6.5),u,0,4.66,1),[-6.25,6.25].forEach(L=>{const O=w(d,new wt(6.05,2.65,4),x,L,6.0600000000000005,1,0,Math.PI/4,0);O.scale.z=.78,w(d,new wt(.2,.8,5),u,L,4.74+2.65+.28,1)}),w(d,le(6.5,.75,5.8),g,0,.375,-1.75),w(d,le(6.1,5.9,5.3),m,0,3.55,-1.75),w(d,le(6.45,.3,5.65),u,0,6.55,-1.75);const p=w(d,new wt(5.1,3.9,4),f,0,6.65+1.95,-1.75,0,Math.PI/4,0);p.scale.z=.86,w(d,new wt(.24,1.15,5),u,0,6.65+3.9+.45,-1.75),w(d,le(6.7,.24,.3),u,0,4,-4.45),[-3.1,3.1].forEach(L=>w(d,le(.34,6.1,.34),u,L,3.55,-4.35)),w(d,le(6.8,.22,5.7),g,0,6.25,-1.75),ri(d,i,201,4,1,5.2,2.15,-6.2,2.35,-2.19,Math.PI,.75),ri(d,i,202,4,1,5.2,2.15,6.2,2.35,-2.19,Math.PI,.72),ri(d,i,203,3,2,4.3,3.15,0,2.1,-4.43,Math.PI,.9),w(d,le(.16,3.2,.16),u,0,2.05,-4.5),w(d,le(4.7,.18,.22),u,0,3.72,-4.5),ri(d,i,204,2,1,3.4,1.8,-9.93,2.4,1,-Math.PI/2,.58),ri(d,i,205,2,1,3.4,1.8,9.93,2.4,1,Math.PI/2,.58);const M=ys(["ISLA NUBLAR VISITOR CENTER","WELCOME  ·  EST. 1993"],5.6,1.06,{width:900,height:170,accent:"#f2b23d",bg:"#1b2a25",fontSize:70,subSize:22,padX:44,align:"center",color:"#f7efd9",subColor:"#c4b995"});M.position.set(0,5.25,-4.58),M.rotation.y=Math.PI,d.add(M),[-3.9,3.9].forEach(L=>{w(d,new ue(.34,.42,2.2,8),g,L,1.1,-4.5),w(d,new ue(.52,.3,.4,8),a,L,2.3,-4.5);const O=w(d,new wt(.32,.95,6),s,L,2.95,-4.5,0,0,0,!1);t.flames.push({mesh:O,baseY:2.95,phase:L})});const v=new Pe;e.add(v),w(v,new ue(6.5,6.8,.12,44),re(11839624,{roughness:.95}),43,.03,33.6),w(v,new wi(4.6,4.9,48),re(9273448,{roughness:.95}),43,.095,33.6,-Math.PI/2,0,0,!1),w(v,new wi(2.55,2.75,40),re(9273448,{roughness:.95}),43,.096,33.6,-Math.PI/2,0,0,!1);const _=43,A=33.7;w(v,new ue(2.05,2.2,.55,22),re(10392185,{roughness:.9}),_,.32,A);const P=new nt({color:3905699,roughness:.14,metalness:.35,emissive:1198678,emissiveIntensity:.45});w(v,new Gi(1.8,24),P,_,.605,A,-Math.PI/2,0,0,!1),w(v,new ue(.36,.52,1.45,10),re(9141603,{roughness:.9}),_,1.25,A),w(v,new ue(1.2,.35,.28,18),re(10392185,{roughness:.9}),_,2.05,A),w(v,new Gi(1.06,18),P,_,2.2,A,-Math.PI/2,0,0,!1),w(v,new ue(.16,.22,.7,8),re(10392185,{roughness:.9}),_,2.5,A);const I=new St({color:12054e3,transparent:!0,opacity:.72,toneMapped:!1}),C=w(v,new wt(.42,1.35,9,1,!0),I,_,3.38,A,0,0,0,!1);t.spout=C;for(let L=0;L<5;L++){const O=L/5*Math.PI*2;w(v,new ue(.045,.06,1,5),I,_+Math.cos(O)*.62,3.08,A+Math.sin(O)*.62,Math.sin(O)*.55,0,-Math.cos(O)*.55,!1)}for(let L=0;L<4;L++){const O=Math.PI/4+L*Math.PI/2,X=_+Math.cos(O)*5.5,Z=A+Math.sin(O)*5.5,N=new Pe;N.position.set(X,.1,Z),N.rotation.y=-O+Math.PI/2,v.add(N),w(N,le(1.9,.13,.55),re(6965806,{roughness:.85}),0,.45,0),w(N,le(1.9,.55,.11),re(6965806,{roughness:.85}),0,.8,-.25,-.16,0,0),w(N,le(.12,.45,.5),a,-.72,.22,0),w(N,le(.12,.45,.5),a,.72,.22,0)}[[37.5,29.9,15771700],[48.5,29.9,3843744],[34.2,34.6,13193021],[51.8,34.6,15128754]].forEach(([L,O,X])=>{w(v,new ue(.055,.075,5.2,6),o,L,2.6,O),w(v,new He(.11,6,5),re(14725706,{metalness:.5,roughness:.3}),L,5.24,O,0,0,0,!1),w(v,le(.035,.72,1.25),re(X,{roughness:.8,side:Wt}),L+.64,4.65,O,0,0,0)});const E=wo(13670194);E.position.set(33.2,.08,33),E.rotation.y=-.35,E.scale.setScalar(.9),e.add(E);const y=wo(5078104);y.position.set(53,.08,32.6),y.rotation.y=.28,y.scale.setScalar(.9),e.add(y),h(43,7,33,16765066,240,32)}return i._out=t,t}function W_(i,e){const t=i.scene,n=re(2503221,{roughness:.55,metalness:.5}),s=re(8161416,{roughness:.4,metalness:.65}),r=re(7764594,{roughness:.95}),a=(c,d,m,u,g,x)=>{const f=new lr(u,g,x,1.8);return f.position.set(c,d,m),f.userData.base=g,t.add(f),e.lights.push(f),f};{const m=new Pe;m.position.set(-51,0,-39),t.add(m);const u=re(5990508,{roughness:.86}),g=re(3753546,{roughness:.78}),x=_h();x.repeat.set(4,1),w(m,le(13.8,.45,8.2),re(8290681,{roughness:.95}),0,.22,0),w(m,le(13,5.1,7.5),u,0,2.75,0),w(m,le(13.5,.34,8),g,0,5.45,0),w(m,le(13.3,.55,.16),new nt({map:x,roughness:.7}),0,1.22,3.78,0,0,0,!1),_h("#2a3336","#131b1d",1);const f=document.createElement("canvas");f.width=512,f.height=512;const p=f.getContext("2d");p.fillStyle="#2a3538",p.fillRect(0,0,512,512);for(let C=0;C<10;C++)p.fillStyle=C%2?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.18)",p.fillRect(0,C*52+6,512,22);p.strokeStyle="#101719",p.lineWidth=16,p.strokeRect(8,8,496,496),p.fillStyle="#e2a12e",p.fillRect(28,30,14,452),p.fillRect(470,30,14,452);const M=new Rn(f);M.colorSpace=Bt,w(m,new rn(3.7,3.4),new nt({map:M,roughness:.6,metalness:.3}),4.1,1.95,3.77,0,0,0,!1);const v=document.createElement("canvas");v.width=512,v.height=128;const _=v.getContext("2d");_.fillStyle="#0c1416",_.fillRect(0,0,512,128);for(let C=0;C<6;C++){const E=C===1||C===4||C===5;_.fillStyle=E?"#f5ce7f":"#1e3c46",_.fillRect(12+C*83,14,70,100),_.fillStyle="rgba(255,255,255,0.15)",_.beginPath(),_.moveTo(25+C*83,114),_.lineTo(48+C*83,14),_.lineTo(58+C*83,14),_.lineTo(35+C*83,114),_.fill()}const A=new Rn(v);A.colorSpace=Bt;const P=new nt({map:A,emissiveMap:A,emissive:16777215,emissiveIntensity:.4,roughness:.3,metalness:.25});i.windowMats.push(P),w(m,new rn(6.5,1.55),P,-2.3,3.3,3.77,0,0,0,!1);const I=ys(["GEOTHERMAL GRID","POWER STATION  ·  SECTOR 04"],6.4,1.25,{width:820,height:160,accent:"#ffe14a",bg:"#172224",fontSize:72,subSize:22,padX:48,color:"#f4efda",subColor:"#9fb2b1"});I.position.set(-2.5,4.78,3.8),m.add(I),[[-4.6,.6],[-2.9,.3],[.2,.8]].forEach(([C,E],y)=>{w(m,new ue(.55,.72,3.3+y*.3,10),re(y===1?5859178:4609111,{roughness:.55,metalness:.45}),C,5.62+(1.65+y*.15),E),w(m,new Zt(.62,.1,5,12),re(13593914,{roughness:.5}),C,8.2+y*.3,E,Math.PI/2,0,0,!1),w(m,new ue(.62,.62,.28,10),n,C,8.42+y*.3,E,0,0,0,!1)}),[[2.6,-1.5,2.2,1.15],[5.3,-2.2,1.6,1]].forEach(([C,E,y,L])=>{w(m,le(y,L,1.7),re(4872799,{roughness:.6,metalness:.35}),C,5.62+L/2,E),w(m,le(y+.2,.14,1.9),n,C,5.62+L+.07,E,0,0,0,!1)}),w(m,new ue(.06,.11,6.6,6),s,5.4,8.9,.8),w(m,new He(.16,8,5),new St({color:16769354,toneMapped:!1}),5.4,12.25,.8,0,0,0,!1),[[-8,2.2,9214359],[-8,4.9,10069152]].forEach(([C,E,y],L)=>{w(m,new ue(1.32,1.4,4.3,14),re(y,{roughness:.5,metalness:.35}),C,2.35,E),w(m,new He(1.32,14,6,0,Math.PI*2,0,Math.PI/2),re(y,{roughness:.5,metalness:.35}),C,4.5,E),w(m,new ue(1.44,1.44,.55,14,1,!0),re(13594680,{roughness:.55}),C,2.8+L*.4,E),w(m,new ue(.12,.12,2.6,6),n,C+1.1,1.6,E-.4,0,0,Math.PI/2)}),w(m,le(4,.36,5.8),re(8093303,{roughness:.95}),-8,.18,3.4);for(let C=0;C<4;C++)w(m,new ue(.13,.16,.95,7),re(14853169,{roughness:.55}),-5.8+C*1.6,.65,4.6),w(m,new ue(.14,.14,.18,7),re(2106920),-5.8+C*1.6,.9,4.6,0,0,0,!1);a(-51,6.2,-31.6,16767136,120,26)}{const c=new Pe;c.position.set(-45.3,0,-30.4),t.add(c),w(c,new ue(3.2,3.35,.1,28),re(6713452,{roughness:.94}),0,.05,0),w(c,new wi(2.55,2.9,32),new St({color:15772973,transparent:!0,opacity:.78}),0,.11,0,-Math.PI/2,0,0,!1),w(c,le(1.85,1.95,.95),re(3951439,{roughness:.55,metalness:.45}),-.6,1.05,-.5),w(c,le(2.05,.18,1.1),re(14721326,{roughness:.5,metalness:.25}),-.6,2.1,-.5),w(c,le(1.95,.22,1.05),n,-.6,.2,-.5);const d=new nt({color:4777621,emissive:2871932,emissiveIntensity:1.4,roughness:.35});e.screenMat=d,w(c,le(1.25,.72,.08),n,-.6,1.62,.02,-.3,0,0),w(c,new rn(1.08,.56),d,-.6,1.63,.07,-.3,0,0,!1),w(c,new ue(.07,.07,.72,7),s,.42,1.45,.06,-.35,0,-.2),w(c,new He(.16,8,6),re(13912116,{roughness:.45,emissive:5903372,emissiveIntensity:.4}),.49,1.79,.19);for(let g=0;g<4;g++)w(c,le(.7,.045,.05),n,-.6,.52+g*.11,-.02,0,0,0,!1);[0,1,2].forEach(g=>w(c,new ue(.055,.055,4.2,6),re(1844262,{roughness:.7}),.9+g*.16,.13,-2.3,Math.PI/2,0,0)),w(c,new ue(.045,.06,2.2,6),s,-2.15,1.1,.4);const m=ys(["GRID CONTROL","HOLD TO RESTART"],1.75,.62,{width:512,height:180,accent:"#ffe14a",bg:"#192426",fontSize:66,subSize:25,padX:36,color:"#f4efda",subColor:"#b9c6be"});m.position.set(-2.15,2.25,.44),c.add(m);const u=a(-45.3,2.8,-28.8,16751181,55,14);e.consoleLight=u}{const c=cn.aviary,d=new Pe;d.position.set(c.x,0,c.z),t.add(d),w(d,new ue(10.1,10.4,1.6,30,1,!0),re(6648687,{roughness:.9,side:Wt}),0,.8,0),w(d,new Zt(10.12,.22,6,40),n,0,1.6,0,Math.PI/2,0,0,!1);const m=new He(10.05,18,8,0,Math.PI*2,0,Math.PI/2);w(d,m,new St({color:8365990,wireframe:!0,transparent:!0,opacity:.68,toneMapped:!1}),0,1.6,0,0,0,0,!1),w(d,m,new nt({color:10870487,transparent:!0,opacity:.08,roughness:.2,metalness:.2,side:Wt,depthWrite:!1}),0,1.6,0,0,0,0,!1);for(let x=0;x<6;x++)w(d,new Zt(10.02,.07,4,26,Math.PI),re(4347482,{roughness:.5,metalness:.5}),0,1.6,0,0,x/6*Math.PI,0);[-1.7,1.7].forEach(x=>w(d,le(.55,4.6,.7),re(5070432,{roughness:.7,metalness:.25}),x,2.3,10.15)),w(d,le(4.4,.5,.8),re(5070432,{roughness:.7,metalness:.25}),0,4.75,10.15),w(d,le(3.6,.3,.2),new St({color:16762186,toneMapped:!1}),0,4.1,10.25,0,0,0,!1);const u=ys(["PTEROSAUR AVIARY","FLIGHT DECK 05  ·  DO NOT FEED"],5.4,1.08,{width:820,height:164,accent:"#57d7d1",bg:"#122121",fontSize:72,subSize:22,padX:46,align:"center"});u.position.set(0,5.55,10.55),d.add(u);const g=_u("PTEROSAUR AVIARY","FLIGHT DECK 05 · DO NOT FEED","#57d7d1");g.position.set(c.x,13.6,c.z),g.scale.set(7.8,1.82,1),t.add(g);for(let x=0;x<5;x++){const f=x*1.3+.4,p=4+x%3*1.6;w(d,new ue(.22,.38,3,6),re(5522740,{roughness:1}),Math.cos(f)*p,2.9,Math.sin(f)*p),w(d,new Ps(1.5+x%2*.6,1),re(4156739,{roughness:.95,flatShading:!0}),Math.cos(f)*p,5.2+x%2*.6,Math.sin(f)*p)}}{const c=cn.helipad,d=new Pe;d.position.set(c.x,0,c.z),t.add(d),w(d,new ue(4.8,5,.18,32),re(4082254,{roughness:.82}),0,.09,0),w(d,new Zt(3.95,.14,6,40),re(14985007,{roughness:.55,emissive:7227145,emissiveIntensity:.45}),0,.19,0,Math.PI/2,0,0,!1);const m=re(15197138,{roughness:.7});w(d,le(.48,.05,2.7),m,-.85,.2,0,0,0,0,!1),w(d,le(.48,.05,2.7),m,.85,.2,0,0,0,0,!1),w(d,le(2.18,.05,.48),m,0,.2,0,0,0,0,!1);for(let x=0;x<8;x++){const f=x/8*Math.PI*2;w(d,new He(.11,6,5),new St({color:x%2?6547108:16761415,toneMapped:!1}),Math.cos(f)*4.45,.22,Math.sin(f)*4.45,0,0,0,!1)}const u=m_();u.position.set(60.4,.55,22),u.rotation.y=2.35,u.scale.setScalar(.78),t.add(u);const g=new Pe;g.position.set(55.4,0,16.7),t.add(g),w(g,new ue(.055,.085,5.4,6),s,0,2.7,0),w(g,new wt(.42,1.9,8,1,!0),re(15499055,{roughness:.8,side:Wt}),1,5.05,.1,0,0,Math.PI/2-.28),w(g,new Zt(.43,.045,5,10),re(15262415,{roughness:.7}),.1,5.3,0,0,Math.PI/2,0)}const o=(c,d,m,u=1)=>{const g=new Pe;g.position.set(c,0,d),g.rotation.y=m,g.scale.setScalar(u),t.add(g),w(g,new ue(.24,.44,17,8),re(14211021,{roughness:.6,metalness:.25}),0,8.5,0),w(g,new ue(.8,1,.6,10),r,0,.3,0),w(g,new ue(.5,.62,.95,8),re(14211021,{roughness:.6,metalness:.25}),0,.9,0),w(g,_t(1.1,.78,2.4,.22),re(15000280,{roughness:.55,metalness:.2}),0,17.1,-.55);const x=new Pe;x.position.set(0,17.1,.78),g.add(x),w(x,new He(.36,8,6),re(13815747,{roughness:.5}),0,0,.08);const f=re(15658730,{roughness:.55,metalness:.15});for(let p=0;p<3;p++){const M=new Pe;M.rotation.z=p/3*Math.PI*2,x.add(M),w(M,le(.62,5.7,.16),f,0,3.2,0),w(M,le(.34,1.6,.12),re(13130298,{roughness:.55}),0,6,0,0,0,0,!1)}return e.windTurbines.push({rotor:x,speed:1.5+Math.random()*.4,group:g}),g};o(-62,-31.5,.7,.94),o(35,-49.5,-2.1,.9),o(67,6,1.7,.78);const h=i.lampMats[0],l=(c,d,m,u=5.5)=>{const g=new Pe;g.position.set(c,0,d),g.rotation.y=m,t.add(g),w(g,new ue(.075,.13,u,7),n,0,u/2,0),w(g,new ue(.08,.08,1.15,6),n,0,u-.1,.52,Math.PI/2,0,0),w(g,_t(.42,.14,.74,.05),n,0,u-.03,1.05),w(g,le(.32,.05,.5),h,0,u-.11,1.07,0,0,0,!1),w(g,new ue(.2,.26,.22,8),r,0,.11,0)};return[[-31,32.2,0],[-11,32.2,0],[12,32.2,0],[30,32.2,0],[-52.6,20.5,-Math.PI/2],[-52.6,3,-Math.PI/2],[-51.8,-15.5,-Math.PI/2],[52.6,20.5,Math.PI/2],[52.6,2.5,Math.PI/2],[52.6,-13.5,Math.PI/2],[-2.4,20,-Math.PI/2],[-2.4,.5,-Math.PI/2]].forEach(([c,d,m])=>l(c,d,m||0)),e.lights.forEach(c=>{c.userData.base=c.userData.base||c.intensity}),e}function X_(i){const e=Bs(7731),t=43,n=33.9,s=[];for(let a=0;a<24;a++){const o=p_(a*3+Math.floor(e()*5));i.add(o);const h=e()*Math.PI*2,l=3.1+e()*2.9,c=t+Math.cos(h)*l,d=n+Math.sin(h)*l*.88;o.position.set(c,.1,d),o.rotation.y=e()*Math.PI*2,s.push({group:o,x:c,z:d,tx:c,tz:d,timer:1+e()*5,speed:.9+e()*.5,phase:e()*6,heading:o.rotation.y,fleeing:!1,seed:a,homeA:h,homeR:l})}new D;function r(a,o,h,l){let c=null,d=1e9;for(const u of h||[]){const g=Math.hypot(u.x-t,u.z-n);g<d&&(d=g,c=u)}let m=!!c&&d<30;for(const u of s){const g=u.group;let x=u.tx,f=u.tz,p=u.speed,M=!1;if(m&&Math.hypot(u.x-c.x,u.z-c.z)<24){M=!0;const H=u.x>=t?1:-1;x=t+H*(4.5+u.seed%4*.7),f=36.8+u.seed%3*.55,p=4.9}if(M)u.tx=x,u.tz=f;else{if(M!==u.fleeing&&(u.timer=0),u.timer-=a,u.timer<=0){const W=e()*Math.PI*2,H=3+e()*3;x=t+Math.cos(W)*H,f=n+Math.sin(W)*H*.9,u.timer=2.2+e()*5.2}u.tx=x,u.tz=f}const v=x-u.x,_=f-u.z,A=Math.hypot(v,_);let P=0;if(A>.24){const W=Math.min(A,p*a*(M?1:.75));u.x+=v/A*W,u.z+=_/A*W,u.heading=Math.atan2(v,_),P=Math.min(1,p/1.3)}u.fleeing=M,u.phase+=a*(M?12:5.5)*(P>.05?1:.2);const I=u.x-43,C=u.z-33.7,E=Math.hypot(I,C);E<2.45&&(u.x=43+I/(E||1)*2.45,u.z=33.7+C/(E||1)*2.45);const y=u.x-t,L=u.z-n,O=Math.hypot(y/7.2,L/8.4);O>1&&!M&&(u.x=t+y/O,u.z=n+L/O);let X=u.heading-g.rotation.y;for(;X>Math.PI;)X-=Math.PI*2;for(;X<-Math.PI;)X+=Math.PI*2;g.rotation.y+=X*Math.min(1,a*8);const Z=P>.05?Math.abs(Math.sin(u.phase))*.065:Math.sin(o*1.3+u.seed)*.012;g.position.set(u.x,.1+Z,u.z);const N=g.userData.bodyG,B=[g.userData.armL,g.userData.armR];B[0]&&(B[0].rotation.x=M?-2.55+Math.sin(u.phase)*.25:Math.sin(u.phase)*.55*P,B[1].rotation.x=M?-2.55-Math.sin(u.phase)*.25:-Math.sin(u.phase)*.55*P),N&&(N.rotation.z=P>.05?Math.sin(u.phase)*.025:0),g.visible=!0}}return{list:s,update:r}}function Y_(i){const e=S_(i);E_(e),b_(e),e.workshop=N_(i);const t=z_(i),n=V_(e);W_(e,n);const s=X_(i);return n.signals.forEach(a=>{a.mat&&a.mat.color&&(a.base=a.mat.color.clone())}),{env:e,scene:i,paddocks:t.paddocks,park:n,visitors:s,workshop:e.workshop,onThunder:a=>{e.onThunder=a},getPaddock(a){return t.paddocks.find(o=>o.id===a)},resetPaddocks(){t.paddocks.forEach(a=>a.reset())},setBreach(a,o,h=0){const l=this.getPaddock(a);l&&l.applyState(o,h)},setPowered(a,o){const h=this.getPaddock(a);h&&h.setPowered(o)},setAllPowered(a){t.paddocks.forEach(o=>o.setPowered(a))},clampToIsland(a,o=.94){const h=a.x/(ht.rx*o),l=(a.z-ht.cz)/(ht.rz*o),c=Math.hypot(h,l);return c>1?(a.x=h/c*ht.rx*o,a.z=ht.cz+l/c*ht.rz*o,!0):!1},update(a,o,h){const l=h||{};if(l.focus||(l.focus={x:0,z:0}),D_(e,a,o,l),t.updateFences(o),s.update(a,o,l.threats||[],l.focus),n.windTurbines.forEach(c=>{c.rotor.rotation.z-=a*c.speed*(1+e.storm*.8)}),n.signals.forEach(c=>{if(!c.base||!c.mat)return;const d=.35+.65*(.5+.5*Math.sin(o*c.speed+c.phase));c.mat.color.copy(c.base).multiplyScalar(.25+d*1.1)}),n.flames.forEach(c=>{const d=.82+.22*Math.sin(o*11+c.phase)+.08*Math.sin(o*23+c.phase*2);c.mesh.scale.set(.9+.12*Math.sin(o*17+c.phase),d,.9+.12*Math.cos(o*13+c.phase)),c.mesh.rotation.y=o*2+c.phase,c.mesh.position.y=c.baseY+Math.sin(o*9+c.phase)*.04}),n.spout){const c=1+.12*Math.sin(o*7.5);n.spout.scale.set(c,.92+.12*Math.sin(o*9.5+1),c)}if(n.screenMat)if(l.gridPowered!==!1){const d=.72+.28*Math.sin(o*3.1);n.screenMat.color.setRGB(.16,.78+d*.2,.46),n.screenMat.emissive.setRGB(.1,.62,.34),n.screenMat.emissiveIntensity=1.25+d*.45,n.consoleLight&&(n.consoleLight.color.setHex(16753758),n.consoleLight.intensity=n.consoleLight.userData.base)}else{const d=.5+.5*Math.sin(o*7.5);n.screenMat.color.setRGB(1,.24+d*.15,.12),n.screenMat.emissive.setRGB(.85,.12,.05),n.screenMat.emissiveIntensity=1.1+d*.9,n.consoleLight&&(n.consoleLight.color.setHex(16730928),n.consoleLight.intensity=n.consoleLight.userData.base*(.6+d*.7))}return e.flash||0}}}function q_(){let i=null,e=null,t=!0,n=!1,s=null,r=null,a=null,o=0;function h(){if(i)return i;const f=window.AudioContext||window.webkitAudioContext;if(!f)return null;try{i=new f,e=i.createGain(),e.gain.value=t?.55:0;const p=i.createDynamicsCompressor();p.threshold.value=-16,p.ratio.value=5,e.connect(p),p.connect(i.destination);const M=i.sampleRate*2;s=i.createBuffer(1,M,i.sampleRate);const v=s.getChannelData(0);for(let _=0;_<M;_++)v[_]=Math.random()*2-1}catch{i=null}return i}function l(){const f=h();f&&(f.state==="suspended"&&f.resume().catch(()=>{}),n=!0)}function c(f=!1){const p=i.createBufferSource();return p.buffer=s,p.loop=f,f&&(p.loopStart=0),p}function d(f,p,M={}){if(!i||!t||!n)return;const v=i.currentTime+(M.delay||0),_=i.createOscillator(),A=i.createGain();_.type=M.type||"sine",_.frequency.setValueAtTime(f,v),M.to&&_.frequency.exponentialRampToValueAtTime(Math.max(20,M.to),v+p);const P=M.gain??.15;A.gain.setValueAtTime(1e-4,v),A.gain.exponentialRampToValueAtTime(P,v+Math.min(.02,p*.25)),A.gain.exponentialRampToValueAtTime(1e-4,v+p),_.connect(A),A.connect(e),_.start(v),_.stop(v+p+.03)}function m(f,p={}){if(!i||!t||!n)return;const M=i.currentTime+(p.delay||0),v=c(!1),_=i.createBiquadFilter();_.type=p.type||"lowpass",_.frequency.setValueAtTime(p.from??1200,M),p.to&&_.frequency.exponentialRampToValueAtTime(Math.max(30,p.to),M+f),_.Q.value=p.q??.8;const A=i.createGain(),P=p.gain??.2;A.gain.setValueAtTime(1e-4,M),A.gain.exponentialRampToValueAtTime(P,M+(p.attack??.01)),A.gain.exponentialRampToValueAtTime(1e-4,M+f),v.connect(_),_.connect(A),A.connect(e),v.start(M,Math.random()*1.4),v.stop(M+f+.05)}function u(f){t=!!f,e&&i&&e.gain.setTargetAtTime(t?.55:0,i.currentTime,.04),t&&l()}function g(f,p,M,v){if(!i||!s)return;if(!r){if(!f)return;const C=i.createOscillator();C.type="sawtooth",C.frequency.value=46;const E=i.createOscillator();E.type="square",E.frequency.value=23;const y=i.createBiquadFilter();y.type="lowpass",y.frequency.value=260,y.Q.value=1.2;const L=i.createGain();L.gain.value=1e-4;const O=i.createGain();O.gain.value=.35,C.connect(y),E.connect(O),O.connect(y),y.connect(L),L.connect(e),C.start(),E.start(),r={osc:C,osc2:E,filt:y,g:L,last:0}}const _=i.currentTime,A=r,P=t&&f?.035+Math.abs(M)*.045+p*.02:1e-4,I=42+p*52+Math.abs(M)*16;A.g.gain.setTargetAtTime(P,_,.09),A.osc.frequency.setTargetAtTime(I,_,.08),A.osc2.frequency.setTargetAtTime(I*.5,_,.08),A.filt.frequency.setTargetAtTime(200+p*520+(v||0)*180,_,.1)}function x(f){if(i){if(!a){if(f<=.01)return;const p=c(!0),M=i.createBiquadFilter();M.type="highpass",M.frequency.value=900;const v=i.createBiquadFilter();v.type="lowpass",v.frequency.value=5200;const _=i.createGain();_.gain.value=1e-4,p.connect(M),M.connect(v),v.connect(_),_.connect(e),p.start(),a={g:_}}a.g.gain.setTargetAtTime(t?Math.max(1e-4,f*.085):1e-4,i.currentTime,.35)}}return{unlock:l,setEnabled:u,isEnabled:()=>t,setEngine:g,setRain:x,click(){d(880,.05,{type:"triangle",gain:.07})},select(){d(660,.06,{type:"triangle",gain:.07})},place(){d(420,.07,{type:"square",gain:.05}),d(840,.08,{type:"triangle",gain:.07,delay:.05})},deny(){d(180,.14,{type:"sawtooth",gain:.08,to:110})},deploy(){d(220,.22,{type:"sawtooth",gain:.08,to:440}),d(440,.3,{type:"triangle",gain:.08,delay:.16,to:660}),m(.5,{from:400,to:2600,gain:.1,delay:.05,type:"bandpass"})},thunder(){m(2.2,{from:260,to:70,gain:.5,attack:.04,q:.4}),m(.5,{from:1600,to:300,gain:.16,type:"lowpass",delay:.02})},shot(){m(.12,{from:2600,to:500,gain:.28,type:"bandpass",q:1.4}),d(520,.12,{type:"square",gain:.08,to:140})},hit(){d(1300,.06,{type:"triangle",gain:.12,to:900}),m(.08,{from:3e3,to:800,gain:.12,type:"bandpass"})},tranq(){d(660,.12,{type:"sine",gain:.1}),d(520,.16,{type:"sine",gain:.1,delay:.1}),d(330,.32,{type:"triangle",gain:.11,delay:.2,to:165})},hurt(){m(.3,{from:900,to:120,gain:.34,q:.6}),d(110,.28,{type:"sawtooth",gain:.16,to:55})},success(){[523,659,784,1047].forEach((f,p)=>d(f,.32,{type:"triangle",gain:.1,delay:p*.11}))},fail(){[392,330,262,196].forEach((f,p)=>d(f,.36,{type:"sawtooth",gain:.08,delay:p*.16}))},alarm(){d(980,.12,{type:"square",gain:.06}),d(740,.14,{type:"square",gain:.06,delay:.15})},repairTick(f){const p=i?i.currentTime:0;p-o<.09||(o=p,d(300+f*640,.05,{type:"triangle",gain:.05}))},done(){d(660,.1,{type:"triangle",gain:.11}),d(990,.18,{type:"triangle",gain:.11,delay:.09})}}}const Qe=i=>document.getElementById(i),dt=(i,e,t)=>Math.max(e,Math.min(t,i)),En=(i,e,t)=>i+(e-i)*t,Yn=i=>String(i).padStart(2,"0"),on=i=>"$"+Math.round(i).toLocaleString("en-US"),Tn=(i,e,t,n)=>Math.hypot(i-t,e-n);function vi(i,e){let t=i-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}const Eu={C:{bg:"#41603c",fg:"#f2f4e4"},A:{bg:"#2e4037",fg:"#e9f2e4"},E:{bg:"#3b4448",fg:"#ffb45e"},F:{bg:"#8d3b2b",fg:"#ffe9dd"},W:{bg:"#131a1c",fg:"#d6ded9"},S:{bg:"#8a5a31",fg:"#fff0d4"},B:{bg:"#4c5a42",fg:"#ffe173"},L:{bg:"#4f6577",fg:"#ffe9b0"},H:{bg:"#c58a2c",fg:"#221606"},M:{bg:"#e9e5d6",fg:"#a62c22"},T:{bg:"#3f5266",fg:"#7ff2e4"},R:{bg:"#44596a",fg:"#7ff2e4"}},Ao={fence:'<svg viewBox="0 0 24 24"><path d="M4 3h2.4v18H4zM17.6 3H20v18h-2.4zM6.4 7H11l1.3-2.2 1.3 2.2h4v2.2h-6.4L9.6 11 6.4 9.2zM17.6 14.2v2.2h-5l-1.4 2.3-1.4-2.3h-3v-2.2h4.6l1.2-1.4z"/></svg>',power:'<svg viewBox="0 0 24 24"><path d="M13.2 2 4.5 13.6h5.3L7.8 22l9.7-12.4h-5.8z"/></svg>',med:'<svg viewBox="0 0 24 24"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z"/></svg>',dino:'<svg viewBox="0 0 24 24"><ellipse cx="12" cy="15.5" rx="6.4" ry="5.4"/><ellipse cx="4.7" cy="7.8" rx="2" ry="2.7" transform="rotate(-18 4.7 7.8)"/><ellipse cx="9.2" cy="4.9" rx="2" ry="2.8"/><ellipse cx="14.8" cy="4.9" rx="2" ry="2.8"/><ellipse cx="19.3" cy="7.8" rx="2" ry="2.7" transform="rotate(18 19.3 7.8)"/></svg>',sleep:'<svg viewBox="0 0 24 24"><path d="M5 5h12l-8.4 10H17v4H5v-4l8.4-10H5z"/></svg>',idle:'<svg viewBox="0 0 24 24"><path d="M12 2.6 21.4 12 12 21.4 2.6 12z" opacity=".55"/><path d="M12 7.4 16.6 12 12 16.6 7.4 12z"/></svg>'},wa=[600,525],Un=Qe("scene"),hi=new Qx({canvas:Un,antialias:!0,powerPreference:"high-performance"});hi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));hi.shadowMap.enabled=!0;hi.shadowMap.type=Rh;hi.toneMapping=Ph;hi.toneMappingExposure=1.02;const dn=new Sf;dn.background=new Ge(727074);const Pt=new ln(46,1,.1,950);Pt.position.set(68,36,50);Pt.lookAt(0,4,-6);const Se=q_(),he={mode:"title",paused:!1,guideOpen:!1,shiftNum:1,bank:xu,layout:Mr.slice(),stats:$l(Mr),linked:new Set,selectedBlock:null,rigSerial:47},Gt={yaw:.68,pitch:.34,dist:14.2,idle:0,dragging:!1},T={mesh:null,layoutKey:"",root:null,pos:new D,heading:Math.PI,speed:0,steer:0,steerVis:0,fuel:0,battery:0,hull:0,temp:46,darts:0,dartTimer:0,onRoad:!0,lights:!1,lightsLevel:0,lightsManual:null,overheated:!1,overheatWarned:!1,wheelSpin:0,tilt:0,bob:0,turretYaw:0,turretPitch:0,turretKick:0,targetDino:null,lastDamageAt:-99},F={elapsed:0,timeLeft:zs,integrity:100,storm:0,gridPowered:!0,incidents:[],nextId:1,nextSpawnAt:3.2,rng:Math.random,resolved:0,rewards:0,escaped:0,serviceVisits:0,holdKey:null,holdProgress:0,holdCandidate:null,pendingDarts:[],tracers:[],camYaw:0,camPitch:.33,camDist:17,camPos:new D,snapCam:!0,camShake:0,camFocus:{x:0,z:0},warnedFuel:!1,warnedBattery:!1,warnedIntegrity:!1,warnedHull:!1,warnedTemp:!1,scheduled:{power:!1,dino:!1,med:!1},result:null,endReason:null,shownHull:1},Ei=Object.create(null),Nt={joyId:null,joyX:0,joyY:0,brake:!1,act:!1},$e={loading:Qe("loading"),landing:Qe("landing"),garage:Qe("garage"),hud:Qe("hud"),guide:Qe("guide"),pause:Qe("pause"),result:Qe("result"),toasts:Qe("toasts"),shotFeedback:Qe("shotFeedback"),actionPrompt:Qe("actionPrompt"),promptRing:Qe("promptRing"),promptTitle:Qe("promptTitle"),promptSub:Qe("promptSub"),stormTint:Qe("storm-tint"),flash:Qe("flash"),damage:Qe("damage")};let It=null,Is=null,ci=null,xn=null,Et=[],yl=null,Fn=0;async function $_(){try{await Promise.all([document.fonts.load('600 40px "Barlow Condensed"'),document.fonts.load('700 40px "Barlow Condensed"'),document.fonts.load('800 40px "Barlow Condensed"'),document.fonts.load('600 20px "JetBrains Mono"'),document.fonts.load('600 14px "Inter"')])}catch{}requestAnimationFrame(()=>requestAnimationFrame(()=>{try{Z_()}catch(i){console.error(i);const e=$e.loading.querySelector(".loading-box"),t=e.querySelector(".loading-sub");t&&(t.textContent="BOOT FAILURE");const n=e.querySelector(".loading-bar");n&&(n.style.display="none");const s=document.createElement("div");s.className="loading-error",s.textContent=String(i&&i.stack?i.stack:i),e.appendChild(s)}}))}function Z_(){It=Y_(dn),It.onThunder(()=>{Se.thunder(),he.mode==="shift"&&!he.paused&&(F.camShake=Math.max(F.camShake,.4))}),Is=new Pe,dn.add(Is),K_(),ci=Ds("service","#9bd46a",.8),ci.group.position.set(cn.service.x,.05,cn.service.z),ci.group.visible=!1,dv(),Q_(),qi(),Au(),gv(),pv(),Sh(),window.addEventListener("resize",Sh),yl=new gp,Er(),requestAnimationFrame(ku),setTimeout(()=>{$e.loading.classList.add("done"),setTimeout(()=>{$e.loading&&$e.loading.parentNode&&$e.loading.parentNode.removeChild($e.loading)},650)},220)}function Ds(i,e="#ffb02e",t=1){const n=new Pe,s=new Ge(e),r=a_(i,e);r.position.y=5.5,r.scale.setScalar(2.95*t),n.add(r);const a=new St({color:s,transparent:!0,opacity:.2,depthWrite:!1,blending:hr,side:Wt,toneMapped:!1}),o=new mt(new ue(.42*t,.95*t,15,12,1,!0),a);o.position.y=7.5,n.add(o);const h=new St({color:s,transparent:!0,opacity:.82,depthWrite:!1,side:Wt,toneMapped:!1}),l=new mt(new wi(2*t,2.45*t,40),h);l.rotation.x=-Math.PI/2,l.position.y=.12,n.add(l);const c=new mt(new wi(.5*t,.74*t,24),h);return c.rotation.x=-Math.PI/2,c.position.y=.13,n.add(c),n.visible=!1,Is.add(n),{group:n,sprite:r,beam:o,ring:l,inner:c,beamMat:a,ringMat:h,phase:Math.random()*6.28,baseH:r.position.y,scale:t,kind:i,color:e}}function aa(i,e,t=1,n=0){const s=e*t+i.phase;i.sprite.position.y=i.baseH+Math.sin(s*2.1)*.26;const r=i.scale*(1+Math.sin(s*3.3)*.05+n*.06);i.sprite.scale.setScalar(2.95*r);const a=1+Math.sin(s*2.7)*.07+n*.08;i.ring.scale.setScalar(a),i.inner.scale.setScalar(1+Math.sin(s*3.9+1.2)*.16),i.ringMat.opacity=.62+.26*Math.sin(s*2.9),i.beamMat.opacity=.15+.07*Math.sin(s*1.9+.6)}function bu(i){i&&(Is.remove(i.group),i.beam.geometry.dispose(),i.beamMat.dispose(),i.ring.geometry.dispose(),i.inner.geometry.dispose(),i.ringMat.dispose(),i.sprite.material.map&&i.sprite.material.map.dispose(),i.sprite.material.dispose())}function Da(i){Is&&(Is.visible=i,i||(Et.forEach(e=>{e.beacon.group.visible=!1,e.sleepBeacon.group.visible=!1}),ci&&(ci.group.visible=!1)))}function K_(){Et=i_.map((i,e)=>({def:i,group:null,x:0,z:0,heading:0,state:"contained",tx:0,tz:0,wait:0,dartsLeft:i.darts,lying:!1,phase:0,seed:e*1.73+.4,attackCD:0,fleeT:0,biteAnim:0,moveAnim:0,moveLerp:0,returnFrom:{x:0,z:0},returnTo:{x:0,z:0},returnT:0,returnDur:2.4,beacon:Ds("dino","#ff4b3e",.9),sleepBeacon:Ds("sleep","#48d7ff",.85),alive:!1})),Et.forEach(i=>{const e=d_(i.def);e.visible=!1,dn.add(e),i.group=e})}function Yi(i){return Cn.find(e=>e.id===i.def.paddock)}function Sl(i){const e=Yi(i),t=Math.random()*Math.PI*2,n=Math.sqrt(Math.random())*e.r*.66;i.tx=e.x+Math.cos(t)*n,i.tz=e.z+Math.sin(t)*n}function wl(i){for(let e=0;e<24;e++){const t=Math.random()*Math.PI*2,n=Math.sqrt(Math.random())*.8,s=Math.cos(t)*ht.rx*.9*n,r=ht.cz+Math.sin(t)*ht.rz*.9*n;let a=!1;for(const o of Cn)Math.hypot(s-o.x,r-o.z)<o.r+3.5&&(a=!0);if(Math.hypot(s-47,r+35)<13&&(a=!0),Math.abs(s+51)<11&&Math.abs(r+39)<9&&(a=!0),!a){i.tx=s,i.tz=r;return}}i.tx=0,i.tz=18}function J_(i,e){const t=Yi(i),n=(e*2.1+.6)%(Math.PI*2),s=t.r*(.28+e%3*.14);i.x=t.x+Math.cos(n)*s,i.z=t.z+Math.sin(n)*s,i.state="contained",i.dartsLeft=i.def.darts,i.lying=!1,i.lyingAmt=0,i.fleeT=0,i.attackCD=0,i.biteAnim=0,i.moveAnim=0,i.moveLerp=0,i.phase=Math.random()*6,i.wait=1+Math.random()*4,i.returnT=0,Sl(i),i.group.visible=!0,i.group.position.set(i.x,0,i.z),i.group.rotation.set(0,0,0),i.group.userData.parts&&i.group.userData.parts.rig&&(i.group.userData.parts.rig.rotation.z=0),i.beacon.group.visible=!1,i.sleepBeacon.group.visible=!1}function Tu(i){i&&(i.root.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.dispose()}),[...i.lensMats||[],...i.strobeMats||[]].forEach(e=>e.dispose()))}function Au(){const i=he.layout.join("");T.mesh&&T.layoutKey===i||(T.mesh&&(dn.remove(T.mesh.root),Tu(T.mesh),T.mesh=null),T.mesh=vu(he.layout),T.layoutKey=i,T.root=T.mesh.root,T.root.visible=!1,dn.add(T.root))}function Ua(){if(!It)return;const i=It.workshop;xn&&(i.group.remove(xn.root),Tu(xn)),xn=vu(he.layout),xn.spot.intensity=0,xn.root.position.set(0,0,0),i.group.add(xn.root),xn.lensMats.forEach(e=>{e.emissiveIntensity=1.5}),xn.strobeMats.forEach(e=>{e.emissiveIntensity=2.4})}const Us={cells:[],palette:[]};function j_(i){const e=new Set,t=i.indexOf("S");if(t<0)return e;e.add(t);const n=[t];for(;n.length;){const s=n.shift(),r=Math.floor(s/An),a=s%An;[[r-1,a],[r+1,a],[r,a-1],[r,a+1]].forEach(([o,h])=>{if(o<0||o>=La||h<0||h>=An)return;const l=o*An+h;!e.has(l)&&i[l]&&i[l]!=="."&&(e.add(l),n.push(l))})}return e}function qi(){he.stats=$l(he.layout),he.linked=j_(he.layout)}function Q_(){const i=Qe("buildGrid");for(let t=0;t<An*La;t++){const n=document.createElement("button");n.type="button",n.className="cell empty",n.dataset.i=String(t),i.appendChild(n)}i.addEventListener("click",t=>{const n=t.target.closest(".cell");n&&tv(Number(n.dataset.i))}),i.addEventListener("contextmenu",t=>{t.preventDefault();const n=t.target.closest(".cell");n&&nv(Number(n.dataset.i))});const e=Qe("palette");e_.forEach(t=>{const n=Ls[t],s=Eu[t],r=document.createElement("button");r.type="button",r.className="palette-item",r.dataset.block=t,r.title=`${n.name} — ${n.desc}`,r.style.setProperty("--bc",s.bg),r.style.setProperty("--tc",s.fg),r.innerHTML=`<span class="p-swatch">${t}</span><span class="p-info"><span class="p-name"><em>${n.name}</em><b>${on(n.cost)}</b></span><span class="p-desc">${n.desc}</span></span><span class="p-count" hidden></span>`,r.addEventListener("click",()=>ev(t)),e.appendChild(r)}),Us.cells=Array.from(i.children),Us.palette=Array.from(e.children)}function ev(i){Se.unlock(),he.selectedBlock=he.selectedBlock===i?null:i,Se.click(),wr()}function tv(i){Se.unlock();const e=he.layout[i],t=he.selectedBlock,n=e&&e!==".";if(!t){n&&(he.layout[i]=".",Se.place(),pa(i));return}if(e===t){he.layout[i]=".",Se.place(),pa(i);return}const s=Ls[t].cost,r=n?Ls[e].cost:0,a=he.bank-(he.stats.cost-r+s);if(a<0){Se.deny(),Kt(`INSUFFICIENT FUNDS — SHORT ${on(-a)}`,"warn");return}he.layout[i]=t,Se.place(),pa(i)}function nv(i){const e=he.layout[i];e&&e!=="."&&(Se.unlock(),he.layout[i]=".",Se.place(),pa(i))}function pa(i){if(qi(),wr(),Ua(),i!==void 0&&Us.cells[i]){const e=Us.cells[i];e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")}}function iv(){Se.unlock(),Se.click(),he.layout.fill("."),he.selectedBlock=null,qi(),wr(),Ua()}function sv(){Se.unlock();const i=$l(Mr).cost;if(he.bank<i){Se.deny(),Kt("NOT ENOUGH FUNDS FOR THE STANDARD RIG","warn");return}he.layout=Mr.slice(),he.selectedBlock=null,Se.deploy(),qi(),wr(),Ua()}function wr(){const i=he.stats,e=he.bank-i.cost,t=Qe("funds");t.textContent=on(e),Qe("fundsBox").classList.toggle("neg",e<0),Qe("specCost").textContent=`${on(i.cost)} build`,Qe("frameCount").textContent=String(he.layout.filter(l=>l&&l!==".").length),Qe("moduleHint").textContent=he.selectedBlock?`${n_[he.selectedBlock]} selected · click bay`:"select & place";const n=he.layout.includes("S");Us.cells.forEach((l,c)=>{const d=he.layout[c];if(!!(d&&d!==".")){const u=Eu[d];l.className="cell filled"+(n&&!he.linked.has(c)?" unlinked":""),l.style.setProperty("--bc",u.bg),l.style.setProperty("--tc",u.fg),l.innerHTML=`<span class="cell-glyph">${d}</span>`,l.setAttribute("aria-label",`${Ls[d].name} at bay cell ${c+1}`)}else l.className="cell empty",l.style.removeProperty("--bc"),l.style.removeProperty("--tc"),l.innerHTML="",l.setAttribute("aria-label",`Empty bay cell ${c+1}`)}),Us.palette.forEach(l=>{const c=l.dataset.block,d=i.counts[c]||0;l.classList.toggle("selected",he.selectedBlock===c);const m=l.querySelector(".p-count");m.hidden=d===0,m.textContent="×"+d,l.classList.toggle("cant",e-Ls[c].cost<0)});const s=i.wheels>=6?"6×6":i.wheels>=4?"4×4":"4×2",r=[["TOP SPEED",`${i.speedKmh}<small>KM/H</small>`,""],["ACCEL",`${i.accel.toFixed(1)}<small>M/S²</small>`,""],["MASS",`${Math.round(i.weight)}<small>KG</small>`,i.weight>355?"warn":""],["HULL",`${i.maxHp}`,""],["FUEL",`${Math.round(i.fuelCap)}<small>L</small>`,""],["BATTERY",`${Math.round(i.batteryCap)}<small>KWH</small>`,""],["DARTS",`${i.dartCap}`,i.turrets?"good":""],["COOLING",`${i.coolers?"×"+i.coolers:"—"}`,i.coolers?"good":"warn"]];Qe("specGrid").innerHTML=r.map(([l,c,d])=>`<div class="spec-tile ${d}"><span>${l}</span><b>${c}</b></div>`).join(""),Qe("checkList").innerHTML=i.checks.map(l=>`<div class="check ${l.ok?"ok":""}"><i>${l.ok?"✓":"✕"}</i><div>${l.label}${l.ok?"":`<small>${l.hint}</small>`}</div></div>`).join(""),Qe("rigCode").textContent=`RW-${Yn(he.rigSerial)}`,Qe("rigSummary").textContent=`${s} EXPEDITION CHASSIS · ${i.power} ENGINE${i.power===1?"":"S"} · ${i.wheels} WHEELS`;const a=i.checks.find(l=>!l.ok),o=i.valid&&e>=0;Qe("btnDeploy").disabled=!o;const h=Qe("deployNote");h.classList.toggle("ok",o),h.classList.toggle("bad",!o),h.textContent=o?"READY FOR DEPLOYMENT":e<0?`OVER BUDGET BY ${on(-e)}`:a.hint.toUpperCase()}function Na(){$e.guide.classList.add("hidden"),$e.pause.classList.add("hidden"),$e.result.classList.add("hidden"),he.guideOpen=!1}function Er(){he.mode="title",he.paused=!1,Na(),Fa("title"),It&&(It.resetPaddocks(),It.setAllPowered(!0)),$e.landing.classList.remove("hidden"),$e.garage.classList.add("hidden"),$e.hud.classList.add("hidden"),document.body.dataset.mode="title",T.mesh&&(T.mesh.root.visible=!1),Et.forEach(i=>{i.group.visible=!1}),Da(!1),oi(0,0,0),Se.setEngine(!1,0,0,0),Se.setRain(0)}function El(){he.mode="garage",he.paused=!1,Na(),Fa("garage"),$e.landing.classList.add("hidden"),$e.garage.classList.remove("hidden"),$e.hud.classList.add("hidden"),document.body.dataset.mode="garage",T.mesh&&(T.mesh.root.visible=!1),Et.forEach(i=>{i.group.visible=!1}),Da(!1),Gt.idle=0,qi(),wr(),Ua(),oi(0,0,0),Se.setEngine(!1,0,0,0),Se.setRain(0)}function Sh(){const i=window.innerWidth,e=window.innerHeight;hi.setPixelRatio(Math.min(window.devicePixelRatio||1,i<800?1.75:2)),hi.setSize(i,e,!1),Pt.aspect=i/e,Pt.updateProjectionMatrix()}const er=1.75,rv=[{x:-48,z:38.9,hw:7.85,hd:4.55},{x:43,z:42.5,hw:10.1,hd:3.3},{x:-51,z:-39,hw:7.9,hd:3.9}],av=[{x:43,z:33.7,r:2.55},{x:-45.3,z:-30.4,r:1.7},{x:47,z:-35,r:10.35},{x:-36.6,z:33.2,r:1.5},{x:33.2,z:33,r:1.5},{x:53,z:32.6,r:1.5}],xs={x:cn.service.x,z:31.3},Ru=new D,ov=new D;let wh=-9;function bl(){qi();const i=he.stats,e=he.bank-i.cost;if(!i.valid||e<0){Se.deny(),Kt("RIG IS NOT READY — CHECK THE BUILD LIST","warn");return}Se.unlock(),Au(),he.mode="shift",he.paused=!1,Na(),$e.landing.classList.add("hidden"),$e.garage.classList.add("hidden"),$e.hud.classList.remove("hidden"),document.body.dataset.mode="shift",Fa("shift"),Bu(),F.incidents.forEach(t=>{t.beacon&&bu(t.beacon)}),F.pendingDarts.length=0,F.tracers.forEach(t=>{dn.remove(t.line),t.line.geometry.dispose(),t.line.material.dispose()}),F.tracers.length=0,F.elapsed=0,F.timeLeft=zs,F.integrity=100,F.storm=.14,F.gridPowered=!0,F.incidents=[],F.nextId=1,F.nextSpawnAt=3.2,F.rng=Bs(9173+he.shiftNum*131),F.resolved=0,F.rewards=0,F.escaped=0,F.serviceVisits=0,F.holdKey=null,F.holdProgress=0,F.holdCandidate=null,F.camYaw=0,F.camPitch=.33,F.camDist=17,F.snapCam=!0,F.camShake=0,F.damageFlash=0,F.warnedFuel=F.warnedBattery=F.warnedIntegrity=F.warnedHull=F.warnedTemp=!1,F.scheduled.power=!1,F.scheduled.dino=!1,F.scheduled.med=!1,F.result=null,F.endReason=null,F.recovered=0,F.holdLock=!1,F.lastLookAt=-99,F.storm=Du(0),Nt.joyX=0,Nt.joyY=0,Nt.brake=!1,Nt.act=!1;for(const t in Ei)Ei[t]=!1;Oa(),T.stats=i,T.pos.set(cn.spawn.x,0,cn.spawn.z),T.heading=cn.spawn.heading,T.speed=0,T.steer=0,T.steerVis=0,T.fuel=i.fuelCap,T.battery=i.batteryCap,T.hull=i.maxHp,T.temp=46,T.darts=i.dartCap,T.dartTimer=0,T.onRoad=!0,T.lightsManual=null,T.lights=!1,T.lightsLevel=0,T.overheated=!1,T.overheatWarned=!1,T.turretYaw=0,T.turretPitch=0,T.turretKick=0,T.targetDino=null,T.lastDamageAt=-99,T.wheelSpin=0,T.tilt=0,T.bob=0,T.mesh&&(T.mesh.root.visible=!0,T.mesh.root.position.copy(T.pos),T.mesh.root.rotation.set(0,T.heading,0)),It.resetPaddocks(),It.setAllPowered(!0),Et.forEach((t,n)=>J_(t,n)),Da(!0),ci.group.visible=!0,$e.actionPrompt.classList.add("hidden"),F.camPos.set(T.pos.x,8,T.pos.z+14),Jl(0,!0),oi(F.storm*.6,0,0),Se.deploy(),Kt(`<b>SHIFT ${Yn(he.shiftNum)}</b> — STORM FRONT INBOUND. PATROL THE ISLAND.`,"info"),hn(`SHIFT ${Yn(he.shiftNum)}`,"DRIVE · WASD / JOYSTICK   ·   INTERACT · HOLD E   ·   TRANQ · SPACE","hit"),jl(0,!0)}function Cu(){he.bank=xu,he.shiftNum=1,he.layout=Mr.slice(),he.selectedBlock=null,he.rigSerial=47,qi(),Er()}function $n(i){return s_[i]}function yr(i){return Et.filter(e=>e.def.paddock===i&&e.state==="contained")}function Pu(i,e={}){const t=e.angle??i.breachAngles[Math.floor(F.rng()*i.breachAngles.length)];It.setBreach(i.id,!0,t);const n=i.r+1.5,s=i.x+Math.cos(t)*n,r=i.z+Math.sin(t)*n,a={id:F.nextId++,type:"fence",paddockId:i.id,breachAngle:t,x:s,z:r,seconds:$n("fence").seconds,holdRadius:7.5,name:i.name,escapeAt:F.elapsed+(e.instant?.04:19+F.rng()*10),beacon:Ds("fence",$n("fence").color)};return a.beacon.group.position.set(s,.05,r),a.beacon.group.visible=!0,F.incidents.push(a),a}function Ea(i={}){const e=new Set(F.incidents.filter(r=>r.type==="fence").map(r=>r.paddockId));let t=Cn.filter(r=>!e.has(r.id)&&yr(r.id).length>0);if(t.length||(t=Cn.filter(r=>!e.has(r.id))),!t.length)return null;let n=t[Math.floor(F.rng()*t.length)];if(i.paddockId){const r=t.find(a=>a.id===i.paddockId);r&&(n=r)}const s=Pu(n,i);return Kt(`<b>FENCE BREACH</b> — ${n.name} · PATCH IT BEFORE DINOS SLIP OUT`,"warn"),Se.alarm(),s}function Zl(){if(!F.gridPowered||F.incidents.some(e=>e.type==="power"))return null;F.gridPowered=!1,It.setAllPowered(!1);const i={id:F.nextId++,type:"power",x:cn.powerConsole.x,z:cn.powerConsole.z,seconds:$n("power").seconds,holdRadius:7.2,beacon:Ds("power",$n("power").color,.95)};return i.beacon.group.position.set(i.x,1.15,i.z-.4),i.beacon.group.visible=!0,F.incidents.push(i),Kt("<b>GRID FAILURE</b> — RESTART THE CONSOLE AT THE POWER STATION","bad"),Se.alarm(),i}function Lu(i){const e=new Set(F.incidents.filter(a=>a.type==="med").map(a=>a.spotIdx)),t=xh.map((a,o)=>o).filter(a=>!e.has(a));if(!t.length)return null;const n=i!==void 0&&t.includes(i)?i:t[Math.floor(F.rng()*t.length)],s=xh[n],r={id:F.nextId++,type:"med",spotIdx:n,x:s.x,z:s.z,label:s.label,seconds:$n("med").seconds,holdRadius:6.5,beacon:Ds("med",$n("med").color,.9)};return r.beacon.group.position.set(s.x,.05,s.z),r.beacon.group.visible=!0,F.incidents.push(r),Kt(`<b>GUEST INJURED</b> — EVACUATE AT ${s.label.toUpperCase()}`,"warn"),Se.alarm(),r}function Iu(i,e){if(i.state="loose",i.lying=!1,i.fleeT=0,i.attackCD=1.4,i.wait=0,e){const n=e.r+3.4;i.x=e.x+Math.cos(e.breachAngle)*n,i.z=e.z+Math.sin(e.breachAngle)*n}wl(i),F.escaped++;const t={id:F.nextId++,type:"dino",dinoId:i.def.id,x:i.x,z:i.z,seconds:0,beacon:null,holdRadius:0,name:i.def.name};return F.incidents.push(t),i.incidentId=t.id,i.beacon.group.visible=!0,Kt(`<b>CONTAINMENT LOST</b> — ${i.def.name.toUpperCase()} IS LOOSE (${Yi(i).name})`,"bad"),Se.alarm(),t}function Tl(i){if(F.incidents.filter(t=>t.type!=="dino").length>=4)return null;if(i==="dino"){if(Et.filter(l=>l.state==="loose"||l.state==="tranq"||l.state==="returning").length>=2)return null;const n=new Set(F.incidents.filter(l=>l.type==="fence").map(l=>l.paddockId)),s=Cn.filter(l=>!n.has(l.id)&&yr(l.id).length>0);if(!s.length)return Ea();const r=s[Math.floor(F.rng()*s.length)],a=Pu(r,{instant:!0}),o=yr(r.id),h=o[Math.floor(F.rng()*o.length)];return Kt(`<b>FENCE BREACH</b> — ${r.name}`,"warn"),Iu(h,{x:r.x,z:r.z,r:r.r,breachAngle:a.breachAngle}),a.escapeAt=void 0,a}return i==="fence"?Ea():i==="power"?Zl():i==="med"?Lu():null}function lv(){const i=F.elapsed/zs,e=F.incidents,t=e.some(l=>l.type==="power"),n=e.some(l=>l.type==="med"),s=e.filter(l=>l.type!=="dino").length,r=[];if(Cn.some(l=>!e.some(c=>c.type==="fence"&&c.paddockId===l.id)&&yr(l.id).length>0)&&r.push(["fence",.42]),F.gridPowered&&!t&&r.push(["power",.15+i*.05]),n||r.push(["med",.2]),i>.1&&s<3&&r.push(["dino",.12+i*.13]),r.length||(F.gridPowered&&r.push(["power",1]),n||r.push(["med",1])),!r.length)return null;const o=r.reduce((l,c)=>l+c[1],0);let h=F.rng()*o;for(const[l,c]of r)if(h-=c,h<=0)return l;return r[r.length-1][0]}function cv(){const i=F.elapsed;if(F.nextId===1&&i>=3.2){Ea(),F.nextSpawnAt=i+14+F.rng()*4;return}if(!F.scheduled.power&&i>=25&&(F.scheduled.power=!0,Zl()),!F.scheduled.dino&&i>=68&&(F.scheduled.dino=!0,Et.some(e=>e.state!=="contained")||Tl("dino")),i>=F.nextSpawnAt){const e=lv(),t=e?Tl(e):null,n=dt(i/zs,0,1);F.nextSpawnAt=i+(t?En(20,12.5,n)+F.rng()*4:2.5)}for(const e of[...F.incidents])if(!(e.type!=="fence"||e.escapeAt===void 0)&&i>=e.escapeAt){e.escapeAt=void 0;const t=yr(e.paddockId);if(t.length){const n=Cn.find(r=>r.id===e.paddockId),s=t[Math.floor(F.rng()*t.length)];Iu(s,{x:n.x,z:n.z,r:n.r,breachAngle:e.breachAngle})}}}function hv(i){let e=0;for(const t of F.incidents)if(t.type==="fence")e+=t.escapeAt===void 0?.7:.58;else if(t.type==="power")e+=.72;else if(t.type==="med")e+=.5;else if(t.type==="dino"){const n=Et.find(s=>s.def.id===t.dinoId);n&&(t.x=n.x,t.z=n.z)}for(const t of Et)t.state==="loose"?e+=t.def.threat*1.7:t.state==="tranq"&&(e+=t.def.threat*.35);e*=.86+F.storm*.3,e>0&&(F.integrity=Math.max(0,F.integrity-e*i))}function ma(i){const e=F.incidents.indexOf(i);e>=0&&F.incidents.splice(e,1),i.beacon&&(bu(i.beacon),i.beacon=null)}function cr(i){F.integrity=Math.min(100,F.integrity+i)}function ga(i,e,t){F.resolved++,F.rewards+=i,Se.done(),Kt(`<b>${e}</b> +${on(i)} — ${t}`,"ok"),hn(`${e}  +${on(i)}`,t,"hit")}function uv(i){const e=F.incidents.find(r=>r.type==="dino"&&r.dinoId===i.def.id);e&&ma(e),i.state="returning",i.lying=!1,i.returnFrom={x:i.x,z:i.z};const t=Yi(i),n=Math.random()*Math.PI*2,s=Math.random()*t.r*.4;i.returnTo={x:t.x+Math.cos(n)*s,z:t.z+Math.sin(n)*s},i.returnT=0,i.returnDur=2.3,i.beacon.group.visible=!1,i.sleepBeacon.group.visible=!1,cr(5),ga($n("dino").reward,`${i.def.name.toUpperCase()} RECOVERED`,`Winched home to ${t.name}`)}const me={ready:!1};function dv(){["hudShift","hudPhase","hudClock","hudIntegrity","integrityBar","hudAlert","alertIcon","alertTitle","alertCount","alertSub","alertDist","tSpeed","tSurface","rowFuel","barFuel","valFuel","rowBattery","barBattery","valBattery","rowTemp","barTemp","valTemp","rowHull","barHull","valHull","chipTurret","valDarts","chipWinch","chipMed","chipLights","btnSoundTitle","minimap","resKicker","resTitle","resSub","resGrade","resStats","resPrimary","resSecondary","resTertiary","joystick","joyKnob","touchHand","touchAct","touchTranq","promptRing"].forEach(i=>{me[i]=Qe(i)}),me.integrityBox=me.hudIntegrity.parentElement,me.gradeSpan=me.resGrade.querySelector("span"),me.ringSpan=me.promptRing.querySelector("span"),me.minimap.width=wa[0],me.minimap.height=wa[1],me.minimapCtx=me.minimap.getContext("2d"),me.ready=!0}function Kt(i,e="info"){const t=document.createElement("div");for(t.className=`toast ${e}`,t.innerHTML=`<span class="ti"></span><span>${i}</span>`,$e.toasts.appendChild(t);$e.toasts.children.length>4;)$e.toasts.firstChild.remove();setTimeout(()=>{t.classList.add("out"),setTimeout(()=>t.remove(),320)},4300)}let Eh=0;function hn(i,e,t="hit"){$e.shotFeedback.className=`shot-feedback show ${t}`,$e.shotFeedback.innerHTML=`${i}${e?`<small>${e}</small>`:""}`,clearTimeout(Eh),Eh=setTimeout(()=>$e.shotFeedback.classList.remove("show"),1500)}function oi(i,e,t){$e.stormTint.style.opacity=dt(i,0,1).toFixed(3),$e.flash.style.opacity=dt(e,0,.6).toFixed(3),$e.damage.style.opacity=dt(t,0,.85).toFixed(3)}function Du(i){const e=dt(i/zs,0,1);return dt(.14+.78*Math.pow(e,.82)+.055*Math.sin(i*.19+.6),0,1)}function Fa(i){Pt.clearViewOffset(),Pt.fov=i==="garage"?32:i==="shift"?54:i==="result"?48:46,Pt.updateProjectionMatrix()}function Oa(){Nt.joyX=0,Nt.joyY=0,me.joyKnob&&(me.joyKnob.style.transform="translate(0px, 0px)")}function Uu(){me.btnSoundTitle&&me.btnSoundTitle.classList.toggle("muted",!Se.isEnabled())}function Nu(){Se.unlock();const i=!Se.isEnabled();Se.setEnabled(i),Uu(),i&&Se.select()}function bh(){he.guideOpen=!0,$e.guide.classList.remove("hidden"),Se.click()}function ba(){he.guideOpen=!1,$e.guide.classList.add("hidden"),Se.click()}function Ta(i){if(he.mode!=="shift")return;const e=i===void 0?!he.paused:!!i;e!==he.paused&&(he.paused=e,$e.pause.classList.toggle("hidden",!e),e?(Al(),Kl(),Nt.brake=!1,Nt.act=!1,Oa(),Se.setEngine(!1,0,0,0),Se.setRain(0),Se.click()):(Al(),Se.unlock(),Se.click()))}function Al(){he.guideOpen=!1,$e.guide.classList.add("hidden")}function fv(){Na(),he.paused=!1,Er(),Kt("<b>SHIFT ABANDONED</b> — NO PAYOUT ISSUED","warn")}function pv(){Qe("btnStart").addEventListener("click",()=>{Se.unlock(),Se.deploy(),El()}),Qe("btnGuide").addEventListener("click",()=>{Se.unlock(),bh()}),document.querySelectorAll('[data-close="guide"]').forEach(i=>i.addEventListener("click",ba)),$e.guide.addEventListener("click",i=>{i.target===$e.guide&&ba()}),Qe("btnBackTitle").addEventListener("click",()=>{Se.unlock(),Se.click(),Er()}),Qe("btnClear").addEventListener("click",iv),Qe("btnPreset").addEventListener("click",sv),Qe("btnDeploy").addEventListener("click",bl),Qe("btnPause").addEventListener("click",()=>{Se.unlock(),Ta(!0)}),Qe("btnResume").addEventListener("click",()=>Ta(!1)),Qe("btnPauseGuide").addEventListener("click",()=>{Se.unlock(),bh()}),Qe("btnAbandon").addEventListener("click",fv),me.btnSoundTitle.addEventListener("click",Nu),Uu(),me.resPrimary.addEventListener("click",()=>{Se.unlock(),Se.select(),bl()}),me.resSecondary.addEventListener("click",()=>{Se.unlock(),Se.click(),El()}),me.resTertiary.addEventListener("click",()=>{Se.unlock(),Se.click(),Cu()}),window.matchMedia&&window.matchMedia("(pointer: coarse)").matches&&document.body.classList.add("touch"),document.body.classList.contains("touch")&&me.ringSpan&&(me.ringSpan.textContent="ACT")}function Kl(){for(const i in Ei)Ei[i]=!1}function _i(...i){for(const e of i)if(Ei[e])return!0;return!1}function mv(){if(!T.stats||!T.stats.lights){Se.deny(),hn("NO SEARCHLIGHT","Install a searchlight module in the bay","miss");return}T.lightsManual===null?T.lightsManual=!1:T.lightsManual===!1?T.lightsManual=!0:T.lightsManual=null,Se.click();const i=T.lightsManual===null?"AUTO":T.lightsManual?"MANUAL ON":"MANUAL OFF";hn("SEARCHLIGHT",i,"hit")}function gv(){window.addEventListener("keydown",l=>{const c=l.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(c)&&(he.mode==="shift"||he.guideOpen)&&l.preventDefault(),!l.repeat){if(Ei[c]=!0,c==="Escape"||c==="KeyP"){he.mode==="shift"?he.guideOpen?ba():Ta():he.guideOpen&&ba();return}he.mode!=="shift"||he.paused||(c==="Space"?Rl():c==="KeyL"?mv():c==="KeyM"?Nu():c==="KeyE"&&Se.unlock())}}),window.addEventListener("keyup",l=>{Ei[l.code]=!1}),window.addEventListener("blur",Kl),document.addEventListener("visibilitychange",()=>{document.hidden&&he.mode==="shift"&&!he.paused&&Ta(!0)}),window.addEventListener("pointerdown",l=>{l.pointerType==="touch"&&!document.body.classList.contains("touch")&&(document.body.classList.add("touch"),me.ringSpan&&(me.ringSpan.textContent="ACT")),Se.unlock()},!0);let i=null;Un.addEventListener("pointerdown",l=>{if(!(l.pointerType==="mouse"&&l.button!==0)){if(he.mode==="garage"){Gt.dragging=!0,Gt.idle=0,i={id:l.pointerId,x:l.clientX,y:l.clientY},Un.classList.add("dragging");try{Un.setPointerCapture(l.pointerId)}catch{}}else if(he.mode==="shift"&&!he.paused){i={id:l.pointerId,x:l.clientX,y:l.clientY},Un.classList.add("dragging");try{Un.setPointerCapture(l.pointerId)}catch{}}}}),Un.addEventListener("pointermove",l=>{if(!i||l.pointerId!==i.id)return;const c=l.clientX-i.x,d=l.clientY-i.y;i.x=l.clientX,i.y=l.clientY,he.mode==="garage"?(Gt.yaw-=c*.006,Gt.pitch=dt(Gt.pitch+d*.004,.06,1.15),Gt.idle=0):he.mode==="shift"&&(F.camYaw-=c*.0052,F.camPitch=dt(F.camPitch+d*.004,.06,1.15),F.lastLookAt=Fn)});const e=l=>{!i||l.pointerId!==i.id||(i=null,Un.classList.remove("dragging"),Gt.dragging=!1,Gt.idle=0)};Un.addEventListener("pointerup",e),Un.addEventListener("pointercancel",e),Un.addEventListener("wheel",l=>{l.preventDefault();const c=l.deltaY>0?1:-1;he.mode==="garage"?(Gt.dist=dt(Gt.dist+c*.9,9,27),Gt.idle=0):he.mode==="shift"&&!he.paused&&(F.camDist=dt(F.camDist+c*1.2,9,28))},{passive:!1});const t=me.joystick,n=me.joyKnob;let s=null;const r=l=>{const c=t.getBoundingClientRect(),d=c.left+c.width/2,m=c.top+c.height/2;let u=l.clientX-d,g=l.clientY-m;const x=c.width*.3,f=Math.hypot(u,g);f>x&&(u=u/f*x,g=g/f*x),Nt.joyX=u/x,Nt.joyY=g/x,n.style.transform=`translate(${u.toFixed(1)}px, ${g.toFixed(1)}px)`};t.addEventListener("pointerdown",l=>{l.preventDefault(),s=l.pointerId;try{t.setPointerCapture(s)}catch{}r(l)}),t.addEventListener("pointermove",l=>{l.pointerId===s&&r(l)});const a=l=>{l.pointerId===s&&(s=null,Oa())};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("lostpointercapture",a);const o=(l,c,d)=>{let m=null;l.addEventListener("pointerdown",g=>{g.preventDefault(),m=g.pointerId;try{l.setPointerCapture(m)}catch{}l.classList.add("pressed"),c()});const u=g=>{g.pointerId===m&&(m=null,l.classList.remove("pressed"),d())};l.addEventListener("pointerup",u),l.addEventListener("pointercancel",u),l.addEventListener("lostpointercapture",u)};o(me.touchAct,()=>{Nt.act=!0},()=>{Nt.act=!1}),o(me.touchHand,()=>{Nt.brake=!0},()=>{Nt.brake=!1}),me.touchTranq.addEventListener("pointerdown",l=>{l.preventDefault(),me.touchTranq.classList.add("pressed"),Rl()});const h=()=>me.touchTranq.classList.remove("pressed");me.touchTranq.addEventListener("pointerup",h),me.touchTranq.addEventListener("pointercancel",h),me.touchTranq.addEventListener("pointerleave",h),["touchHand","touchAct","touchTranq","joystick"].forEach(l=>{me[l].addEventListener("contextmenu",c=>c.preventDefault())})}function xv(i=52){let e=null,t=i;for(const n of Et){if(n.state!=="loose")continue;const s=Tn(T.pos.x,T.pos.z,n.x,n.z);s<t&&(t=s,e=n)}return e}function _v(i){if(T.targetDino=xv(52),!T.mesh||!T.mesh.turretHead)return;let e=0,t=0;const n=T.targetDino;if(n){const s=n.x-T.pos.x,r=n.z-T.pos.z,a=Math.atan2(s,r);e=dt(vi(a,T.heading),-2.5,2.5);const o=Math.max(3,Math.hypot(s,r)),h=n.def.height*.52;t=dt(-Math.atan2(h-2.05,o),-.6,.25)}T.turretYaw+=vi(e,T.turretYaw)*Math.min(1,i*7),T.turretPitch+=(t-T.turretPitch)*Math.min(1,i*7),T.mesh.turretHead.rotation.y=T.turretYaw,T.mesh.turretHead.rotation.x=T.turretPitch,T.darts<T.stats.dartCap?(T.dartTimer+=i,T.dartTimer>=4&&(T.dartTimer-=4,T.darts=Math.min(T.stats.dartCap,T.darts+1),T.battery>.4&&(T.battery-=.4))):T.dartTimer=0}function Rl(){if(he.mode!=="shift"||he.paused||!T.mesh||!T.stats)return;if(T.stats.turrets<1){Se.deny(),hn("NO TURRET","Install a tranq turret in the bay","miss");return}if(T.darts<=0){Se.deny(),hn("TURRET EMPTY","Darts recharge every 4 seconds","miss");return}if(T.battery<1.2){Se.deny(),hn("BATTERY LOW","Cannot charge the turret","miss");return}const i=T.targetDino;if(!i||i.state!=="loose"){Se.deny(),hn("NO TARGET","Turret locks onto loose dinosaurs in range","miss");return}T.darts--,T.battery-=1.2,T.turretKick=1,Se.shot();const e=T.pos.x+Math.sin(T.heading)*.9,t=2.05,n=T.pos.z+Math.cos(T.heading)*.9,s=i.def.height*.52,r=new Ut().setFromPoints([new D(e,t,n),new D(i.x,s,i.z)]),a=new Hi({color:8385252,transparent:!0,opacity:.95}),o=new Rs(r,a);o.frustumCulled=!1,dn.add(o),F.pendingDarts.push({line:o,sx:e,sy:t,sz:n,tx:i.x,ty:s,tz:i.z,t:0,dur:Math.max(.14,Math.hypot(i.x-e,i.z-n)/78),dinoId:i.def.id})}function Fu(i){if(!(!i||i.state!=="loose"))if(i.dartsLeft=Math.max(0,i.dartsLeft-1),i.biteAnim=1,i.roarAnim=1,i.fleeT=1.4,i.dartsLeft<=0){i.state="tranq",i.lying=!0,i.moveLerp=0,i.attackCD=0,i.beacon.group.visible=!1,i.sleepBeacon.group.position.set(i.x,.05,i.z),i.sleepBeacon.group.visible=!0;const e=F.incidents.find(t=>t.type==="dino"&&t.dinoId===i.def.id);e&&(e.x=i.x,e.z=i.z,e.beacon&&(e.beacon.group.visible=!1)),Se.tranq(),hn(`${i.def.name.toUpperCase()} TRANQUILIZED`,"Hold E beside it to winch it home","kill"),cr(2)}else{Se.hit();const e=i.dartsLeft;hn(`${i.def.name.toUpperCase()} HIT`,`${e} more dart${e===1?"":"s"} to sedate`,"hit")}}const oa=new D;function vv(i){const e=F.pendingDarts;for(let t=e.length-1;t>=0;t--){const n=e[t];n.t+=i/n.dur;const s=Et.find(p=>p.def.id===n.dinoId);s&&s.state==="loose"&&(n.tx=s.x,n.tz=s.z,n.ty=s.def.height*.52);const r=Math.min(1,n.t),a=T.pos.x+Math.sin(T.heading)*.9,o=2.05,h=T.pos.z+Math.cos(T.heading)*.9,l=En(a,n.tx,r),c=En(o,n.ty,r)+Math.sin(r*Math.PI)*.55,d=En(h,n.tz,r),m=Math.max(0,r-.2),u=En(a,n.tx,m),g=En(o,n.ty,m)+Math.sin(m*Math.PI)*.55,x=En(h,n.tz,m),f=n.line.geometry.attributes.position;f.setXYZ(0,u,g,x),f.setXYZ(1,l,c,d),f.needsUpdate=!0,n.t>=1&&(e.splice(t,1),F.tracers.push({line:n.line,life:.2,max:.2}),Fu(s))}for(let t=F.tracers.length-1;t>=0;t--){const n=F.tracers[t];n.life-=i,n.life<=0?(dn.remove(n.line),n.line.geometry.dispose(),n.line.material.dispose(),F.tracers.splice(t,1)):n.line.material.opacity=n.life/n.max*.9}}function Ou(){const i=T.pos.x,e=T.pos.z;let t=null;const n=r=>{r.dist>r.range||(!t||r.dist<t.dist)&&(t=r)},s=T.stats||he.stats;for(const r of Et)r.state==="tranq"&&n({key:"winch-"+r.def.id,kind:"winch",inc:null,dino:r,dist:Tn(i,e,r.x,r.z),range:6.6,seconds:1.8,title:`WINCH ${r.def.name.toUpperCase()} HOME`,sub:`Hold E — haul back to ${Yi(r).name}`,blocked:s.winch<1,blockedTitle:"WINCH REQUIRED",blockedSub:"Install a winch module in the Vehicle Bay"});for(const r of F.incidents)r.type==="fence"?n({key:"inc-"+r.id,kind:"fence",inc:r,dist:Tn(i,e,r.x,r.z),range:r.holdRadius,seconds:r.seconds,title:"PATCH FENCE BREACH",sub:`${r.name} — hold E before a dino slips out`}):r.type==="power"?n({key:"inc-"+r.id,kind:"power",inc:r,dist:Tn(i,e,r.x,r.z),range:r.holdRadius,seconds:r.seconds,title:"RESTART POWER GRID",sub:"Power Station console — hold E"}):r.type==="med"&&n({key:"inc-"+r.id,kind:"med",inc:r,dist:Tn(i,e,r.x,r.z),range:r.holdRadius,seconds:r.seconds,title:"STABILIZE INJURED GUEST",sub:`${r.label} — evacuate with the med bay`,blocked:s.medical<1,blockedTitle:"MED BAY REQUIRED",blockedSub:"Install a medical bay to treat guests"});return n({key:"service",kind:"service",inc:null,dist:Tn(i,e,xs.x,xs.z),range:5.4,seconds:1.6,title:"SERVICE & REFUEL RIG",sub:"Refill fuel & battery · repair hull"}),t}function Mv(i){const e=T.stats||he.stats;if(i.kind==="fence"){const t=i.inc;ma(t),It.setBreach(t.paddockId,!1),cr(6),ga($n("fence").reward,"BREACH PATCHED",`${t.name} is secure again`)}else i.kind==="power"?(ma(i.inc),F.gridPowered=!0,It.setAllPowered(!0),cr(4),ga($n("power").reward,"GRID RESTORED","Electrified fences are back online")):i.kind==="med"?(ma(i.inc),cr(3),ga($n("med").reward,"GUEST STABILIZED",`${i.inc.label} evacuation complete`)):i.kind==="winch"?uv(i.dino):i.kind==="service"&&(T.fuel=e.fuelCap,T.battery=e.batteryCap,T.hull=e.maxHp,T.temp=Math.min(T.temp,46),T.overheated=!1,F.serviceVisits=(F.serviceVisits||0)+1,F.warnedFuel=F.warnedBattery=F.warnedHull=F.warnedTemp=!1,Se.done(),Kt("<b>RIG SERVICED</b> — FUEL, BATTERY &amp; HULL RESTORED","ok"),hn("RIG SERVICED","Fuel · Battery · Hull restored","hit"))}function yv(i){const e=Ou();if(F.holdCandidate=e,e?($e.actionPrompt.classList.remove("hidden"),$e.promptTitle.textContent=e.blocked?e.blockedTitle:e.title,$e.promptSub.textContent=e.blocked?e.blockedSub:e.sub,$e.actionPrompt.classList.toggle("ready",!e.blocked),$e.actionPrompt.classList.toggle("blocked",!!e.blocked),$e.promptRing.style.setProperty("--p",(dt(F.holdProgress,0,1)*100).toFixed(1))):($e.actionPrompt.classList.add("hidden"),$e.promptRing.style.setProperty("--p","0")),!(_i("KeyE")||Nt.act)){F.holdKey=null,F.holdProgress=0,F.holdLock=!1;return}F.holdLock||!e||e.blocked||(F.holdKey!==e.key&&(F.holdKey=e.key,F.holdProgress=0),F.holdProgress+=i/e.seconds,$e.promptRing.style.setProperty("--p",(dt(F.holdProgress,0,1)*100).toFixed(1)),Se.repairTick(dt(F.holdProgress,0,1)),F.holdProgress>=1&&(F.holdProgress=0,F.holdKey=null,F.holdLock=!0,$e.promptRing.style.setProperty("--p","0"),Mv(e)))}let Nn=null;function Sv(){if(Nn)return Nn;const i=[];for(let n=0;n<10;n++)i.push(new D);const e=new Ut().setFromPoints(i),t=new Hi({color:16765530,transparent:!0,opacity:.9});return Nn=new Rs(e,t),Nn.frustumCulled=!1,Nn.visible=!1,dn.add(Nn),Nn}function wv(){let i=null;for(const c of Et)if(c.state==="returning"){i=c;break}if(!i){Nn&&(Nn.visible=!1);return}const e=Sv();e.visible=!0;const t=e.geometry.attributes.position,n=T.pos.x,s=2.15,r=T.pos.z,a=i.x,o=i.group.position.y+i.def.height*.42,h=i.z,l=t.count;for(let c=0;c<l;c++){const d=c/(l-1);t.setXYZ(c,En(n,a,d),En(s,o,d)+Math.sin(d*Math.PI)*.5,En(r,h,d))}t.needsUpdate=!0}function Ev(i,e){const t=T.stats;for(const n of Et){const s=n.def;let r=0;if(n.biteAnim=Math.max(0,(n.biteAnim||0)-i*1.8),n.state==="contained"){const l=n.tx-n.x,c=n.tz-n.z,d=Math.hypot(l,c);if(n.eyeBoost=0,n.wait>0)n.wait-=i;else if(d<.55)n.wait=1.6+Math.random()*3.2,Sl(n);else{const m=Math.min(d,s.speed*.55*i);n.x+=l/d*m,n.z+=c/d*m,n.heading+=vi(Math.atan2(l,c),n.heading)*Math.min(1,i*4),r=.55}n.moveLerp+=(r-n.moveLerp)*Math.min(1,i*6),n.group.position.set(n.x,0,n.z),n.group.rotation.y=n.heading,ir(n,n.moveLerp,i,e);continue}if(n.state==="tranq"){n.eyeBoost=0,n.moveLerp+=(0-n.moveLerp)*Math.min(1,i*6),n.sleepBeacon.group.visible&&n.sleepBeacon.group.position.set(n.x,.05,n.z),n.group.position.set(n.x,0,n.z),n.group.rotation.y=n.heading,ir(n,0,i,e);continue}if(n.state==="returning"){n.returnT+=i;const l=dt(n.returnT/n.returnDur,0,1),c=l<.5?2*l*l:1-Math.pow(-2*l+2,2)/2;n.x=En(n.returnFrom.x,n.returnTo.x,c),n.z=En(n.returnFrom.z,n.returnTo.z,c),n.eyeBoost=0,n.group.position.set(n.x,Math.sin(l*Math.PI)*2.8,n.z),n.group.rotation.y=n.heading,ir(n,.2,i,e),l>=1&&(n.state="contained",n.x=n.returnTo.x,n.z=n.returnTo.z,n.group.position.set(n.x,0,n.z),n.lying=!1,n.dartsLeft=s.darts,n.attackCD=0,n.wait=1.2+Math.random()*2,Sl(n),F.recovered=(F.recovered||0)+1,Kt(`<b>${s.name.toUpperCase()} SECURED</b> — BACK IN ${Yi(n).name}`,"ok"));continue}const a=Tn(n.x,n.z,T.pos.x,T.pos.z);n.attackCD=Math.max(0,n.attackCD-i),n.eyeBoost=s.aggressive?Math.min(1,(n.eyeBoost||0)+i*2.5):0;const o=s.aggressive&&a<s.detect,h=!s.aggressive&&a<10;if(o)if(a<=s.attackRange){if(n.attackCD<=0&&T.hull>0){n.attackCD=2.6,n.biteAnim=1,n.roarAnim=1;const l=s.damage*(1-(t.damageReduction||0));T.hull=Math.max(0,T.hull-l),T.lastDamageAt=e,F.damageFlash=.9,F.camShake=Math.max(F.camShake,.78);const c=Math.atan2(T.pos.x-n.x,T.pos.z-n.z);T.pos.x+=Math.sin(c)*1.1,T.pos.z+=Math.cos(c)*1.1,T.speed*=.35,Se.hurt(),hn("RIG HIT",`${s.name} — hull -${Math.round(l)}`,"miss")}if(T.hull<=0)break}else{const l=T.pos.x-n.x,c=T.pos.z-n.z,d=Math.min(a,s.runSpeed*i);n.x+=l/a*d,n.z+=c/a*d,n.heading+=vi(Math.atan2(l,c),n.heading)*Math.min(1,i*5),r=1}else if(h){const l=Math.atan2(n.x-T.pos.x,n.z-T.pos.z);n.x+=Math.sin(l)*s.runSpeed*i,n.z+=Math.cos(l)*s.runSpeed*i,n.heading+=vi(l,n.heading)*Math.min(1,i*5),r=1,n.wait<=0&&(wl(n),n.wait=1.1)}else{const l=n.tx-n.x,c=n.tz-n.z,d=Math.hypot(l,c);if(n.wait>0)n.wait-=i;else if(d<.8)n.wait=1.2+Math.random()*2.6,wl(n);else{const m=Math.min(d,s.speed*.85*i);n.x+=l/d*m,n.z+=c/d*m,n.heading+=vi(Math.atan2(l,c),n.heading)*Math.min(1,i*4),r=.7}}oa.set(n.x,0,n.z),It.clampToIsland(oa,.87),n.x=oa.x,n.z=oa.z;for(const l of Cn){const c=n.x-l.x,d=n.z-l.z,m=Math.hypot(c,d),u=l.r+1;if(m<u){const g=m>.001?c/m:1,x=m>.001?d/m:0;n.x=l.x+g*u,n.z=l.z+x*u}}n.beacon.group.visible&&n.beacon.group.position.set(n.x,.05,n.z),n.moveLerp+=(r-n.moveLerp)*Math.min(1,i*6),n.group.position.set(n.x,0,n.z),n.group.rotation.y=n.heading,ir(n,n.moveLerp,i,e)}}function bv(i,e){const t=T.pos;let n=0;const s=(r,a,o)=>{o<=0||(t.x+=r*o,t.z+=a*o,o>n&&(n=o))};It.clampToIsland(t,.925)&&(n=Math.max(n,.4));for(const r of rv){const a=t.x-r.x,o=t.z-r.z,h=r.hw+er-Math.abs(a),l=r.hd+er-Math.abs(o);h>0&&l>0&&(h<l?s(Math.sign(a)||1,0,h):s(0,Math.sign(o)||1,l))}for(const r of av){const a=t.x-r.x,o=t.z-r.z,h=Math.hypot(a,o),l=r.r+er;if(h<l){const c=h>.001?a/h:1,d=h>.001?o/h:0;s(c,d,l-h)}}for(const r of Cn){const a=It.getPaddock(r.id),o=t.x-r.x,h=t.z-r.z,l=Math.hypot(o,h),c=r.r-.35-er,d=r.r+.35+er;if(l>c&&l<d){const m=Math.atan2(h,o);if(a&&a.breached&&Math.abs(vi(m,a.breachAngle))<.36)continue;const u=Math.hypot(i-r.x,e-r.z),g=o/(l||1),x=h/(l||1);u>=r.r?s(g,x,d-l):s(-g,-x,l-c)}}return n}function la(i,e,t="warn"){F[i]||(F[i]=!0,Kt(e,t),Se.alarm())}function Tv(i){const e=T.stats,t=dt((_i("KeyW","ArrowUp")?1:0)-(_i("KeyS","ArrowDown")?1:0)-Nt.joyY,-1,1),n=dt((_i("KeyA","ArrowLeft")?1:0)-(_i("KeyD","ArrowRight")?1:0)-Nt.joyX,-1,1),s=_i("ShiftLeft","ShiftRight")||Nt.brake,r=T.fuel>0;T.onRoad=x_(T.pos.x,T.pos.z),T.onRoad&&T.wasOnRoad,T.wasOnRoad=T.onRoad;const a=e.maxSpeed*(T.onRoad?1:.62)*(T.overheated?.5:1),o=e.accel*(T.onRoad?1:.72)*(T.overheated?.55:1);if(s)T.speed-=Math.sign(T.speed)*Math.min(Math.abs(T.speed),20*i);else if(r&&Math.abs(t)>.02)if(T.speed*t<0)T.speed+=Math.sign(t)*Math.min(Math.abs(T.speed),(14+Math.abs(t)*4)*i);else{const I=t>0?a:a*.42,C=o*(.6+.4*Math.abs(t))*(t<0?.85:1)*i;Math.abs(T.speed)<I?T.speed+=Math.sign(t)*C:T.speed+=(Math.sign(t)*I-T.speed)*Math.min(1,i*3.2)}else{const I=(.8+Math.abs(T.speed)*.14+(T.onRoad?0:.9))*i;T.speed-=Math.sign(T.speed)*Math.min(Math.abs(T.speed),I)}Math.abs(T.speed)<.015&&Math.abs(t)<.02&&(T.speed=0);const h=dt(Math.abs(T.speed)/Math.max(4,e.maxSpeed),0,1);T.speed>a&&(T.speed+=(a-T.speed)*Math.min(1,i*3)),T.speed<-a*.45&&(T.speed+=(-a*.45-T.speed)*Math.min(1,i*3));const l=dt(Math.abs(T.speed)/3,0,1),c=T.speed>=0?1:-1;T.heading+=n*e.handling*l*c*(T.onRoad?1:.8)*1.15*i,T.heading>Math.PI*2&&(T.heading-=Math.PI*2),T.heading<-Math.PI*2&&(T.heading+=Math.PI*2),T.steerVis+=(n-T.steerVis)*Math.min(1,i*8),T.steer=n;const d=T.pos.x,m=T.pos.z;if(T.pos.x+=Math.sin(T.heading)*T.speed*i,T.pos.z+=Math.cos(T.heading)*T.speed*i,bv(d,m)>.03){const I=Math.abs(T.speed);if(T.speed*=.8,I>4.4&&Fn-wh>.65){wh=Fn;const C=dt((I-3)*.55,.8,9)*(1-e.damageReduction);T.hull=Math.max(0,T.hull-C),T.lastDamageAt=Fn,F.camShake=Math.max(F.camShake,.34),F.damageFlash=Math.max(F.damageFlash||0,.35),T.speed*=-.2,Se.deny(),hn("IMPACT",`Hull -${Math.max(1,Math.round(C))}`,"miss")}}const x=e.lights>0&&T.battery>.25&&(T.lightsManual===null?F.storm>.34:T.lightsManual);if(T.lights=x,T.lightsLevel+=((x?1:0)-T.lightsLevel)*Math.min(1,i*6),T.mesh){T.mesh.spot.intensity=T.lightsLevel*480,T.mesh.lensMats.forEach(C=>{C.emissiveIntensity=.3+T.lightsLevel*3.6});const I=F.incidents.some(C=>C.type==="med");T.mesh.strobeMats.forEach(C=>{C.emissiveIntensity=I?1.4+2.2*Math.abs(Math.sin(Fn*8)):.75+.25*Math.sin(Fn*2.1)})}const f=Math.abs(t),p=f*(.5+h*.7)*(T.onRoad?1:1.25),M=T.fuel;T.fuel=Math.max(0,T.fuel-i*(.018+p*.68+Math.abs(T.speed)*.004)),M>0&&T.fuel<=0&&(Se.deny(),Kt("<b>OUT OF FUEL</b> — ENGINE DEAD. HOLD E AT THE SERVICE BAY TO REFUEL","bad"),hn("ENGINE DEAD","Out of fuel","miss")),T.battery=Math.max(0,T.battery-i*(.028+T.lightsLevel*.17));const v=1+e.coolers*.4,_=f*(.55+e.heatFactor*1.05)*(.65+.35*h)*(T.onRoad?1:1.2)+Math.max(0,Math.abs(T.speed)-7)*.12,A=(.35+(T.temp-40)*.012)*v*(1+T.lightsLevel*.12);T.temp=dt(T.temp+(_-A)*i*3,40,150),!T.overheated&&T.temp>=116?(T.overheated=!0,Kt("<b>ENGINE OVERHEATED</b> — EASE OFF THE THROTTLE OR FIT COOLERS","bad"),Se.alarm()):T.overheated&&T.temp<=98&&(T.overheated=!1,Kt("<b>ENGINE TEMPERATURE NORMAL</b> — FULL POWER RESTORED","ok")),T.overheated&&(T.hull=Math.max(0,T.hull-i*2.4*(1-e.damageReduction*.5))),T.fuel>0&&T.fuel/e.fuelCap<.22&&la("warnedFuel","<b>FUEL LOW</b> — REFUEL AT THE HQ SERVICE BAY"),T.battery/e.batteryCap<.2&&la("warnedBattery","<b>BATTERY LOW</b> — LIGHTS AND TURRET WILL SOON CUT OUT"),T.temp>104&&la("warnedTemp","<b>ENGINE RUNNING HOT</b> — EASE OFF OR FIT COOLERS"),T.hull/e.maxHp<.3&&la("warnedHull","<b>HULL CRITICAL</b> — REPAIR AT THE HQ SERVICE BAY","bad"),T.bob+=i*(4+h*15);const P=Math.sin(T.bob)*.022*h*(T.onRoad?1:1.7)+(T.overheated?Math.sin(Fn*38)*.012:0);if(T.mesh){T.mesh.root.position.set(T.pos.x,P,T.pos.z),T.mesh.root.rotation.y=T.heading;const I=T.mesh.body;I.rotation.z+=(-T.steerVis*h*.055-I.rotation.z)*Math.min(1,i*7);const C=(t>0?-.014:t<0?.012:0)*h;I.rotation.x+=(C-I.rotation.x)*Math.min(1,i*5);const E=T.speed*i/.45;T.mesh.wheels.forEach(y=>{y.spin.rotation.x+=E,y.front&&(y.steer.rotation.y=T.steerVis*.42)}),T.mesh.fans.forEach((y,L)=>{y.rotation.y+=i*(6+h*18+(T.temp>92?16:0))*(L%2?-1:1)}),T.turretKick=Math.max(0,(T.turretKick||0)-i*5),T.mesh.turretHead&&(T.mesh.turretHead.position.z=-(T.turretKick||0)*.12)}}function zu(i,e){const t=T.stats;if(F.elapsed+=i,F.timeLeft=Math.max(0,zs-F.elapsed),F.damageFlash=Math.max(0,(F.damageFlash||0)-i*1.9),F.camShake=Math.max(0,F.camShake-i*1.7),F.storm+=(Du(F.elapsed)-F.storm)*Math.min(1,i*1.5),Tv(i),T.hull<=0){ps("rig");return}if(_v(i),vv(i),Ev(i,e),wv(),T.hull<=0){ps("rig");return}if(cv(),hv(i),he.mode!=="shift")return;if(yv(i),F.integrity<=0){F.integrity=0,ps("integrity");return}if(F.timeLeft<=0){ps("time");return}if(T.hull<=0){ps("rig");return}for(const s of F.incidents)if(s.beacon){if(s.type==="dino"){const r=Et.find(a=>a.def.id===s.dinoId);if(r){const a=r.state==="loose";s.beacon.group.visible=a,a&&s.beacon.group.position.set(r.x,.05,r.z)}}s.beacon.group.visible&&aa(s.beacon,e,s.type==="dino"?1.5:1,s.type==="dino"?1:0)}ci&&ci.group.visible&&aa(ci,e,.75,0);for(const s of Et)s.beacon.group.visible&&aa(s.beacon,e,1.5,1),s.sleepBeacon.group.visible&&aa(s.sleepBeacon,e,.8,0);Jl(i,!1),jl(i,!1);const n=T.fuel>0?dt((_i("KeyW","ArrowUp")?1:0)-(_i("KeyS","ArrowDown")?1:0)-Nt.joyY,-1,1):0;Se.setEngine(!0,dt(Math.abs(T.speed)/Math.max(4,t.maxSpeed),0,1),n,T.onRoad?.2:.7),Se.setRain(F.storm*.95),oi(F.storm*.62,(It.env.flash||0)*.75,F.damageFlash||0)}function Jl(i,e){const t=F,n=dt(Math.abs(T.speed)/11,0,1);Fn-(t.lastLookAt??-99)>2.2&&Math.abs(T.speed)>1.2&&(t.camYaw+=vi(0,t.camYaw)*Math.min(1,i*1.5));const s=t.camDist+n*1.8,r=T.heading+Math.PI+t.camYaw,a=Math.cos(t.camPitch),o=Math.sin(t.camPitch),h=Ru.set(T.pos.x+Math.sin(r)*s*a,2+s*o,T.pos.z+Math.cos(r)*s*a);h.y<1.7&&(h.y=1.7),e||t.snapCam?(t.camPos.copy(h),t.snapCam=!1):t.camPos.lerp(h,1-Math.exp(-i*5.5)),Pt.position.copy(t.camPos);const l=ov.set(T.pos.x+Math.sin(T.heading)*2.4,1.85+n*.3,T.pos.z+Math.cos(T.heading)*2.4);Pt.lookAt(l),t.camShake>.001&&(Pt.rotation.z+=(Math.random()-.5)*t.camShake*.05,Pt.rotation.x+=(Math.random()-.5)*t.camShake*.028)}function Av(i,e){const t=e*.032+.55;Pt.position.set(Math.sin(t)*82,30+Math.sin(e*.1)*4,Math.cos(t)*76-2),Pt.lookAt(-16,4.5,-8)}function Rv(i,e){const t=e*.09+T.heading+Math.PI*.85,n=15.5;Pt.position.set(T.pos.x+Math.sin(t)*n,6.8+Math.sin(e*.3)*.8,T.pos.z+Math.cos(t)*n),Pt.lookAt(T.pos.x,2,T.pos.z)}const Th=document.querySelector(".garage-panel");function Cv(i){if(!xn){Pt.position.set(0,106,-155),Pt.lookAt(0,101.3,-170);return}Gt.idle+=i,!Gt.dragging&&Gt.idle>1.4&&(Gt.yaw+=i*.14);const e=window.innerWidth,t=window.innerHeight,n=e<=900,s=n&&e>t&&t<=540,r=Ru.set(0,101.25,-170),a=Th?Th.getBoundingClientRect():null,o=Math.tan($d.degToRad(Pt.fov)/2),h=Gt.dist/14.2;let l,c=0,d=0;if(s){const g=a?a.right:e*.64+8,x=Math.max(120,e-g-6);l=dt(8.7*t/(2*o*x*.92),16,90)*h,c=-((g+e)/2-e/2)}else if(n){const g=a?Math.max(140,a.top-4):t*.34;l=dt(8.7*t/(2*o*g*.72),16,90)*h,d=t/2-g*.55}else{const g=a?a.right:e*.63,x=Math.max(180,e-g-10);l=dt(8.7*t/(2*o*x*.86),14,56)*h,c=-((g+e)/2-e/2)}const m=Math.cos(Gt.pitch),u=Math.sin(Gt.pitch);Pt.position.set(r.x+Math.sin(Gt.yaw)*m*l,r.y+u*l,r.z+Math.cos(Gt.yaw)*m*l),Pt.lookAt(r),Pt.setViewOffset(e,t,c,d,e,t)}function Pv(){const i=T.pos.x,e=T.pos.z;let t=null;const n=(r,a,o)=>{(!t||r<t.prio||r===t.prio&&a<t.dist)&&(t={prio:r,dist:a,...o})};for(const r of F.incidents)if(r.type==="dino"){const a=Et.find(h=>h.def.id===r.dinoId);if(!a)continue;const o=Tn(i,e,a.x,a.z);a.state==="loose"?n(0,o,{icon:"dino",color:"#ff4b3e",title:"DINO LOOSE",sub:`${a.def.name} · ${Yi(a).name} — tranq, then winch`}):a.state==="tranq"&&n(4,o,{icon:"sleep",color:"#48d7d0",title:"DINO SEDATED",sub:`${a.def.name} — hold E beside it to winch home`})}else r.type==="fence"?n(1,Tn(i,e,r.x,r.z),{icon:"fence",color:"#ffb02e",title:"FENCE BREACH",sub:`${r.name} — hold E at the breach`}):r.type==="power"?n(2,Tn(i,e,r.x,r.z),{icon:"power",color:"#ffe14a",title:"GRID FAILURE",sub:"Restart the console at Power Station"}):r.type==="med"&&n(3,Tn(i,e,r.x,r.z),{icon:"med",color:"#48d7d0",title:"GUEST INJURED",sub:`${r.label} — stabilize with the med bay`});const s=F.incidents.filter(r=>r.type!=="dino").length+Et.filter(r=>r.state==="loose").length;if(!t){me.hudAlert.classList.add("idle"),me.hudAlert.classList.remove("active"),me.hudAlert.style.setProperty("--ac","#9bb0ab"),me.alertIcon.innerHTML=Ao.idle,me.alertTitle.textContent="ALL CLEAR",me.alertCount.textContent="",me.alertSub.textContent="Patrol Isla Nublar — keep the park secure",me.alertDist.textContent="—";return}me.hudAlert.classList.remove("idle"),me.hudAlert.classList.add("active"),me.hudAlert.style.setProperty("--ac",t.color),me.alertIcon.innerHTML=Ao[t.icon]||Ao.idle,me.alertTitle.textContent=t.title,me.alertCount.textContent=s>0?`${s} OPEN`:"",me.alertSub.textContent=t.sub,me.alertDist.textContent=`${Math.max(0,Math.round(t.dist))}M`}let Ro=0;function jl(i,e=!1){if(!me.ready)return;const t=T.stats;me.hudShift.textContent=Yn(he.shiftNum);const n=Math.max(0,F.timeLeft),s=`${Yn(Math.floor(n/60))}:${Yn(Math.floor(n%60))}`;me.hudClock.textContent!==s&&(me.hudClock.textContent=s),me.hudClock.classList.toggle("low",n<=20);let r;F.integrity<=25?r="CODE RED":F.gridPowered?F.storm<.3?r="STORM WATCH":F.storm<.55?r="STORM CELL":F.storm<.8?r="HEAVY STORM":r="STORM PEAK":r="GRID DOWN",me.hudPhase.textContent=r;const a=dt(F.integrity,0,100);me.hudIntegrity.textContent=`${Math.ceil(a)}%`,me.integrityBar.style.width=`${a.toFixed(1)}%`,me.integrityBox.classList.toggle("warn",a<55&&a>=28),me.integrityBox.classList.toggle("danger",a<28),me.tSpeed.textContent=String(Math.round(Math.abs(T.speed)*3.6)),me.tSurface.textContent=T.onRoad?"ON ROAD":"OFF-ROAD",me.tSurface.classList.toggle("offroad",!T.onRoad);const o=dt(T.fuel/t.fuelCap,0,1)*100;me.barFuel.style.width=`${o.toFixed(1)}%`,me.valFuel.textContent=`${Math.ceil(T.fuel)}L`,me.rowFuel.classList.toggle("warn",o<22);const h=dt(T.battery/t.batteryCap,0,1)*100;me.barBattery.style.width=`${h.toFixed(1)}%`,me.valBattery.textContent=String(Math.round(T.battery)),me.rowBattery.classList.toggle("warn",h<20);const l=dt((T.temp-40)/100,0,1)*100;me.barTemp.style.width=`${l.toFixed(1)}%`,me.valTemp.textContent=`${Math.round(T.temp)}°`,me.rowTemp.classList.toggle("hot",T.temp>100&&!T.overheated),me.rowTemp.classList.toggle("warn",T.overheated);const c=dt(T.hull/Math.max(1,t.maxHp),0,1)*100;me.barHull.style.width=`${c.toFixed(1)}%`,me.valHull.textContent=String(Math.max(0,Math.ceil(T.hull))),me.rowHull.classList.toggle("warn",c<30);const d=F.incidents.some(u=>u.type==="med");Et.some(u=>u.state==="tranq");const m=Et.some(u=>u.state==="tranq"&&Tn(T.pos.x,T.pos.z,u.x,u.z)<6.6);me.valDarts.textContent=`${T.darts}/${t.dartCap}`,me.chipTurret.classList.toggle("active",!!T.targetDino&&T.darts>0),me.chipTurret.classList.toggle("warn",T.darts===0),me.chipWinch.classList.toggle("active",m||Et.some(u=>u.state==="returning")),me.chipMed.classList.toggle("active",d),me.chipLights.classList.toggle("on",T.lights&&T.lightsManual===null),me.chipLights.classList.toggle("active",T.lightsManual!==null),Pv(),Ro+=i,(e||Ro>=.075)&&(Ro=0,Lv(Fn))}function Lv(i){const e=me.minimapCtx;if(!e)return;const t=wa[0],n=wa[1],s=t/2,r=n/2,a=t/(ht.rx*2.14),o=n/(ht.rz*2.2),h=u=>s+u*a,l=u=>r+(u-ht.cz)*o;e.clearRect(0,0,t,n);const c=e.createLinearGradient(0,0,0,n);c.addColorStop(0,"#0c2229"),c.addColorStop(1,"#061018"),e.fillStyle=c,e.fillRect(0,0,t,n),e.strokeStyle="rgba(120,217,209,0.07)",e.lineWidth=1;for(let u=40;u<t;u+=56)e.beginPath(),e.moveTo(u,0),e.lineTo(u,n),e.stroke();for(let u=30;u<n;u+=56)e.beginPath(),e.moveTo(0,u),e.lineTo(t,u),e.stroke();e.beginPath(),e.ellipse(s,r,ht.rx*a,ht.rz*o,0,0,Math.PI*2),e.fillStyle="#12332c",e.fill(),e.lineWidth=3,e.strokeStyle="rgba(120,190,160,0.42)",e.stroke(),e.beginPath(),e.ellipse(s,r,ht.rx*a*.8,ht.rz*o*.8,0,0,Math.PI*2),e.fillStyle="rgba(40,86,62,0.35)",e.fill(),e.strokeStyle="rgba(220,206,160,0.4)",e.lineWidth=3.2,e.lineCap="round",e.lineJoin="round";for(const u of Ms)e.beginPath(),u.pts.forEach(([g,x],f)=>{f===0?e.moveTo(h(g),l(x)):e.lineTo(h(g),l(x))}),e.stroke();for(const u of Cn){const g=It.getPaddock(u.id),x=!!(g&&g.breached),f=g?g.powered:!0;if(e.beginPath(),e.ellipse(h(u.x),l(u.z),u.r*a,u.r*o,0,0,Math.PI*2),e.fillStyle=x?"rgba(255,120,40,0.14)":"rgba(142,224,106,0.07)",e.fill(),e.lineWidth=x?2.6:1.8,e.strokeStyle=x?"#ff9640":f?"rgba(255,196,90,0.62)":"rgba(130,140,138,0.38)",e.stroke(),x&&g&&g.breachAngle!==void 0){const p=u.x+Math.cos(g.breachAngle)*u.r,M=u.z+Math.sin(g.breachAngle)*u.r;e.beginPath(),e.arc(h(p),l(M),4.5,0,Math.PI*2),e.fillStyle="#ffb02e",e.fill()}}const d=(u,g,x,f,p,M)=>{const v=h(u-x/2),_=l(g-f/2),A=x*a,P=f*o;e.fillStyle=p,e.fillRect(v,_,A,P),M&&(e.strokeStyle=M,e.lineWidth=1.4,e.strokeRect(v,_,A,P))};d(-48,38.8,15,8.6,"rgba(226,214,188,0.62)","rgba(255,220,170,0.4)"),d(43,41.5,17,9.5,"rgba(226,214,188,0.62)","rgba(255,220,170,0.4)"),d(-51,-39,13,7.5,"rgba(226,214,188,0.58)","rgba(255,220,170,0.4)"),d(23,37,8.5,4.4,"rgba(200,190,165,0.35)",null),e.beginPath(),e.arc(h(47),l(-35),10*a,0,Math.PI*2),e.fillStyle="rgba(72,215,208,0.12)",e.fill(),e.strokeStyle="rgba(114,226,220,0.55)",e.lineWidth=1.6,e.stroke(),e.beginPath(),e.arc(h(xs.x),l(xs.z),4.4,0,Math.PI*2),e.fillStyle="#9bd46a",e.fill(),e.strokeStyle="rgba(155,212,106,0.45)",e.lineWidth=2,e.beginPath(),e.arc(h(xs.x),l(xs.z),8+Math.sin(i*3)*1.6,0,Math.PI*2),e.stroke();for(const u of Et)if(u.state==="contained")e.beginPath(),e.arc(h(u.x),l(u.z),2.3,0,Math.PI*2),e.fillStyle="rgba(160,230,140,0.55)",e.fill();else if(u.state==="tranq"){const g=.5+.5*Math.sin(i*5+u.seed);e.beginPath(),e.arc(h(u.x),l(u.z),5+g*2.5,0,Math.PI*2),e.strokeStyle="rgba(72,215,208,0.6)",e.lineWidth=2,e.stroke(),e.beginPath(),e.arc(h(u.x),l(u.z),3.6,0,Math.PI*2),e.fillStyle="#48d7d0",e.fill()}for(const u of F.incidents){let g=u.x,x=u.z,f="#ffb02e",p=1;if(u.type==="dino"){const A=Et.find(P=>P.def.id===u.dinoId);if(!A||A.state!=="loose")continue;g=A.x,x=A.z,f="#ff4b3e",p=1.45}else u.type==="fence"?f="#ffb02e":u.type==="power"?f="#ffe14a":u.type==="med"&&(f="#48d7d0");const M=h(g),v=l(x),_=(i*.9+u.id*.37)%1;e.beginPath(),e.arc(M,v,(6+_*13)*p,0,Math.PI*2),e.strokeStyle=f,e.globalAlpha=(1-_)*.75,e.lineWidth=2.2,e.stroke(),e.globalAlpha=1,e.beginPath(),e.arc(M,v,5.2*p,0,Math.PI*2),e.fillStyle=f,e.fill(),e.lineWidth=2,e.strokeStyle="#07151a",e.stroke()}e.save(),e.translate(h(T.pos.x),l(T.pos.z)),e.rotate(Math.atan2(Math.sin(T.heading),-Math.cos(T.heading))),e.shadowColor="rgba(255,255,255,0.85)",e.shadowBlur=12,e.beginPath(),e.moveTo(0,-11),e.lineTo(7,8),e.lineTo(0,4.4),e.lineTo(-7,8),e.closePath(),e.fillStyle="#ffffff",e.fill(),e.shadowBlur=0,e.lineWidth=1.5,e.strokeStyle="#0a171b",e.stroke(),e.restore(),e.strokeStyle="rgba(255,196,110,0.55)",e.lineWidth=2.4;const m=14;[[8,8,1,1],[t-8,8,-1,1],[8,n-8,1,-1],[t-8,n-8,-1,-1]].forEach(([u,g,x,f])=>{e.beginPath(),e.moveTo(u+x*m,g),e.lineTo(u,g),e.lineTo(u,g+f*m),e.stroke()})}function Bu(){for(const i of F.pendingDarts)dn.remove(i.line),i.line.geometry.dispose(),i.line.material.dispose();F.pendingDarts.length=0;for(const i of F.tracers)dn.remove(i.line),i.line.geometry.dispose(),i.line.material.dispose();F.tracers.length=0,Nn&&(Nn.visible=!1)}function ps(i){if(he.mode!=="shift")return;const e=he.shiftNum,t=i==="time",n=T.stats||he.stats,s=t?650:140,r=t?Math.round(dt(F.integrity,0,100)*5):0,a=F.rewards+s+r;he.bank+=a;const o=Math.round(dt(T.hull/Math.max(1,n.maxHp),0,1)*100),h=F.resolved,l=F.recovered||0,c=dt(F.integrity,0,100)*.62+Math.min(38,h*4.5)+(t?12:0),d=c>=90?"S":c>=78?"A":c>=62?"B":c>=45?"C":"D",m={S:"#ffd24a",A:"#8ee06a",B:"#48d7d0",C:"#ffb02e",D:"#ff6a55"}[d];he.mode="result",he.paused=!1,he.rigSerial++,he.shiftNum++,F.endReason=i,F.result={earned:a,contract:s,integrityBonus:r,grade:d,score:c,success:t,hullPct:o,reason:i,resolved:h,recovered:l};const u={time:{kicker:`SHIFT ${Yn(e)} REPORT`,title:"STORM SURVIVED",sub:"Dawn breaks over Isla Nublar. The park held through the night."},integrity:{kicker:`SHIFT ${Yn(e)} · INCIDENT REPORT`,title:"CONTAINMENT LOST",sub:"The dinosaurs overran the park before the storm passed."},rig:{kicker:`SHIFT ${Yn(e)} · INCIDENT REPORT`,title:"RIG DISABLED",sub:"The response truck is out of action. The rangers fall back on foot."}}[i]||{kicker:`SHIFT ${Yn(e)} REPORT`,title:"SHIFT OVER",sub:"The night shift has ended."};Qe("resKicker").textContent=u.kicker,Qe("resTitle").textContent=u.title,Qe("resSub").textContent=u.sub,me.resGrade.style.setProperty("--gc",m),me.gradeSpan.textContent=d;const g=(f,p,M,v)=>`<div class="res-stat"><span>${f}</span><strong class="${M}">${p}</strong><small>${v}</small></div>`,x=t?`${on(s)} contract${r?` · ${on(r)} integrity bonus`:""}`:`${on(s)} retainer · ${on(F.rewards)} call bonuses`;me.resStats.innerHTML=[g("PARK INTEGRITY",`${Math.round(dt(F.integrity,0,100))}%`,F.integrity>=70?"good":F.integrity>=40?"amber":"bad","Shift-end reserve"),g("CALLS RESOLVED",String(h),h>=6?"good":"amber",`${on(F.rewards)} in call bonuses`),g("DINOS RECOVERED",String(l),l>0?"good":"amber","Winched back to paddocks"),g("SHIFT PAYOUT",`+${on(a)}`,"amber",x),g("RIG CONDITION",`${o}%`,o>=60?"good":o>=30?"amber":"bad",`Hull ${Math.max(0,Math.round(T.hull))} / ${n.maxHp}`),g("BANK BALANCE",on(he.bank),"good","Available for rig upgrades")].join(""),me.resPrimary.textContent=t?"NEXT SHIFT":"REDEPLOY RIG",me.resSecondary.textContent="VEHICLE BAY",me.resTertiary.textContent="NEW RUN",Bu();for(const f of Et)f.state==="returning"&&(f.state="contained",f.x=f.returnTo.x,f.z=f.returnTo.z,f.group.position.set(f.x,0,f.z),f.lying=!1);F.holdKey=null,F.holdProgress=0,F.holdCandidate=null,F.holdLock=!0,Da(!1),$e.actionPrompt.classList.add("hidden"),$e.shotFeedback.classList.remove("show"),$e.pause.classList.add("hidden"),Al(),$e.hud.classList.add("hidden"),$e.result.classList.remove("hidden"),document.body.dataset.mode="result",Fa("result"),Kl(),Nt.brake=!1,Nt.act=!1,Nt.joyX=0,Nt.joyY=0,Oa(),Se.setEngine(!1,0,0,0),Se.setRain(0),t?Se.success():Se.fail(),oi(F.storm*.35,0,0)}function ku(){if(requestAnimationFrame(ku),!It||!yl)return;const i=Math.min(yl.getDelta(),.05);Fn+=i;const e=Fn;if(he.mode==="title")Av(i,e),It.update(i,e,{mode:"title",storm:0,focus:{x:0,z:0},camera:Pt,gridPowered:!0}),oi(0,0,0),Se.setEngine(!1,0,0,0),Se.setRain(0),T.mesh&&(T.mesh.spot.intensity=0);else if(he.mode==="garage"){if(Cv(i),It.update(i,e,{mode:"garage",storm:0,focus:{x:0,z:-170},camera:Pt,gridPowered:!0}),oi(0,0,0),xn){const t=he.layout.includes("M");xn.strobeMats.forEach(n=>{n.emissiveIntensity=t?1.4+1.8*Math.abs(Math.sin(e*5)):1}),xn.fans.forEach((n,s)=>{n.rotation.y+=i*8*(s%2?-1:1)})}Se.setEngine(!1,0,0,0),Se.setRain(0)}else if(he.mode==="shift"){he.paused||zu(i,e);const t=F.storm;It.update(he.paused?0:i,e,{mode:"island",storm:t,focus:{x:T.pos.x,z:T.pos.z},camera:Pt,threats:Et.filter(n=>n.state==="loose"),gridPowered:F.gridPowered}),he.paused||oi(t*.62,(It.env.flash||0)*.75,F.damageFlash||0)}else if(he.mode==="result"){Rv(i,e),It.update(i,e,{mode:"island",storm:F.storm,focus:{x:T.pos.x,z:T.pos.z},camera:Pt,threats:[],gridPowered:F.gridPowered});for(const t of Et)ir(t,.05,i,e);oi(F.storm*.35,(It.env.flash||0)*.5,0),Se.setRain(F.storm*.35)}hi.render(dn,Pt)}window.__primal={state:he,shift:F,rig:T,dinos:()=>Et,keys:Ei,touch:Nt,startShift:bl,enterGarage:El,enterTitle:Er,finishShift:ps,newRun:Cu,spawnIncident:Tl,spawnBreach:Ea,spawnPower:Zl,spawnMed:Lu,fireDart:Rl,hitDino:Fu,simulateShift:zu,updateShiftCamera:Jl,updateShiftHUD:jl,getActionCandidate:Ou,camera:Pt,renderer:hi,scene:dn,world:()=>It};$_();
