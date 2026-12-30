var R1=0,h0=1,C1=2;var Ng=1,ap=2,qs=3,Mr=0,En=1,Pe=2,Is=0,oa=1,ha=2,u0=3,f0=4,P1=5,no=100,I1=101,L1=102,D1=103,U1=104,N1=200,O1=201,F1=202,B1=203,Uf=204,Nf=205,z1=206,k1=207,H1=208,V1=209,G1=210,W1=211,X1=212,q1=213,Y1=214,Of=0,Ff=1,Bf=2,ua=3,zf=4,kf=5,Hf=6,Vf=7,Og=0,$1=1,Z1=2,xr=0,lp=1,cp=2,hp=3,Ul=4,J1=5,up=6,fp=7,d0="attached",K1="detached",Fg=300,fa=301,da=302,Gf=303,Wf=304,Nh=306,Xf=1e3,so=1001,qf=1002,Ni=1003,Q1=1004;var Mc=1005;var Ps=1006,Ju=1007;var ro=1008;var Zs=1009,Bg=1010,zg=1011,bl=1012,dp=1013,oo=1014,_s=1015,Fi=1016,pp=1017,mp=1018,pa=1020,kg=35902,Hg=1021,Vg=1022,Ki=1023,Gg=1024,Wg=1025,aa=1026,ma=1027,gp=1028,_p=1029,Xg=1030,vp=1031;var xp=1033,eh=33776,nh=33777,ih=33778,sh=33779,Yf=35840,$f=35841,Zf=35842,Jf=35843,Kf=36196,Qf=37492,jf=37496,td=37808,ed=37809,nd=37810,id=37811,sd=37812,rd=37813,od=37814,ad=37815,ld=37816,cd=37817,hd=37818,ud=37819,fd=37820,dd=37821,rh=36492,pd=36494,md=36495,qg=36283,gd=36284,_d=36285,vd=36286;var oh=2300,xd=2301,Ku=2302,p0=2400,m0=2401,g0=2402;var j1=3200,tx=3201;var Yg=0,ex=1,_r="",Cn="srgb",Aa="srgb-linear",Oh="linear",Xe="srgb";var zo=7680;var _0=519,nx=512,ix=513,sx=514,$g=515,rx=516,ox=517,ax=518,lx=519,yd=35044;var v0="300 es",Ys=2e3,ah=2001,br=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],x0=1234567,_l=Math.PI/180,ga=180/Math.PI;function vs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[s&255]+Jn[s>>8&255]+Jn[s>>16&255]+Jn[s>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function Pn(s,t,e){return Math.max(t,Math.min(e,s))}function yp(s,t){return(s%t+t)%t}function cx(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function hx(s,t,e){return s!==t?(e-s)/(t-s):0}function vl(s,t,e){return(1-e)*s+e*t}function ux(s,t,e,n){return vl(s,t,1-Math.exp(-e*n))}function fx(s,t=1){return t-Math.abs(yp(s,t*2)-t)}function dx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function px(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function mx(s,t){return s+Math.floor(Math.random()*(t-s+1))}function gx(s,t){return s+Math.random()*(t-s)}function _x(s){return s*(.5-Math.random())}function vx(s){s!==void 0&&(x0=s);let t=x0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xx(s){return s*_l}function yx(s){return s*ga}function Mx(s){return(s&s-1)===0&&s!==0}function bx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Sx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ex(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function gs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function $e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Zg={DEG2RAD:_l,RAD2DEG:ga,generateUUID:vs,clamp:Pn,euclideanModulo:yp,mapLinear:cx,inverseLerp:hx,lerp:vl,damp:ux,pingpong:fx,smoothstep:dx,smootherstep:px,randInt:mx,randFloat:gx,randFloatSpread:_x,seededRandom:vx,degToRad:xx,radToDeg:yx,isPowerOfTwo:Mx,ceilPowerOfTwo:bx,floorPowerOfTwo:Sx,setQuaternionFromProperEuler:Ex,normalize:$e,denormalize:gs},St=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=i[0],m=i[3],g=i[6],y=i[1],x=i[4],v=i[7],R=i[2],E=i[5],T=i[8];return r[0]=o*_+a*y+l*R,r[3]=o*m+a*x+l*E,r[6]=o*g+a*v+l*T,r[1]=c*_+h*y+u*R,r[4]=c*m+h*x+u*E,r[7]=c*g+h*v+u*T,r[2]=d*_+f*y+p*R,r[5]=d*m+f*x+p*E,r[8]=d*g+f*v+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qu.makeScale(t,e)),this}rotate(t){return this.premultiply(Qu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qu=new ge;function Jg(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Sl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tx(){let s=Sl("canvas");return s.style.display="block",s}var y0={};function ml(s){s in y0||(y0[s]=!0,console.warn(s))}function wx(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ax(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rx(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ce={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Xe&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Xe&&(s.r=la(s.r),s.g=la(s.g),s.b=la(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_r?Oh:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function $s(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function la(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var M0=[.64,.33,.3,.6,.15,.06],b0=[.2126,.7152,.0722],S0=[.3127,.329],E0=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),T0=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ce.define({[Aa]:{primaries:M0,whitePoint:S0,transfer:Oh,toXYZ:E0,fromXYZ:T0,luminanceCoefficients:b0,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:M0,whitePoint:S0,transfer:Xe,toXYZ:E0,fromXYZ:T0,luminanceCoefficients:b0,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}});var ko,Md=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ko===void 0&&(ko=Sl("canvas")),ko.width=t.width,ko.height=t.height;let n=ko.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ko}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=$s(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($s(e[n]/255)*255):e[n]=$s(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cx=0,lh=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ju(i[o].image)):r.push(ju(i[o]))}else r=ju(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ju(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Md.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Px=0,hi=class s extends br{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=so,i=so,r=Ps,o=ro,a=Ki,l=Zs,c=s.DEFAULT_ANISOTROPY,h=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=vs(),this.name="",this.source=new lh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xf:t.x=t.x-Math.floor(t.x);break;case so:t.x=t.x<0?0:1;break;case qf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xf:t.y=t.y-Math.floor(t.y);break;case so:t.y=t.y<0?0:1;break;case qf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=Fg;hi.DEFAULT_ANISOTROPY=1;var ze=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,v=(f+1)/2,R=(g+1)/2,E=(h+d)/4,T=(u+_)/4,A=(p+m)/4;return x>v&&x>R?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=E/n,r=T/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=A/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=T/r,i=A/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bd=class extends br{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ps,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new hi(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new lh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends bd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ch=class extends hi{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=so,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sd=class extends hi{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=so,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==p){let m=1-a,g=l*d+c*f+h*p+u*_,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let R=Math.sqrt(x),E=Math.atan2(R,g*y);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}let v=a*y;if(l=l*m+d*v,c=c*m+f*v,h=h*m+p*v,u=u*m+_*v,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(w0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(w0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tf.copy(this).projectOnVector(t),this.sub(tf)}reflect(t){return this.sub(tf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tf=new q,w0=new Si,Ls=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fs):fs.fromBufferAttribute(r,o),fs.applyMatrix4(t.matrixWorld),this.expandByPoint(fs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bc.copy(n.boundingBox)),bc.applyMatrix4(t.matrixWorld),this.union(bc)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fs),fs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sl),Sc.subVectors(this.max,sl),Ho.subVectors(t.a,sl),Vo.subVectors(t.b,sl),Go.subVectors(t.c,sl),ur.subVectors(Vo,Ho),fr.subVectors(Go,Vo),Zr.subVectors(Ho,Go);let e=[0,-ur.z,ur.y,0,-fr.z,fr.y,0,-Zr.z,Zr.y,ur.z,0,-ur.x,fr.z,0,-fr.x,Zr.z,0,-Zr.x,-ur.y,ur.x,0,-fr.y,fr.x,0,-Zr.y,Zr.x,0];return!ef(e,Ho,Vo,Go,Sc)||(e=[1,0,0,0,1,0,0,0,1],!ef(e,Ho,Vo,Go,Sc))?!1:(Ec.crossVectors(ur,fr),e=[Ec.x,Ec.y,Ec.z],ef(e,Ho,Vo,Go,Sc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hs=[new q,new q,new q,new q,new q,new q,new q,new q],fs=new q,bc=new Ls,Ho=new q,Vo=new q,Go=new q,ur=new q,fr=new q,Zr=new q,sl=new q,Sc=new q,Ec=new q,Jr=new q;function ef(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Jr.fromArray(s,r);let a=i.x*Math.abs(Jr.x)+i.y*Math.abs(Jr.y)+i.z*Math.abs(Jr.z),l=t.dot(Jr),c=e.dot(Jr),h=n.dot(Jr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ix=new Ls,rl=new q,nf=new q,xs=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ix.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rl.subVectors(t,this.center);let e=rl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(rl,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rl.copy(t.center).add(nf)),this.expandByPoint(rl.copy(t.center).sub(nf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vs=new q,sf=new q,Tc=new q,dr=new q,rf=new q,wc=new q,of=new q,ao=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vs.copy(this.origin).addScaledVector(this.direction,e),Vs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){sf.copy(t).add(e).multiplyScalar(.5),Tc.copy(e).sub(t).normalize(),dr.copy(this.origin).sub(sf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Tc),a=dr.dot(this.direction),l=-dr.dot(Tc),c=dr.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(sf).addScaledVector(Tc,d),f}intersectSphere(t,e){Vs.subVectors(t.center,this.origin);let n=Vs.dot(this.direction),i=Vs.dot(Vs)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vs)!==null}intersectTriangle(t,e,n,i,r){rf.subVectors(e,t),wc.subVectors(n,t),of.crossVectors(rf,wc);let o=this.direction.dot(of),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;dr.subVectors(this.origin,t);let l=a*this.direction.dot(wc.crossVectors(dr,wc));if(l<0)return null;let c=a*this.direction.dot(rf.cross(dr));if(c<0||l+c>o)return null;let h=-a*dr.dot(of);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,p,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,_,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Wo.setFromMatrixColumn(t,0).length(),r=1/Wo.setFromMatrixColumn(t,1).length(),o=1/Wo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lx,t,Dx)}lookAt(t,e,n){let i=this.elements;return Di.subVectors(t,e),Di.lengthSq()===0&&(Di.z=1),Di.normalize(),pr.crossVectors(n,Di),pr.lengthSq()===0&&(Math.abs(n.z)===1?Di.x+=1e-4:Di.z+=1e-4,Di.normalize(),pr.crossVectors(n,Di)),pr.normalize(),Ac.crossVectors(Di,pr),i[0]=pr.x,i[4]=Ac.x,i[8]=Di.x,i[1]=pr.y,i[5]=Ac.y,i[9]=Di.y,i[2]=pr.z,i[6]=Ac.z,i[10]=Di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],x=n[7],v=n[11],R=n[15],E=i[0],T=i[4],A=i[8],b=i[12],M=i[1],C=i[5],O=i[9],F=i[13],H=i[2],J=i[6],W=i[10],Q=i[14],K=i[3],xt=i[7],B=i[11],At=i[15];return r[0]=o*E+a*M+l*H+c*K,r[4]=o*T+a*C+l*J+c*xt,r[8]=o*A+a*O+l*W+c*B,r[12]=o*b+a*F+l*Q+c*At,r[1]=h*E+u*M+d*H+f*K,r[5]=h*T+u*C+d*J+f*xt,r[9]=h*A+u*O+d*W+f*B,r[13]=h*b+u*F+d*Q+f*At,r[2]=p*E+_*M+m*H+g*K,r[6]=p*T+_*C+m*J+g*xt,r[10]=p*A+_*O+m*W+g*B,r[14]=p*b+_*F+m*Q+g*At,r[3]=y*E+x*M+v*H+R*K,r[7]=y*T+x*C+v*J+R*xt,r[11]=y*A+x*O+v*W+R*B,r[15]=y*b+x*F+v*Q+R*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15];return p*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+g*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],y=u*m*c-_*d*c+_*l*f-a*m*f-u*l*g+a*d*g,x=p*d*c-h*m*c-p*l*f+o*m*f+h*l*g-o*d*g,v=h*_*c-p*u*c+p*a*f-o*_*f-h*a*g+o*u*g,R=p*u*l-h*_*l-p*a*d+o*_*d+h*a*m-o*u*m,E=e*y+n*x+i*v+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=y*T,t[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*g-n*d*g)*T,t[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*g+n*l*g)*T,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=x*T,t[5]=(h*m*r-p*d*r+p*i*f-e*m*f-h*i*g+e*d*g)*T,t[6]=(p*l*r-o*m*r-p*i*c+e*m*c+o*i*g-e*l*g)*T,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=v*T,t[9]=(p*u*r-h*_*r-p*n*f+e*_*f+h*n*g-e*u*g)*T,t[10]=(o*_*r-p*a*r+p*n*c-e*_*c-o*n*g+e*a*g)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=R*T,t[13]=(h*_*i-p*u*i+p*n*d-e*_*d-h*n*m+e*u*m)*T,t[14]=(p*a*i-o*_*i-p*n*l+e*_*l+o*n*m-e*a*m)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,_=o*h,m=o*u,g=a*u,y=l*c,x=l*h,v=l*u,R=n.x,E=n.y,T=n.z;return i[0]=(1-(_+g))*R,i[1]=(f+v)*R,i[2]=(p-x)*R,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+g))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(p+x)*T,i[9]=(m-y)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Wo.set(i[0],i[1],i[2]).length(),o=Wo.set(i[4],i[5],i[6]).length(),a=Wo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ds.copy(this);let c=1/r,h=1/o,u=1/a;return ds.elements[0]*=c,ds.elements[1]*=c,ds.elements[2]*=c,ds.elements[4]*=h,ds.elements[5]*=h,ds.elements[6]*=h,ds.elements[8]*=u,ds.elements[9]*=u,ds.elements[10]*=u,e.setFromRotationMatrix(ds),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Ys){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,p;if(a===Ys)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ah)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Ys){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,f=(n+i)*h,p,_;if(a===Ys)p=(o+r)*u,_=-2*u;else if(a===ah)p=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wo=new q,ds=new pe,Lx=new q(0,0,0),Dx=new q(1,1,1),pr=new q,Ac=new q,Di=new q,A0=new pe,R0=new Si,Qi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return A0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(A0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return R0.setFromEuler(this),this.setFromQuaternion(R0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var El=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ux=0,C0=new q,Xo=new Si,Gs=new pe,Rc=new q,ol=new q,Nx=new q,Ox=new Si,P0=new q(1,0,0),I0=new q(0,1,0),L0=new q(0,0,1),D0={type:"added"},Fx={type:"removed"},qo={type:"childadded",child:null},af={type:"childremoved",child:null},Ue=class s extends br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new q,e=new Qi,n=new Si,i=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new ge}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new El,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xo.setFromAxisAngle(t,e),this.quaternion.multiply(Xo),this}rotateOnWorldAxis(t,e){return Xo.setFromAxisAngle(t,e),this.quaternion.premultiply(Xo),this}rotateX(t){return this.rotateOnAxis(P0,t)}rotateY(t){return this.rotateOnAxis(I0,t)}rotateZ(t){return this.rotateOnAxis(L0,t)}translateOnAxis(t,e){return C0.copy(t).applyQuaternion(this.quaternion),this.position.add(C0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(P0,t)}translateY(t){return this.translateOnAxis(I0,t)}translateZ(t){return this.translateOnAxis(L0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rc.copy(t):Rc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gs.lookAt(ol,Rc,this.up):Gs.lookAt(Rc,ol,this.up),this.quaternion.setFromRotationMatrix(Gs),i&&(Gs.extractRotation(i.matrixWorld),Xo.setFromRotationMatrix(Gs),this.quaternion.premultiply(Xo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(D0),qo.child=t,this.dispatchEvent(qo),qo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fx),af.child=t,this.dispatchEvent(af),af.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(D0),qo.child=t,this.dispatchEvent(qo),qo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,t,Nx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,Ox,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ue.DEFAULT_UP=new q(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ps=new q,Ws=new q,lf=new q,Xs=new q,Yo=new q,$o=new q,U0=new q,cf=new q,hf=new q,uf=new q,ff=new ze,df=new ze,pf=new ze,vr=class s{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ps.subVectors(t,e),i.cross(ps);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ps.subVectors(i,e),Ws.subVectors(n,e),lf.subVectors(t,e);let o=ps.dot(ps),a=ps.dot(Ws),l=ps.dot(lf),c=Ws.dot(Ws),h=Ws.dot(lf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Xs)===null?!1:Xs.x>=0&&Xs.y>=0&&Xs.x+Xs.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xs.x),l.addScaledVector(o,Xs.y),l.addScaledVector(a,Xs.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ff.setScalar(0),df.setScalar(0),pf.setScalar(0),ff.fromBufferAttribute(t,e),df.fromBufferAttribute(t,n),pf.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ff,r.x),o.addScaledVector(df,r.y),o.addScaledVector(pf,r.z),o}static isFrontFacing(t,e,n,i){return ps.subVectors(n,e),Ws.subVectors(t,e),ps.cross(Ws).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ps.subVectors(this.c,this.b),Ws.subVectors(this.a,this.b),ps.cross(Ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Yo.subVectors(i,n),$o.subVectors(r,n),cf.subVectors(t,n);let l=Yo.dot(cf),c=$o.dot(cf);if(l<=0&&c<=0)return e.copy(n);hf.subVectors(t,i);let h=Yo.dot(hf),u=$o.dot(hf);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Yo,o);uf.subVectors(t,r);let f=Yo.dot(uf),p=$o.dot(uf);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector($o,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return U0.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(U0,a);let g=1/(m+_+d);return o=_*g,a=d*g,e.copy(n).addScaledVector(Yo,o).addScaledVector($o,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},Cc={h:0,s:0,l:0};function mf(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Ce.workingColorSpace){if(t=yp(t,1),e=Pn(e,0,1),n=Pn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=mf(o,r,t+1/3),this.g=mf(o,r,t),this.b=mf(o,r,t-1/3)}return Ce.toWorkingColorSpace(this,i),this}setStyle(t,e=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let n=Kg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}copyLinearToSRGB(t){return this.r=la(t.r),this.g=la(t.g),this.b=la(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Ce.fromWorkingColorSpace(Kn.copy(this),t),Math.round(Pn(Kn.r*255,0,255))*65536+Math.round(Pn(Kn.g*255,0,255))*256+Math.round(Pn(Kn.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(Kn.copy(this),e);let n=Kn.r,i=Kn.g,r=Kn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=Cn){Ce.fromWorkingColorSpace(Kn.copy(this),t);let e=Kn.r,n=Kn.g,i=Kn.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mr),this.setHSL(mr.h+t,mr.s+e,mr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mr),t.getHSL(Cc);let n=vl(mr.h,Cc.h,e),i=vl(mr.s,Cc.s,e),r=vl(mr.l,Cc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new Kt;Kt.NAMES=Kg;var Bx=0,ys=class extends br{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=vs(),this.name="",this.blending=oa,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uf,this.blendDst=Nf,this.blendEquation=no,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==oa&&(n.blending=this.blending),this.side!==Mr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uf&&(n.blendSrc=this.blendSrc),this.blendDst!==Nf&&(n.blendDst=this.blendDst),this.blendEquation!==no&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ua&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Oe=class extends ys{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Og,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Sn=new q,Pc=new St,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yd,this.updateRanges=[],this.gpuType=_s,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pc.fromBufferAttribute(this,e),Pc.applyMatrix3(t),this.setXY(e,Pc.x,Pc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yd&&(t.usage=this.usage),t}};var hh=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var uh=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},zx=0,Ji=new pe,gf=new Ue,Zo=new q,Ui=new Ls,al=new Ls,Hn=new q,Te=class s extends br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jg(t)?uh:hh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ji.makeRotationFromQuaternion(t),this.applyMatrix4(Ji),this}rotateX(t){return Ji.makeRotationX(t),this.applyMatrix4(Ji),this}rotateY(t){return Ji.makeRotationY(t),this.applyMatrix4(Ji),this}rotateZ(t){return Ji.makeRotationZ(t),this.applyMatrix4(Ji),this}translate(t,e,n){return Ji.makeTranslation(t,e,n),this.applyMatrix4(Ji),this}scale(t,e,n){return Ji.makeScale(t,e,n),this.applyMatrix4(Ji),this}lookAt(t){return gf.lookAt(t),gf.updateMatrix(),this.applyMatrix4(gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zo).negate(),this.translate(Zo.x,Zo.y,Zo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];al.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(Ui.min,al.min),Ui.expandByPoint(Hn),Hn.addVectors(Ui.max,al.max),Ui.expandByPoint(Hn)):(Ui.expandByPoint(al.min),Ui.expandByPoint(al.max))}Ui.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Hn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Hn.fromBufferAttribute(a,c),l&&(Zo.fromBufferAttribute(t,c),Hn.add(Zo)),i=Math.max(i,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new q,l[A]=new q;let c=new q,h=new q,u=new q,d=new St,f=new St,p=new St,_=new q,m=new q;function g(A,b,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),a[A].add(_),a[b].add(_),a[M].add(_),l[A].add(m),l[b].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,b=y.length;A<b;++A){let M=y[A],C=M.start,O=M.count;for(let F=C,H=C+O;F<H;F+=3)g(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let x=new q,v=new q,R=new q,E=new q;function T(A){R.fromBufferAttribute(i,A),E.copy(R);let b=a[A];x.copy(b),x.sub(R.multiplyScalar(R.dot(b))).normalize(),v.crossVectors(E,b);let C=v.dot(l[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,C)}for(let A=0,b=y.length;A<b;++A){let M=y[A],C=M.start,O=M.count;for(let F=C,H=C+O;F<H;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new q,r=new q,o=new q,a=new q,l=new q,c=new q,h=new q,u=new q;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Hn.fromBufferAttribute(t,e),Hn.normalize(),t.setXYZ(e,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new De(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},N0=new pe,Kr=new ao,Ic=new xs,O0=new q,Lc=new q,Dc=new q,Uc=new q,_f=new q,Nc=new q,F0=new q,Oc=new q,ee=class extends Ue{constructor(t=new Te,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Nc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(_f.fromBufferAttribute(u,t),o?Nc.addScaledVector(_f,h):Nc.addScaledVector(_f.sub(e),h))}e.add(Nc)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(r),Kr.copy(t.ray).recast(t.near),!(Ic.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(Ic,O0)===null||Kr.origin.distanceToSquared(O0)>(t.far-t.near)**2))&&(N0.copy(r).invert(),Kr.copy(t.ray).applyMatrix4(N0),!(n.boundingBox!==null&&Kr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Kr)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,R=x;v<R;v+=3){let E=a.getX(v),T=a.getX(v+1),A=a.getX(v+2);i=Fc(this,g,t,n,c,h,u,E,T,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);i=Fc(this,o,t,n,c,h,u,y,x,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,R=x;v<R;v+=3){let E=v,T=v+1,A=v+2;i=Fc(this,g,t,n,c,h,u,E,T,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=m,x=m+1,v=m+2;i=Fc(this,o,t,n,c,h,u,y,x,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function kx(s,t,e,n,i,r,o,a){let l;if(t.side===En?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Mr,a),l===null)return null;Oc.copy(a),Oc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Oc);return c<e.near||c>e.far?null:{distance:c,point:Oc.clone(),object:s}}function Fc(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Lc),s.getVertexPosition(l,Dc),s.getVertexPosition(c,Uc);let h=kx(s,t,e,n,Lc,Dc,Uc,F0);if(h){let u=new q;vr.getBarycoord(F0,Lc,Dc,Uc,u),i&&(h.uv=vr.getInterpolatedAttribute(i,a,l,c,u,new St)),r&&(h.uv1=vr.getInterpolatedAttribute(r,a,l,c,u,new St)),o&&(h.normal=vr.getInterpolatedAttribute(o,a,l,c,u,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new q,materialIndex:0};vr.getNormal(Lc,Dc,Uc,d.normal),h.face=d,h.barycoord=u}return h}var hn=class s extends Te{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function p(_,m,g,y,x,v,R,E,T,A,b){let M=v/T,C=R/A,O=v/2,F=R/2,H=E/2,J=T+1,W=A+1,Q=0,K=0,xt=new q;for(let B=0;B<W;B++){let At=B*C-F;for(let z=0;z<J;z++){let et=z*M-O;xt[_]=et*y,xt[m]=At*x,xt[g]=H,c.push(xt.x,xt.y,xt.z),xt[_]=0,xt[m]=0,xt[g]=E>0?1:-1,h.push(xt.x,xt.y,xt.z),u.push(z/T),u.push(1-B/A),Q+=1}}for(let B=0;B<A;B++)for(let At=0;At<T;At++){let z=d+At+J*B,et=d+At+J*(B+1),I=d+(At+1)+J*(B+1),k=d+(At+1)+J*B;l.push(z,et,k),l.push(et,I,k),K+=6}a.addGroup(f,K,b),f+=K,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _a(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ci(s){let t={};for(let e=0;e<s.length;e++){let n=_a(s[e]);for(let i in n)t[i]=n[i]}return t}function Hx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Qg(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Rr={clone:_a,merge:ci},Vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends ys{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vx,this.fragmentShader=Gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_a(t.uniforms),this.uniformsGroups=Hx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},fh=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Ys}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gr=new q,B0=new St,z0=new St,rn=class extends fh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gr.x,gr.y).multiplyScalar(-t/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-t/gr.z)}getViewSize(t,e){return this.getViewBounds(t,B0,z0),e.subVectors(z0,B0)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_l*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Jo=-90,Ko=1,Ed=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(Jo,Ko,t,e);i.layers=this.layers,this.add(i);let r=new rn(Jo,Ko,t,e);r.layers=this.layers,this.add(r);let o=new rn(Jo,Ko,t,e);o.layers=this.layers,this.add(o);let a=new rn(Jo,Ko,t,e);a.layers=this.layers,this.add(a);let l=new rn(Jo,Ko,t,e);l.layers=this.layers,this.add(l);let c=new rn(Jo,Ko,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ys)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ah)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dh=class extends hi{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:fa,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Td=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new dh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ps}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hn(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:_a(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Is});r.uniforms.tEquirect.value=e;let o=new ee(i,r),a=e.minFilter;return e.minFilter===ro&&(e.minFilter=Ps),new Ed(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},vf=new q,Wx=new q,Xx=new ge,ms=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=vf.subVectors(n,e).cross(Wx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(vf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xx.getNormalMatrix(t),i=this.coplanarPoint(vf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qr=new xs,Bc=new q,Tl=class{constructor(t=new ms,e=new ms,n=new ms,i=new ms,r=new ms,o=new ms){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ys){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],_=i[10],m=i[11],g=i[12],y=i[13],x=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,m-f,v-g).normalize(),n[1].setComponents(l+r,d+c,m+f,v+g).normalize(),n[2].setComponents(l+o,d+h,m+p,v+y).normalize(),n[3].setComponents(l-o,d-h,m-p,v-y).normalize(),n[4].setComponents(l-a,d-u,m-_,v-x).normalize(),e===Ys)n[5].setComponents(l+a,d+u,m+_,v+x).normalize();else if(e===ah)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(t){return Qr.center.set(0,0,0),Qr.radius=.7071067811865476,Qr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Bc.x=i.normal.x>0?t.max.x:t.min.x,Bc.y=i.normal.y>0?t.max.y:t.min.y,Bc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Bc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jg(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function qx(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var ve=class s extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let x=0;x<c;x++){let v=x*u-r;p.push(v,-y,0),_.push(0,0,1),m.push(x/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let x=y+c*g,v=y+c*(g+1),R=y+1+c*(g+1),E=y+1+c*g;f.push(x,v,E),f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$x=`#ifdef USE_ALPHAHASH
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
#endif`,Zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jx=`#ifdef USE_AOMAP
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
#endif`,ty=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ey=`#ifdef USE_BATCHING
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
#endif`,ny=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ry=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oy=`#ifdef USE_IRIDESCENCE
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
#endif`,ay=`#ifdef USE_BUMPMAP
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
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gy=`#define PI 3.141592653589793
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
} // validated`,_y=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vy=`vec3 transformedNormal = objectNormal;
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
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,My=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,by=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ty=`#ifdef USE_ENVMAP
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
#endif`,wy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uy=`#ifdef USE_GRADIENTMAP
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
}`,Ny=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Oy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,By=`uniform bool receiveShadow;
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
#endif`,zy=`#ifdef USE_ENVMAP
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
#endif`,ky=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wy=`PhysicalMaterial material;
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
#endif`,Xy=`struct PhysicalMaterial {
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
}`,qy=`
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,$y=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ky=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nM=`#if defined( USE_POINTS_UV )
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
#endif`,iM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,aM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lM=`#ifdef USE_MORPHTARGETS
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
#endif`,cM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mM=`#ifdef USE_NORMALMAP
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
#endif`,gM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_M=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,IM=`float getShadowMask() {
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
}`,LM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DM=`#ifdef USE_SKINNING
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
#endif`,UM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NM=`#ifdef USE_SKINNING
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
#endif`,OM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kM=`#ifdef USE_TRANSMISSION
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
#endif`,HM=`#ifdef USE_TRANSMISSION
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
#endif`,VM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YM=`uniform sampler2D t2D;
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
}`,$M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,JM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QM=`#include <common>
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
}`,jM=`#if DEPTH_PACKING == 3200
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
}`,tb=`#define DISTANCE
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
}`,eb=`#define DISTANCE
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
}`,nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ib=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sb=`uniform float scale;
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
}`,rb=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,ab=`uniform vec3 diffuse;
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
}`,lb=`#define LAMBERT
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
}`,cb=`#define LAMBERT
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
}`,hb=`#define MATCAP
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
}`,ub=`#define MATCAP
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
}`,fb=`#define NORMAL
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
}`,db=`#define NORMAL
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
}`,pb=`#define PHONG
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
}`,mb=`#define PHONG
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
}`,gb=`#define STANDARD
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
}`,_b=`#define STANDARD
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
}`,vb=`#define TOON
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
}`,xb=`#define TOON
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
}`,yb=`uniform float size;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,bb=`#include <common>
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
}`,Sb=`uniform vec3 color;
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
}`,Eb=`uniform float rotation;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Yx,alphahash_pars_fragment:$x,alphamap_fragment:Zx,alphamap_pars_fragment:Jx,alphatest_fragment:Kx,alphatest_pars_fragment:Qx,aomap_fragment:jx,aomap_pars_fragment:ty,batching_pars_vertex:ey,batching_vertex:ny,begin_vertex:iy,beginnormal_vertex:sy,bsdfs:ry,iridescence_fragment:oy,bumpmap_pars_fragment:ay,clipping_planes_fragment:ly,clipping_planes_pars_fragment:cy,clipping_planes_pars_vertex:hy,clipping_planes_vertex:uy,color_fragment:fy,color_pars_fragment:dy,color_pars_vertex:py,color_vertex:my,common:gy,cube_uv_reflection_fragment:_y,defaultnormal_vertex:vy,displacementmap_pars_vertex:xy,displacementmap_vertex:yy,emissivemap_fragment:My,emissivemap_pars_fragment:by,colorspace_fragment:Sy,colorspace_pars_fragment:Ey,envmap_fragment:Ty,envmap_common_pars_fragment:wy,envmap_pars_fragment:Ay,envmap_pars_vertex:Ry,envmap_physical_pars_fragment:zy,envmap_vertex:Cy,fog_vertex:Py,fog_pars_vertex:Iy,fog_fragment:Ly,fog_pars_fragment:Dy,gradientmap_pars_fragment:Uy,lightmap_pars_fragment:Ny,lights_lambert_fragment:Oy,lights_lambert_pars_fragment:Fy,lights_pars_begin:By,lights_toon_fragment:ky,lights_toon_pars_fragment:Hy,lights_phong_fragment:Vy,lights_phong_pars_fragment:Gy,lights_physical_fragment:Wy,lights_physical_pars_fragment:Xy,lights_fragment_begin:qy,lights_fragment_maps:Yy,lights_fragment_end:$y,logdepthbuf_fragment:Zy,logdepthbuf_pars_fragment:Jy,logdepthbuf_pars_vertex:Ky,logdepthbuf_vertex:Qy,map_fragment:jy,map_pars_fragment:tM,map_particle_fragment:eM,map_particle_pars_fragment:nM,metalnessmap_fragment:iM,metalnessmap_pars_fragment:sM,morphinstance_vertex:rM,morphcolor_vertex:oM,morphnormal_vertex:aM,morphtarget_pars_vertex:lM,morphtarget_vertex:cM,normal_fragment_begin:hM,normal_fragment_maps:uM,normal_pars_fragment:fM,normal_pars_vertex:dM,normal_vertex:pM,normalmap_pars_fragment:mM,clearcoat_normal_fragment_begin:gM,clearcoat_normal_fragment_maps:_M,clearcoat_pars_fragment:vM,iridescence_pars_fragment:xM,opaque_fragment:yM,packing:MM,premultiplied_alpha_fragment:bM,project_vertex:SM,dithering_fragment:EM,dithering_pars_fragment:TM,roughnessmap_fragment:wM,roughnessmap_pars_fragment:AM,shadowmap_pars_fragment:RM,shadowmap_pars_vertex:CM,shadowmap_vertex:PM,shadowmask_pars_fragment:IM,skinbase_vertex:LM,skinning_pars_vertex:DM,skinning_vertex:UM,skinnormal_vertex:NM,specularmap_fragment:OM,specularmap_pars_fragment:FM,tonemapping_fragment:BM,tonemapping_pars_fragment:zM,transmission_fragment:kM,transmission_pars_fragment:HM,uv_pars_fragment:VM,uv_pars_vertex:GM,uv_vertex:WM,worldpos_vertex:XM,background_vert:qM,background_frag:YM,backgroundCube_vert:$M,backgroundCube_frag:ZM,cube_vert:JM,cube_frag:KM,depth_vert:QM,depth_frag:jM,distanceRGBA_vert:tb,distanceRGBA_frag:eb,equirect_vert:nb,equirect_frag:ib,linedashed_vert:sb,linedashed_frag:rb,meshbasic_vert:ob,meshbasic_frag:ab,meshlambert_vert:lb,meshlambert_frag:cb,meshmatcap_vert:hb,meshmatcap_frag:ub,meshnormal_vert:fb,meshnormal_frag:db,meshphong_vert:pb,meshphong_frag:mb,meshphysical_vert:gb,meshphysical_frag:_b,meshtoon_vert:vb,meshtoon_frag:xb,points_vert:yb,points_frag:Mb,shadow_vert:bb,shadow_frag:Sb,sprite_vert:Eb,sprite_frag:Tb},Vt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Cs={basic:{uniforms:ci([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:ci([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:ci([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:ci([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:ci([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:ci([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:ci([Vt.points,Vt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:ci([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:ci([Vt.common,Vt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:ci([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:ci([Vt.sprite,Vt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:ci([Vt.common,Vt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:ci([Vt.lights,Vt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Cs.physical={uniforms:ci([Cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var zc={r:0,b:0,g:0},jr=new Qi,wb=new pe;function Ab(s,t,e,n,i,r,o){let a=new Kt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1,v=p(y);v===null?g(a,l):v&&v.isColor&&(g(v,1),x=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){let v=p(x);v&&(v.isCubeTexture||v.mapping===Nh)?(h===void 0&&(h=new ee(new hn(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:_a(Cs.backgroundCube.uniforms),vertexShader:Cs.backgroundCube.vertexShader,fragmentShader:Cs.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),jr.copy(x.backgroundRotation),jr.x*=-1,jr.y*=-1,jr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wb.makeRotationFromEuler(jr)),h.material.toneMapped=Ce.getTransfer(v.colorSpace)!==Xe,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ee(new ve(2,2),new Qe({name:"BackgroundMaterial",uniforms:_a(Cs.background.uniforms),vertexShader:Cs.background.vertexShader,fragmentShader:Cs.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(v.colorSpace)!==Xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,x){y.getRGB(zc,Qg(s)),n.buffers.color.setClear(zc.r,zc.g,zc.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(a,l)},render:_,addToRenderList:m}}function Rb(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,C,O,F,H){let J=!1,W=u(F,O,C);r!==W&&(r=W,c(r.object)),J=f(M,F,O,H),J&&p(M,F,O,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(M,C,O,F),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,C,O){let F=O.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let J=H[C.id];J===void 0&&(J={},H[C.id]=J);let W=J[F];return W===void 0&&(W=d(l()),J[F]=W),W}function d(M){let C=[],O=[],F=[];for(let H=0;H<e;H++)C[H]=0,O[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,C,O,F){let H=r.attributes,J=C.attributes,W=0,Q=O.getAttributes();for(let K in Q)if(Q[K].location>=0){let B=H[K],At=J[K];if(At===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(At=M.instanceColor)),B===void 0||B.attribute!==At||At&&B.data!==At.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function p(M,C,O,F){let H={},J=C.attributes,W=0,Q=O.getAttributes();for(let K in Q)if(Q[K].location>=0){let B=J[K];B===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(B=M.instanceColor));let At={};At.attribute=B,B&&B.data&&(At.data=B.data),H[K]=At,W++}r.attributes=H,r.attributesNum=W,r.index=F}function _(){let M=r.newAttributes;for(let C=0,O=M.length;C<O;C++)M[C]=0}function m(M){g(M,0)}function g(M,C){let O=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;O[M]=1,F[M]===0&&(s.enableVertexAttribArray(M),F[M]=1),H[M]!==C&&(s.vertexAttribDivisor(M,C),H[M]=C)}function y(){let M=r.newAttributes,C=r.enabledAttributes;for(let O=0,F=C.length;O<F;O++)C[O]!==M[O]&&(s.disableVertexAttribArray(O),C[O]=0)}function x(M,C,O,F,H,J,W){W===!0?s.vertexAttribIPointer(M,C,O,H,J):s.vertexAttribPointer(M,C,O,F,H,J)}function v(M,C,O,F){_();let H=F.attributes,J=O.getAttributes(),W=C.defaultAttributeValues;for(let Q in J){let K=J[Q];if(K.location>=0){let xt=H[Q];if(xt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor)),xt!==void 0){let B=xt.normalized,At=xt.itemSize,z=t.get(xt);if(z===void 0)continue;let et=z.buffer,I=z.type,k=z.bytesPerElement,G=I===s.INT||I===s.UNSIGNED_INT||xt.gpuType===dp;if(xt.isInterleavedBufferAttribute){let V=xt.data,_t=V.stride,mt=xt.offset;if(V.isInstancedInterleavedBuffer){for(let wt=0;wt<K.locationSize;wt++)g(K.location+wt,V.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let wt=0;wt<K.locationSize;wt++)m(K.location+wt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let wt=0;wt<K.locationSize;wt++)x(K.location+wt,At/K.locationSize,I,B,_t*k,(mt+At/K.locationSize*wt)*k,G)}else{if(xt.isInstancedBufferAttribute){for(let V=0;V<K.locationSize;V++)g(K.location+V,xt.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let V=0;V<K.locationSize;V++)m(K.location+V);s.bindBuffer(s.ARRAY_BUFFER,et);for(let V=0;V<K.locationSize;V++)x(K.location+V,At/K.locationSize,I,B,At*k,At/K.locationSize*V*k,G)}}else if(W!==void 0){let B=W[Q];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(K.location,B);break;case 3:s.vertexAttrib3fv(K.location,B);break;case 4:s.vertexAttrib4fv(K.location,B);break;default:s.vertexAttrib1fv(K.location,B)}}}}y()}function R(){A();for(let M in n){let C=n[M];for(let O in C){let F=C[O];for(let H in F)h(F[H].object),delete F[H];delete C[O]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let O in C){let F=C[O];for(let H in F)h(F[H].object),delete F[H];delete C[O]}delete n[M.id]}function T(M){for(let C in n){let O=n[C];if(O[M.id]===void 0)continue;let F=O[M.id];for(let H in F)h(F[H].object),delete F[H];delete O[M.id]}}function A(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Cb(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*d[_];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Pb(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Ki&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Zs&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==_s&&!A)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:R,maxSamples:E}}function Ib(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ms,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,x=y*4,v=g.clippingState||null;l.value=v,v=h(p,d,x,f);for(let R=0;R!==x;++R)v[R]=e[R];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Lb(s){let t=new WeakMap;function e(o,a){return a===Gf?o.mapping=fa:a===Wf&&(o.mapping=da),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gf||a===Wf)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Td(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var va=class extends fh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sa=4,k0=[.125,.215,.35,.446,.526,.582],io=20,xf=new va,H0=new Kt,yf=null,Mf=0,bf=0,Sf=!1,eo=(1+Math.sqrt(5))/2,Qo=1/eo,V0=[new q(-eo,Qo,0),new q(eo,Qo,0),new q(-Qo,0,eo),new q(Qo,0,eo),new q(0,eo,-Qo),new q(0,eo,Qo),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],xa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){yf=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),bf=this._renderer.getActiveMipmapLevel(),Sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yf,Mf,bf),this._renderer.xr.enabled=Sf,t.scissorTest=!1,kc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fa||t.mapping===da?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yf=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),bf=this._renderer.getActiveMipmapLevel(),Sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ps,minFilter:Ps,generateMipmaps:!1,type:Fi,format:Ki,colorSpace:Aa,depthBuffer:!1},i=G0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=G0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Db(r)),this._blurMaterial=Ub(r,t,e)}return i}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,xf)}_sceneToCubeUV(t,e,n,i){let a=new rn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(H0),h.toneMapping=xr,h.autoClear=!1;let f=new Oe({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),p=new ee(new hn,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(H0),_=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):y===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let x=this._cubeSize;kc(i,y*x,g>2?x:0,x,x),h.setRenderTarget(i),_&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===fa||t.mapping===da;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=X0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=W0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;kc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,xf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=V0[(i-r-1)%V0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ee(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*io-1),_=r/p,m=isFinite(r)?1+Math.floor(h*_):io;m>io&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${io}`);let g=[],y=0;for(let T=0;T<io;++T){let A=T/_,b=Math.exp(-A*A/2);g.push(b),T===0?y+=b:T<m&&(y+=2*b)}for(let T=0;T<g.length;T++)g[T]=g[T]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;let v=this._sizeLods[i],R=3*v*(i>x-sa?i-x+sa:0),E=4*(this._cubeSize-v);kc(e,R,E,3*v,2*v),l.setRenderTarget(e),l.render(u,xf)}};function Db(s){let t=[],e=[],n=[],i=s,r=s-sa+1+k0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-sa?l=k0[o-s+sa-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,_=3,m=2,g=1,y=new Float32Array(_*p*f),x=new Float32Array(m*p*f),v=new Float32Array(g*p*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,A=E>2?0:-1,b=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(b,_*p*E),x.set(d,m*p*E);let M=[E,E,E,E,E,E];v.set(M,g*p*E)}let R=new Te;R.setAttribute("position",new De(y,_)),R.setAttribute("uv",new De(x,m)),R.setAttribute("faceIndex",new De(v,g)),t.push(R),i>sa&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function G0(s,t,e){let n=new qn(s,t,e);return n.texture.mapping=Nh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kc(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ub(s,t,e){let n=new Float32Array(io),i=new q(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:io,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Mp(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function W0(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mp(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function X0(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Mp(){return`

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
	`}function Nb(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Gf||l===Wf,h=l===fa||l===da;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new xa(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new xa(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ob(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ml("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fb(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let _=d.morphAttributes[p];for(let m=0,g=_.length;m<g;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let _=f[p];for(let m=0,g=_.length;m<g;m++)t.update(_[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,p=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let x=0,v=y.length;x<v;x+=3){let R=y[x+0],E=y[x+1],T=y[x+2];d.push(R,E,E,T,T,R)}}else if(p!==void 0){let y=p.array;_=p.version;for(let x=0,v=y.length/3-1;x<v;x+=3){let R=x+0,E=x+1,T=x+2;d.push(R,E,E,T,T,R)}}else return;let m=new(Jg(d)?uh:hh)(d,1);m.version=_;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Bb(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];e.update(m,n,1)}function u(d,f,p,_){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)c(d[g]/o,f[g],_[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,p);let g=0;for(let y=0;y<p;y++)g+=f[y]*_[y];e.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zb(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function kb(s,t,e){let n=new WeakMap,i=new ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;f===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*R*4*u),T=new ch(E,v,R,u);T.type=_s,T.needsUpdate=!0;let A=x*4;for(let M=0;M<u;M++){let C=m[M],O=g[M],F=y[M],H=v*R*4*M;for(let J=0;J<C.count;J++){let W=J*A;f===!0&&(i.fromBufferAttribute(C,J),E[H+W+0]=i.x,E[H+W+1]=i.y,E[H+W+2]=i.z,E[H+W+3]=0),p===!0&&(i.fromBufferAttribute(O,J),E[H+W+4]=i.x,E[H+W+5]=i.y,E[H+W+6]=i.z,E[H+W+7]=0),_===!0&&(i.fromBufferAttribute(F,J),E[H+W+8]=i.x,E[H+W+9]=i.y,E[H+W+10]=i.z,E[H+W+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new St(v,R)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Hb(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ph=class extends hi{constructor(t,e,n,i,r,o,a,l,c,h=aa){if(h!==aa&&h!==ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===aa&&(n=oo),n===void 0&&h===ma&&(n=pa),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ni,this.minFilter=l!==void 0?l:Ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},t_=new hi,q0=new ph(1,1),e_=new ch,n_=new Sd,i_=new dh,Y0=[],$0=[],Z0=new Float32Array(16),J0=new Float32Array(9),K0=new Float32Array(4);function Ra(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Y0[i];if(r===void 0&&(r=new Float32Array(i),Y0[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function In(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ln(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Fh(s,t){let e=$0[t];e===void 0&&(e=new Int32Array(t),$0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Vb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;s.uniform2fv(this.addr,t),Ln(e,t)}}function Wb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;s.uniform3fv(this.addr,t),Ln(e,t)}}function Xb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;s.uniform4fv(this.addr,t),Ln(e,t)}}function qb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;K0.set(n),s.uniformMatrix2fv(this.addr,!1,K0),Ln(e,n)}}function Yb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;J0.set(n),s.uniformMatrix3fv(this.addr,!1,J0),Ln(e,n)}}function $b(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;Z0.set(n),s.uniformMatrix4fv(this.addr,!1,Z0),Ln(e,n)}}function Zb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Jb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;s.uniform2iv(this.addr,t),Ln(e,t)}}function Kb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;s.uniform3iv(this.addr,t),Ln(e,t)}}function Qb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;s.uniform4iv(this.addr,t),Ln(e,t)}}function jb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function t2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;s.uniform2uiv(this.addr,t),Ln(e,t)}}function e2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;s.uniform3uiv(this.addr,t),Ln(e,t)}}function n2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;s.uniform4uiv(this.addr,t),Ln(e,t)}}function i2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(q0.compareFunction=$g,r=q0):r=t_,e.setTexture2D(t||r,i)}function s2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||n_,i)}function r2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||i_,i)}function o2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||e_,i)}function a2(s){switch(s){case 5126:return Vb;case 35664:return Gb;case 35665:return Wb;case 35666:return Xb;case 35674:return qb;case 35675:return Yb;case 35676:return $b;case 5124:case 35670:return Zb;case 35667:case 35671:return Jb;case 35668:case 35672:return Kb;case 35669:case 35673:return Qb;case 5125:return jb;case 36294:return t2;case 36295:return e2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return i2;case 35679:case 36299:case 36307:return s2;case 35680:case 36300:case 36308:case 36293:return r2;case 36289:case 36303:case 36311:case 36292:return o2}}function l2(s,t){s.uniform1fv(this.addr,t)}function c2(s,t){let e=Ra(t,this.size,2);s.uniform2fv(this.addr,e)}function h2(s,t){let e=Ra(t,this.size,3);s.uniform3fv(this.addr,e)}function u2(s,t){let e=Ra(t,this.size,4);s.uniform4fv(this.addr,e)}function f2(s,t){let e=Ra(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function d2(s,t){let e=Ra(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function p2(s,t){let e=Ra(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function m2(s,t){s.uniform1iv(this.addr,t)}function g2(s,t){s.uniform2iv(this.addr,t)}function _2(s,t){s.uniform3iv(this.addr,t)}function v2(s,t){s.uniform4iv(this.addr,t)}function x2(s,t){s.uniform1uiv(this.addr,t)}function y2(s,t){s.uniform2uiv(this.addr,t)}function M2(s,t){s.uniform3uiv(this.addr,t)}function b2(s,t){s.uniform4uiv(this.addr,t)}function S2(s,t,e){let n=this.cache,i=t.length,r=Fh(e,i);In(n,r)||(s.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||t_,r[o])}function E2(s,t,e){let n=this.cache,i=t.length,r=Fh(e,i);In(n,r)||(s.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||n_,r[o])}function T2(s,t,e){let n=this.cache,i=t.length,r=Fh(e,i);In(n,r)||(s.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||i_,r[o])}function w2(s,t,e){let n=this.cache,i=t.length,r=Fh(e,i);In(n,r)||(s.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||e_,r[o])}function A2(s){switch(s){case 5126:return l2;case 35664:return c2;case 35665:return h2;case 35666:return u2;case 35674:return f2;case 35675:return d2;case 35676:return p2;case 5124:case 35670:return m2;case 35667:case 35671:return g2;case 35668:case 35672:return _2;case 35669:case 35673:return v2;case 5125:return x2;case 36294:return y2;case 36295:return M2;case 36296:return b2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return T2;case 36289:case 36303:case 36311:case 36292:return w2}}var wd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a2(e.type)}},Ad=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A2(e.type)}},Rd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Ef=/(\w+)(\])?(\[|\.)?/g;function Q0(s,t){s.seq.push(t),s.map[t.id]=t}function R2(s,t,e){let n=s.name,i=n.length;for(Ef.lastIndex=0;;){let r=Ef.exec(n),o=Ef.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Q0(e,c===void 0?new wd(a,s,t):new Ad(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Rd(a),Q0(e,u)),e=u}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);R2(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function j0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var C2=37297,P2=0;function I2(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var tg=new ge;function L2(s){Ce._getMatrix(tg,Ce.workingColorSpace,s);let t=`mat3( ${tg.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(s)){case Oh:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function eg(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+I2(s.getShaderSource(t),o)}else return i}function D2(s,t){let e=L2(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U2(s,t){let e;switch(t){case lp:e="Linear";break;case cp:e="Reinhard";break;case hp:e="Cineon";break;case Ul:e="ACESFilmic";break;case up:e="AgX";break;case fp:e="Neutral";break;case J1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hc=new q;function N2(){Ce.getLuminanceCoefficients(Hc);let s=Hc.x.toFixed(4),t=Hc.y.toFixed(4),e=Hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function F2(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B2(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function gl(s){return s!==""}function ng(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ig(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(s){return s.replace(z2,H2)}var k2=new Map;function H2(s,t){let e=_e[t];if(e===void 0){let n=k2.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cd(e)}var V2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sg(s){return s.replace(V2,G2)}function G2(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function rg(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function W2(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ng?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ap?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qs&&(t="SHADOWMAP_TYPE_VSM"),t}function X2(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fa:case da:t="ENVMAP_TYPE_CUBE";break;case Nh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q2(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===da&&(t="ENVMAP_MODE_REFRACTION"),t}function Y2(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Og:t="ENVMAP_BLENDING_MULTIPLY";break;case $1:t="ENVMAP_BLENDING_MIX";break;case Z1:t="ENVMAP_BLENDING_ADD";break}return t}function $2(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Z2(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=W2(e),c=X2(e),h=q2(e),u=Y2(e),d=$2(e),f=O2(e),p=F2(r),_=i.createProgram(),m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(gl).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(gl).join(`
`),g.length>0&&(g+=`
`)):(m=[rg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),g=[rg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xr?"#define TONE_MAPPING":"",e.toneMapping!==xr?_e.tonemapping_pars_fragment:"",e.toneMapping!==xr?U2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,D2("linearToOutputTexel",e.outputColorSpace),N2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gl).join(`
`)),o=Cd(o),o=ng(o,e),o=ig(o,e),a=Cd(a),a=ng(a,e),a=ig(a,e),o=sg(o),a=sg(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===v0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===v0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=y+m+o,v=y+g+a,R=j0(i,i.VERTEX_SHADER,x),E=j0(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(C){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(R).trim(),H=i.getShaderInfoLog(E).trim(),J=!0,W=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,E);else{let Q=eg(i,R,"vertex"),K=eg(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+Q+`
`+K)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||H==="")&&(W=!1);W&&(C.diagnostics={runnable:J,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:g}})}i.deleteShader(R),i.deleteShader(E),A=new ca(i,_),b=B2(i,_)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,C2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}var J2=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Id(t),e.set(t,n)),n}},Id=class{constructor(t){this.id=J2++,this.code=t,this.usedTimes=0}};function K2(s,t,e,n,i,r,o){let a=new El,l=new Pd,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,C,O,F){let H=O.fog,J=F.geometry,W=b.isMeshStandardMaterial?O.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),K=Q&&Q.mapping===Nh?Q.image.height:null,xt=p[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let B=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,At=B!==void 0?B.length:0,z=0;J.morphAttributes.position!==void 0&&(z=1),J.morphAttributes.normal!==void 0&&(z=2),J.morphAttributes.color!==void 0&&(z=3);let et,I,k,G;if(xt){let gt=Cs[xt];et=gt.vertexShader,I=gt.fragmentShader}else et=b.vertexShader,I=b.fragmentShader,l.update(b),k=l.getVertexShaderID(b),G=l.getFragmentShaderID(b);let V=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),mt=F.isInstancedMesh===!0,wt=F.isBatchedMesh===!0,Lt=!!b.map,ut=!!b.matcap,N=!!Q,D=!!b.aoMap,vt=!!b.lightMap,lt=!!b.bumpMap,$=!!b.normalMap,yt=!!b.displacementMap,it=!!b.emissiveMap,st=!!b.metalnessMap,w=!!b.roughnessMap,S=b.anisotropy>0,Z=b.clearcoat>0,ot=b.dispersion>0,ft=b.iridescence>0,ct=b.sheen>0,Ct=b.transmission>0,Rt=S&&!!b.anisotropyMap,It=Z&&!!b.clearcoatMap,Zt=Z&&!!b.clearcoatNormalMap,U=Z&&!!b.clearcoatRoughnessMap,Y=ft&&!!b.iridescenceMap,X=ft&&!!b.iridescenceThicknessMap,tt=ct&&!!b.sheenColorMap,at=ct&&!!b.sheenRoughnessMap,Mt=!!b.specularMap,Pt=!!b.specularColorMap,Ut=!!b.specularIntensityMap,L=Ct&&!!b.transmissionMap,Et=Ct&&!!b.thicknessMap,nt=!!b.gradientMap,pt=!!b.alphaMap,Tt=b.alphaTest>0,Ft=!!b.alphaHash,Gt=!!b.extensions,re=xr;b.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(re=s.toneMapping);let Me={shaderID:xt,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:I,defines:b.defines,customVertexShaderID:k,customFragmentShaderID:G,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:wt,batchingColor:wt&&F._colorsTexture!==null,instancing:mt,instancingColor:mt&&F.instanceColor!==null,instancingMorph:mt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?s.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Aa,alphaToCoverage:!!b.alphaToCoverage,map:Lt,matcap:ut,envMap:N,envMapMode:N&&Q.mapping,envMapCubeUVHeight:K,aoMap:D,lightMap:vt,bumpMap:lt,normalMap:$,displacementMap:d&&yt,emissiveMap:it,normalMapObjectSpace:$&&b.normalMapType===ex,normalMapTangentSpace:$&&b.normalMapType===Yg,metalnessMap:st,roughnessMap:w,anisotropy:S,anisotropyMap:Rt,clearcoat:Z,clearcoatMap:It,clearcoatNormalMap:Zt,clearcoatRoughnessMap:U,dispersion:ot,iridescence:ft,iridescenceMap:Y,iridescenceThicknessMap:X,sheen:ct,sheenColorMap:tt,sheenRoughnessMap:at,specularMap:Mt,specularColorMap:Pt,specularIntensityMap:Ut,transmission:Ct,transmissionMap:L,thicknessMap:Et,gradientMap:nt,opaque:b.transparent===!1&&b.blending===oa&&b.alphaToCoverage===!1,alphaMap:pt,alphaTest:Tt,alphaHash:Ft,combine:b.combine,mapUv:Lt&&_(b.map.channel),aoMapUv:D&&_(b.aoMap.channel),lightMapUv:vt&&_(b.lightMap.channel),bumpMapUv:lt&&_(b.bumpMap.channel),normalMapUv:$&&_(b.normalMap.channel),displacementMapUv:yt&&_(b.displacementMap.channel),emissiveMapUv:it&&_(b.emissiveMap.channel),metalnessMapUv:st&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:Rt&&_(b.anisotropyMap.channel),clearcoatMapUv:It&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:X&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:at&&_(b.sheenRoughnessMap.channel),specularMapUv:Mt&&_(b.specularMap.channel),specularColorMapUv:Pt&&_(b.specularColorMap.channel),specularIntensityMapUv:Ut&&_(b.specularIntensityMap.channel),transmissionMapUv:L&&_(b.transmissionMap.channel),thicknessMapUv:Et&&_(b.thicknessMap.channel),alphaMapUv:pt&&_(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&($||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!J.attributes.uv&&(Lt||pt),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_t,skinning:F.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:z,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,decodeVideoTexture:Lt&&b.map.isVideoTexture===!0&&Ce.getTransfer(b.map.colorSpace)===Xe,decodeVideoTextureEmissive:it&&b.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(b.emissiveMap.colorSpace)===Xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Pe,flipSided:b.side===En,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Gt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&b.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function g(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(M,b),x(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let M=p[b.type],C;if(M){let O=Cs[M];C=Rr.clone(O.uniforms)}else C=b.uniforms;return C}function R(b,M){let C;for(let O=0,F=h.length;O<F;O++){let H=h[O];if(H.cacheKey===M){C=H,++C.usedTimes;break}}return C===void 0&&(C=new Z2(s,M,b,r),h.push(C)),C}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:A}}function Q2(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function j2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function og(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ag(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,p,_,m){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:m},s[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=_,g.group=m),t++,g}function a(u,d,f,p,_,m){let g=o(u,d,f,p,_,m);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function l(u,d,f,p,_,m){let g=o(u,d,f,p,_,m);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||j2),n.length>1&&n.sort(d||og),i.length>1&&i.sort(d||og)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function tS(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new ag,s.set(n,[o])):i>=r.length?(o=new ag,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function eS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new Kt};break;case"SpotLight":e={position:new q,direction:new q,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new q,halfWidth:new q,halfHeight:new q};break}return s[t.id]=e,e}}}function nS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var iS=0;function sS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function rS(s){let t=new eS,e=nS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let i=new q,r=new pe,o=new pe;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,y=0,x=0,v=0,R=0,E=0,T=0;c.sort(sS);for(let b=0,M=c.length;b<M;b++){let C=c[b],O=C.color,F=C.intensity,H=C.distance,J=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=O.r*F,u+=O.g*F,d+=O.b*F;else if(C.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(C.sh.coefficients[W],F);T++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,K=e.get(C);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=W,f++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(O).multiplyScalar(F),W.distance=H,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[_]=W;let Q=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,Q.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=Q.matrix,C.castShadow){let K=e.get(C);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=J,v++}_++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(O).multiplyScalar(F),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=W,m++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let Q=C.shadow,K=e.get(C);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,K.shadowCameraNear=Q.camera.near,K.shadowCameraFar=Q.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=J,n.pointShadowMatrix[p]=C.shadow.matrix,x++}n.point[p]=W,p++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(F),W.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[g]=W,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==g||A.numDirectionalShadows!==y||A.numPointShadows!==x||A.numSpotShadows!==v||A.numSpotMaps!==R||A.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,A.directionalLength=f,A.pointLength=p,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=g,A.numDirectionalShadows=y,A.numPointShadows=x,A.numSpotShadows=v,A.numSpotMaps=R,A.numLightProbes=T,n.version=iS++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let x=c[g];if(x.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(x.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function lg(s){let t=new rS(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function oS(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new lg(s),t.set(i,[a])):r>=o.length?(a=new lg(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ld=class extends ys{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=j1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dd=class extends ys{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},aS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lS=`uniform sampler2D shadow_pass;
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
}`;function cS(s,t,e){let n=new Tl,i=new St,r=new St,o=new ze,a=new Ld({depthPacking:tx}),l=new Dd,c={},h=e.maxTextureSize,u={[Mr]:En,[En]:Mr,[Pe]:Pe},d=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:aS,fragmentShader:lS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Te;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ee(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ng;let g=this.type;this.render=function(E,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Is),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=g!==qs&&this.type===qs,H=g===qs&&this.type!==qs;for(let J=0,W=E.length;J<W;J++){let Q=E[J],K=Q.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);let xt=K.getFrameExtents();if(i.multiply(xt),r.copy(K.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/xt.x),i.x=r.x*xt.x,K.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/xt.y),i.y=r.y*xt.y,K.mapSize.y=r.y)),K.map===null||F===!0||H===!0){let At=this.type!==qs?{minFilter:Ni,magFilter:Ni}:{};K.map!==null&&K.map.dispose(),K.map=new qn(i.x,i.y,At),K.map.texture.name=Q.name+".shadowMap",K.camera.updateProjectionMatrix()}s.setRenderTarget(K.map),s.clear();let B=K.getViewportCount();for(let At=0;At<B;At++){let z=K.getViewport(At);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),O.viewport(o),K.updateMatrices(Q,At),n=K.getFrustum(),v(T,A,K.camera,Q,this.type)}K.isPointLightShadow!==!0&&this.type===qs&&y(K,A),K.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(b,M,C)};function y(E,T){let A=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new qn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,A,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,A,f,_,null)}function x(E,T,A,b){let M=null,C=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let O=M.uuid,F=T.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let J=H[F];J===void 0&&(J=M.clone(),H[F]=J,T.addEventListener("dispose",R)),M=J}if(M.visible=T.visible,M.wireframe=T.wireframe,b===qs?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=s.properties.get(M);O.light=A}return M}function v(E,T,A,b,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===qs)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let F=t.update(E),H=E.material;if(Array.isArray(H)){let J=F.groups;for(let W=0,Q=J.length;W<Q;W++){let K=J[W],xt=H[K.materialIndex];if(xt&&xt.visible){let B=x(E,xt,b,M);E.onBeforeShadow(s,E,T,A,F,B,K),s.renderBufferDirect(A,null,F,B,E,K),E.onAfterShadow(s,E,T,A,F,B,K)}}}else if(H.visible){let J=x(E,H,b,M);E.onBeforeShadow(s,E,T,A,F,J,null),s.renderBufferDirect(A,null,F,J,E,null),E.onAfterShadow(s,E,T,A,F,J,null)}}let O=E.children;for(let F=0,H=O.length;F<H;F++)v(O[F],T,A,b,M)}function R(E){E.target.removeEventListener("dispose",R);for(let A in c){let b=c[A],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var hS={[Of]:Ff,[Bf]:Hf,[zf]:Vf,[ua]:kf,[Ff]:Of,[Hf]:Bf,[Vf]:zf,[kf]:ua};function uS(s,t){function e(){let L=!1,Et=new ze,nt=null,pt=new ze(0,0,0,0);return{setMask:function(Tt){nt!==Tt&&!L&&(s.colorMask(Tt,Tt,Tt,Tt),nt=Tt)},setLocked:function(Tt){L=Tt},setClear:function(Tt,Ft,Gt,re,Me){Me===!0&&(Tt*=re,Ft*=re,Gt*=re),Et.set(Tt,Ft,Gt,re),pt.equals(Et)===!1&&(s.clearColor(Tt,Ft,Gt,re),pt.copy(Et))},reset:function(){L=!1,nt=null,pt.set(-1,0,0,0)}}}function n(){let L=!1,Et=!1,nt=null,pt=null,Tt=null;return{setReversed:function(Ft){if(Et!==Ft){let Gt=t.get("EXT_clip_control");Et?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let re=Tt;Tt=null,this.setClear(re)}Et=Ft},getReversed:function(){return Et},setTest:function(Ft){Ft?V(s.DEPTH_TEST):_t(s.DEPTH_TEST)},setMask:function(Ft){nt!==Ft&&!L&&(s.depthMask(Ft),nt=Ft)},setFunc:function(Ft){if(Et&&(Ft=hS[Ft]),pt!==Ft){switch(Ft){case Of:s.depthFunc(s.NEVER);break;case Ff:s.depthFunc(s.ALWAYS);break;case Bf:s.depthFunc(s.LESS);break;case ua:s.depthFunc(s.LEQUAL);break;case zf:s.depthFunc(s.EQUAL);break;case kf:s.depthFunc(s.GEQUAL);break;case Hf:s.depthFunc(s.GREATER);break;case Vf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=Ft}},setLocked:function(Ft){L=Ft},setClear:function(Ft){Tt!==Ft&&(Et&&(Ft=1-Ft),s.clearDepth(Ft),Tt=Ft)},reset:function(){L=!1,nt=null,pt=null,Tt=null,Et=!1}}}function i(){let L=!1,Et=null,nt=null,pt=null,Tt=null,Ft=null,Gt=null,re=null,Me=null;return{setTest:function(gt){L||(gt?V(s.STENCIL_TEST):_t(s.STENCIL_TEST))},setMask:function(gt){Et!==gt&&!L&&(s.stencilMask(gt),Et=gt)},setFunc:function(gt,Dt,$t){(nt!==gt||pt!==Dt||Tt!==$t)&&(s.stencilFunc(gt,Dt,$t),nt=gt,pt=Dt,Tt=$t)},setOp:function(gt,Dt,$t){(Ft!==gt||Gt!==Dt||re!==$t)&&(s.stencilOp(gt,Dt,$t),Ft=gt,Gt=Dt,re=$t)},setLocked:function(gt){L=gt},setClear:function(gt){Me!==gt&&(s.clearStencil(gt),Me=gt)},reset:function(){L=!1,Et=null,nt=null,pt=null,Tt=null,Ft=null,Gt=null,re=null,Me=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,_=!1,m=null,g=null,y=null,x=null,v=null,R=null,E=null,T=new Kt(0,0,0),A=0,b=!1,M=null,C=null,O=null,F=null,H=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=Q>=2);let xt=null,B={},At=s.getParameter(s.SCISSOR_BOX),z=s.getParameter(s.VIEWPORT),et=new ze().fromArray(At),I=new ze().fromArray(z);function k(L,Et,nt,pt){let Tt=new Uint8Array(4),Ft=s.createTexture();s.bindTexture(L,Ft),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<nt;Gt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Et,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,Tt):s.texImage2D(Et+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Tt);return Ft}let G={};G[s.TEXTURE_2D]=k(s.TEXTURE_2D,s.TEXTURE_2D,1),G[s.TEXTURE_CUBE_MAP]=k(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[s.TEXTURE_2D_ARRAY]=k(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),G[s.TEXTURE_3D]=k(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(s.DEPTH_TEST),o.setFunc(ua),lt(!1),$(h0),V(s.CULL_FACE),D(Is);function V(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function _t(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function mt(L,Et){return u[L]!==Et?(s.bindFramebuffer(L,Et),u[L]=Et,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Et),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Et),!0):!1}function wt(L,Et){let nt=f,pt=!1;if(L){nt=d.get(Et),nt===void 0&&(nt=[],d.set(Et,nt));let Tt=L.textures;if(nt.length!==Tt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let Ft=0,Gt=Tt.length;Ft<Gt;Ft++)nt[Ft]=s.COLOR_ATTACHMENT0+Ft;nt.length=Tt.length,pt=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,pt=!0);pt&&s.drawBuffers(nt)}function Lt(L){return p!==L?(s.useProgram(L),p=L,!0):!1}let ut={[no]:s.FUNC_ADD,[I1]:s.FUNC_SUBTRACT,[L1]:s.FUNC_REVERSE_SUBTRACT};ut[D1]=s.MIN,ut[U1]=s.MAX;let N={[N1]:s.ZERO,[O1]:s.ONE,[F1]:s.SRC_COLOR,[Uf]:s.SRC_ALPHA,[G1]:s.SRC_ALPHA_SATURATE,[H1]:s.DST_COLOR,[z1]:s.DST_ALPHA,[B1]:s.ONE_MINUS_SRC_COLOR,[Nf]:s.ONE_MINUS_SRC_ALPHA,[V1]:s.ONE_MINUS_DST_COLOR,[k1]:s.ONE_MINUS_DST_ALPHA,[W1]:s.CONSTANT_COLOR,[X1]:s.ONE_MINUS_CONSTANT_COLOR,[q1]:s.CONSTANT_ALPHA,[Y1]:s.ONE_MINUS_CONSTANT_ALPHA};function D(L,Et,nt,pt,Tt,Ft,Gt,re,Me,gt){if(L===Is){_===!0&&(_t(s.BLEND),_=!1);return}if(_===!1&&(V(s.BLEND),_=!0),L!==P1){if(L!==m||gt!==b){if((g!==no||v!==no)&&(s.blendEquation(s.FUNC_ADD),g=no,v=no),gt)switch(L){case oa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ha:s.blendFunc(s.ONE,s.ONE);break;case u0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case f0:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case oa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ha:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case u0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case f0:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,x=null,R=null,E=null,T.set(0,0,0),A=0,m=L,b=gt}return}Tt=Tt||Et,Ft=Ft||nt,Gt=Gt||pt,(Et!==g||Tt!==v)&&(s.blendEquationSeparate(ut[Et],ut[Tt]),g=Et,v=Tt),(nt!==y||pt!==x||Ft!==R||Gt!==E)&&(s.blendFuncSeparate(N[nt],N[pt],N[Ft],N[Gt]),y=nt,x=pt,R=Ft,E=Gt),(re.equals(T)===!1||Me!==A)&&(s.blendColor(re.r,re.g,re.b,Me),T.copy(re),A=Me),m=L,b=!1}function vt(L,Et){L.side===Pe?_t(s.CULL_FACE):V(s.CULL_FACE);let nt=L.side===En;Et&&(nt=!nt),lt(nt),L.blending===oa&&L.transparent===!1?D(Is):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let pt=L.stencilWrite;a.setTest(pt),pt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),it(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?V(s.SAMPLE_ALPHA_TO_COVERAGE):_t(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(L){M!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),M=L)}function $(L){L!==R1?(V(s.CULL_FACE),L!==C&&(L===h0?s.cullFace(s.BACK):L===C1?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_t(s.CULL_FACE),C=L}function yt(L){L!==O&&(W&&s.lineWidth(L),O=L)}function it(L,Et,nt){L?(V(s.POLYGON_OFFSET_FILL),(F!==Et||H!==nt)&&(s.polygonOffset(Et,nt),F=Et,H=nt)):_t(s.POLYGON_OFFSET_FILL)}function st(L){L?V(s.SCISSOR_TEST):_t(s.SCISSOR_TEST)}function w(L){L===void 0&&(L=s.TEXTURE0+J-1),xt!==L&&(s.activeTexture(L),xt=L)}function S(L,Et,nt){nt===void 0&&(xt===null?nt=s.TEXTURE0+J-1:nt=xt);let pt=B[nt];pt===void 0&&(pt={type:void 0,texture:void 0},B[nt]=pt),(pt.type!==L||pt.texture!==Et)&&(xt!==nt&&(s.activeTexture(nt),xt=nt),s.bindTexture(L,Et||G[L]),pt.type=L,pt.texture=Et)}function Z(){let L=B[xt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ot(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ct(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Rt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Zt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function U(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(L){et.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),et.copy(L))}function at(L){I.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),I.copy(L))}function Mt(L,Et){let nt=c.get(Et);nt===void 0&&(nt=new WeakMap,c.set(Et,nt));let pt=nt.get(L);pt===void 0&&(pt=s.getUniformBlockIndex(Et,L.name),nt.set(L,pt))}function Pt(L,Et){let pt=c.get(Et).get(L);l.get(Et)!==pt&&(s.uniformBlockBinding(Et,pt,L.__bindingPointIndex),l.set(Et,pt))}function Ut(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},xt=null,B={},u={},d=new WeakMap,f=[],p=null,_=!1,m=null,g=null,y=null,x=null,v=null,R=null,E=null,T=new Kt(0,0,0),A=0,b=!1,M=null,C=null,O=null,F=null,H=null,et.set(0,0,s.canvas.width,s.canvas.height),I.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:_t,bindFramebuffer:mt,drawBuffers:wt,useProgram:Lt,setBlending:D,setMaterial:vt,setFlipSided:lt,setCullFace:$,setLineWidth:yt,setPolygonOffset:it,setScissorTest:st,activeTexture:w,bindTexture:S,unbindTexture:Z,compressedTexImage2D:ot,compressedTexImage3D:ft,texImage2D:Y,texImage3D:X,updateUBOMapping:Mt,uniformBlockBinding:Pt,texStorage2D:Zt,texStorage3D:U,texSubImage2D:ct,texSubImage3D:Ct,compressedTexSubImage2D:Rt,compressedTexSubImage3D:It,scissor:tt,viewport:at,reset:Ut}}function cg(s,t,e,n){let i=fS(n);switch(e){case Hg:return s*t;case Gg:return s*t;case Wg:return s*t*2;case gp:return s*t/i.components*i.byteLength;case _p:return s*t/i.components*i.byteLength;case Xg:return s*t*2/i.components*i.byteLength;case vp:return s*t*2/i.components*i.byteLength;case Vg:return s*t*3/i.components*i.byteLength;case Ki:return s*t*4/i.components*i.byteLength;case xp:return s*t*4/i.components*i.byteLength;case eh:case nh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ih:case sh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $f:case Jf:return Math.max(s,16)*Math.max(t,8)/4;case Yf:case Zf:return Math.max(s,8)*Math.max(t,8)/2;case Kf:case Qf:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jf:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case td:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ed:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case nd:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case id:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case sd:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case rd:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case od:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ad:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ld:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case cd:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case hd:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ud:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case fd:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case dd:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case rh:case pd:case md:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qg:case gd:return Math.ceil(s/4)*Math.ceil(t/4)*8;case _d:case vd:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fS(s){switch(s){case Zs:case Bg:return{byteLength:1,components:1};case bl:case zg:case Fi:return{byteLength:2,components:1};case pp:case mp:return{byteLength:2,components:4};case oo:case dp:case _s:return{byteLength:4,components:1};case kg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function dS(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,S){return f?new OffscreenCanvas(w,S):Sl("canvas")}function _(w,S,Z){let ot=1,ft=st(w);if((ft.width>Z||ft.height>Z)&&(ot=Z/Math.max(ft.width,ft.height)),ot<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ct=Math.floor(ot*ft.width),Ct=Math.floor(ot*ft.height);u===void 0&&(u=p(ct,Ct));let Rt=S?p(ct,Ct):u;return Rt.width=ct,Rt.height=Ct,Rt.getContext("2d").drawImage(w,0,0,ct,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ct+"x"+Ct+")."),Rt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),w;return w}function m(w){return w.generateMipmaps}function g(w){s.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(w,S,Z,ot,ft=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ct=S;if(S===s.RED&&(Z===s.FLOAT&&(ct=s.R32F),Z===s.HALF_FLOAT&&(ct=s.R16F),Z===s.UNSIGNED_BYTE&&(ct=s.R8)),S===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ct=s.R8UI),Z===s.UNSIGNED_SHORT&&(ct=s.R16UI),Z===s.UNSIGNED_INT&&(ct=s.R32UI),Z===s.BYTE&&(ct=s.R8I),Z===s.SHORT&&(ct=s.R16I),Z===s.INT&&(ct=s.R32I)),S===s.RG&&(Z===s.FLOAT&&(ct=s.RG32F),Z===s.HALF_FLOAT&&(ct=s.RG16F),Z===s.UNSIGNED_BYTE&&(ct=s.RG8)),S===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ct=s.RG8UI),Z===s.UNSIGNED_SHORT&&(ct=s.RG16UI),Z===s.UNSIGNED_INT&&(ct=s.RG32UI),Z===s.BYTE&&(ct=s.RG8I),Z===s.SHORT&&(ct=s.RG16I),Z===s.INT&&(ct=s.RG32I)),S===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ct=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(ct=s.RGB16UI),Z===s.UNSIGNED_INT&&(ct=s.RGB32UI),Z===s.BYTE&&(ct=s.RGB8I),Z===s.SHORT&&(ct=s.RGB16I),Z===s.INT&&(ct=s.RGB32I)),S===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ct=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(ct=s.RGBA16UI),Z===s.UNSIGNED_INT&&(ct=s.RGBA32UI),Z===s.BYTE&&(ct=s.RGBA8I),Z===s.SHORT&&(ct=s.RGBA16I),Z===s.INT&&(ct=s.RGBA32I)),S===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(ct=s.RGB9_E5),S===s.RGBA){let Ct=ft?Oh:Ce.getTransfer(ot);Z===s.FLOAT&&(ct=s.RGBA32F),Z===s.HALF_FLOAT&&(ct=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(ct=Ct===Xe?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(ct=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(ct=s.RGB5_A1)}return(ct===s.R16F||ct===s.R32F||ct===s.RG16F||ct===s.RG32F||ct===s.RGBA16F||ct===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function v(w,S){let Z;return w?S===null||S===oo||S===pa?Z=s.DEPTH24_STENCIL8:S===_s?Z=s.DEPTH32F_STENCIL8:S===bl&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===oo||S===pa?Z=s.DEPTH_COMPONENT24:S===_s?Z=s.DEPTH_COMPONENT32F:S===bl&&(Z=s.DEPTH_COMPONENT16),Z}function R(w,S){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ni&&w.minFilter!==Ps?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function E(w){let S=w.target;S.removeEventListener("dispose",E),A(S),S.isVideoTexture&&h.delete(S)}function T(w){let S=w.target;S.removeEventListener("dispose",T),M(S)}function A(w){let S=n.get(w);if(S.__webglInit===void 0)return;let Z=w.source,ot=d.get(Z);if(ot){let ft=ot[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&b(w),Object.keys(ot).length===0&&d.delete(Z)}n.remove(w)}function b(w){let S=n.get(w);s.deleteTexture(S.__webglTexture);let Z=w.source,ot=d.get(Z);delete ot[S.__cacheKey],o.memory.textures--}function M(w){let S=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(S.__webglFramebuffer[ot]))for(let ft=0;ft<S.__webglFramebuffer[ot].length;ft++)s.deleteFramebuffer(S.__webglFramebuffer[ot][ft]);else s.deleteFramebuffer(S.__webglFramebuffer[ot]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ot])}else{if(Array.isArray(S.__webglFramebuffer))for(let ot=0;ot<S.__webglFramebuffer.length;ot++)s.deleteFramebuffer(S.__webglFramebuffer[ot]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ot=0;ot<S.__webglColorRenderbuffer.length;ot++)S.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ot]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Z=w.textures;for(let ot=0,ft=Z.length;ot<ft;ot++){let ct=n.get(Z[ot]);ct.__webglTexture&&(s.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(Z[ot])}n.remove(w)}let C=0;function O(){C=0}function F(){let w=C;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),C+=1,w}function H(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function J(w,S){let Z=n.get(w);if(w.isVideoTexture&&yt(w),w.isRenderTargetTexture===!1&&w.version>0&&Z.__version!==w.version){let ot=w.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(Z,w,S);return}}e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+S)}function W(w,S){let Z=n.get(w);if(w.version>0&&Z.__version!==w.version){I(Z,w,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+S)}function Q(w,S){let Z=n.get(w);if(w.version>0&&Z.__version!==w.version){I(Z,w,S);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+S)}function K(w,S){let Z=n.get(w);if(w.version>0&&Z.__version!==w.version){k(Z,w,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+S)}let xt={[Xf]:s.REPEAT,[so]:s.CLAMP_TO_EDGE,[qf]:s.MIRRORED_REPEAT},B={[Ni]:s.NEAREST,[Q1]:s.NEAREST_MIPMAP_NEAREST,[Mc]:s.NEAREST_MIPMAP_LINEAR,[Ps]:s.LINEAR,[Ju]:s.LINEAR_MIPMAP_NEAREST,[ro]:s.LINEAR_MIPMAP_LINEAR},At={[nx]:s.NEVER,[lx]:s.ALWAYS,[ix]:s.LESS,[$g]:s.LEQUAL,[sx]:s.EQUAL,[ax]:s.GEQUAL,[rx]:s.GREATER,[ox]:s.NOTEQUAL};function z(w,S){if(S.type===_s&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ps||S.magFilter===Ju||S.magFilter===Mc||S.magFilter===ro||S.minFilter===Ps||S.minFilter===Ju||S.minFilter===Mc||S.minFilter===ro)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,xt[S.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,xt[S.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,xt[S.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,B[S.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,B[S.minFilter]),S.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,At[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ni||S.minFilter!==Mc&&S.minFilter!==ro||S.type===_s&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function et(w,S){let Z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",E));let ot=S.source,ft=d.get(ot);ft===void 0&&(ft={},d.set(ot,ft));let ct=H(S);if(ct!==w.__cacheKey){ft[ct]===void 0&&(ft[ct]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ft[ct].usedTimes++;let Ct=ft[w.__cacheKey];Ct!==void 0&&(ft[w.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(S)),w.__cacheKey=ct,w.__webglTexture=ft[ct].texture}return Z}function I(w,S,Z){let ot=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=s.TEXTURE_3D);let ft=et(w,S),ct=S.source;e.bindTexture(ot,w.__webglTexture,s.TEXTURE0+Z);let Ct=n.get(ct);if(ct.version!==Ct.__version||ft===!0){e.activeTexture(s.TEXTURE0+Z);let Rt=Ce.getPrimaries(Ce.workingColorSpace),It=S.colorSpace===_r?null:Ce.getPrimaries(S.colorSpace),Zt=S.colorSpace===_r||Rt===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let U=_(S.image,!1,i.maxTextureSize);U=it(S,U);let Y=r.convert(S.format,S.colorSpace),X=r.convert(S.type),tt=x(S.internalFormat,Y,X,S.colorSpace,S.isVideoTexture);z(ot,S);let at,Mt=S.mipmaps,Pt=S.isVideoTexture!==!0,Ut=Ct.__version===void 0||ft===!0,L=ct.dataReady,Et=R(S,U);if(S.isDepthTexture)tt=v(S.format===ma,S.type),Ut&&(Pt?e.texStorage2D(s.TEXTURE_2D,1,tt,U.width,U.height):e.texImage2D(s.TEXTURE_2D,0,tt,U.width,U.height,0,Y,X,null));else if(S.isDataTexture)if(Mt.length>0){Pt&&Ut&&e.texStorage2D(s.TEXTURE_2D,Et,tt,Mt[0].width,Mt[0].height);for(let nt=0,pt=Mt.length;nt<pt;nt++)at=Mt[nt],Pt?L&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,at.width,at.height,Y,X,at.data):e.texImage2D(s.TEXTURE_2D,nt,tt,at.width,at.height,0,Y,X,at.data);S.generateMipmaps=!1}else Pt?(Ut&&e.texStorage2D(s.TEXTURE_2D,Et,tt,U.width,U.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,U.width,U.height,Y,X,U.data)):e.texImage2D(s.TEXTURE_2D,0,tt,U.width,U.height,0,Y,X,U.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Pt&&Ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,tt,Mt[0].width,Mt[0].height,U.depth);for(let nt=0,pt=Mt.length;nt<pt;nt++)if(at=Mt[nt],S.format!==Ki)if(Y!==null)if(Pt){if(L)if(S.layerUpdates.size>0){let Tt=cg(at.width,at.height,S.format,S.type);for(let Ft of S.layerUpdates){let Gt=at.data.subarray(Ft*Tt/at.data.BYTES_PER_ELEMENT,(Ft+1)*Tt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,Ft,at.width,at.height,1,Y,Gt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,at.width,at.height,U.depth,Y,at.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,tt,at.width,at.height,U.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,at.width,at.height,U.depth,Y,X,at.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,tt,at.width,at.height,U.depth,0,Y,X,at.data)}else{Pt&&Ut&&e.texStorage2D(s.TEXTURE_2D,Et,tt,Mt[0].width,Mt[0].height);for(let nt=0,pt=Mt.length;nt<pt;nt++)at=Mt[nt],S.format!==Ki?Y!==null?Pt?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,at.width,at.height,Y,at.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,tt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?L&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,at.width,at.height,Y,X,at.data):e.texImage2D(s.TEXTURE_2D,nt,tt,at.width,at.height,0,Y,X,at.data)}else if(S.isDataArrayTexture)if(Pt){if(Ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,tt,U.width,U.height,U.depth),L)if(S.layerUpdates.size>0){let nt=cg(U.width,U.height,S.format,S.type);for(let pt of S.layerUpdates){let Tt=U.data.subarray(pt*nt/U.data.BYTES_PER_ELEMENT,(pt+1)*nt/U.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pt,U.width,U.height,1,Y,X,Tt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,Y,X,U.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,U.width,U.height,U.depth,0,Y,X,U.data);else if(S.isData3DTexture)Pt?(Ut&&e.texStorage3D(s.TEXTURE_3D,Et,tt,U.width,U.height,U.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,Y,X,U.data)):e.texImage3D(s.TEXTURE_3D,0,tt,U.width,U.height,U.depth,0,Y,X,U.data);else if(S.isFramebufferTexture){if(Ut)if(Pt)e.texStorage2D(s.TEXTURE_2D,Et,tt,U.width,U.height);else{let nt=U.width,pt=U.height;for(let Tt=0;Tt<Et;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,tt,nt,pt,0,Y,X,null),nt>>=1,pt>>=1}}else if(Mt.length>0){if(Pt&&Ut){let nt=st(Mt[0]);e.texStorage2D(s.TEXTURE_2D,Et,tt,nt.width,nt.height)}for(let nt=0,pt=Mt.length;nt<pt;nt++)at=Mt[nt],Pt?L&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Y,X,at):e.texImage2D(s.TEXTURE_2D,nt,tt,Y,X,at);S.generateMipmaps=!1}else if(Pt){if(Ut){let nt=st(U);e.texStorage2D(s.TEXTURE_2D,Et,tt,nt.width,nt.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Y,X,U)}else e.texImage2D(s.TEXTURE_2D,0,tt,Y,X,U);m(S)&&g(ot),Ct.__version=ct.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function k(w,S,Z){if(S.image.length!==6)return;let ot=et(w,S),ft=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+Z);let ct=n.get(ft);if(ft.version!==ct.__version||ot===!0){e.activeTexture(s.TEXTURE0+Z);let Ct=Ce.getPrimaries(Ce.workingColorSpace),Rt=S.colorSpace===_r?null:Ce.getPrimaries(S.colorSpace),It=S.colorSpace===_r||Ct===Rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Zt=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,Y=[];for(let pt=0;pt<6;pt++)!Zt&&!U?Y[pt]=_(S.image[pt],!0,i.maxCubemapSize):Y[pt]=U?S.image[pt].image:S.image[pt],Y[pt]=it(S,Y[pt]);let X=Y[0],tt=r.convert(S.format,S.colorSpace),at=r.convert(S.type),Mt=x(S.internalFormat,tt,at,S.colorSpace),Pt=S.isVideoTexture!==!0,Ut=ct.__version===void 0||ot===!0,L=ft.dataReady,Et=R(S,X);z(s.TEXTURE_CUBE_MAP,S);let nt;if(Zt){Pt&&Ut&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Et,Mt,X.width,X.height);for(let pt=0;pt<6;pt++){nt=Y[pt].mipmaps;for(let Tt=0;Tt<nt.length;Tt++){let Ft=nt[Tt];S.format!==Ki?tt!==null?Pt?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Tt,0,0,Ft.width,Ft.height,tt,Ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Tt,Mt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Tt,0,0,Ft.width,Ft.height,tt,at,Ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Tt,Mt,Ft.width,Ft.height,0,tt,at,Ft.data)}}}else{if(nt=S.mipmaps,Pt&&Ut){nt.length>0&&Et++;let pt=st(Y[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Et,Mt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(U){Pt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Y[pt].width,Y[pt].height,tt,at,Y[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Mt,Y[pt].width,Y[pt].height,0,tt,at,Y[pt].data);for(let Tt=0;Tt<nt.length;Tt++){let Gt=nt[Tt].image[pt].image;Pt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Tt+1,0,0,Gt.width,Gt.height,tt,at,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Tt+1,Mt,Gt.width,Gt.height,0,tt,at,Gt.data)}}else{Pt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,tt,at,Y[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Mt,tt,at,Y[pt]);for(let Tt=0;Tt<nt.length;Tt++){let Ft=nt[Tt];Pt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Tt+1,0,0,tt,at,Ft.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Tt+1,Mt,tt,at,Ft.image[pt])}}}m(S)&&g(s.TEXTURE_CUBE_MAP),ct.__version=ft.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function G(w,S,Z,ot,ft,ct){let Ct=r.convert(Z.format,Z.colorSpace),Rt=r.convert(Z.type),It=x(Z.internalFormat,Ct,Rt,Z.colorSpace),Zt=n.get(S),U=n.get(Z);if(U.__renderTarget=S,!Zt.__hasExternalTextures){let Y=Math.max(1,S.width>>ct),X=Math.max(1,S.height>>ct);ft===s.TEXTURE_3D||ft===s.TEXTURE_2D_ARRAY?e.texImage3D(ft,ct,It,Y,X,S.depth,0,Ct,Rt,null):e.texImage2D(ft,ct,It,Y,X,0,Ct,Rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),$(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,ft,U.__webglTexture,0,lt(S)):(ft===s.TEXTURE_2D||ft>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,ft,U.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function V(w,S,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,w),S.depthBuffer){let ot=S.depthTexture,ft=ot&&ot.isDepthTexture?ot.type:null,ct=v(S.stencilBuffer,ft),Ct=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=lt(S);$(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt,ct,S.width,S.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,ct,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ct,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,w)}else{let ot=S.textures;for(let ft=0;ft<ot.length;ft++){let ct=ot[ft],Ct=r.convert(ct.format,ct.colorSpace),Rt=r.convert(ct.type),It=x(ct.internalFormat,Ct,Rt,ct.colorSpace),Zt=lt(S);Z&&$(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,It,S.width,S.height):$(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,It,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,It,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _t(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=n.get(S.depthTexture);ot.__renderTarget=S,(!ot.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J(S.depthTexture,0);let ft=ot.__webglTexture,ct=lt(S);if(S.depthTexture.format===aa)$(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0);else if(S.depthTexture.format===ma)$(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function mt(w){let S=n.get(w),Z=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let ot=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){let ft=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",ft)};ot.addEventListener("dispose",ft),S.__depthDisposeCallback=ft}S.__boundDepthTexture=ot}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");_t(S.__webglFramebuffer,w)}else if(Z){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=s.createRenderbuffer(),V(S.__webglDepthbuffer[ot],w,!1);else{let ft=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),V(S.__webglDepthbuffer,w,!1);else{let ot=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(w,S,Z){let ot=n.get(w);S!==void 0&&G(ot.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&mt(w)}function Lt(w){let S=w.texture,Z=n.get(w),ot=n.get(S);w.addEventListener("dispose",T);let ft=w.textures,ct=w.isWebGLCubeRenderTarget===!0,Ct=ft.length>1;if(Ct||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=S.version,o.memory.textures++),ct){Z.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer[Rt]=[];for(let It=0;It<S.mipmaps.length;It++)Z.__webglFramebuffer[Rt][It]=s.createFramebuffer()}else Z.__webglFramebuffer[Rt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)Z.__webglFramebuffer[Rt]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let Rt=0,It=ft.length;Rt<It;Rt++){let Zt=n.get(ft[Rt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),o.memory.textures++)}if(w.samples>0&&$(w)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Rt=0;Rt<ft.length;Rt++){let It=ft[Rt];Z.__webglColorRenderbuffer[Rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Rt]);let Zt=r.convert(It.format,It.colorSpace),U=r.convert(It.type),Y=x(It.internalFormat,Zt,U,It.colorSpace,w.isXRRenderTarget===!0),X=lt(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,Y,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),V(Z.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),z(s.TEXTURE_CUBE_MAP,S);for(let Rt=0;Rt<6;Rt++)if(S.mipmaps&&S.mipmaps.length>0)for(let It=0;It<S.mipmaps.length;It++)G(Z.__webglFramebuffer[Rt][It],w,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,It);else G(Z.__webglFramebuffer[Rt],w,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);m(S)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let Rt=0,It=ft.length;Rt<It;Rt++){let Zt=ft[Rt],U=n.get(Zt);e.bindTexture(s.TEXTURE_2D,U.__webglTexture),z(s.TEXTURE_2D,Zt),G(Z.__webglFramebuffer,w,Zt,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,0),m(Zt)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let Rt=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Rt=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Rt,ot.__webglTexture),z(Rt,S),S.mipmaps&&S.mipmaps.length>0)for(let It=0;It<S.mipmaps.length;It++)G(Z.__webglFramebuffer[It],w,S,s.COLOR_ATTACHMENT0,Rt,It);else G(Z.__webglFramebuffer,w,S,s.COLOR_ATTACHMENT0,Rt,0);m(S)&&g(Rt),e.unbindTexture()}w.depthBuffer&&mt(w)}function ut(w){let S=w.textures;for(let Z=0,ot=S.length;Z<ot;Z++){let ft=S[Z];if(m(ft)){let ct=y(w),Ct=n.get(ft).__webglTexture;e.bindTexture(ct,Ct),g(ct),e.unbindTexture()}}}let N=[],D=[];function vt(w){if(w.samples>0){if($(w)===!1){let S=w.textures,Z=w.width,ot=w.height,ft=s.COLOR_BUFFER_BIT,ct=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(w),Rt=S.length>1;if(Rt)for(let It=0;It<S.length;It++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let It=0;It<S.length;It++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ft|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ft|=s.STENCIL_BUFFER_BIT)),Rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[It]);let Zt=n.get(S[It]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,Z,ot,0,0,Z,ot,ft,s.NEAREST),l===!0&&(N.length=0,D.length=0,N.push(s.COLOR_ATTACHMENT0+It),w.depthBuffer&&w.resolveDepthBuffer===!1&&(N.push(ct),D.push(ct),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,N))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Rt)for(let It=0;It<S.length;It++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[It]);let Zt=n.get(S[It]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let S=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function lt(w){return Math.min(i.maxSamples,w.samples)}function $(w){let S=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function yt(w){let S=o.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function it(w,S){let Z=w.colorSpace,ot=w.format,ft=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||Z!==Aa&&Z!==_r&&(Ce.getTransfer(Z)===Xe?(ot!==Ki||ft!==Zs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),S}function st(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=J,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=K,this.rebindTextures=wt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=G,this.useMultisampledRTT=$}function pS(s,t){function e(n,i=_r){let r,o=Ce.getTransfer(i);if(n===Zs)return s.UNSIGNED_BYTE;if(n===pp)return s.UNSIGNED_SHORT_4_4_4_4;if(n===mp)return s.UNSIGNED_SHORT_5_5_5_1;if(n===kg)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Bg)return s.BYTE;if(n===zg)return s.SHORT;if(n===bl)return s.UNSIGNED_SHORT;if(n===dp)return s.INT;if(n===oo)return s.UNSIGNED_INT;if(n===_s)return s.FLOAT;if(n===Fi)return s.HALF_FLOAT;if(n===Hg)return s.ALPHA;if(n===Vg)return s.RGB;if(n===Ki)return s.RGBA;if(n===Gg)return s.LUMINANCE;if(n===Wg)return s.LUMINANCE_ALPHA;if(n===aa)return s.DEPTH_COMPONENT;if(n===ma)return s.DEPTH_STENCIL;if(n===gp)return s.RED;if(n===_p)return s.RED_INTEGER;if(n===Xg)return s.RG;if(n===vp)return s.RG_INTEGER;if(n===xp)return s.RGBA_INTEGER;if(n===eh||n===nh||n===ih||n===sh)if(o===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ih)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ih)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yf||n===$f||n===Zf||n===Jf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$f)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kf||n===Qf||n===jf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kf||n===Qf)return o===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===td||n===ed||n===nd||n===id||n===sd||n===rd||n===od||n===ad||n===ld||n===cd||n===hd||n===ud||n===fd||n===dd)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===td)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ed)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nd)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===id)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sd)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rd)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===od)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ad)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ld)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cd)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hd)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ud)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fd)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dd)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===pd||n===md)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rh)return o===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===md)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qg||n===gd||n===_d||n===vd)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_d)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pa?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Ud=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},he=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},mS={type:"move"},xl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_S=`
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

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new hi,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:gS,fragmentShader:_S,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Od=class extends br{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=new Nd,m=e.getContextAttributes(),g=null,y=null,x=[],v=[],R=new St,E=null,T=new rn;T.viewport=new ze;let A=new rn;A.viewport=new ze;let b=[T,A],M=new Ud,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let k=x[I];return k===void 0&&(k=new xl,x[I]=k),k.getTargetRaySpace()},this.getControllerGrip=function(I){let k=x[I];return k===void 0&&(k=new xl,x[I]=k),k.getGripSpace()},this.getHand=function(I){let k=x[I];return k===void 0&&(k=new xl,x[I]=k),k.getHandSpace()};function F(I){let k=v.indexOf(I.inputSource);if(k===-1)return;let G=x[k];G!==void 0&&(G.update(I.inputSource,I.frame,c||o),G.dispatchEvent({type:I.type,data:I.inputSource}))}function H(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",J);for(let I=0;I<x.length;I++){let k=v[I];k!==null&&(v[I]=null,x[I].disconnect(k))}C=null,O=null,_.reset(),t.setRenderTarget(g),f=null,d=null,u=null,i=null,y=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(I){if(i=I,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",H),i.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){let k={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,k),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new qn(f.framebufferWidth,f.framebufferHeight,{format:Ki,type:Zs,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let k=null,G=null,V=null;m.depth&&(V=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=m.stencil?ma:aa,G=m.stencil?pa:oo);let _t={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(_t),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new qn(d.textureWidth,d.textureHeight,{format:Ki,type:Zs,depthTexture:new ph(d.textureWidth,d.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(I){for(let k=0;k<I.removed.length;k++){let G=I.removed[k],V=v.indexOf(G);V>=0&&(v[V]=null,x[V].disconnect(G))}for(let k=0;k<I.added.length;k++){let G=I.added[k],V=v.indexOf(G);if(V===-1){for(let mt=0;mt<x.length;mt++)if(mt>=v.length){v.push(G),V=mt;break}else if(v[mt]===null){v[mt]=G,V=mt;break}if(V===-1)break}let _t=x[V];_t&&_t.connect(G)}}let W=new q,Q=new q;function K(I,k,G){W.setFromMatrixPosition(k.matrixWorld),Q.setFromMatrixPosition(G.matrixWorld);let V=W.distanceTo(Q),_t=k.projectionMatrix.elements,mt=G.projectionMatrix.elements,wt=_t[14]/(_t[10]-1),Lt=_t[14]/(_t[10]+1),ut=(_t[9]+1)/_t[5],N=(_t[9]-1)/_t[5],D=(_t[8]-1)/_t[0],vt=(mt[8]+1)/mt[0],lt=wt*D,$=wt*vt,yt=V/(-D+vt),it=yt*-D;if(k.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(it),I.translateZ(yt),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),_t[10]===-1)I.projectionMatrix.copy(k.projectionMatrix),I.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let st=wt+yt,w=Lt+yt,S=lt-it,Z=$+(V-it),ot=ut*Lt/w*st,ft=N*Lt/w*st;I.projectionMatrix.makePerspective(S,Z,ot,ft,st,w),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function xt(I,k){k===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(k.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(i===null)return;let k=I.near,G=I.far;_.texture!==null&&(_.depthNear>0&&(k=_.depthNear),_.depthFar>0&&(G=_.depthFar)),M.near=A.near=T.near=k,M.far=A.far=T.far=G,(C!==M.near||O!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,O=M.far),T.layers.mask=I.layers.mask|2,A.layers.mask=I.layers.mask|4,M.layers.mask=T.layers.mask|A.layers.mask;let V=I.parent,_t=M.cameras;xt(M,V);for(let mt=0;mt<_t.length;mt++)xt(_t[mt],V);_t.length===2?K(M,T,A):M.projectionMatrix.copy(T.projectionMatrix),B(I,M,V)};function B(I,k,G){G===null?I.matrix.copy(k.matrixWorld):(I.matrix.copy(G.matrixWorld),I.matrix.invert(),I.matrix.multiply(k.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(k.projectionMatrix),I.projectionMatrixInverse.copy(k.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=ga*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=I)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let At=null;function z(I,k){if(h=k.getViewerPose(c||o),p=k,h!==null){let G=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let V=!1;G.length!==M.cameras.length&&(M.cameras.length=0,V=!0);for(let mt=0;mt<G.length;mt++){let wt=G[mt],Lt=null;if(f!==null)Lt=f.getViewport(wt);else{let N=u.getViewSubImage(d,wt);Lt=N.viewport,mt===0&&(t.setRenderTargetTextures(y,N.colorTexture,d.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(y))}let ut=b[mt];ut===void 0&&(ut=new rn,ut.layers.enable(mt),ut.viewport=new ze,b[mt]=ut),ut.matrix.fromArray(wt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(wt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),mt===0&&(M.matrix.copy(ut.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),V===!0&&M.cameras.push(ut)}let _t=i.enabledFeatures;if(_t&&_t.includes("depth-sensing")){let mt=u.getDepthInformation(G[0]);mt&&mt.isValid&&mt.texture&&_.init(t,mt,i.renderState)}}for(let G=0;G<x.length;G++){let V=v[G],_t=x[G];V!==null&&_t!==void 0&&_t.update(V,k,c||o)}At&&At(I,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),p=null}let et=new jg;et.setAnimationLoop(z),this.setAnimationLoop=function(I){At=I},this.dispose=function(){}}},to=new Qi,vS=new pe;function xS(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Qg(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,x,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,x):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),x=y.envMap,v=y.envMapRotation;x&&(m.envMap.value=x,to.copy(v),to.x*=-1,to.y*=-1,to.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),m.envMapRotation.value.setFromMatrix4(vS.makeRotationFromEuler(to)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=x*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function yS(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let v=x.program;n.uniformBlockBinding(y,v)}function c(y,x){let v=i[y.id];v===void 0&&(p(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",m));let R=x.program;n.updateUBOMapping(y,R);let E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){let x=u();y.__bindingPointIndex=x;let v=s.createBuffer(),R=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=i[y.id],v=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let E=0,T=v.length;E<T;E++){let A=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,M=A.length;b<M;b++){let C=A[b];if(f(C,E,b,R)===!0){let O=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],H=0;for(let J=0;J<F.length;J++){let W=F[J],Q=_(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,O+H,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,v,R){let E=y.value,T=x+"_"+v;if(R[T]===void 0)return typeof E=="number"||typeof E=="boolean"?R[T]=E:R[T]=E.clone(),!0;{let A=R[T];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return R[T]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function p(y){let x=y.uniforms,v=0,R=16;for(let T=0,A=x.length;T<A;T++){let b=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,C=b.length;M<C;M++){let O=b[M],F=Array.isArray(O.value)?O.value:[O.value];for(let H=0,J=F.length;H<J;H++){let W=F[H],Q=_(W),K=v%R,xt=K%Q.boundary,B=K+xt;v+=xt,B!==0&&R-B<Q.storage&&(v+=R-B),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=Q.storage}}}let E=v%R;return E>0&&(v+=R-E),y.__size=v,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}var mh=class{constructor(t={}){let{canvas:e=Tx(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),_=new Int32Array(4),m=null,g=null,y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=xr,this.toneMappingExposure=1;let v=this,R=!1,E=0,T=0,A=null,b=-1,M=null,C=new ze,O=new ze,F=null,H=new Kt(0),J=0,W=e.width,Q=e.height,K=1,xt=null,B=null,At=new ze(0,0,W,Q),z=new ze(0,0,W,Q),et=!1,I=new Tl,k=!1,G=!1,V=new pe,_t=new pe,mt=new q,wt=new ze,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function N(){return A===null?K:1}let D=n;function vt(P,j){return e.getContext(P,j)}try{let P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),D===null){let j="webgl2";if(D=vt(j,P),D===null)throw vt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let lt,$,yt,it,st,w,S,Z,ot,ft,ct,Ct,Rt,It,Zt,U,Y,X,tt,at,Mt,Pt,Ut,L;function Et(){lt=new Ob(D),lt.init(),Pt=new pS(D,lt),$=new Pb(D,lt,t,Pt),yt=new uS(D,lt),$.reverseDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),it=new zb(D),st=new Q2,w=new dS(D,lt,yt,st,$,Pt,it),S=new Lb(v),Z=new Nb(v),ot=new qx(D),Ut=new Rb(D,ot),ft=new Fb(D,ot,it,Ut),ct=new Hb(D,ft,ot,it),tt=new kb(D,$,w),U=new Ib(st),Ct=new K2(v,S,Z,lt,$,Ut,U),Rt=new xS(v,st),It=new tS,Zt=new oS(lt),X=new Ab(v,S,Z,yt,ct,f,l),Y=new cS(v,ct,$),L=new yS(D,it,$,yt),at=new Cb(D,lt,it),Mt=new Bb(D,lt,it),it.programs=Ct.programs,v.capabilities=$,v.extensions=lt,v.properties=st,v.renderLists=It,v.shadowMap=Y,v.state=yt,v.info=it}Et();let nt=new Od(v,D);this.xr=nt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let P=lt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=lt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(P){P!==void 0&&(K=P,this.setSize(W,Q,!1))},this.getSize=function(P){return P.set(W,Q)},this.setSize=function(P,j,ht=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=P,Q=j,e.width=Math.floor(P*K),e.height=Math.floor(j*K),ht===!0&&(e.style.width=P+"px",e.style.height=j+"px"),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(W*K,Q*K).floor()},this.setDrawingBufferSize=function(P,j,ht){W=P,Q=j,K=ht,e.width=Math.floor(P*ht),e.height=Math.floor(j*ht),this.setViewport(0,0,P,j)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(At)},this.setViewport=function(P,j,ht,dt){P.isVector4?At.set(P.x,P.y,P.z,P.w):At.set(P,j,ht,dt),yt.viewport(C.copy(At).multiplyScalar(K).round())},this.getScissor=function(P){return P.copy(z)},this.setScissor=function(P,j,ht,dt){P.isVector4?z.set(P.x,P.y,P.z,P.w):z.set(P,j,ht,dt),yt.scissor(O.copy(z).multiplyScalar(K).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(P){yt.setScissorTest(et=P)},this.setOpaqueSort=function(P){xt=P},this.setTransparentSort=function(P){B=P},this.getClearColor=function(P){return P.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor.apply(X,arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha.apply(X,arguments)},this.clear=function(P=!0,j=!0,ht=!0){let dt=0;if(P){let rt=!1;if(A!==null){let Bt=A.texture.format;rt=Bt===xp||Bt===vp||Bt===_p}if(rt){let Bt=A.texture.type,kt=Bt===Zs||Bt===oo||Bt===bl||Bt===pa||Bt===pp||Bt===mp,Ht=X.getClearColor(),Wt=X.getClearAlpha(),ce=Ht.r,fe=Ht.g,Yt=Ht.b;kt?(p[0]=ce,p[1]=fe,p[2]=Yt,p[3]=Wt,D.clearBufferuiv(D.COLOR,0,p)):(_[0]=ce,_[1]=fe,_[2]=Yt,_[3]=Wt,D.clearBufferiv(D.COLOR,0,_))}else dt|=D.COLOR_BUFFER_BIT}j&&(dt|=D.DEPTH_BUFFER_BIT),ht&&(dt|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),It.dispose(),Zt.dispose(),st.dispose(),S.dispose(),Z.dispose(),ct.dispose(),Ut.dispose(),L.dispose(),Ct.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Ot),nt.removeEventListener("sessionend",Qt),qt.stop()};function pt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let P=it.autoReset,j=Y.enabled,ht=Y.autoUpdate,dt=Y.needsUpdate,rt=Y.type;Et(),it.autoReset=P,Y.enabled=j,Y.autoUpdate=ht,Y.needsUpdate=dt,Y.type=rt}function Ft(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Gt(P){let j=P.target;j.removeEventListener("dispose",Gt),re(j)}function re(P){Me(P),st.remove(P)}function Me(P){let j=st.get(P).programs;j!==void 0&&(j.forEach(function(ht){Ct.releaseProgram(ht)}),P.isShaderMaterial&&Ct.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,ht,dt,rt,Bt){j===null&&(j=Lt);let kt=rt.isMesh&&rt.matrixWorld.determinant()<0,Ht=ai(P,j,ht,dt,rt);yt.setMaterial(dt,kt);let Wt=ht.index,ce=1;if(dt.wireframe===!0){if(Wt=ft.getWireframeAttribute(ht),Wt===void 0)return;ce=2}let fe=ht.drawRange,Yt=ht.attributes.position,de=fe.start*ce,Ne=(fe.start+fe.count)*ce;Bt!==null&&(de=Math.max(de,Bt.start*ce),Ne=Math.min(Ne,(Bt.start+Bt.count)*ce)),Wt!==null?(de=Math.max(de,0),Ne=Math.min(Ne,Wt.count)):Yt!=null&&(de=Math.max(de,0),Ne=Math.min(Ne,Yt.count));let Ve=Ne-de;if(Ve<0||Ve===1/0)return;Ut.setup(rt,dt,Ht,ht,Wt);let fn,Ge=at;if(Wt!==null&&(fn=ot.get(Wt),Ge=Mt,Ge.setIndex(fn)),rt.isMesh)dt.wireframe===!0?(yt.setLineWidth(dt.wireframeLinewidth*N()),Ge.setMode(D.LINES)):Ge.setMode(D.TRIANGLES);else if(rt.isLine){let jt=dt.linewidth;jt===void 0&&(jt=1),yt.setLineWidth(jt*N()),rt.isLineSegments?Ge.setMode(D.LINES):rt.isLineLoop?Ge.setMode(D.LINE_LOOP):Ge.setMode(D.LINE_STRIP)}else rt.isPoints?Ge.setMode(D.POINTS):rt.isSprite&&Ge.setMode(D.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)Ge.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))Ge.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let jt=rt._multiDrawStarts,ks=rt._multiDrawCounts,We=rt._multiDrawCount,us=Wt?ot.get(Wt).bytesPerElement:1,Bo=st.get(dt).currentProgram.getUniforms();for(let Li=0;Li<We;Li++)Bo.setValue(D,"_gl_DrawID",Li),Ge.render(jt[Li]/us,ks[Li])}else if(rt.isInstancedMesh)Ge.renderInstances(de,Ve,rt.count);else if(ht.isInstancedBufferGeometry){let jt=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,ks=Math.min(ht.instanceCount,jt);Ge.renderInstances(de,Ve,ks)}else Ge.render(de,Ve)};function gt(P,j,ht){P.transparent===!0&&P.side===Pe&&P.forceSinglePass===!1?(P.side=En,P.needsUpdate=!0,He(P,j,ht),P.side=Mr,P.needsUpdate=!0,He(P,j,ht),P.side=Pe):He(P,j,ht)}this.compile=function(P,j,ht=null){ht===null&&(ht=P),g=Zt.get(ht),g.init(j),x.push(g),ht.traverseVisible(function(rt){rt.isLight&&rt.layers.test(j.layers)&&(g.pushLight(rt),rt.castShadow&&g.pushShadow(rt))}),P!==ht&&P.traverseVisible(function(rt){rt.isLight&&rt.layers.test(j.layers)&&(g.pushLight(rt),rt.castShadow&&g.pushShadow(rt))}),g.setupLights();let dt=new Set;return P.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Bt=rt.material;if(Bt)if(Array.isArray(Bt))for(let kt=0;kt<Bt.length;kt++){let Ht=Bt[kt];gt(Ht,ht,rt),dt.add(Ht)}else gt(Bt,ht,rt),dt.add(Bt)}),x.pop(),g=null,dt},this.compileAsync=function(P,j,ht=null){let dt=this.compile(P,j,ht);return new Promise(rt=>{function Bt(){if(dt.forEach(function(kt){st.get(kt).currentProgram.isReady()&&dt.delete(kt)}),dt.size===0){rt(P);return}setTimeout(Bt,10)}lt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Dt=null;function $t(P){Dt&&Dt(P)}function Ot(){qt.stop()}function Qt(){qt.start()}let qt=new jg;qt.setAnimationLoop($t),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(P){Dt=P,nt.setAnimationLoop(P),P===null?qt.stop():qt.start()},nt.addEventListener("sessionstart",Ot),nt.addEventListener("sessionend",Qt),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(j),j=nt.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,j,A),g=Zt.get(P,x.length),g.init(j),x.push(g),_t.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),I.setFromProjectionMatrix(_t),G=this.localClippingEnabled,k=U.init(this.clippingPlanes,G),m=It.get(P,y.length),m.init(),y.push(m),nt.enabled===!0&&nt.isPresenting===!0){let Bt=v.xr.getDepthSensingMesh();Bt!==null&&te(Bt,j,-1/0,v.sortObjects)}te(P,j,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(xt,B),ut=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ut&&X.addToRenderList(m,P),this.info.render.frame++,k===!0&&U.beginShadows();let ht=g.state.shadowsArray;Y.render(ht,P,j),k===!0&&U.endShadows(),this.info.autoReset===!0&&this.info.reset();let dt=m.opaque,rt=m.transmissive;if(g.setupLights(),j.isArrayCamera){let Bt=j.cameras;if(rt.length>0)for(let kt=0,Ht=Bt.length;kt<Ht;kt++){let Wt=Bt[kt];me(dt,rt,P,Wt)}ut&&X.render(P);for(let kt=0,Ht=Bt.length;kt<Ht;kt++){let Wt=Bt[kt];ke(m,P,Wt,Wt.viewport)}}else rt.length>0&&me(dt,rt,P,j),ut&&X.render(P),ke(m,P,j);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(v,P,j),Ut.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(g=x[x.length-1],k===!0&&U.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function te(P,j,ht,dt){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)ht=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||I.intersectsSprite(P)){dt&&wt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(_t);let kt=ct.update(P),Ht=P.material;Ht.visible&&m.push(P,kt,Ht,ht,wt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||I.intersectsObject(P))){let kt=ct.update(P),Ht=P.material;if(dt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),wt.copy(P.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),wt.copy(kt.boundingSphere.center)),wt.applyMatrix4(P.matrixWorld).applyMatrix4(_t)),Array.isArray(Ht)){let Wt=kt.groups;for(let ce=0,fe=Wt.length;ce<fe;ce++){let Yt=Wt[ce],de=Ht[Yt.materialIndex];de&&de.visible&&m.push(P,kt,de,ht,wt.z,Yt)}}else Ht.visible&&m.push(P,kt,Ht,ht,wt.z,null)}}let Bt=P.children;for(let kt=0,Ht=Bt.length;kt<Ht;kt++)te(Bt[kt],j,ht,dt)}function ke(P,j,ht,dt){let rt=P.opaque,Bt=P.transmissive,kt=P.transparent;g.setupLightsView(ht),k===!0&&U.setGlobalState(v.clippingPlanes,ht),dt&&yt.viewport(C.copy(dt)),rt.length>0&&Ye(rt,j,ht),Bt.length>0&&Ye(Bt,j,ht),kt.length>0&&Ye(kt,j,ht),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function me(P,j,ht,dt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[dt.id]===void 0&&(g.state.transmissionRenderTarget[dt.id]=new qn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Fi:Zs,minFilter:ro,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let Bt=g.state.transmissionRenderTarget[dt.id],kt=dt.viewport||C;Bt.setSize(kt.z,kt.w);let Ht=v.getRenderTarget();v.setRenderTarget(Bt),v.getClearColor(H),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),ut&&X.render(ht);let Wt=v.toneMapping;v.toneMapping=xr;let ce=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),g.setupLightsView(dt),k===!0&&U.setGlobalState(v.clippingPlanes,dt),Ye(P,ht,dt),w.updateMultisampleRenderTarget(Bt),w.updateRenderTargetMipmap(Bt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Yt=0,de=j.length;Yt<de;Yt++){let Ne=j[Yt],Ve=Ne.object,fn=Ne.geometry,Ge=Ne.material,jt=Ne.group;if(Ge.side===Pe&&Ve.layers.test(dt.layers)){let ks=Ge.side;Ge.side=En,Ge.needsUpdate=!0,Mn(Ve,ht,dt,fn,Ge,jt),Ge.side=ks,Ge.needsUpdate=!0,fe=!0}}fe===!0&&(w.updateMultisampleRenderTarget(Bt),w.updateRenderTargetMipmap(Bt))}v.setRenderTarget(Ht),v.setClearColor(H,J),ce!==void 0&&(dt.viewport=ce),v.toneMapping=Wt}function Ye(P,j,ht){let dt=j.isScene===!0?j.overrideMaterial:null;for(let rt=0,Bt=P.length;rt<Bt;rt++){let kt=P[rt],Ht=kt.object,Wt=kt.geometry,ce=dt===null?kt.material:dt,fe=kt.group;Ht.layers.test(ht.layers)&&Mn(Ht,j,ht,Wt,ce,fe)}}function Mn(P,j,ht,dt,rt,Bt){P.onBeforeRender(v,j,ht,dt,rt,Bt),P.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),rt.onBeforeRender(v,j,ht,dt,P,Bt),rt.transparent===!0&&rt.side===Pe&&rt.forceSinglePass===!1?(rt.side=En,rt.needsUpdate=!0,v.renderBufferDirect(ht,j,dt,rt,P,Bt),rt.side=Mr,rt.needsUpdate=!0,v.renderBufferDirect(ht,j,dt,rt,P,Bt),rt.side=Pe):v.renderBufferDirect(ht,j,dt,rt,P,Bt),P.onAfterRender(v,j,ht,dt,rt,Bt)}function He(P,j,ht){j.isScene!==!0&&(j=Lt);let dt=st.get(P),rt=g.state.lights,Bt=g.state.shadowsArray,kt=rt.state.version,Ht=Ct.getParameters(P,rt.state,Bt,j,ht),Wt=Ct.getProgramCacheKey(Ht),ce=dt.programs;dt.environment=P.isMeshStandardMaterial?j.environment:null,dt.fog=j.fog,dt.envMap=(P.isMeshStandardMaterial?Z:S).get(P.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,ce===void 0&&(P.addEventListener("dispose",Gt),ce=new Map,dt.programs=ce);let fe=ce.get(Wt);if(fe!==void 0){if(dt.currentProgram===fe&&dt.lightsStateVersion===kt)return Le(P,Ht),fe}else Ht.uniforms=Ct.getUniforms(P),P.onBeforeCompile(Ht,v),fe=Ct.acquireProgram(Ht,Wt),ce.set(Wt,fe),dt.uniforms=Ht.uniforms;let Yt=dt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Yt.clippingPlanes=U.uniform),Le(P,Ht),dt.needsLights=kn(P),dt.lightsStateVersion=kt,dt.needsLights&&(Yt.ambientLightColor.value=rt.state.ambient,Yt.lightProbe.value=rt.state.probe,Yt.directionalLights.value=rt.state.directional,Yt.directionalLightShadows.value=rt.state.directionalShadow,Yt.spotLights.value=rt.state.spot,Yt.spotLightShadows.value=rt.state.spotShadow,Yt.rectAreaLights.value=rt.state.rectArea,Yt.ltc_1.value=rt.state.rectAreaLTC1,Yt.ltc_2.value=rt.state.rectAreaLTC2,Yt.pointLights.value=rt.state.point,Yt.pointLightShadows.value=rt.state.pointShadow,Yt.hemisphereLights.value=rt.state.hemi,Yt.directionalShadowMap.value=rt.state.directionalShadowMap,Yt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Yt.spotShadowMap.value=rt.state.spotShadowMap,Yt.spotLightMatrix.value=rt.state.spotLightMatrix,Yt.spotLightMap.value=rt.state.spotLightMap,Yt.pointShadowMap.value=rt.state.pointShadowMap,Yt.pointShadowMatrix.value=rt.state.pointShadowMatrix),dt.currentProgram=fe,dt.uniformsList=null,fe}function Ee(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=ca.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function Le(P,j){let ht=st.get(P);ht.outputColorSpace=j.outputColorSpace,ht.batching=j.batching,ht.batchingColor=j.batchingColor,ht.instancing=j.instancing,ht.instancingColor=j.instancingColor,ht.instancingMorph=j.instancingMorph,ht.skinning=j.skinning,ht.morphTargets=j.morphTargets,ht.morphNormals=j.morphNormals,ht.morphColors=j.morphColors,ht.morphTargetsCount=j.morphTargetsCount,ht.numClippingPlanes=j.numClippingPlanes,ht.numIntersection=j.numClipIntersection,ht.vertexAlphas=j.vertexAlphas,ht.vertexTangents=j.vertexTangents,ht.toneMapping=j.toneMapping}function ai(P,j,ht,dt,rt){j.isScene!==!0&&(j=Lt),w.resetTextureUnits();let Bt=j.fog,kt=dt.isMeshStandardMaterial?j.environment:null,Ht=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Aa,Wt=(dt.isMeshStandardMaterial?Z:S).get(dt.envMap||kt),ce=dt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,fe=!!ht.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Yt=!!ht.morphAttributes.position,de=!!ht.morphAttributes.normal,Ne=!!ht.morphAttributes.color,Ve=xr;dt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ve=v.toneMapping);let fn=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Ge=fn!==void 0?fn.length:0,jt=st.get(dt),ks=g.state.lights;if(k===!0&&(G===!0||P!==M)){let Zi=P===M&&dt.id===b;U.setState(dt,P,Zi)}let We=!1;dt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==ks.state.version||jt.outputColorSpace!==Ht||rt.isBatchedMesh&&jt.batching===!1||!rt.isBatchedMesh&&jt.batching===!0||rt.isBatchedMesh&&jt.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&jt.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&jt.instancing===!1||!rt.isInstancedMesh&&jt.instancing===!0||rt.isSkinnedMesh&&jt.skinning===!1||!rt.isSkinnedMesh&&jt.skinning===!0||rt.isInstancedMesh&&jt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&jt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&jt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&jt.instancingMorph===!1&&rt.morphTexture!==null||jt.envMap!==Wt||dt.fog===!0&&jt.fog!==Bt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==U.numPlanes||jt.numIntersection!==U.numIntersection)||jt.vertexAlphas!==ce||jt.vertexTangents!==fe||jt.morphTargets!==Yt||jt.morphNormals!==de||jt.morphColors!==Ne||jt.toneMapping!==Ve||jt.morphTargetsCount!==Ge)&&(We=!0):(We=!0,jt.__version=dt.version);let us=jt.currentProgram;We===!0&&(us=He(dt,j,rt));let Bo=!1,Li=!1,nl=!1,an=us.getUniforms(),Rs=jt.uniforms;if(yt.useProgram(us.program)&&(Bo=!0,Li=!0,nl=!0),dt.id!==b&&(b=dt.id,Li=!0),Bo||M!==P){yt.buffers.depth.getReversed()?(V.copy(P.projectionMatrix),Ax(V),Rx(V),an.setValue(D,"projectionMatrix",V)):an.setValue(D,"projectionMatrix",P.projectionMatrix),an.setValue(D,"viewMatrix",P.matrixWorldInverse);let cr=an.map.cameraPosition;cr!==void 0&&cr.setValue(D,mt.setFromMatrixPosition(P.matrixWorld)),$.logarithmicDepthBuffer&&an.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&an.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Li=!0,nl=!0)}if(rt.isSkinnedMesh){an.setOptional(D,rt,"bindMatrix"),an.setOptional(D,rt,"bindMatrixInverse");let Zi=rt.skeleton;Zi&&(Zi.boneTexture===null&&Zi.computeBoneTexture(),an.setValue(D,"boneTexture",Zi.boneTexture,w))}rt.isBatchedMesh&&(an.setOptional(D,rt,"batchingTexture"),an.setValue(D,"batchingTexture",rt._matricesTexture,w),an.setOptional(D,rt,"batchingIdTexture"),an.setValue(D,"batchingIdTexture",rt._indirectTexture,w),an.setOptional(D,rt,"batchingColorTexture"),rt._colorsTexture!==null&&an.setValue(D,"batchingColorTexture",rt._colorsTexture,w));let il=ht.morphAttributes;if((il.position!==void 0||il.normal!==void 0||il.color!==void 0)&&tt.update(rt,ht,us),(Li||jt.receiveShadow!==rt.receiveShadow)&&(jt.receiveShadow=rt.receiveShadow,an.setValue(D,"receiveShadow",rt.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(Rs.envMap.value=Wt,Rs.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&j.environment!==null&&(Rs.envMapIntensity.value=j.environmentIntensity),Li&&(an.setValue(D,"toneMappingExposure",v.toneMappingExposure),jt.needsLights&&en(Rs,nl),Bt&&dt.fog===!0&&Rt.refreshFogUniforms(Rs,Bt),Rt.refreshMaterialUniforms(Rs,dt,K,Q,g.state.transmissionRenderTarget[P.id]),ca.upload(D,Ee(jt),Rs,w)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(ca.upload(D,Ee(jt),Rs,w),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&an.setValue(D,"center",rt.center),an.setValue(D,"modelViewMatrix",rt.modelViewMatrix),an.setValue(D,"normalMatrix",rt.normalMatrix),an.setValue(D,"modelMatrix",rt.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let Zi=dt.uniformsGroups;for(let cr=0,hr=Zi.length;cr<hr;cr++){let c0=Zi[cr];L.update(c0,us),L.bind(c0,us)}}return us}function en(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function kn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,j,ht){st.get(P.texture).__webglTexture=j,st.get(P.depthTexture).__webglTexture=ht;let dt=st.get(P);dt.__hasExternalTextures=!0,dt.__autoAllocateDepthBuffer=ht===void 0,dt.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),dt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,j){let ht=st.get(P);ht.__webglFramebuffer=j,ht.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,ht=0){A=P,E=j,T=ht;let dt=!0,rt=null,Bt=!1,kt=!1;if(P){let Wt=st.get(P);if(Wt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(D.FRAMEBUFFER,null),dt=!1;else if(Wt.__webglFramebuffer===void 0)w.setupRenderTarget(P);else if(Wt.__hasExternalTextures)w.rebindTextures(P,st.get(P.texture).__webglTexture,st.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Yt=P.depthTexture;if(Wt.__boundDepthTexture!==Yt){if(Yt!==null&&st.has(Yt)&&(P.width!==Yt.image.width||P.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(P)}}let ce=P.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(kt=!0);let fe=st.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(fe[j])?rt=fe[j][ht]:rt=fe[j],Bt=!0):P.samples>0&&w.useMultisampledRTT(P)===!1?rt=st.get(P).__webglMultisampledFramebuffer:Array.isArray(fe)?rt=fe[ht]:rt=fe,C.copy(P.viewport),O.copy(P.scissor),F=P.scissorTest}else C.copy(At).multiplyScalar(K).floor(),O.copy(z).multiplyScalar(K).floor(),F=et;if(yt.bindFramebuffer(D.FRAMEBUFFER,rt)&&dt&&yt.drawBuffers(P,rt),yt.viewport(C),yt.scissor(O),yt.setScissorTest(F),Bt){let Wt=st.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+j,Wt.__webglTexture,ht)}else if(kt){let Wt=st.get(P.texture),ce=j||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wt.__webglTexture,ht||0,ce)}b=-1},this.readRenderTargetPixels=function(P,j,ht,dt,rt,Bt,kt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=st.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&kt!==void 0&&(Ht=Ht[kt]),Ht){yt.bindFramebuffer(D.FRAMEBUFFER,Ht);try{let Wt=P.texture,ce=Wt.format,fe=Wt.type;if(!$.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-dt&&ht>=0&&ht<=P.height-rt&&D.readPixels(j,ht,dt,rt,Pt.convert(ce),Pt.convert(fe),Bt)}finally{let Wt=A!==null?st.get(A).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,j,ht,dt,rt,Bt,kt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=st.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&kt!==void 0&&(Ht=Ht[kt]),Ht){let Wt=P.texture,ce=Wt.format,fe=Wt.type;if(!$.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=P.width-dt&&ht>=0&&ht<=P.height-rt){yt.bindFramebuffer(D.FRAMEBUFFER,Ht);let Yt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Yt),D.bufferData(D.PIXEL_PACK_BUFFER,Bt.byteLength,D.STREAM_READ),D.readPixels(j,ht,dt,rt,Pt.convert(ce),Pt.convert(fe),0);let de=A!==null?st.get(A).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,de);let Ne=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await wx(D,Ne,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Yt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Bt),D.deleteBuffer(Yt),D.deleteSync(Ne),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,j=null,ht=0){P.isTexture!==!0&&(ml("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1]);let dt=Math.pow(2,-ht),rt=Math.floor(P.image.width*dt),Bt=Math.floor(P.image.height*dt),kt=j!==null?j.x:0,Ht=j!==null?j.y:0;w.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,ht,0,0,kt,Ht,rt,Bt),yt.unbindTexture()},this.copyTextureToTexture=function(P,j,ht=null,dt=null,rt=0){P.isTexture!==!0&&(ml("WebGLRenderer: copyTextureToTexture function signature has changed."),dt=arguments[0]||null,P=arguments[1],j=arguments[2],rt=arguments[3]||0,ht=null);let Bt,kt,Ht,Wt,ce,fe,Yt,de,Ne,Ve=P.isCompressedTexture?P.mipmaps[rt]:P.image;ht!==null?(Bt=ht.max.x-ht.min.x,kt=ht.max.y-ht.min.y,Ht=ht.isBox3?ht.max.z-ht.min.z:1,Wt=ht.min.x,ce=ht.min.y,fe=ht.isBox3?ht.min.z:0):(Bt=Ve.width,kt=Ve.height,Ht=Ve.depth||1,Wt=0,ce=0,fe=0),dt!==null?(Yt=dt.x,de=dt.y,Ne=dt.z):(Yt=0,de=0,Ne=0);let fn=Pt.convert(j.format),Ge=Pt.convert(j.type),jt;j.isData3DTexture?(w.setTexture3D(j,0),jt=D.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(w.setTexture2DArray(j,0),jt=D.TEXTURE_2D_ARRAY):(w.setTexture2D(j,0),jt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,j.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,j.unpackAlignment);let ks=D.getParameter(D.UNPACK_ROW_LENGTH),We=D.getParameter(D.UNPACK_IMAGE_HEIGHT),us=D.getParameter(D.UNPACK_SKIP_PIXELS),Bo=D.getParameter(D.UNPACK_SKIP_ROWS),Li=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ve.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ve.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,ce),D.pixelStorei(D.UNPACK_SKIP_IMAGES,fe);let nl=P.isDataArrayTexture||P.isData3DTexture,an=j.isDataArrayTexture||j.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Rs=st.get(P),il=st.get(j),Zi=st.get(Rs.__renderTarget),cr=st.get(il.__renderTarget);yt.bindFramebuffer(D.READ_FRAMEBUFFER,Zi.__webglFramebuffer),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,cr.__webglFramebuffer);for(let hr=0;hr<Ht;hr++)nl&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,st.get(P).__webglTexture,rt,fe+hr),P.isDepthTexture?(an&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,st.get(j).__webglTexture,rt,Ne+hr),D.blitFramebuffer(Wt,ce,Bt,kt,Yt,de,Bt,kt,D.DEPTH_BUFFER_BIT,D.NEAREST)):an?D.copyTexSubImage3D(jt,rt,Yt,de,Ne+hr,Wt,ce,Bt,kt):D.copyTexSubImage2D(jt,rt,Yt,de,Ne+hr,Wt,ce,Bt,kt);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else an?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(jt,rt,Yt,de,Ne,Bt,kt,Ht,fn,Ge,Ve.data):j.isCompressedArrayTexture?D.compressedTexSubImage3D(jt,rt,Yt,de,Ne,Bt,kt,Ht,fn,Ve.data):D.texSubImage3D(jt,rt,Yt,de,Ne,Bt,kt,Ht,fn,Ge,Ve):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,rt,Yt,de,Bt,kt,fn,Ge,Ve.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,rt,Yt,de,Ve.width,Ve.height,fn,Ve.data):D.texSubImage2D(D.TEXTURE_2D,rt,Yt,de,Bt,kt,fn,Ge,Ve);D.pixelStorei(D.UNPACK_ROW_LENGTH,ks),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,We),D.pixelStorei(D.UNPACK_SKIP_PIXELS,us),D.pixelStorei(D.UNPACK_SKIP_ROWS,Bo),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Li),rt===0&&j.generateMipmaps&&D.generateMipmap(jt),yt.unbindTexture()},this.copyTextureToTexture3D=function(P,j,ht=null,dt=null,rt=0){return P.isTexture!==!0&&(ml("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ht=arguments[0]||null,dt=arguments[1]||null,P=arguments[2],j=arguments[3],rt=arguments[4]||0),ml('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,j,ht,dt,rt)},this.initRenderTarget=function(P){st.get(P).__webglFramebuffer===void 0&&w.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?w.setTextureCube(P,0):P.isData3DTexture?w.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?w.setTexture2DArray(P,0):w.setTexture2D(P,0),yt.unbindTexture()},this.resetState=function(){E=0,T=0,A=null,yt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}},Sr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ui=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fd=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yd,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},li=new q,gh=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix4(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyNormalMatrix(t),this.setXYZ(e,li.x,li.y,li.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.transformDirection(t),this.setXYZ(e,li.x,li.y,li.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gs(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gs(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gs(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gs(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oi=class extends ys{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jo,ll=new q,ta=new q,ea=new q,na=new St,cl=new St,s_=new pe,Vc=new q,hl=new q,Gc=new q,hg=new St,Tf=new St,ug=new St,ji=class extends Ue{constructor(t=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",jo===void 0){jo=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fd(e,5);jo.setIndex([0,1,2,0,2,3]),jo.setAttribute("position",new gh(n,3,0,!1)),jo.setAttribute("uv",new gh(n,2,3,!1))}this.geometry=jo,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),s_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ea.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-ea.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Wc(Vc.set(-.5,-.5,0),ea,o,ta,i,r),Wc(hl.set(.5,-.5,0),ea,o,ta,i,r),Wc(Gc.set(.5,.5,0),ea,o,ta,i,r),hg.set(0,0),Tf.set(1,0),ug.set(1,1);let a=t.ray.intersectTriangle(Vc,hl,Gc,!1,ll);if(a===null&&(Wc(hl.set(-.5,.5,0),ea,o,ta,i,r),Tf.set(0,1),a=t.ray.intersectTriangle(Vc,Gc,hl,!1,ll),a===null))return;let l=t.ray.origin.distanceTo(ll);l<t.near||l>t.far||e.push({distance:l,point:ll.clone(),uv:vr.getInterpolation(ll,Vc,hl,Gc,hg,Tf,ug,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Wc(s,t,e,n,i,r){na.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(cl.x=r*na.x-i*na.y,cl.y=i*na.x+r*na.y):cl.copy(na),s.copy(t),s.x+=cl.x,s.y+=cl.y,s.applyMatrix4(s_)}var fg=new q,dg=new ze,pg=new ze,MS=new q,mg=new pe,Xc=new q,wf=new xs,gg=new pe,Af=new ao,_h=class extends ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=d0,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ls),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xc),this.boundingBox.expandByPoint(Xc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xc),this.boundingSphere.expandByPoint(Xc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wf.copy(this.boundingSphere),wf.applyMatrix4(i),t.ray.intersectsSphere(wf)!==!1&&(gg.copy(i).invert(),Af.copy(t.ray).applyMatrix4(gg),!(this.boundingBox!==null&&Af.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Af)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ze,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===d0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===K1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;dg.fromBufferAttribute(i.attributes.skinIndex,t),pg.fromBufferAttribute(i.attributes.skinWeight,t),fg.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=pg.getComponent(r);if(o!==0){let a=dg.getComponent(r);mg.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(MS.copy(fg).applyMatrix4(mg),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},wl=class extends Ue{constructor(){super(),this.isBone=!0,this.type="Bone"}},vh=class extends hi{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ni,h=Ni,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_g=new pe,bS=new pe,xh=class s{constructor(t=[],e=[]){this.uuid=vs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new pe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:bS;_g.multiplyMatrices(a,e[r]),_g.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new vh(e,t,t,Ki,_s);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new wl),this.bones.push(o),this.boneInverses.push(new pe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},yh=class extends De{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ia=new pe,vg=new pe,qc=[],xg=new Ls,SS=new pe,ul=new ee,fl=new xs,Dn=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,SS)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ls),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ia),xg.copy(t.boundingBox).applyMatrix4(ia),this.boundingBox.union(xg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ia),fl.copy(t.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(fl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ul.geometry=this.geometry,ul.material=this.material,ul.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fl.copy(this.boundingSphere),fl.applyMatrix4(n),t.ray.intersectsSphere(fl)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ia),vg.multiplyMatrices(n,ia),ul.matrixWorld=vg,ul.raycast(t,qc);for(let o=0,a=qc.length;o<a;o++){let l=qc[o];l.instanceId=r,l.object=this,e.push(l)}qc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vh(new Float32Array(i*this.count),i,this.count,gp,_s));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ya=class extends ys{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Mh=new q,bh=new q,yg=new pe,dl=new ao,Yc=new xs,Rf=new q,Mg=new q,Al=class extends Ue{constructor(t=new Te,e=new ya){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Mh.fromBufferAttribute(e,i-1),bh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Mh.distanceTo(bh);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(i),Yc.radius+=r,t.ray.intersectsSphere(Yc)===!1)return;yg.copy(i).invert(),dl.copy(t.ray).applyMatrix4(yg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=h.getX(_),y=h.getX(_+1),x=$c(this,t,dl,l,g,y);x&&e.push(x)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),g=$c(this,t,dl,l,_,m);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=$c(this,t,dl,l,_,_+1);g&&e.push(g)}if(this.isLineLoop){let _=$c(this,t,dl,l,p-1,f);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $c(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(Mh.fromBufferAttribute(o,i),bh.fromBufferAttribute(o,r),e.distanceSqToSegment(Mh,bh,Rf,Mg)>n)return;Rf.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Rf);if(!(l<t.near||l>t.far))return{distance:l,point:Mg.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Bd=class extends ys{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bg=new pe,zd=new ao,Zc=new xs,Jc=new q,Er=class extends Ue{constructor(t=new Te,e=new Bd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(i),Zc.radius+=r,t.ray.intersectsSphere(Zc)===!1)return;bg.copy(i).invert(),zd.copy(t.ray).applyMatrix4(bg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);Jc.fromBufferAttribute(u,m),Sg(Jc,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)Jc.fromBufferAttribute(u,p),Sg(Jc,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sg(s,t,e,n,i,r,o){let a=zd.distanceSqToPoint(s);if(a<e){let l=new q;zd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tr=class extends hi{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ts=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new St:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new q,i=[],r=[],o=[],a=new q,l=new pe;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new q)}r[0]=new q,o[0]=new q;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Pn(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Pn(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Rl=class extends ts{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kd=class extends Rl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bp(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Kc=new q,Cf=new bp,Pf=new bp,If=new bp,es=class extends ts{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new q){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Kc.subVectors(i[0],i[1]).add(i[0]),c=Kc);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Kc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Kc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Cf.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),Pf.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),If.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Cf.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Pf.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),If.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Cf.calc(l),Pf.calc(l),If.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new q().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Eg(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function ES(s,t){let e=1-s;return e*e*t}function TS(s,t){return 2*(1-s)*s*t}function wS(s,t){return s*s*t}function yl(s,t,e,n){return ES(s,t)+TS(s,e)+wS(s,n)}function AS(s,t){let e=1-s;return e*e*e*t}function RS(s,t){let e=1-s;return 3*e*e*s*t}function CS(s,t){return 3*(1-s)*s*s*t}function PS(s,t){return s*s*s*t}function Ml(s,t,e,n,i){return AS(s,t)+RS(s,e)+CS(s,n)+PS(s,i)}var Sh=class extends ts{constructor(t=new St,e=new St,n=new St,i=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new St){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ml(t,i.x,r.x,o.x,a.x),Ml(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hd=class extends ts{constructor(t=new q,e=new q,n=new q,i=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new q){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ml(t,i.x,r.x,o.x,a.x),Ml(t,i.y,r.y,o.y,a.y),Ml(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Eh=class extends ts{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vd=class extends ts{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Th=class extends ts{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(yl(t,i.x,r.x,o.x),yl(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wh=class extends ts{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(yl(t,i.x,r.x,o.x),yl(t,i.y,r.y,o.y),yl(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ah=class extends ts{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Eg(a,l.x,c.x,h.x,u.x),Eg(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new St().fromArray(i))}return this}},Rh=Object.freeze({__proto__:null,ArcCurve:kd,CatmullRomCurve3:es,CubicBezierCurve:Sh,CubicBezierCurve3:Hd,EllipseCurve:Rl,LineCurve:Eh,LineCurve3:Vd,QuadraticBezierCurve:Th,QuadraticBezierCurve3:wh,SplineCurve:Ah}),Gd=class extends ts{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Rh[i.type]().fromJSON(i))}return this}},Ch=class extends Gd{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Eh(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Th(this.currentPoint.clone(),new St(t,e),new St(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Sh(this.currentPoint.clone(),new St(t,e),new St(n,i),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ah(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Rl(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ei=class s extends Te{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Pn(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new q,d=new St,f=new q,p=new q,_=new q,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=e;y++){let x=n+y*h*i,v=Math.sin(x),R=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*R,o.push(u.x,u.y,u.z),d.x=y/e,d.y=E/(t.length-1),a.push(d.x,d.y);let T=l[3*E+0]*v,A=l[3*E+1],b=l[3*E+0]*R;c.push(T,A,b)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){let v=x+y*t.length,R=v,E=v+t.length,T=v+t.length+1,A=v+1;r.push(R,E,A),r.push(T,A,E)}this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var ns=class s extends Te{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new q,h=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fe=class s extends Te{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=n/2,g=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function y(){let v=new q,R=new q,E=0,T=(e-t)/n;for(let A=0;A<=r;A++){let b=[],M=A/r,C=M*(e-t)+t;for(let O=0;O<=i;O++){let F=O/i,H=F*l+a,J=Math.sin(H),W=Math.cos(H);R.x=C*J,R.y=-M*n+m,R.z=C*W,u.push(R.x,R.y,R.z),v.set(J,T,W).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-M),b.push(p++)}_.push(b)}for(let A=0;A<i;A++)for(let b=0;b<r;b++){let M=_[b][A],C=_[b+1][A],O=_[b+1][A+1],F=_[b][A+1];(t>0||b!==0)&&(h.push(M,C,F),E+=3),(e>0||b!==r-1)&&(h.push(C,O,F),E+=3)}c.addGroup(g,E,0),g+=E}function x(v){let R=p,E=new St,T=new q,A=0,b=v===!0?t:e,M=v===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),p++;let C=p;for(let O=0;O<=i;O++){let H=O/i*l+a,J=Math.cos(H),W=Math.sin(H);T.x=b*W,T.y=m*M,T.z=b*J,u.push(T.x,T.y,T.z),d.push(0,M,0),E.x=J*.5+.5,E.y=W*.5*M+.5,f.push(E.x,E.y),p++}for(let O=0;O<i;O++){let F=R+O,H=C+O;v===!0?h.push(H,H+1,F):h.push(H+1,H,F),A+=3}c.addGroup(g,A,v===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wr=class s extends Fe{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wd=class s extends Te{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new q,v=new q,R=new q;for(let E=0;E<e.length;E+=3)f(e[E+0],x),f(e[E+1],v),f(e[E+2],R),l(x,v,R,y)}function l(y,x,v,R){let E=R+1,T=[];for(let A=0;A<=E;A++){T[A]=[];let b=y.clone().lerp(v,A/E),M=x.clone().lerp(v,A/E),C=E-A;for(let O=0;O<=C;O++)O===0&&A===E?T[A][O]=b:T[A][O]=b.clone().lerp(M,O/C)}for(let A=0;A<E;A++)for(let b=0;b<2*(E-A)-1;b++){let M=Math.floor(b/2);b%2===0?(d(T[A][M+1]),d(T[A+1][M]),d(T[A][M])):(d(T[A][M+1]),d(T[A+1][M+1]),d(T[A+1][M]))}}function c(y){let x=new q;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let y=new q;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let v=m(y)/2/Math.PI+.5,R=g(y)/Math.PI+.5;o.push(v,1-R)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],v=o[y+2],R=o[y+4],E=Math.max(x,v,R),T=Math.min(x,v,R);E>.9&&T<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){let v=y*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function p(){let y=new q,x=new q,v=new q,R=new q,E=new St,T=new St,A=new St;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),R.copy(y).add(x).add(v).divideScalar(3);let C=m(R);_(E,M+0,y,C),_(T,M+2,x,C),_(A,M+4,v,C)}}function _(y,x,v,R){R<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var is=class extends Ch{constructor(t){super(t),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ch().fromJSON(i))}return this}},IS={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=r_(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=OS(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let p=e;p<i;p+=e)u=s[p],d=s[p+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Cl(r,o,e,a,l,f,0),o}};function r_(s,t,e,n,i){let r,o;if(i===YS(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Tg(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Tg(r,s[r],s[r+1],o);return o&&Bh(o,o.next)&&(Il(o),o=o.next),o}function lo(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Bh(e,e.next)||dn(e.prev,e,e.next)===0)){if(Il(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cl(s,t,e,n,i,r,o){if(!s)return;!o&&r&&HS(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?DS(s,n,i,r):LS(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Il(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=US(lo(s),t,e),Cl(s,t,e,n,i,r,2)):o===2&&NS(s,t,e,n,i,r):Cl(lo(s),t,e,n,i,r,1);break}}}function LS(s){let t=s.prev,e=s,n=s.next;if(dn(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ra(i,a,r,l,o,c,p.x,p.y)&&dn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function DS(s,t,e,n){let i=s.prev,r=s,o=s.next;if(dn(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=Xd(f,p,t,e,n),y=Xd(_,m,t,e,n),x=s.prevZ,v=s.nextZ;for(;x&&x.z>=g&&v&&v.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&ra(a,h,l,u,c,d,x.x,x.y)&&dn(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&ra(a,h,l,u,c,d,v.x,v.y)&&dn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&ra(a,h,l,u,c,d,x.x,x.y)&&dn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&ra(a,h,l,u,c,d,v.x,v.y)&&dn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function US(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Bh(i,r)&&o_(i,n,n.next,r)&&Pl(i,r)&&Pl(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Il(n),Il(n.next),n=s=r),n=n.next}while(n!==s);return lo(n)}function NS(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&WS(o,a)){let l=a_(o,a);o=lo(o,o.next),l=lo(l,l.next),Cl(o,t,e,n,i,r,0),Cl(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function OS(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=r_(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(GS(c));for(i.sort(FS),r=0;r<i.length;r++)e=BS(i[r],e);return e}function FS(s,t){return s.x-t.x}function BS(s,t){let e=zS(s,t);if(!e)return t;let n=a_(e,s);return lo(n,n.next),lo(e,e.next)}function zS(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&ra(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Pl(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&kS(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function kS(s,t){return dn(s.prev,s,t.prev)<0&&dn(t.next,s,s.next)<0}function HS(s,t,e,n){let i=s;do i.z===0&&(i.z=Xd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,VS(i)}function VS(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Xd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function GS(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ra(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function WS(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!XS(s,t)&&(Pl(s,t)&&Pl(t,s)&&qS(s,t)&&(dn(s.prev,s,t.prev)||dn(s,t.prev,t))||Bh(s,t)&&dn(s.prev,s,s.next)>0&&dn(t.prev,t,t.next)>0)}function dn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Bh(s,t){return s.x===t.x&&s.y===t.y}function o_(s,t,e,n){let i=jc(dn(s,t,e)),r=jc(dn(s,t,n)),o=jc(dn(e,n,s)),a=jc(dn(e,n,t));return!!(i!==r&&o!==a||i===0&&Qc(s,e,t)||r===0&&Qc(s,n,t)||o===0&&Qc(e,s,n)||a===0&&Qc(e,t,n))}function Qc(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function jc(s){return s>0?1:s<0?-1:0}function XS(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&o_(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Pl(s,t){return dn(s.prev,s,s.next)<0?dn(s,t,s.next)>=0&&dn(s,s.prev,t)>=0:dn(s,t,s.prev)<0||dn(s,s.next,t)<0}function qS(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function a_(s,t){let e=new qd(s.i,s.x,s.y),n=new qd(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tg(s,t,e,n){let i=new qd(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Il(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function qd(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function YS(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var yr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];wg(t),Ag(n,t);let o=t.length;e.forEach(wg);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Ag(n,e[l]);let a=IS.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function wg(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ag(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ds=class s extends Te{constructor(t=new is([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:$S,x,v=!1,R,E,T,A;g&&(x=g.getSpacedPoints(h),v=!0,d=!1,R=g.computeFrenetFrames(h,!1),E=new q,T=new q,A=new q),d||(m=0,f=0,p=0,_=0);let b=a.extractPoints(c),M=b.shape,C=b.holes;if(!yr.isClockWise(M)){M=M.reverse();for(let ut=0,N=C.length;ut<N;ut++){let D=C[ut];yr.isClockWise(D)&&(C[ut]=D.reverse())}}let F=yr.triangulateShape(M,C),H=M;for(let ut=0,N=C.length;ut<N;ut++){let D=C[ut];M=M.concat(D)}function J(ut,N,D){return N||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(N,D)}let W=M.length,Q=F.length;function K(ut,N,D){let vt,lt,$,yt=ut.x-N.x,it=ut.y-N.y,st=D.x-ut.x,w=D.y-ut.y,S=yt*yt+it*it,Z=yt*w-it*st;if(Math.abs(Z)>Number.EPSILON){let ot=Math.sqrt(S),ft=Math.sqrt(st*st+w*w),ct=N.x-it/ot,Ct=N.y+yt/ot,Rt=D.x-w/ft,It=D.y+st/ft,Zt=((Rt-ct)*w-(It-Ct)*st)/(yt*w-it*st);vt=ct+yt*Zt-ut.x,lt=Ct+it*Zt-ut.y;let U=vt*vt+lt*lt;if(U<=2)return new St(vt,lt);$=Math.sqrt(U/2)}else{let ot=!1;yt>Number.EPSILON?st>Number.EPSILON&&(ot=!0):yt<-Number.EPSILON?st<-Number.EPSILON&&(ot=!0):Math.sign(it)===Math.sign(w)&&(ot=!0),ot?(vt=-it,lt=yt,$=Math.sqrt(S)):(vt=yt,lt=it,$=Math.sqrt(S/2))}return new St(vt/$,lt/$)}let xt=[];for(let ut=0,N=H.length,D=N-1,vt=ut+1;ut<N;ut++,D++,vt++)D===N&&(D=0),vt===N&&(vt=0),xt[ut]=K(H[ut],H[D],H[vt]);let B=[],At,z=xt.concat();for(let ut=0,N=C.length;ut<N;ut++){let D=C[ut];At=[];for(let vt=0,lt=D.length,$=lt-1,yt=vt+1;vt<lt;vt++,$++,yt++)$===lt&&($=0),yt===lt&&(yt=0),At[vt]=K(D[vt],D[$],D[yt]);B.push(At),z=z.concat(At)}for(let ut=0;ut<m;ut++){let N=ut/m,D=f*Math.cos(N*Math.PI/2),vt=p*Math.sin(N*Math.PI/2)+_;for(let lt=0,$=H.length;lt<$;lt++){let yt=J(H[lt],xt[lt],vt);V(yt.x,yt.y,-D)}for(let lt=0,$=C.length;lt<$;lt++){let yt=C[lt];At=B[lt];for(let it=0,st=yt.length;it<st;it++){let w=J(yt[it],At[it],vt);V(w.x,w.y,-D)}}}let et=p+_;for(let ut=0;ut<W;ut++){let N=d?J(M[ut],z[ut],et):M[ut];v?(T.copy(R.normals[0]).multiplyScalar(N.x),E.copy(R.binormals[0]).multiplyScalar(N.y),A.copy(x[0]).add(T).add(E),V(A.x,A.y,A.z)):V(N.x,N.y,0)}for(let ut=1;ut<=h;ut++)for(let N=0;N<W;N++){let D=d?J(M[N],z[N],et):M[N];v?(T.copy(R.normals[ut]).multiplyScalar(D.x),E.copy(R.binormals[ut]).multiplyScalar(D.y),A.copy(x[ut]).add(T).add(E),V(A.x,A.y,A.z)):V(D.x,D.y,u/h*ut)}for(let ut=m-1;ut>=0;ut--){let N=ut/m,D=f*Math.cos(N*Math.PI/2),vt=p*Math.sin(N*Math.PI/2)+_;for(let lt=0,$=H.length;lt<$;lt++){let yt=J(H[lt],xt[lt],vt);V(yt.x,yt.y,u+D)}for(let lt=0,$=C.length;lt<$;lt++){let yt=C[lt];At=B[lt];for(let it=0,st=yt.length;it<st;it++){let w=J(yt[it],At[it],vt);v?V(w.x,w.y+x[h-1].y,x[h-1].x+D):V(w.x,w.y,u+D)}}}I(),k();function I(){let ut=i.length/3;if(d){let N=0,D=W*N;for(let vt=0;vt<Q;vt++){let lt=F[vt];_t(lt[2]+D,lt[1]+D,lt[0]+D)}N=h+m*2,D=W*N;for(let vt=0;vt<Q;vt++){let lt=F[vt];_t(lt[0]+D,lt[1]+D,lt[2]+D)}}else{for(let N=0;N<Q;N++){let D=F[N];_t(D[2],D[1],D[0])}for(let N=0;N<Q;N++){let D=F[N];_t(D[0]+W*h,D[1]+W*h,D[2]+W*h)}}n.addGroup(ut,i.length/3-ut,0)}function k(){let ut=i.length/3,N=0;G(H,N),N+=H.length;for(let D=0,vt=C.length;D<vt;D++){let lt=C[D];G(lt,N),N+=lt.length}n.addGroup(ut,i.length/3-ut,1)}function G(ut,N){let D=ut.length;for(;--D>=0;){let vt=D,lt=D-1;lt<0&&(lt=ut.length-1);for(let $=0,yt=h+m*2;$<yt;$++){let it=W*$,st=W*($+1),w=N+vt+it,S=N+lt+it,Z=N+lt+st,ot=N+vt+st;mt(w,S,Z,ot)}}}function V(ut,N,D){l.push(ut),l.push(N),l.push(D)}function _t(ut,N,D){wt(ut),wt(N),wt(D);let vt=i.length/3,lt=y.generateTopUV(n,i,vt-3,vt-2,vt-1);Lt(lt[0]),Lt(lt[1]),Lt(lt[2])}function mt(ut,N,D,vt){wt(ut),wt(N),wt(vt),wt(N),wt(D),wt(vt);let lt=i.length/3,$=y.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);Lt($[0]),Lt($[1]),Lt($[3]),Lt($[1]),Lt($[2]),Lt($[3])}function wt(ut){i.push(l[ut*3+0]),i.push(l[ut*3+1]),i.push(l[ut*3+2])}function Lt(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ZS(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Rh[i.type]().fromJSON(i)),new s(n,t.options)}},$S={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new St(r,o),new St(a,l),new St(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-u),new St(d,1-p),new St(_,1-g)]:[new St(a,1-l),new St(h,1-u),new St(f,1-p),new St(m,1-g)]}};function ZS(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ph=class s extends Wd{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ih=class s extends Te{constructor(t=new is([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new oe(i,3)),this.setAttribute("normal",new oe(r,3)),this.setAttribute("uv",new oe(o,2));function c(h){let u=i.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;yr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];yr.isClockWise(y)===!0&&(p[m]=y.reverse())}let _=yr.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=_.length;m<g;m++){let y=_[m],x=y[0]+u,v=y[1]+u,R=y[2]+u;n.push(x,v,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return JS(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function JS(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Un=class s extends Te{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new q,d=new q,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],x=g/n,v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){let E=R/e;u.x=-t*Math.cos(i+E*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+E*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+v,1-x),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let x=h[g][y+1],v=h[g][y],R=h[g+1][y],E=h[g+1][y+1];(g!==0||o>0)&&f.push(x,v,E),(g!==n-1||l<Math.PI)&&f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ms=class s extends Te{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new q,u=new q,d=new q;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let _=p/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let _=(i+1)*f+p-1,m=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,y=(i+1)*f+p;o.push(_,m,y),o.push(m,g,y)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ar=class s extends Te{constructor(t=new wh(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,l=new q,c=new St,h=new q,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),y(),g()}function m(x){h=t.getPointAt(x/e,h);let v=o.normals[x],R=o.binormals[x];for(let E=0;E<=i;E++){let T=E/i*Math.PI*2,A=Math.sin(T),b=-Math.cos(T);l.x=b*v.x+A*R.x,l.y=b*v.y+A*R.y,l.z=b*v.z+A*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let x=1;x<=e;x++)for(let v=1;v<=i;v++){let R=(i+1)*(x-1)+(v-1),E=(i+1)*x+(v-1),T=(i+1)*x+v,A=(i+1)*(x-1)+v;p.push(R,E,A),p.push(E,T,A)}}function y(){for(let x=0;x<=e;x++)for(let v=0;v<=i;v++)c.x=x/e,c.y=v/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Rh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ma=class extends ys{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},Lh=class extends Qe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Ze=class extends ys{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yg,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Be=class extends Ze{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function th(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function KS(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ba=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yd=class extends ba{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:p0,endingEnd:p0}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case m0:r=t,a=2*e-n;break;case g0:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case m0:o=t,l=2*n-e;break;case g0:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,x=(-1-f)*m+(1.5+f)*_+.5*p,v=f*m-f*_;for(let R=0;R!==a;++R)r[R]=g*o[h+R]+y*o[c+R]+x*o[l+R]+v*o[u+R];return r}},$d=class extends ba{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Zd=class extends ba{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},bs=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=th(e,this.TimeBufferType),this.values=th(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:th(t.times,Array),values:th(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $d(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oh:e=this.InterpolantFactoryMethodDiscrete;break;case xd:e=this.InterpolantFactoryMethodLinear;break;case Ku:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oh;case this.InterpolantFactoryMethodLinear:return xd;case this.InterpolantFactoryMethodSmooth:return Ku}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&KS(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ku,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};bs.prototype.TimeBufferType=Float32Array;bs.prototype.ValueBufferType=Float32Array;bs.prototype.DefaultInterpolation=xd;var co=class extends bs{constructor(t,e,n){super(t,e,n)}};co.prototype.ValueTypeName="bool";co.prototype.ValueBufferType=Array;co.prototype.DefaultInterpolation=oh;co.prototype.InterpolantFactoryMethodLinear=void 0;co.prototype.InterpolantFactoryMethodSmooth=void 0;var Jd=class extends bs{};Jd.prototype.ValueTypeName="color";var Kd=class extends bs{};Kd.prototype.ValueTypeName="number";var Qd=class extends ba{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Si.slerpFlat(r,0,o,c-a,o,c,l);return r}},Dh=class extends bs{InterpolantFactoryMethodLinear(t){return new Qd(this.times,this.values,this.getValueSize(),t)}};Dh.prototype.ValueTypeName="quaternion";Dh.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends bs{constructor(t,e,n){super(t,e,n)}};ho.prototype.ValueTypeName="string";ho.prototype.ValueBufferType=Array;ho.prototype.DefaultInterpolation=oh;ho.prototype.InterpolantFactoryMethodLinear=void 0;ho.prototype.InterpolantFactoryMethodSmooth=void 0;var jd=class extends bs{};jd.prototype.ValueTypeName="vector";var Rg={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},tp=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},QS=new tp,Ll=class{constructor(t){this.manager=t!==void 0?t:QS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var ep=class extends Ll{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Rg.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Sl("img");function l(){h(),Rg.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Uh=class extends Ll{constructor(t){super(t)}load(t,e,n,i){let r=new hi,o=new ep(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Sa=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ss=class extends Sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lf=new pe,Cg=new q,Pg=new q,Dl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tl,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Cg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cg),Pg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pg),e.updateMatrixWorld(),Lf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},np=class extends Dl{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=ga*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},uo=class extends Sa{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new np}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ig=new pe,pl=new q,Df=new q,ip=class extends Dl{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),pl.setFromMatrixPosition(t.matrixWorld),n.position.copy(pl),Df.copy(n.position),Df.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Df),n.updateMatrixWorld(),i.makeTranslation(-pl.x,-pl.y,-pl.z),Ig.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ig)}},Nn=class extends Sa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ip}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},sp=class extends Dl{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ea=class extends Sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new sp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ta=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Lg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Lg();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Lg(){return performance.now()}var Sp="\\[\\]\\.:\\/",jS=new RegExp("["+Sp+"]","g"),Ep="[^"+Sp+"]",tE="[^"+Sp.replace("\\.","")+"]",eE=/((?:WC+[\/:])*)/.source.replace("WC",Ep),nE=/(WCOD+)?/.source.replace("WCOD",tE),iE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ep),sE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ep),rE=new RegExp("^"+eE+nE+iE+sE+"$"),oE=["material","materials","bones","map"],rp=class{constructor(t,e,n){let i=n||cn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},cn=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jS,"")}static parseTrackName(t){let e=rE.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);oE.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=rp;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lw=new Float32Array(1);var Dg=new pe,wa=class{constructor(t,e,n=0,i=1/0){this.ray=new ao(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new El,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dg),this}intersectObject(t,e=!0,n=[]){return op(t,this,n,e),n.sort(Ug),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)op(t[i],this,n,e);return n.sort(Ug),n}};function Ug(s,t){return s.distance-t.distance}function op(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)op(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Js(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function g_(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var Ri={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},kl={duration:.5,overwrite:!1,delay:0},kp,Yn,un,rs=1e8,je=1/rs,Lp=Math.PI*2,aE=Lp/4,lE=0,__=Math.sqrt,cE=Math.cos,hE=Math.sin,On=function(t){return typeof t=="string"},vn=function(t){return typeof t=="function"},Qs=function(t){return typeof t=="number"},Jh=function(t){return typeof t>"u"},Os=function(t){return typeof t=="object"},Ai=function(t){return t!==!1},Hp=function(){return typeof window<"u"},zh=function(t){return vn(t)||On(t)},v_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},jn=Array.isArray,uE=/random\([^)]+\)/g,fE=/,\s*/g,l_=/(?:-?\.?\d|\.)+/gi,Vp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,_o=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Tp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Gp=/[+-]=-?[.\d]+/,dE=/[^,'"\[\]\s]+/gi,pE=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,mn,Us,Dp,Wp,zi={},Gh={},x_,y_=function(t){return(Gh=Pa(t,zi))&&ti},Kh=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Hl=function(t,e){return!e&&console.warn(t)},M_=function(t,e){return t&&(zi[t]=e)&&Gh&&(Gh[t]=e)||zi},Vl=function(){return 0},mE={suppressEvents:!0,isStart:!0,kill:!1},kh={suppressEvents:!0,kill:!1},gE={suppressEvents:!0},Xp={},Pr=[],Up={},b_,Ti={},wp={},c_=30,Hh=[],qp="",Yp=function(t){var e=t[0],n,i;if(Os(e)||vn(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Hh.length;i--&&!Hh[i].targetTest(e););n=Hh[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Kp(t[i],n)))||t.splice(i,1);return t},Ir=function(t){return t._gsap||Yp(os(t))[0]._gsap},$p=function(t,e,n){return(n=t[e])&&vn(n)?t[e]():Jh(n)&&t.getAttribute&&t.getAttribute(e)||n},fi=function(t,e){return(t=t.split(",")).forEach(e)||t},xn=function(t){return Math.round(t*1e5)/1e5||0},pn=function(t){return Math.round(t*1e7)/1e7||0},vo=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},_E=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Wh=function(){var t=Pr.length,e=Pr.slice(0),n,i;for(Up={},Pr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Zp=function(t){return!!(t._initted||t._startAt||t.add)},S_=function(t,e,n,i){Pr.length&&!Yn&&Wh(),t.render(e,n,i||!!(Yn&&e<0&&Zp(t))),Pr.length&&!Yn&&Wh()},E_=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(dE).length<2?e:On(t)?t.trim():t},T_=function(t){return t},ki=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},vE=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Pa=function(t,e){for(var n in e)t[n]=e[n];return t},h_=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Os(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},Xh=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Fl=function(t){var e=t.parent||mn,n=t.keyframes?vE(jn(t.keyframes)):ki;if(Ai(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},xE=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},w_=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Qh=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},Lr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},po=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},yE=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Np=function(t,e,n,i){return t._startAt&&(Yn?t._startAt.revert(kh):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},ME=function s(t){return!t||t._ts&&s(t.parent)},u_=function(t){return t._repeat?Ia(t._tTime,t=t.duration()+t._rDelay)*t:0},Ia=function(t,e){var n=Math.floor(t=pn(t/e));return t&&n===t?n-1:n},qh=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},jh=function(t){return t._end=pn(t._start+(t._tDur/Math.abs(t._ts||t._rts||je)||0))},tu=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=pn(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),jh(t),n._dirty||po(n,t)),t},A_=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=qh(t.rawTime(),e),(!e._dur||ql(0,e.totalDuration(),n)-e._tTime>je)&&e.render(n,!0)),po(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-je}},Ns=function(t,e,n,i){return e.parent&&Lr(e),e._start=pn((Qs(n)?n:!n&&Yh(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==mn?ss(t,n,e):t._time)+e._delay),e._end=pn(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),w_(t,e,"_first","_last",t._sort?"_start":0),Yh(e)||(t._recent=e),i||A_(t,e),t._ts<0&&tu(t,t._tTime),t},R_=function(t,e){return(zi.ScrollTrigger||Kh("scrollTrigger",e))&&zi.ScrollTrigger.create(e,t)},C_=function(t,e,n,i,r){if(tm(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!Yn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&b_!==wi.frame)return Pr.push(t),t._lazy=[r,i],1},bE=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},Yh=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},SE=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&bE(t)&&!(!t._initted&&Yh(t))||(t._ts<0||t._dp._ts<0)&&!Yh(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=ql(0,t._tDur,e),h=Ia(l,a),t._yoyo&&h&1&&(o=1-o),h!==Ia(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||Yn||i||t._zTime===je||!e&&t._zTime){if(!t._initted&&C_(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?je:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Np(t,e,n,!0),t._onUpdate&&!n&&Bi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Bi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Lr(t,1),!n&&!Yn&&(Bi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},EE=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},La=function(t,e,n,i){var r=t._repeat,o=pn(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:pn(o*(r+1)+t._rDelay*r):o,a>0&&!i&&tu(t,t._tTime=t._tDur*a),t.parent&&jh(t),n||po(t.parent,t),t},f_=function(t){return t instanceof Qn?po(t):La(t,t._dur)},TE={_start:0,endTime:Vl,totalDuration:Vl},ss=function s(t,e,n){var i=t.labels,r=t._recent||TE,o=t.duration()>=rs?r.endTime(!1):t._dur,a,l,c;return On(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(jn(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Bl=function(t,e,n){var i=Qs(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Ai(l.vars.inherit)&&l.parent;o.immediateRender=Ai(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new bn(e[0],o,e[r+1])},Dr=function(t,e){return t||t===0?e(t):e},ql=function(t,e,n){return n<t?t:n>e?e:n},$n=function(t,e){return!On(t)||!(e=pE.exec(t))?"":e[1]},wE=function(t,e,n){return Dr(n,function(i){return ql(t,e,i)})},Op=[].slice,P_=function(t,e){return t&&Os(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Os(t[0]))&&!t.nodeType&&t!==Us},AE=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return On(i)&&!e||P_(i,1)?(r=n).push.apply(r,os(i)):n.push(i)})||n},os=function(t,e,n){return un&&!e&&un.selector?un.selector(t):On(t)&&!n&&(Dp||!Da())?Op.call((e||Wp).querySelectorAll(t),0):jn(t)?AE(t,n):P_(t)?Op.call(t,0):t?[t]:[]},Fp=function(t){return t=os(t)[0]||Hl("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return os(e,n.querySelectorAll?n:n===t?Hl("Invalid scope")||Wp.createElement("div"):t)}},I_=function(t){return t.sort(function(){return .5-Math.random()})},L_=function(t){if(vn(t))return t;var e=Os(t)?t:{each:t},n=mo(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,u=i;return On(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(d,f,p){var _=(p||e).length,m=o[_],g,y,x,v,R,E,T,A,b;if(!m){if(b=e.grid==="auto"?0:(e.grid||[1,rs])[1],!b){for(T=-rs;T<(T=p[b++].getBoundingClientRect().left)&&b<_;);b<_&&b--}for(m=o[_]=[],g=l?Math.min(b,_)*h-.5:i%b,y=b===rs?0:l?_*u/b-.5:i/b|0,T=0,A=rs,E=0;E<_;E++)x=E%b-g,v=y-(E/b|0),m[E]=R=c?Math.abs(c==="y"?v:x):__(x*x+v*v),R>T&&(T=R),R<A&&(A=R);i==="random"&&I_(m),m.max=T-A,m.min=A,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(b>_?_-1:c?c==="y"?_/b:b:Math.max(b,_/b))||0)*(i==="edges"?-1:1),m.b=_<0?r-_:r,m.u=$n(e.amount||e.each)||0,n=n&&_<0?kE(n):n}return _=(m[d]-m.min)/m.max||0,pn(m.b+(n?n(_):_)*m.v)+m.u}},Bp=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=pn(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Qs(n)?0:$n(n))}},D_=function(t,e){var n=jn(t),i,r;return!n&&Os(t)&&(i=n=t.radius||rs,t.values?(t=os(t.values),(r=!Qs(t[0]))&&(i*=i)):t=Bp(t.increment)),Dr(e,n?vn(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=rs,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!i||c<=i?t[h]:o,r||h===o||Qs(o)?h:h+$n(o)}:Bp(t))},U_=function(t,e,n,i){return Dr(jn(t)?!e:n===!0?!!(n=0):!i,function(){return jn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},RE=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},CE=function(t,e){return function(n){return t(parseFloat(n))+(e||$n(n))}},PE=function(t,e,n){return O_(t,e,0,1,n)},N_=function(t,e,n){return Dr(n,function(i){return t[~~e(i)]})},IE=function s(t,e,n){var i=e-t;return jn(t)?N_(t,s(0,t.length),e):Dr(n,function(r){return(i+(r-t)%i)%i+t})},LE=function s(t,e,n){var i=e-t,r=i*2;return jn(t)?N_(t,s(0,t.length-1),e):Dr(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},Ua=function(t){return t.replace(uE,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(fE);return U_(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},O_=function(t,e,n,i,r){var o=e-t,a=i-n;return Dr(r,function(l){return n+((l-t)/o*a||0)})},DE=function s(t,e,n,i){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var o=On(t),a={},l,c,h,u,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(jn(t)&&!jn(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(s(t[c-1],t[c]));u--,r=function(p){p*=u;var _=Math.min(d,~~p);return h[_](p-_)},n=e}else i||(t=Pa(jn(t)?[]:{},t));if(!h){for(l in e)Qp.call(a,t,l,"get",e[l]);r=function(p){return im(p,a)||(o?t.p:t)}}}return Dr(n,r)},d_=function(t,e,n){var i=t.labels,r=rs,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},Bi=function(t,e,n){var i=t.vars,r=i[e],o=un,a=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&Pr.length&&Wh(),a&&(un=a),h=l?r.apply(c,l):r.call(c),un=o,h},Nl=function(t){return Lr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Yn),t.progress()<1&&Bi(t,"onInterrupt"),t},Ca,F_=[],B_=function(t){if(t)if(t=!t.name&&t.default||t,Hp()||t.headless){var e=t.name,n=vn(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Vl,render:im,add:Qp,kill:JE,modifier:ZE,rawVars:0},o={targetTest:0,get:0,getSetter:eu,aliases:{},register:0};if(Da(),t!==i){if(Ti[e])return;ki(i,ki(Xh(t,r),o)),Pa(i.prototype,Pa(r,Xh(t,o))),Ti[i.prop=e]=i,t.targetTest&&(Hh.push(i),Xp[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}M_(e,i),t.register&&t.register(ti,i,di)}else F_.push(t)},nn=255,Ol={aqua:[0,nn,nn],lime:[0,nn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,nn],navy:[0,0,128],white:[nn,nn,nn],olive:[128,128,0],yellow:[nn,nn,0],orange:[nn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[nn,0,0],pink:[nn,192,203],cyan:[0,nn,nn],transparent:[nn,nn,nn,0]},Ap=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*nn+.5|0},z_=function(t,e,n){var i=t?Qs(t)?[t>>16,t>>8&nn,t&nn]:0:Ol.black,r,o,a,l,c,h,u,d,f,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Ol[t])i=Ol[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&nn,i&nn,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&nn,t&nn]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(l_),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=Ap(l+1/3,r,o),i[1]=Ap(l,r,o),i[2]=Ap(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(Vp),n&&i.length<4&&(i[3]=1),i}else i=t.match(l_)||Ol.transparent;i=i.map(Number)}return e&&!p&&(r=i[0]/nn,o=i[1]/nn,a=i[2]/nn,u=Math.max(r,o,a),d=Math.min(r,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},k_=function(t){var e=[],n=[],i=-1;return t.split(Ks).forEach(function(r){var o=r.match(_o)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},p_=function(t,e,n){var i="",r=(t+i).match(Ks),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=z_(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=k_(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(Ks,"1").split(_o),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(Ks),u=c.length-1;a<u;a++)i+=c[a]+r[a];return i+c[u]},Ks=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Ol)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),UE=/hsl[a]?\(/,Jp=function(t){var e=t.join(" "),n;if(Ks.lastIndex=0,Ks.test(e))return n=UE.test(e),t[1]=p_(t[1],n),t[0]=p_(t[0],n,k_(t[1])),!0},Gl,wi=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,u,d,f,p=function _(m){var g=s()-i,y=m===!0,x,v,R,E;if((g>t||g<0)&&(n+=g-e),i+=g,R=i-n,x=R-o,(x>0||y)&&(E=++u.frame,d=R-u.time*1e3,u.time=R=R/1e3,o+=x+(x>=r?0:r-x),v=1),y||(l=c(_)),v)for(f=0;f<a.length;f++)a[f](R,d,E,m)};return u={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){x_&&(!Dp&&Hp()&&(Us=Dp=window,Wp=Us.document||{},zi.gsap=ti,(Us.gsapVersions||(Us.gsapVersions=[])).push(ti.version),y_(Gh||Us.GreenSockGlobals||!Us.gsap&&Us||{}),F_.forEach(B_)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},Gl=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Gl=0,c=Vl},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){r=1e3/(m||240),o=u.time*1e3+r},add:function(m,g,y){var x=g?function(v,R,E,T){m(v,R,E,T),u.remove(x)}:m;return u.remove(m),a[y?"unshift":"push"](x),Da(),x},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&f>=g&&f--},_listeners:a},u})(),Da=function(){return!Gl&&wi.wake()},Ie={},NE=/^[\d.\-M][\d.\-,\s]/,OE=/["']/g,FE=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(OE,"").trim():+c,i=l.substr(a+1).trim();return e},BE=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},zE=function(t){var e=(t+"").split("("),n=Ie[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[FE(e[1])]:BE(t).split(",").map(E_)):Ie._CE&&NE.test(t)?Ie._CE("",t):n},kE=function(t){return function(e){return 1-t(1-e)}},mo=function(t,e){return t&&(vn(t)?t:Ie[t]||zE(t))||e},xo=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return fi(t,function(a){Ie[a]=zi[a]=r,Ie[o=a.toLowerCase()]=n;for(var l in r)Ie[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Ie[a+"."+l]=r[l]}),r},H_=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Rp=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/Lp*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*hE((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:H_(a);return r=Lp/r,l.config=function(c,h){return s(t,c,h)},l},Cp=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:H_(n);return i.config=function(r){return s(t,r)},i};fi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;xo(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Ie.Linear.easeNone=Ie.none=Ie.Linear.easeIn;xo("Elastic",Rp("in"),Rp("out"),Rp());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};xo("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);xo("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});xo("Circ",function(s){return-(__(1-s*s)-1)});xo("Sine",function(s){return s===1?1:-cE(s*aE)+1});xo("Back",Cp("in"),Cp("out"),Cp());Ie.SteppedEase=Ie.steps=zi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-je;return function(a){return((i*ql(0,o,a)|0)+r)*n}}};kl.ease=Ie["quad.out"];fi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return qp+=s+","+s+"Params,"});var Kp=function(t,e){this.id=lE++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:$p,this.set=e?e.getSetter:eu},Wl=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,La(this,+e.duration,1,1),this.data=e.data,un&&(this._ctx=un,un.data.push(this)),Gl||wi.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,La(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Da(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(tu(this,n),!r._dp||r.parent||A_(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ns(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===je||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),S_(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+u_(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+u_(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Ia(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-je?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?qh(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-je?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(ql(-Math.abs(this._delay),a,r),i!==!1),jh(this),yE(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Da(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==je,o;if(r)for(this._tTime-=je,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+je){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=pn(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ns(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Ai(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?qh(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=gE);var i=Yn;return Yn=n,Zp(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Yn=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,f_(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,f_(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(ss(this,n),Ai(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Ai(i)),this._dur||(this._zTime=-je),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-je:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-je,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-je)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=vn(n)?n:T_,l=function(){var h=i.then;i.then=null,r&&r(),vn(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Nl(this)},s})();ki(Wl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-je,_prom:0,_ps:!1,_rts:1});var Qn=(function(s){g_(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Ai(n.sortChildren),mn&&Ns(n.parent||mn,Js(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&R_(Js(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return Bl(0,arguments,this),this},e.from=function(i,r,o){return Bl(1,arguments,this),this},e.fromTo=function(i,r,o,a){return Bl(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,Fl(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new bn(i,r,ss(this,o),1),this},e.call=function(i,r,o){return Ns(this,bn.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new bn(i,o,ss(this,l)),this},e.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,Fl(o).immediateRender=Ai(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},e.staggerFromTo=function(i,r,o,a,l,c,h,u){return a.startAt=o,Fl(a).immediateRender=Ai(a.immediateRender),this.staggerTo(i,r,a,l,c,h,u)},e.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:pn(i),u=this._zTime<0!=i<0&&(this._initted||!c),d,f,p,_,m,g,y,x,v,R,E,T;if(this!==mn&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,v=this._start,x=this._ts,g=!x,u&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(d=pn(h%m),h===l?(_=this._repeat,d=c):(R=pn(h/m),_=~~R,_&&_===R&&(d=c,_--),d>c&&(d=c)),R=Ia(this._tTime,m),!a&&this._tTime&&R!==_&&this._tTime-R*m-this._dur<=0&&(R=_),E&&_&1&&(d=c-d,T=1),_!==R&&!this._lock){var A=E&&R&1,b=A===(E&&_&1);if(_<R&&(A=!A),a=A?0:h%c?c:h,this._lock=1,this.render(a||(T?0:pn(_*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&Bi(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,R=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,a=A?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=EE(this,pn(a),pn(d)),y&&(h-=d-(d=y._start))),this._tTime=h,this._time=d,this._act=!!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!r&&!R&&(Bi(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(p=f._next,(f._act||d>=f._start)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!g){y=0,p&&(h+=this._zTime=-je);break}}f=p}else{f=this._last;for(var M=i<0?i:d;f;){if(p=f._prev,(f._act||M<=f._end)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(M-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(M-f._start)*f._ts,r,o||Yn&&Zp(f)),d!==this._time||!this._ts&&!g){y=0,p&&(h+=this._zTime=M?-je:je);break}}f=p}}if(y&&!r&&(this.pause(),y.render(d>=a?0:-je)._zTime=d>=a?1:-1,this._ts))return this._start=v,jh(this),this.render(i,r,o);this._onUpdate&&!r&&Bi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Lr(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(Bi(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(Qs(r)||(r=ss(this,r,i)),!(i instanceof Wl)){if(jn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(On(i))return this.addLabel(i,r);if(vn(i))i=bn.delayedCall(0,i);else return this}return this!==i?Ns(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-rs);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof bn?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return On(i)?this.removeLabel(i):vn(i)?this.killTweensOf(i):(i.parent===this&&Qh(this,i),i===this._recent&&(this._recent=this._last),po(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=pn(wi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=ss(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=bn.delayedCall(0,r||Vl,o);return a.data="isPause",this._hasPause=1,Ns(this,a,ss(this,i))},e.removePause=function(i){var r=this._first;for(i=ss(this,i);r;)r._start===i&&r.data==="isPause"&&Lr(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Cr!==a[l]&&a[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=os(i),l=this._first,c=Qs(r),h;l;)l instanceof bn?_E(l._targets,a)&&(c?(!Cr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=ss(o,i),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,p=bn.to(o,ki({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||je,onStart:function(){if(o.pause(),!f){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&La(p,m,0,1).render(p._time,!0,!0),f=1}h&&h.apply(p,u||[])}},r));return d?p.render(0):p},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,ki({startAt:{time:ss(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),d_(this,ss(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),d_(this,ss(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+je)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=pn(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return po(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),po(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,l=rs,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Ns(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=pn(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;La(o,o===mn&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(mn._ts&&(S_(mn,qh(i,mn)),b_=wi.frame),wi.frame>=c_){c_+=Ri.autoSleep||120;var r=mn._first;if((!r||!r._ts)&&Ri.autoSleep&&wi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||wi.sleep()}}},t})(Wl);ki(Qn.prototype,{_lock:0,_hasPause:0,_forcing:0});var HE=function(t,e,n,i,r,o,a){var l=new di(this._pt,t,e,0,1,nm,null,r),c=0,h=0,u,d,f,p,_,m,g,y;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=Ua(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),d=n.match(Tp)||[];u=Tp.exec(i);)p=u[0],_=i.substring(c,u.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),p!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:p.charAt(1)==="="?vo(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=Tp.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Gp.test(i)||g)&&(l.e=0),this._pt=l,l},Qp=function(t,e,n,i,r,o,a,l,c,h){vn(i)&&(i=i(r||0,t,o));var u=t[e],d=n!=="get"?n:vn(u)?c?t[e.indexOf("set")||!vn(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=vn(u)?c?qE:G_:em,p;if(On(i)&&(~i.indexOf("random(")&&(i=Ua(i)),i.charAt(1)==="="&&(p=vo(d,i)+($n(d)||0),(p||p===0)&&(i=p))),!h||d!==i||zp)return!isNaN(d*i)&&i!==""?(p=new di(this._pt,t,e,+d||0,i-(d||0),typeof u=="boolean"?$E:W_,0,f),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!u&&!(e in t)&&Kh(e,i),HE.call(this,t,e,d,i,f,l||Ri.stringFilter,c))},VE=function(t,e,n,i,r){if(vn(t)&&(t=zl(t,r,e,n,i)),!Os(t)||t.style&&t.nodeType||jn(t)||v_(t))return On(t)?zl(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=zl(t[a],r,e,n,i);return o},jp=function(t,e,n,i,r,o){var a,l,c,h;if(Ti[t]&&(a=new Ti[t]).init(r,a.rawVars?e[t]:VE(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new di(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==Ca))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Cr,zp,tm=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,d=i.keyframes,f=i.autoRevert,p=t._dur,_=t._startAt,m=t._targets,g=t.parent,y=g&&g.data==="nested"?g.vars.targets:m,x=t._overwrite==="auto"&&!kp,v=t.timeline,R=i.easeReverse||u,E,T,A,b,M,C,O,F,H,J,W,Q,K;if(v&&(!d||!r)&&(r="none"),t._ease=mo(r,kl.ease),t._rEase=R&&(mo(R)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||d&&!i.stagger){if(F=m[0]?Ir(m[0]).harness:0,Q=F&&i[F.prop],E=Xh(i,Xp),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!f?_.render(-1,!0):_.revert(h&&p?kh:mE),_._lazy=0),o){if(Lr(t._startAt=bn.set(m,ki({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&Ai(l),startAt:null,delay:0,onUpdate:c&&function(){return Bi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Yn||!a&&!f)&&t._startAt.revert(kh),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!_){if(e&&(a=!1),A=ki({overwrite:!1,data:"isFromStart",lazy:a&&!_&&Ai(l),immediateRender:a,stagger:0,parent:g},E),Q&&(A[F.prop]=Q),Lr(t._startAt=bn.set(m,A)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Yn?t._startAt.revert(kh):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,je,je);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&Ai(l)||l&&!p,T=0;T<m.length;T++){if(M=m[T],O=M._gsap||Yp(m)[T]._gsap,t._ptLookup[T]=J={},Up[O.id]&&Pr.length&&Wh(),W=y===m?T:y.indexOf(M),F&&(H=new F).init(M,Q||E,t,W,y)!==!1&&(t._pt=b=new di(t._pt,M,H.name,0,1,H.render,H,0,H.priority),H._props.forEach(function(xt){J[xt]=b}),H.priority&&(C=1)),!F||Q)for(A in E)Ti[A]&&(H=jp(A,E,t,W,M,y))?H.priority&&(C=1):J[A]=b=Qp.call(t,M,A,"get",E[A],W,y,0,i.stringFilter);t._op&&t._op[T]&&t.kill(M,t._op[T]),x&&t._pt&&(Cr=t,mn.killTweensOf(M,J,t.globalTime(e)),K=!t.parent,Cr=0),t._pt&&l&&(Up[O.id]=1)}C&&sm(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!K,d&&e<=0&&v.render(rs,!0,!0)},GE=function(t,e,n,i,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return zp=1,t.vars[e]="+=0",tm(t,a),zp=0,l?Hl(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=xn(n)+$n(u.e)),u.b&&(u.b=h.s+$n(u.b))},WE=function(t,e){var n=t[0]?Ir(t[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return e;r=Pa({},e);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},XE=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(jn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},zl=function(t,e,n,i,r){return vn(t)?t.call(e,n,i,r):On(t)&&~t.indexOf("random(")?Ua(t):t},$h=qp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",V_={};fi($h+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return V_[s]=1});$h=$h.split(",");var bn=(function(s){g_(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:Fl(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=i.parent||mn,y=(jn(n)||v_(n)?Qs(n[0]):"length"in i)?[n]:os(n),x,v,R,E,T,A,b,M;if(a._targets=y.length?Yp(y):Hl("GSAP target "+n+" not found. https://gsap.com",!Ri.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||d||zh(c)||zh(h)){i=a.vars;var C=i.easeReverse||i.yoyoEase;if(x=a.timeline=new Qn({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:y}),x.kill(),x.parent=x._dp=Js(a),x._start=0,d||zh(c)||zh(h)){if(E=y.length,b=d&&L_(d),Os(d))for(T in d)~$h.indexOf(T)&&(M||(M={}),M[T]=d[T]);for(v=0;v<E;v++)R=Xh(i,V_),R.stagger=0,C&&(R.easeReverse=C),M&&Pa(R,M),A=y[v],R.duration=+zl(c,Js(a),v,A,y),R.delay=(+zl(h,Js(a),v,A,y)||0)-a._delay,!d&&E===1&&R.delay&&(a._delay=h=R.delay,a._start+=h,R.delay=0),x.to(A,R,b?b(v,A,y):0),x._ease=Ie.none;x.duration()?c=h=0:a.timeline=0}else if(p){Fl(ki(x.vars.defaults,{ease:"none"})),x._ease=mo(p.ease||i.ease||"none");var O=0,F,H,J;if(jn(p))p.forEach(function(W){return x.to(y,W,">")}),x.duration();else{R={};for(T in p)T==="ease"||T==="easeEach"||XE(T,p[T],R,p.easeEach);for(T in R)for(F=R[T].sort(function(W,Q){return W.t-Q.t}),O=0,v=0;v<F.length;v++)H=F[v],J={ease:H.e,duration:(H.t-(v?F[v-1].t:0))/100*c},J[T]=H.v,x.to(y,J,O),O+=J.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return f===!0&&!kp&&(Cr=Js(a),mn.killTweensOf(y),Cr=0),Ns(g,Js(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!p&&a._start===pn(g._time)&&Ai(u)&&ME(Js(a))&&g.data!=="nested")&&(a._tTime=-je,a.render(Math.max(0,-h)||0)),m&&R_(Js(a),m),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-je&&!h?l:i<je?0:i,d,f,p,_,m,g,y,x;if(!c)SE(this,i,r,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,x=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,r,o);if(d=pn(u%_),u===l?(p=this._repeat,d=c):(m=pn(u/_),p=~~m,p&&p===m?(d=c,p--):d>c&&(d=c)),g=this._yoyo&&p&1,g&&(d=c-d),m=Ia(this._tTime,_),d===a&&!o&&this._initted&&p===m)return this._tTime=u,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(pn(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(C_(this,h?i:d,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var v=d<a;if(v!==this._inv){var R=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=R?(v?-1:1)/R:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(d/c);if(this._from&&(this.ratio=y=1-y),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!m&&(Bi(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(y,f.d),f=f._next;x&&x.render(i<0?i:x._dur*x._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&Np(this,i,r,o),Bi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&Bi(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&Np(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Lr(this,1),!r&&!(h&&!a)&&(u||a||g)&&(Bi(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,l){Gl||wi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||tm(this,c),h=this._ease(c/this._dur),GE(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(tu(this,0),this.parent||w_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Nl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Yn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Cr&&Cr.vars.overwrite!==!0)._first||Nl(this),this.parent&&o!==this.timeline.totalDuration()&&La(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?os(i):a,c=this._ptLookup,h=this._pt,u,d,f,p,_,m,g;if((!r||r==="all")&&xE(a,l))return r==="all"&&(this._pt=0),Nl(this);for(u=this._op=this._op||[],r!=="all"&&(On(r)&&(_={},fi(r,function(y){return _[y]=1}),r=_),r=WE(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){d=c[g],r==="all"?(u[g]=r,p=d,f={}):(f=u[g]=u[g]||{},p=r);for(_ in p)m=d&&d[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Qh(this,m,"_pt"),delete d[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&h&&Nl(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return Bl(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return Bl(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return mn.killTweensOf(i,r,o)},t})(Wl);ki(bn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});fi("staggerTo,staggerFrom,staggerFromTo",function(s){bn[s]=function(){var t=new Qn,e=Op.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var em=function(t,e,n){return t[e]=n},G_=function(t,e,n){return t[e](n)},qE=function(t,e,n,i){return t[e](i.fp,n)},YE=function(t,e,n){return t.setAttribute(e,n)},eu=function(t,e){return vn(t[e])?G_:Jh(t[e])&&t.setAttribute?YE:em},W_=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},$E=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},nm=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},im=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},ZE=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},JE=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Qh(this,e,"_pt"):e.dep||(n=1),e=i;return!n},KE=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},sm=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},di=(function(){function s(e,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||W_,this.d=l||this,this.set=c||em,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=KE,this.m=n,this.mt=r,this.tween=i},s})();fi(qp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Xp[s]=1});zi.TweenMax=zi.TweenLite=bn;zi.TimelineLite=zi.TimelineMax=Qn;mn=new Qn({sortChildren:!1,defaults:kl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ri.stringFilter=Jp;var go=[],Vh={},QE=[],m_=0,jE=0,Pp=function(t){return(Vh[t]||QE).map(function(e){return e()})},Xl=function(){var t=Date.now(),e=[];t-m_>2&&(Pp("matchMediaInit"),go.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=Us.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Pp("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),m_=t,Pp("matchMedia"))},X_=(function(){function s(e,n){this.selector=n&&Fp(n),this.data=[],this._r=[],this.isReverted=!1,this.id=jE++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){vn(n)&&(r=i,i=n,n=vn);var o=this,a=function(){var c=un,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=Fp(r)),un=o,u=i.apply(o,arguments),vn(u)&&o._r.push(u),un=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===vn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=un;un=null,n(this),un=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof bn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Qn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof bn)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=go.length;o--;)go[o].id===this.id&&go.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Xl):a.removeEventListener("change",Xl)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),tT=(function(){function s(e){this.contexts=[],this.scope=e,un&&un.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){Os(n)||(n={matches:n});var o=new X_(0,r||this.scope),a=o.conditions={},l,c,h;un&&!o.selector&&(o.selector=un.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=Us.matchMedia(n[c]),l&&(go.indexOf(o)<0&&go.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Xl):l.addEventListener("change",Xl),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Zh={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return B_(i)})},timeline:function(t){return new Qn(t)},getTweensOf:function(t,e){return mn.getTweensOf(t,e)},getProperty:function(t,e,n,i){On(t)&&(t=os(t)[0]);var r=Ir(t||{}).get,o=n?T_:E_;return n==="native"&&(n=""),t&&(e?o((Ti[e]&&Ti[e].get||r)(t,e,n,i)):function(a,l,c){return o((Ti[a]&&Ti[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=os(t),t.length>1){var i=t.map(function(h){return ti.quickSetter(h,e,n)}),r=i.length;return function(h){for(var u=r;u--;)i[u](h)}}t=t[0]||{};var o=Ti[e],a=Ir(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;Ca._pt=0,u.init(t,n?h+n:h,Ca,0,[t]),u.render(1,u),Ca._pt&&im(1,Ca)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=ti.to(t,ki((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return mn.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=mo(t.ease,kl.ease)),h_(kl,t||{})},config:function(t){return h_(Ri,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Ti[a]&&!zi[a]&&Hl(e+" effect requires "+a+" plugin.")}),wp[e]=function(a,l,c){return n(os(a),ki(l||{},r),c)},o&&(Qn.prototype[e]=function(a,l,c){return this.add(wp[e](a,Os(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Ie[t]=mo(e)},parseEase:function(t,e){return arguments.length?mo(t,e):Ie},getById:function(t){return mn.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Qn(t),i,r;for(n.smoothChildTiming=Ai(t.smoothChildTiming),mn.remove(n),n._dp=0,n._time=n._tTime=mn._time,i=mn._first;i;)r=i._next,(e||!(!i._dur&&i instanceof bn&&i.vars.onComplete===i._targets[0]))&&Ns(n,i,i._start-i._delay),i=r;return Ns(mn,n,0),n},context:function(t,e){return t?new X_(t,e):un},matchMedia:function(t){return new tT(t)},matchMediaRefresh:function(){return go.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Xl()},addEventListener:function(t,e){var n=Vh[t]||(Vh[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Vh[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:IE,wrapYoyo:LE,distribute:L_,random:U_,snap:D_,normalize:PE,getUnit:$n,clamp:wE,splitColor:z_,toArray:os,selector:Fp,mapRange:O_,pipe:RE,unitize:CE,interpolate:DE,shuffle:I_},install:y_,effects:wp,ticker:wi,updateRoot:Qn.updateRoot,plugins:Ti,globalTimeline:mn,core:{PropTween:di,globals:M_,Tween:bn,Timeline:Qn,Animation:Wl,getCache:Ir,_removeLinkedListItem:Qh,reverting:function(){return Yn},context:function(t){return t&&un&&(un.data.push(t),t._ctx=un),un},suppressOverwrites:function(t){return kp=t}}};fi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Zh[s]=bn[s]});wi.add(Qn.updateRoot);Ca=Zh.to({},{duration:0});var eT=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},nT=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=eT(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},Ip=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(On(r)&&(l={},fi(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}nT(a,r)}}}},ti=Zh.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Yn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Ip("roundProps",Bp),Ip("modifiers"),Ip("snap",D_))||Zh;bn.version=Qn.version=ti.version="3.15.1";x_=1;Hp()&&Da();var iT=Ie.Power0,sT=Ie.Power1,rT=Ie.Power2,oT=Ie.Power3,aT=Ie.Power4,lT=Ie.Linear,cT=Ie.Quad,hT=Ie.Cubic,uT=Ie.Quart,fT=Ie.Quint,dT=Ie.Strong,pT=Ie.Elastic,mT=Ie.Back,gT=Ie.SteppedEase,_T=Ie.Bounce,vT=Ie.Sine,xT=Ie.Expo,yT=Ie.Circ;var q_,Ur,Oa,hm,So,MT,Y_,um,bT=function(){return typeof window<"u"},tr={},bo=180/Math.PI,Fa=Math.PI/180,Na=Math.atan2,$_=1e8,fm=/([A-Z])/g,ST=/(left|right|width|margin|padding|x)/i,ET=/[\s,\(]\S/,Fs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},om=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},TT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},wT=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},AT=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},RT=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},nv=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},iv=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},CT=function(t,e,n){return t.style[e]=n},PT=function(t,e,n){return t.style.setProperty(e,n)},IT=function(t,e,n){return t._gsap[e]=n},LT=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},DT=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},UT=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},gn="transform",Ci=gn+"Origin",NT=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in tr&&r){if(this.tfm=this.tfm||{},t!=="transform")t=Fs[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=js(i,a)}):this.tfm[t]=o.x?o[t]:js(i,t),t===Ci&&(this.tfm.zOrigin=o.zOrigin);else return Fs.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(gn)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Ci,e,"")),t=gn}(r||e)&&this.props.push(t,e,r[t])},sv=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},OT=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(fm,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=um(),(!r||!r.isStart)&&!n[gn]&&(sv(n),i.zOrigin&&n[Ci]&&(n[Ci]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},rv=function(t,e){var n={target:t,props:[],revert:OT,save:NT};return t._gsap||ti.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},ov,am=function(t,e){var n=Ur.createElementNS?Ur.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Ur.createElement(t);return n&&n.style?n:Ur.createElement(t)},Hi=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(fm,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,Ba(e)||e,1)||""},Z_="O,Moz,ms,Ms,Webkit".split(","),Ba=function(t,e,n){var i=e||So,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Z_[o]+t in r););return o<0?null:(o===3?"ms":o>=0?Z_[o]:"")+t},lm=function(){bT()&&window.document&&(q_=window,Ur=q_.document,Oa=Ur.documentElement,So=am("div")||{style:{}},MT=am("div"),gn=Ba(gn),Ci=gn+"Origin",So.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ov=!!Ba("perspective"),um=ti.core.reverting,hm=1)},J_=function(t){var e=t.ownerSVGElement,n=am("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Oa.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Oa.removeChild(n),r},K_=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},av=function(t){var e,n;try{e=t.getBBox()}catch{e=J_(t),n=1}return e&&(e.width||e.height)||n||(e=J_(t)),e&&!e.width&&!e.x&&!e.y?{x:+K_(t,["x","cx","x1"])||0,y:+K_(t,["y","cy","y1"])||0,width:0,height:0}:e},lv=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&av(t))},Or=function(t,e){if(e){var n=t.style,i;e in tr&&e!==Ci&&(e=gn),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(fm,"-$1").toLowerCase())):n.removeAttribute(e)}},Nr=function(t,e,n,i,r,o){var a=new di(t._pt,e,n,0,1,o?iv:nv);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},Q_={deg:1,rad:1,turn:1},FT={grid:1,flex:1},Fr=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=So.style,l=ST.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=i==="px",f=i==="%",p,_,m,g;if(i===o||!r||Q_[i]||Q_[o])return r;if(o!=="px"&&!d&&(r=s(t,e,n,"px")),g=t.getCTM&&lv(t),(f||o==="%")&&(tr[e]||~e.indexOf("adius")))return p=g?t.getBBox()[l?"width":"height"]:t[h],xn(f?r/p*u:r/100*p);if(a[l?"width":"height"]=u+(d?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,g&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Ur||!_.appendChild)&&(_=Ur.body),m=_._gsap,m&&f&&m.width&&l&&m.time===wi.time&&!m.uncache)return xn(r/m.width*u);if(f&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=u+i,p=t[h],y?t.style[e]=y:Or(t,e)}else(f||o==="%")&&!FT[Hi(_,"display")]&&(a.position=Hi(t,"position")),_===t&&(a.position="static"),_.appendChild(So),p=So[h],_.removeChild(So),a.position="absolute";return l&&f&&(m=Ir(_),m.time=wi.time,m.width=_[h]),xn(d?p*r/u:p&&r?u/p*r:0)},js=function(t,e,n,i){var r;return hm||lm(),e in Fs&&e!=="transform"&&(e=Fs[e],~e.indexOf(",")&&(e=e.split(",")[0])),tr[e]&&e!=="transform"?(r=Zl(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:iu(Hi(t,Ci))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=nu[e]&&nu[e](t,e,n)||Hi(t,e)||$p(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Fr(t,e,r,n)+n:r},BT=function(t,e,n,i){if(!n||n==="none"){var r=Ba(e,t,1),o=r&&Hi(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=Hi(t,"borderTopColor"))}var a=new di(this._pt,t.style,e,0,1,nm),l=0,c=0,h,u,d,f,p,_,m,g,y,x,v,R;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Hi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=Hi(t,e)||i,_?t.style[e]=_:Or(t,e)),h=[n,i],Jp(h),n=h[0],i=h[1],d=n.match(_o)||[],R=i.match(_o)||[],R.length){for(;u=_o.exec(i);)m=u[0],y=i.substring(l,u.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(_=d[c++]||"")&&(f=parseFloat(_)||0,v=_.substr((f+"").length),m.charAt(1)==="="&&(m=vo(f,m)+v),g=parseFloat(m),x=m.substr((g+"").length),l=_o.lastIndex-x.length,x||(x=x||Ri.units[e]||v,l===i.length&&(i+=x,a.e+=x)),v!==x&&(f=Fr(t,e,_,x)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:f,c:g-f,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?iv:nv;return Gp.test(i)&&(a.e=0),this._pt=a,a},j_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},zT=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=j_[n]||n,e[1]=j_[i]||i,e.join(" ")},kT=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],tr[a]&&(l=1,a=a==="transformOrigin"?Ci:gn),Or(n,a);l&&(Or(n,gn),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Zl(n,1),o.uncache=1,sv(i)))}},nu={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new di(t._pt,e,n,0,0,kT);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},$l=[1,0,0,1,0,0],cv={},hv=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},tv=function(t){var e=Hi(t,gn);return hv(e)?$l:e.substr(7).match(Vp).map(xn)},dm=function(t,e){var n=t._gsap||Ir(t),i=t.style,r=tv(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?$l:r):(r===$l&&!t.offsetParent&&t!==Oa&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Oa.appendChild(t)),r=tv(t),l?i.display=l:Or(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Oa.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},cm=function(t,e,n,i,r,o){var a=t._gsap,l=r||dm(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],p=l[1],_=l[2],m=l[3],g=l[4],y=l[5],x=e.split(" "),v=parseFloat(x[0])||0,R=parseFloat(x[1])||0,E,T,A,b;n?l!==$l&&(T=f*m-p*_)&&(A=v*(m/T)+R*(-_/T)+(_*y-m*g)/T,b=v*(-p/T)+R*(f/T)-(f*y-p*g)/T,v=A,R=b):(E=av(t),v=E.x+(~x[0].indexOf("%")?v/100*E.width:v),R=E.y+(~(x[1]||x[0]).indexOf("%")?R/100*E.height:R)),i||i!==!1&&a.smooth?(g=v-c,y=R-h,a.xOffset=u+(g*f+y*_)-g,a.yOffset=d+(g*p+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=R,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[Ci]="0px 0px",o&&(Nr(o,a,"xOrigin",c,v),Nr(o,a,"yOrigin",h,R),Nr(o,a,"xOffset",u,a.xOffset),Nr(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+R)},Zl=function(t,e){var n=t._gsap||new Kp(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Hi(t,Ci)||"0",h,u,d,f,p,_,m,g,y,x,v,R,E,T,A,b,M,C,O,F,H,J,W,Q,K,xt,B,At,z,et,I,k;return h=u=d=_=m=g=y=x=v=0,f=p=1,n.svg=!!(t.getCTM&&lv(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[gn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[gn]!=="none"?l[gn]:"")),i.scale=i.rotate=i.translate="none"),T=dm(t,n.svg),n.svg&&(n.uncache?(K=t.getBBox(),c=n.xOrigin-K.x+"px "+(n.yOrigin-K.y)+"px",Q=""):Q=!e&&t.getAttribute("data-svg-origin"),cm(t,Q||c,!!Q||n.originIsAbsolute,n.smooth!==!1,T)),R=n.xOrigin||0,E=n.yOrigin||0,T!==$l&&(C=T[0],O=T[1],F=T[2],H=T[3],h=J=T[4],u=W=T[5],T.length===6?(f=Math.sqrt(C*C+O*O),p=Math.sqrt(H*H+F*F),_=C||O?Na(O,C)*bo:0,y=F||H?Na(F,H)*bo+_:0,y&&(p*=Math.abs(Math.cos(y*Fa))),n.svg&&(h-=R-(R*C+E*F),u-=E-(R*O+E*H))):(k=T[6],et=T[7],B=T[8],At=T[9],z=T[10],I=T[11],h=T[12],u=T[13],d=T[14],A=Na(k,z),m=A*bo,A&&(b=Math.cos(-A),M=Math.sin(-A),Q=J*b+B*M,K=W*b+At*M,xt=k*b+z*M,B=J*-M+B*b,At=W*-M+At*b,z=k*-M+z*b,I=et*-M+I*b,J=Q,W=K,k=xt),A=Na(-F,z),g=A*bo,A&&(b=Math.cos(-A),M=Math.sin(-A),Q=C*b-B*M,K=O*b-At*M,xt=F*b-z*M,I=H*M+I*b,C=Q,O=K,F=xt),A=Na(O,C),_=A*bo,A&&(b=Math.cos(A),M=Math.sin(A),Q=C*b+O*M,K=J*b+W*M,O=O*b-C*M,W=W*b-J*M,C=Q,J=K),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),f=xn(Math.sqrt(C*C+O*O+F*F)),p=xn(Math.sqrt(W*W+k*k)),A=Na(J,W),y=Math.abs(A)>2e-4?A*bo:0,v=I?1/(I<0?-I:I):0),n.svg&&(Q=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!hv(Hi(t,gn)),Q&&t.setAttribute("transform",Q))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(f*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=xn(f),n.scaleY=xn(p),n.rotation=xn(_)+a,n.rotationX=xn(m)+a,n.rotationY=xn(g)+a,n.skewX=y+a,n.skewY=x+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Ci]=iu(c)),n.xOffset=n.yOffset=0,n.force3D=Ri.force3D,n.renderTransform=n.svg?VT:ov?uv:HT,n.uncache=0,n},iu=function(t){return(t=t.split(" "))[0]+" "+t[1]},rm=function(t,e,n){var i=$n(e);return xn(parseFloat(e)+parseFloat(Fr(t,"x",n+"px",i)))+i},HT=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,uv(t,e)},yo="0deg",Yl="0px",Mo=") ",uv=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,g=n.force3D,y=n.target,x=n.zOrigin,v="",R=g==="auto"&&t&&t!==1||g===!0;if(x&&(u!==yo||h!==yo)){var E=parseFloat(h)*Fa,T=Math.sin(E),A=Math.cos(E),b;E=parseFloat(u)*Fa,b=Math.cos(E),o=rm(y,o,T*b*-x),a=rm(y,a,-Math.sin(E)*-x),l=rm(y,l,A*b*-x+x)}m!==Yl&&(v+="perspective("+m+Mo),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(R||o!==Yl||a!==Yl||l!==Yl)&&(v+=l!==Yl||R?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Mo),c!==yo&&(v+="rotate("+c+Mo),h!==yo&&(v+="rotateY("+h+Mo),u!==yo&&(v+="rotateX("+u+Mo),(d!==yo||f!==yo)&&(v+="skew("+d+", "+f+Mo),(p!==1||_!==1)&&(v+="scale("+p+", "+_+Mo),y.style[gn]=v||"translate(0, 0)"},VT=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,g=n.yOffset,y=n.forceCSS,x=parseFloat(o),v=parseFloat(a),R,E,T,A,b;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Fa,c*=Fa,R=Math.cos(l)*u,E=Math.sin(l)*u,T=Math.sin(l-c)*-d,A=Math.cos(l-c)*d,c&&(h*=Fa,b=Math.tan(c-h),b=Math.sqrt(1+b*b),T*=b,A*=b,h&&(b=Math.tan(h),b=Math.sqrt(1+b*b),R*=b,E*=b)),R=xn(R),E=xn(E),T=xn(T),A=xn(A)):(R=u,A=d,E=T=0),(x&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(x=Fr(f,"x",o,"px"),v=Fr(f,"y",a,"px")),(p||_||m||g)&&(x=xn(x+p-(p*R+_*T)+m),v=xn(v+_-(p*E+_*A)+g)),(i||r)&&(b=f.getBBox(),x=xn(x+i/100*b.width),v=xn(v+r/100*b.height)),b="matrix("+R+","+E+","+T+","+A+","+x+","+v+")",f.setAttribute("transform",b),y&&(f.style[gn]=b)},GT=function(t,e,n,i,r){var o=360,a=On(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?bo:1),c=l-i,h=i+c+"deg",u,d;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*$_)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*$_)%o-~~(c/o)*o)),t._pt=d=new di(t._pt,e,n,i,c,TT),d.e=h,d.u="deg",t._props.push(n),d},ev=function(t,e){for(var n in e)t[n]=e[n];return t},WT=function(t,e,n){var i=ev({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,d,f,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[gn]=e,a=Zl(n,1),Or(n,gn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[gn],o[gn]=e,a=Zl(n,1),o[gn]=c);for(l in tr)c=i[l],h=a[l],c!==h&&r.indexOf(l)<0&&(f=$n(c),p=$n(h),u=f!==p?Fr(n,l,c,p):parseFloat(c),d=parseFloat(h),t._pt=new di(t._pt,a,l,u,d-u,om),t._pt.u=p||0,t._props.push(l));ev(a,i)};fi("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});nu[t>1?"border"+s:s]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(p){return js(a,p,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(p,_){return f[p]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,f,u)}});var pm={name:"css",register:lm,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,d,f,p,_,m,g,y,x,v,R,E,T,A,b;hm||lm(),this.styles=this.styles||rv(t),A=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(Ti[_]&&jp(_,e,n,i,t,r)))){if(f=typeof h,p=nu[_],f==="function"&&(h=h.call(n,i,t,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=Ua(h)),p)p(this,t,_,h,n)&&(T=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",Ks.lastIndex=0,Ks.test(c)||(m=$n(c),g=$n(h),g?m!==g&&(c=Fr(t,_,c,g)+g):m&&(h+=m)),this.add(a,"setProperty",c,h,i,r,0,0,_),o.push(_),A.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,r):l[_],On(c)&&~c.indexOf("random(")&&(c=Ua(c)),$n(c+"")||c==="auto"||(c+=Ri.units[_]||$n(js(t,_))||""),(c+"").charAt(1)==="="&&(c=js(t,_))):c=js(t,_),d=parseFloat(c),y=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),u=parseFloat(h),_ in Fs&&(_==="autoAlpha"&&(d===1&&js(t,"visibility")==="hidden"&&u&&(d=0),A.push("visibility",0,a.visibility),Nr(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=Fs[_],~_.indexOf(",")&&(_=_.split(",")[0]))),x=_ in tr,x){if(this.styles.save(_),b=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=Hi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var M=t.style.perspective;t.style.perspective=h,h=Hi(t,"perspective"),M?t.style.perspective=M:Or(t,"perspective")}u=parseFloat(h)}if(v||(R=t._gsap,R.renderTransform&&!e.parseTransform||Zl(t,e.parseTransform),E=e.smoothOrigin!==!1&&R.smooth,v=this._pt=new di(this._pt,a,gn,0,1,R.renderTransform,R,0,-1),v.dep=1),_==="scale")this._pt=new di(this._pt,R,"scaleY",R.scaleY,(y?vo(R.scaleY,y+u):u)-R.scaleY||0,om),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){A.push(Ci,0,a[Ci]),h=zT(h),R.svg?cm(t,h,0,E,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==R.zOrigin&&Nr(this,R,"zOrigin",R.zOrigin,g),Nr(this,a,_,iu(c),iu(h)));continue}else if(_==="svgOrigin"){cm(t,h,1,E,0,this);continue}else if(_ in cv){GT(this,R,_,d,y?vo(d,y+h):h);continue}else if(_==="smoothOrigin"){Nr(this,R,"smooth",R.smooth,h);continue}else if(_==="force3D"){R[_]=h;continue}else if(_==="transform"){WT(this,h,t);continue}}else _ in a||(_=Ba(_)||_);if(x||(u||u===0)&&(d||d===0)&&!ET.test(h)&&_ in a)m=(c+"").substr((d+"").length),u||(u=0),g=$n(h)||(_ in Ri.units?Ri.units[_]:m),m!==g&&(d=Fr(t,_,c,g)),this._pt=new di(this._pt,x?R:a,_,d,(y?vo(d,y+u):u)-d,!x&&(g==="px"||_==="zIndex")&&e.autoRound!==!1?RT:om),this._pt.u=g||0,x&&b!==h?(this._pt.b=c,this._pt.e=b,this._pt.r=AT):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=wT);else if(_ in a)BT.call(this,t,_,c,y?y+h:h);else if(_ in t)this.add(t,_,c||t[_],y?y+h:h,i,r);else if(_!=="parseTransform"){Kh(_,h);continue}x||(_ in a?A.push(_,0,a[_]):typeof t[_]=="function"?A.push(_,2,t[_]()):A.push(_,1,c||t[_])),o.push(_)}}T&&sm(this)},render:function(t,e){if(e.tween._time||!um())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:js,aliases:Fs,getSetter:function(t,e,n){var i=Fs[e];return i&&i.indexOf(",")<0&&(e=i),e in tr&&e!==Ci&&(t._gsap.x||js(t,"x"))?n&&Y_===n?e==="scale"?LT:IT:(Y_=n||{})&&(e==="scale"?DT:UT):t.style&&!Jh(t.style[e])?CT:~e.indexOf("-")?PT:eu(t,e)},core:{_removeProperty:Or,_getMatrix:dm}};ti.utils.checkPrefix=Ba;ti.core.getStyleSaver=rv;(function(s,t,e,n){var i=fi(s+","+t+","+e,function(r){tr[r]=1});fi(t,function(r){Ri.units[r]="deg",cv[r]=1}),Fs[i[13]]=s+","+t,fi(n,function(r){var o=r.split(":");Fs[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");fi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Ri.units[s]="px"});ti.registerPlugin(pm);var _n=ti.registerPlugin(pm)||ti,kw=_n.core.Tween;function fv(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function XT(s,t,e){return t&&fv(s.prototype,t),e&&fv(s,e),s}var Zn,ou,qT,Pi,Br,zr,ka,pv,Eo,Ha,mv,er,Es,gv,_v=function(){return Zn||typeof window<"u"&&(Zn=window.gsap)&&Zn.registerPlugin&&Zn},vv=1,za=[],xe=[],Ts=[],Kl=Date.now,mm=function(t,e){return e},$T=function(){var t=Ha.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,xe),i.push.apply(i,Ts),xe=n,Ts=i,mm=function(o,a){return e[o](a)}},ir=function(t,e){return~Ts.indexOf(t)&&Ts[Ts.indexOf(t)+1][e]},Ql=function(t){return!!~mv.indexOf(t)},mi=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},pi=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},su="scrollLeft",ru="scrollTop",gm=function(){return er&&er.isPressed||xe.cache++},au=function(t,e){var n=function i(r){if(r||r===0){vv&&Pi.history.scrollRestoration!=="manual"&&(Pi.history.scrollRestoration="manual");var o=er&&er.isPressed;r=i.v=Math.round(r)||(er&&er.iOS?1:0),t(r),i.cacheID=xe.cache,o&&mm("ss",r)}else(e||xe.cache!==i.cacheID||mm("ref"))&&(i.cacheID=xe.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},ei={s:su,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:au(function(s){return arguments.length?Pi.scrollTo(s,Tn.sc()):Pi.pageXOffset||Br[su]||zr[su]||ka[su]||0})},Tn={s:ru,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:ei,sc:au(function(s){return arguments.length?Pi.scrollTo(ei.sc(),s):Pi.pageYOffset||Br[ru]||zr[ru]||ka[ru]||0})},gi=function(t,e){return(e&&e._ctx&&e._ctx.selector||Zn.utils.toArray)(t)[0]||(typeof t=="string"&&Zn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},ZT=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},nr=function(t,e){var n=e.s,i=e.sc;Ql(t)&&(t=Br.scrollingElement||zr);var r=xe.indexOf(t),o=i===Tn.sc?1:2;!~r&&(r=xe.push(t)-1),xe[r+o]||mi(t,"scroll",gm);var a=xe[r+o],l=a||(xe[r+o]=au(ir(t,n),!0)||(Ql(t)?i:au(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=Zn.getProperty(t,"scrollBehavior")==="smooth"),l},lu=function(t,e,n){var i=t,r=t,o=Kl(),a=o,l=e||50,c=Math.max(500,l*3),h=function(p,_){var m=Kl();_||m-o>l?(r=i,i=p,a=o,o=m):n?i+=p:i=r+(p-r)/(m-a)*(o-a)},u=function(){r=i=n?0:i,a=o=0},d=function(p){var _=a,m=r,g=Kl();return(p||p===0)&&p!==i&&h(p),o===a||g-a>c?0:(i+(n?m:-m))/((n?g:o)-_)*1e3};return{update:h,reset:u,getVelocity:d}},Jl=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},dv=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},xv=function(){Ha=Zn.core.globals().ScrollTrigger,Ha&&Ha.core&&$T()},yv=function(t){return Zn=t||_v(),!ou&&Zn&&typeof document<"u"&&document.body&&(Pi=window,Br=document,zr=Br.documentElement,ka=Br.body,mv=[Pi,Br,zr,ka],qT=Zn.utils.clamp,gv=Zn.core.context||function(){},Eo="onpointerenter"in ka?"pointer":"mouse",pv=yn.isTouch=Pi.matchMedia&&Pi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Pi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Es=yn.eventTypes=("ontouchstart"in zr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in zr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return vv=0},500),ou=1),Ha||xv(),ou};ei.op=Tn;xe.cache=0;var yn=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){ou||yv(Zn)||console.warn("Please gsap.registerPlugin(Observer)"),Ha||xv();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,u=n.onStop,d=n.onStopDelay,f=n.ignore,p=n.wheelSpeed,_=n.event,m=n.onDragStart,g=n.onDragEnd,y=n.onDrag,x=n.onPress,v=n.onRelease,R=n.onRight,E=n.onLeft,T=n.onUp,A=n.onDown,b=n.onChangeX,M=n.onChangeY,C=n.onChange,O=n.onToggleX,F=n.onToggleY,H=n.onHover,J=n.onHoverEnd,W=n.onMove,Q=n.ignoreCheck,K=n.isNormalizer,xt=n.onGestureStart,B=n.onGestureEnd,At=n.onWheel,z=n.onEnable,et=n.onDisable,I=n.onClick,k=n.scrollSpeed,G=n.capture,V=n.allowClicks,_t=n.lockAxis,mt=n.onLockAxis;this.target=a=gi(a)||zr,this.vars=n,f&&(f=Zn.utils.toArray(f)),i=i||1e-9,r=r||0,p=p||1,k=k||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Pi.getComputedStyle(ka).lineHeight)||22);var wt,Lt,ut,N,D,vt,lt,$=this,yt=0,it=0,st=n.passive||!h&&n.passive!==!1,w=nr(a,ei),S=nr(a,Tn),Z=w(),ot=S(),ft=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Es[0]==="pointerdown",ct=Ql(a),Ct=a.ownerDocument||Br,Rt=[0,0,0],It=[0,0,0],Zt=0,U=function(){return Zt=Kl()},Y=function(Dt,$t){return($.event=Dt)&&f&&ZT(Dt.target,f)||$t&&ft&&Dt.pointerType!=="touch"||Q&&Q(Dt,$t)},X=function(){$._vx.reset(),$._vy.reset(),Lt.pause(),u&&u($)},tt=function(){var Dt=$.deltaX=dv(Rt),$t=$.deltaY=dv(It),Ot=Math.abs(Dt)>=i,Qt=Math.abs($t)>=i;C&&(Ot||Qt)&&C($,Dt,$t,Rt,It),Ot&&(R&&$.deltaX>0&&R($),E&&$.deltaX<0&&E($),b&&b($),O&&$.deltaX<0!=yt<0&&O($),yt=$.deltaX,Rt[0]=Rt[1]=Rt[2]=0),Qt&&(A&&$.deltaY>0&&A($),T&&$.deltaY<0&&T($),M&&M($),F&&$.deltaY<0!=it<0&&F($),it=$.deltaY,It[0]=It[1]=It[2]=0),(N||ut)&&(W&&W($),ut&&(m&&ut===1&&m($),y&&y($),ut=0),N=!1),vt&&!(vt=!1)&&mt&&mt($),D&&(At($),D=!1),wt=0},at=function(Dt,$t,Ot){Rt[Ot]+=Dt,It[Ot]+=$t,$._vx.update(Dt),$._vy.update($t),c?wt||(wt=requestAnimationFrame(tt)):tt()},Mt=function(Dt,$t){_t&&!lt&&($.axis=lt=Math.abs(Dt)>Math.abs($t)?"x":"y",vt=!0),lt!=="y"&&(Rt[2]+=Dt,$._vx.update(Dt,!0)),lt!=="x"&&(It[2]+=$t,$._vy.update($t,!0)),c?wt||(wt=requestAnimationFrame(tt)):tt()},Pt=function(Dt){if(!Y(Dt,1)){Dt=Jl(Dt,h);var $t=Dt.clientX,Ot=Dt.clientY,Qt=$t-$.x,qt=Ot-$.y,te=$.isDragging;$.x=$t,$.y=Ot,(te||(Qt||qt)&&(Math.abs($.startX-$t)>=r||Math.abs($.startY-Ot)>=r))&&(ut||(ut=te?2:1),te||($.isDragging=!0),Mt(Qt,qt))}},Ut=$.onPress=function(gt){Y(gt,1)||gt&&gt.button||($.axis=lt=null,Lt.pause(),$.isPressed=!0,gt=Jl(gt),yt=it=0,$.startX=$.x=gt.clientX,$.startY=$.y=gt.clientY,$._vx.reset(),$._vy.reset(),mi(K?a:Ct,Es[1],Pt,st,!0),$.deltaX=$.deltaY=0,x&&x($))},L=$.onRelease=function(gt){if(!Y(gt,1)){pi(K?a:Ct,Es[1],Pt,!0);var Dt=!isNaN($.y-$.startY),$t=$.isDragging,Ot=$t&&(Math.abs($.x-$.startX)>3||Math.abs($.y-$.startY)>3),Qt=Jl(gt);!Ot&&Dt&&($._vx.reset(),$._vy.reset(),h&&V&&Zn.delayedCall(.08,function(){if(Kl()-Zt>300&&!gt.defaultPrevented){if(gt.target.click)gt.target.click();else if(Ct.createEvent){var qt=Ct.createEvent("MouseEvents");qt.initMouseEvent("click",!0,!0,Pi,1,Qt.screenX,Qt.screenY,Qt.clientX,Qt.clientY,!1,!1,!1,!1,0,null),gt.target.dispatchEvent(qt)}}})),$.isDragging=$.isGesturing=$.isPressed=!1,u&&$t&&!K&&Lt.restart(!0),ut&&tt(),g&&$t&&g($),v&&v($,Ot)}},Et=function(Dt){return Dt.touches&&Dt.touches.length>1&&($.isGesturing=!0)&&xt(Dt,$.isDragging)},nt=function(){return($.isGesturing=!1)||B($)},pt=function(Dt){if(!Y(Dt)){var $t=w(),Ot=S();at(($t-Z)*k,(Ot-ot)*k,1),Z=$t,ot=Ot,u&&Lt.restart(!0)}},Tt=function(Dt){if(!Y(Dt)){Dt=Jl(Dt,h),At&&(D=!0);var $t=(Dt.deltaMode===1?l:Dt.deltaMode===2?Pi.innerHeight:1)*p;at(Dt.deltaX*$t,Dt.deltaY*$t,0),u&&!K&&Lt.restart(!0)}},Ft=function(Dt){if(!Y(Dt)){var $t=Dt.clientX,Ot=Dt.clientY,Qt=$t-$.x,qt=Ot-$.y;$.x=$t,$.y=Ot,N=!0,u&&Lt.restart(!0),(Qt||qt)&&Mt(Qt,qt)}},Gt=function(Dt){$.event=Dt,H($)},re=function(Dt){$.event=Dt,J($)},Me=function(Dt){return Y(Dt)||Jl(Dt,h)&&I($)};Lt=$._dc=Zn.delayedCall(d||.25,X).pause(),$.deltaX=$.deltaY=0,$._vx=lu(0,50,!0),$._vy=lu(0,50,!0),$.scrollX=w,$.scrollY=S,$.isDragging=$.isGesturing=$.isPressed=!1,gv(this),$.enable=function(gt){return $.isEnabled||(mi(ct?Ct:a,"scroll",gm),o.indexOf("scroll")>=0&&mi(ct?Ct:a,"scroll",pt,st,G),o.indexOf("wheel")>=0&&mi(a,"wheel",Tt,st,G),(o.indexOf("touch")>=0&&pv||o.indexOf("pointer")>=0)&&(mi(a,Es[0],Ut,st,G),mi(Ct,Es[2],L),mi(Ct,Es[3],L),V&&mi(a,"click",U,!0,!0),I&&mi(a,"click",Me),xt&&mi(Ct,"gesturestart",Et),B&&mi(Ct,"gestureend",nt),H&&mi(a,Eo+"enter",Gt),J&&mi(a,Eo+"leave",re),W&&mi(a,Eo+"move",Ft)),$.isEnabled=!0,$.isDragging=$.isGesturing=$.isPressed=N=ut=!1,$._vx.reset(),$._vy.reset(),Z=w(),ot=S(),gt&&gt.type&&Ut(gt),z&&z($)),$},$.disable=function(){$.isEnabled&&(za.filter(function(gt){return gt!==$&&Ql(gt.target)}).length||pi(ct?Ct:a,"scroll",gm),$.isPressed&&($._vx.reset(),$._vy.reset(),pi(K?a:Ct,Es[1],Pt,!0)),pi(ct?Ct:a,"scroll",pt,G),pi(a,"wheel",Tt,G),pi(a,Es[0],Ut,G),pi(Ct,Es[2],L),pi(Ct,Es[3],L),pi(a,"click",U,!0),pi(a,"click",Me),pi(Ct,"gesturestart",Et),pi(Ct,"gestureend",nt),pi(a,Eo+"enter",Gt),pi(a,Eo+"leave",re),pi(a,Eo+"move",Ft),$.isEnabled=$.isPressed=$.isDragging=!1,et&&et($))},$.kill=$.revert=function(){$.disable();var gt=za.indexOf($);gt>=0&&za.splice(gt,1),er===$&&(er=0)},za.push($),K&&Ql(a)&&(er=$),$.enable(_)},XT(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();yn.version="3.15.1";yn.create=function(s){return new yn(s)};yn.register=yv;yn.getAll=function(){return za.slice()};yn.getById=function(s){return za.filter(function(t){return t.vars.id===s})[0]};_v()&&Zn.registerPlugin(yn);var Xt,Xa,Se,Je,Wi,qe,Pm,Eu,uc,rc,tc,cu,ni,Au,Sm,vi,Mv,bv,qa,Bv,_m,zv,_i,Em,kv,Hv,kr,Tm,Im,Ya,Lm,Hr,wm,vm,hu=1,ii=Date.now,xm=ii(),cs=0,ec=0,Sv=function(t,e,n){var i=Gi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},Ev=function(t,e){return e&&(!Gi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},JT=function s(){return ec&&requestAnimationFrame(s)},Tv=function(){return Au=1},wv=function(){return Au=0},Bs=function(t){return t},nc=function(t){return Math.round(t*1e5)/1e5||0},Vv=function(){return typeof window<"u"},Gv=function(){return Xt||Vv()&&(Xt=window.gsap)&&Xt.registerPlugin&&Xt},Po=function(t){return!!~Pm.indexOf(t)},Wv=function(t){return(t==="Height"?Lm:Se["inner"+t])||Wi["client"+t]||qe["client"+t]},Xv=function(t){return ir(t,"getBoundingClientRect")||(Po(t)?function(){return Su.width=Se.innerWidth,Su.height=Lm,Su}:function(){return sr(t)})},KT=function(t,e,n){var i=n.d,r=n.d2,o=n.a;return(o=ir(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?Wv(r):t["client"+r])||0}},QT=function(t,e){return!e||~Ts.indexOf(t)?Xv(t):function(){return Su}},zs=function(t,e){var n=e.s,i=e.d2,r=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=ir(t,n))?o()-Xv(t)()[r]:Po(t)?(Wi[n]||qe[n])-Wv(i):t[n]-t["offset"+i])},uu=function(t,e){for(var n=0;n<qa.length;n+=3)(!e||~e.indexOf(qa[n+1]))&&t(qa[n],qa[n+1],qa[n+2])},Gi=function(t){return typeof t=="string"},si=function(t){return typeof t=="function"},ic=function(t){return typeof t=="number"},To=function(t){return typeof t=="object"},jl=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Va=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Ga=Math.abs,qv="left",Yv="top",Dm="right",Um="bottom",Ao="width",Ro="height",oc="Right",ac="Left",lc="Top",cc="Bottom",wn="padding",as="margin",Za="Width",Nm="Height",Fn="px",ls=function(t){return Se.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},jT=function(t){var e=ls(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Av=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},sr=function(t,e){var n=e&&ls(t)[Sm]!=="matrix(1, 0, 0, 1, 0, 0)"&&Xt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Tu=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},$v=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},tw=function(t){return function(e){return Xt.utils.snap($v(t),e)}},Om=function(t){var e=Xt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return e(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=e(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:e(r<0?i-t:i+t)}},ew=function(t){return function(e,n){return Om($v(t))(e,n.direction)}},fu=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},Gn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},Vn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},du=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Rv={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},pu={toggleActions:"play",anticipatePin:0},wu={top:0,left:0,center:.5,bottom:1,right:1},xu=function(t,e){if(Gi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in wu?wu[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},mu=function(t,e,n,i,r,o,a,l){var c=r.startColor,h=r.endColor,u=r.fontSize,d=r.indent,f=r.fontWeight,p=Je.createElement("div"),_=Po(n)||ir(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,g=_?qe:n.tagName==="IFRAME"?n.contentDocument.body:n,y=t.indexOf("start")!==-1,x=y?c:h,v="border-color:"+x+";font-size:"+u+";color:"+x+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(v+=(i===Tn?Dm:Um)+":"+(o+parseFloat(d))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=v,p.innerText=e||e===0?t+"-"+e:t,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+i.op.d2],yu(p,0,i,y),p},yu=function(t,e,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Za]=1,r["border"+a+Za]=0,r[n.p]=e+"px",Xt.set(t,r)},be=[],Am={},fc,Cv=function(){return ii()-cs>34&&(fc||(fc=requestAnimationFrame(rr)))},Wa=function(){(!_i||!_i.isPressed||_i.startX>qe.clientWidth)&&(xe.cache++,_i?fc||(fc=requestAnimationFrame(rr)):rr(),cs||Lo("scrollStart"),cs=ii())},ym=function(){Hv=Se.innerWidth,kv=Se.innerHeight},sc=function(t){xe.cache++,(t===!0||!ni&&!zv&&!Je.fullscreenElement&&!Je.webkitFullscreenElement&&(!Em||Hv!==Se.innerWidth||Math.abs(Se.innerHeight-kv)>Se.innerHeight*.25))&&Eu.restart(!0)},Io={},nw=[],Zv=function s(){return Vn(ue,"scrollEnd",s)||wo(!0)},Lo=function(t){return Io[t]&&Io[t].map(function(e){return e()})||nw},Vi=[],Jv=function(t){for(var e=0;e<Vi.length;e+=5)(!t||Vi[e+4]&&Vi[e+4].query===t)&&(Vi[e].style.cssText=Vi[e+1],Vi[e].getBBox&&Vi[e].setAttribute("transform",Vi[e+2]||""),Vi[e+3].uncache=1)},Kv=function(){xe.cache++,xe.forEach(function(t){return si(t)&&(t.rec=t())})},Fm=function(t,e){var n;for(vi=0;vi<be.length;vi++)n=be[vi],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Hr=!0,e&&Jv(e),e||Lo("revert")},Qv=function(t,e){xe.cache++,(e||!xi)&&xe.forEach(function(n){return si(n)&&n.cacheID++&&(n.rec=0)}),Gi(t)&&(Im=t,Se.history.scrollRestoration!==t&&(Se.history.scrollRestoration=t))},xi,Co=0,Pv,iw=function(){if(Pv!==Co){var t=Pv=Co;requestAnimationFrame(function(){return t===Co&&wo(!0)})}},jv=function(){qe.appendChild(Ya),Lm=!_i&&Ya.offsetHeight||Se.innerHeight,qe.removeChild(Ya)},Iv=function(t){return uc(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},wo=function(t,e){if(Wi=Je.documentElement,qe=Je.body,Pm=[Se,Je,Wi,qe],cs&&!t&&!Hr){Gn(ue,"scrollEnd",Zv);return}jv(),xi=ue.isRefreshing=!0,Hr||Kv();var n=Lo("refreshInit");Bv&&ue.sort(),e||Fm(),xe.forEach(function(i){si(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),be.slice(0).forEach(function(i){return i.refresh()}),Hr=!1,be.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),wm=1,Iv(!0),be.forEach(function(i){var r=zs(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),Iv(!1),wm=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),xe.forEach(function(i){si(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Qv(Im,1),Eu.pause(),Co++,xi=2,rr(2),be.forEach(function(i){return si(i.vars.onRefresh)&&i.vars.onRefresh(i)}),xi=ue.isRefreshing=!1,Lo("refresh")},Rm=0,Mu=1,hc,rr=function(t){if(t===2||!xi&&!Hr){ue.isUpdating=!0,hc&&hc.update(0);var e=be.length,n=ii(),i=n-xm>=50,r=e&&be[0].scroll();if(Mu=Rm>r?-1:1,xi||(Rm=r),i&&(cs&&!Au&&n-cs>200&&(cs=0,Lo("scrollEnd")),tc=xm,xm=n),Mu<0){for(vi=e;vi-- >0;)be[vi]&&be[vi].update(0,i);Mu=1}else for(vi=0;vi<e;vi++)be[vi]&&be[vi].update(0,i);ue.isUpdating=!1}fc=0},Cm=[qv,Yv,Um,Dm,as+cc,as+oc,as+lc,as+ac,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],bu=Cm.concat([Ao,Ro,"boxSizing","max"+Za,"max"+Nm,"position",as,wn,wn+lc,wn+oc,wn+cc,wn+ac]),sw=function(t,e,n){$a(n);var i=t._gsap;if(i.spacerIsNative)$a(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},Mm=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=Cm.length,o=e.style,a=t.style,l;r--;)l=Cm[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Um]=a[Dm]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Ao]=Tu(t,ei)+Fn,o[Ro]=Tu(t,Tn)+Fn,o[wn]=a[as]=a[Yv]=a[qv]="0",$a(i),a[Ao]=a["max"+Za]=n[Ao],a[Ro]=a["max"+Nm]=n[Ro],a[wn]=n[wn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},rw=/([A-Z])/g,$a=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,o;for((t.t._gsap||Xt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],r=t[i],o?e[r]=o:e[r]&&e.removeProperty(r.replace(rw,"-$1").toLowerCase())}},gu=function(t){for(var e=bu.length,n=t.style,i=[],r=0;r<e;r++)i.push(bu[r],n[bu[r]]);return i.t=t,i},ow=function(t,e,n){for(var i=[],r=t.length,o=n?8:0,a;o<r;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Su={left:0,top:0},Lv=function(t,e,n,i,r,o,a,l,c,h,u,d,f,p){si(t)&&(t=t(l)),Gi(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?xu("0"+t.substr(3),n):0));var _=f?f.time():0,m,g,y;if(f&&f.seek(0),isNaN(t)||(t=+t),ic(t))f&&(t=Xt.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,t)),a&&yu(a,n,i,!0);else{si(e)&&(e=e(l));var x=(t||"0").split(" "),v,R,E,T;y=gi(e,l)||qe,v=sr(y)||{},(!v||!v.left&&!v.top)&&ls(y).display==="none"&&(T=y.style.display,y.style.display="block",v=sr(y),T?y.style.display=T:y.style.removeProperty("display")),R=xu(x[0],v[i.d]),E=xu(x[1]||"0",n),t=v[i.p]-c[i.p]-h+R+r-E,a&&yu(a,E,i,n-E<20||a._isStart&&E>20),n-=n-E}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var A=t+n,b=o._isStart;m="scroll"+i.d2,yu(o,A,i,b&&A>20||!b&&(u?Math.max(qe[m],Wi[m]):o.parentNode[m])<=A+1),u&&(c=sr(a),u&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Fn))}return f&&y&&(m=sr(y),f.seek(d),g=sr(y),f._caScrollDist=m[i.p]-g[i.p],t=t/f._caScrollDist*d),f&&f.seek(_),f?t:Math.round(t)},aw=/(webkit|moz|length|cssText|inset)/i,Dv=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,o,a;if(e===qe){t._stOrig=r.cssText,a=ls(t);for(o in a)!+o&&!aw.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=t._stOrig;Xt.core.getCache(t).uncache=1,e.appendChild(t)}},t1=function(t,e,n){var i=e,r=i;return function(o){var a=Math.round(t());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},_u=function(t,e,n){var i={};i[e.p]="+="+n,Xt.set(t,i)},Uv=function(t,e){var n=nr(t,e),i="_scroll"+e.p2,r=function o(a,l,c,h,u){var d=o.tween,f=l.onComplete,p={};c=c||n();var _=t1(n,c,function(){d.kill(),o.tween=0});return u=h&&u||0,h=h||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+h*d.ratio+u*d.ratio*d.ratio)},l.onUpdate=function(){xe.cache++,o.tween&&rr()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=Xt.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Gn(t,"wheel",n.wheelHandler),ue.isTouch&&Gn(t,"touchmove",n.wheelHandler),r},ue=(function(){function s(e,n){Xa||s.register(Xt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Tm(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ec){this.update=this.refresh=this.kill=Bs;return}n=Av(Gi(n)||ic(n)||n.nodeType?{trigger:n}:n,pu);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,u=r.scrub,d=r.trigger,f=r.pin,p=r.pinSpacing,_=r.invalidateOnRefresh,m=r.anticipatePin,g=r.onScrubComplete,y=r.onSnapComplete,x=r.once,v=r.snap,R=r.pinReparent,E=r.pinSpacer,T=r.containerAnimation,A=r.fastScrollEnd,b=r.preventOverlaps,M=n.horizontal||n.containerAnimation&&n.horizontal!==!1?ei:Tn,C=!u&&u!==0,O=gi(n.scroller||Se),F=Xt.core.getCache(O),H=Po(O),J=("pinType"in n?n.pinType:ir(O,"pinType")||H&&"fixed")==="fixed",W=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],Q=C&&n.toggleActions.split(" "),K="markers"in n?n.markers:pu.markers,xt=H?0:parseFloat(ls(O)["border"+M.p2+Za])||0,B=this,At=n.onRefreshInit&&function(){return n.onRefreshInit(B)},z=KT(O,H,M),et=QT(O,H),I=0,k=0,G=0,V=nr(O,M),_t,mt,wt,Lt,ut,N,D,vt,lt,$,yt,it,st,w,S,Z,ot,ft,ct,Ct,Rt,It,Zt,U,Y,X,tt,at,Mt,Pt,Ut,L,Et,nt,pt,Tt,Ft,Gt,re;if(B._startClamp=B._endClamp=!1,B._dir=M,m*=45,B.scroller=O,B.scroll=T?T.time.bind(T):V,Lt=V(),Hr&&V.rec==null&&(V.rec=Lt),B.vars=n,i=i||n.animation,"refreshPriority"in n&&(Bv=1,n.refreshPriority===-9999&&(hc=B)),F.tweenScroll=F.tweenScroll||{top:Uv(O,Tn),left:Uv(O,ei)},B.tweenTo=_t=F.tweenScroll[M.p],B.scrubDuration=function(Ot){Et=ic(Ot)&&Ot,Et?L?L.duration(Ot):L=Xt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Et,paused:!0,onComplete:function(){return g&&g(B)}}):(L&&L.progress(1).kill(),L=0)},i&&(i.vars.lazy=!1,i._initted&&!B.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),B.animation=i.pause(),i.scrollTrigger=B,B.scrubDuration(u),Pt=0,l||(l=i.vars.id)),v&&((!To(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in qe.style&&Xt.set(H?[qe,Wi]:O,{scrollBehavior:"auto"}),xe.forEach(function(Ot){return si(Ot)&&Ot.target===(H?Je.scrollingElement||Wi:O)&&(Ot.smooth=!1)}),wt=si(v.snapTo)?v.snapTo:v.snapTo==="labels"?tw(i):v.snapTo==="labelsDirectional"?ew(i):v.directional!==!1?function(Ot,Qt){return Om(v.snapTo)(Ot,ii()-k<500?0:Qt.direction)}:Xt.utils.snap(v.snapTo),nt=v.duration||{min:.1,max:2},nt=To(nt)?rc(nt.min,nt.max):rc(nt,nt),pt=Xt.delayedCall(v.delay||Et/2||.1,function(){var Ot=V(),Qt=ii()-k<500,qt=_t.tween;if((Qt||Math.abs(B.getVelocity())<10)&&!qt&&!Au&&I!==Ot){var te=(Ot-N)/w,ke=i&&!C?i.totalProgress():te,me=Qt?0:(ke-Ut)/(ii()-tc)*1e3||0,Ye=Xt.utils.clamp(-te,1-te,Ga(me/2)*me/.185),Mn=te+(v.inertia===!1?0:Ye),He,Ee,Le=v,ai=Le.onStart,en=Le.onInterrupt,kn=Le.onComplete;if(He=wt(Mn,B),ic(He)||(He=Mn),Ee=Math.max(0,Math.round(N+He*w)),Ot<=D&&Ot>=N&&Ee!==Ot){if(qt&&!qt._initted&&qt.data<=Ga(Ee-Ot))return;v.inertia===!1&&(Ye=He-te),_t(Ee,{duration:nt(Ga(Math.max(Ga(Mn-ke),Ga(He-ke))*.185/me/.05||0)),ease:v.ease||"power3",data:Ga(Ee-Ot),onInterrupt:function(){return pt.restart(!0)&&en&&Va(B,en)},onComplete:function(){B.update(),I=V(),i&&!C&&(L?L.resetTo("totalProgress",He,i._tTime/i._tDur):i.progress(He)),Pt=Ut=i&&!C?i.totalProgress():B.progress,y&&y(B),kn&&Va(B,kn)}},Ot,Ye*w,Ee-Ot-Ye*w),ai&&Va(B,ai,_t.tween)}}else B.isActive&&I!==Ot&&pt.restart(!0)}).pause()),l&&(Am[l]=B),d=B.trigger=gi(d||f!==!0&&f),re=d&&d._gsap&&d._gsap.stRevert,re&&(re=re(B)),f=f===!0?d:gi(f),Gi(a)&&(a={targets:d,className:a}),f&&(p===!1||p===as||(p=!p&&f.parentNode&&f.parentNode.style&&ls(f.parentNode).display==="flex"?!1:wn),B.pin=f,mt=Xt.core.getCache(f),mt.spacer?S=mt.pinState:(E&&(E=gi(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),mt.spacerIsNative=!!E,E&&(mt.spacerState=gu(E))),mt.spacer=ft=E||Je.createElement("div"),ft.classList.add("pin-spacer"),l&&ft.classList.add("pin-spacer-"+l),mt.pinState=S=gu(f)),n.force3D!==!1&&Xt.set(f,{force3D:!0}),B.spacer=ft=mt.spacer,Mt=ls(f),U=Mt[p+M.os2],Ct=Xt.getProperty(f),Rt=Xt.quickSetter(f,M.a,Fn),Mm(f,ft,Mt),ot=gu(f)),K){it=To(K)?Av(K,Rv):Rv,$=mu("scroller-start",l,O,M,it,0),yt=mu("scroller-end",l,O,M,it,0,$),ct=$["offset"+M.op.d2];var Me=gi(ir(O,"content")||O);vt=this.markerStart=mu("start",l,Me,M,it,ct,0,T),lt=this.markerEnd=mu("end",l,Me,M,it,ct,0,T),T&&(Gt=Xt.quickSetter([vt,lt],M.a,Fn)),!J&&!(Ts.length&&ir(O,"fixedMarkers")===!0)&&(jT(H?qe:O),Xt.set([$,yt],{force3D:!0}),X=Xt.quickSetter($,M.a,Fn),at=Xt.quickSetter(yt,M.a,Fn))}if(T){var gt=T.vars.onUpdate,Dt=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){B.update(0,0,1),gt&&gt.apply(T,Dt||[])})}if(B.previous=function(){return be[be.indexOf(B)-1]},B.next=function(){return be[be.indexOf(B)+1]},B.revert=function(Ot,Qt){if(!Qt)return B.kill(!0);var qt=Ot!==!1||!B.enabled,te=ni;qt!==B.isReverted&&(qt&&(Tt=Math.max(V(),B.scroll.rec||0),G=B.progress,Ft=i&&i.progress()),vt&&[vt,lt,$,yt].forEach(function(ke){return ke.style.display=qt?"none":"block"}),qt&&(ni=B,B.update(qt)),f&&(!R||!B.isActive)&&(qt?sw(f,ft,S):Mm(f,ft,ls(f),Y)),qt||B.update(qt),ni=te,B.isReverted=qt)},B.refresh=function(Ot,Qt,qt,te){if(!((ni||!B.enabled)&&!Qt)){if(f&&Ot&&cs){Gn(s,"scrollEnd",Zv);return}!xi&&At&&At(B),ni=B,_t.tween&&!qt&&(_t.tween.kill(),_t.tween=0),L&&L.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(fn){return fn.vars.immediateRender&&fn.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),B.isReverted||B.revert(!0,!0),B._subPinOffset=!1;var ke=z(),me=et(),Ye=T?T.duration():zs(O,M),Mn=w<=.01||!w,He=0,Ee=te||0,Le=To(qt)?qt.end:n.end,ai=n.endTrigger||d,en=To(qt)?qt.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),kn=B.pinnedContainer=n.pinnedContainer&&gi(n.pinnedContainer,B),P=d&&Math.max(0,be.indexOf(B))||0,j=P,ht,dt,rt,Bt,kt,Ht,Wt,ce,fe,Yt,de,Ne,Ve;for(K&&To(qt)&&(Ne=Xt.getProperty($,M.p),Ve=Xt.getProperty(yt,M.p));j-- >0;)Ht=be[j],Ht.end||Ht.refresh(0,1)||(ni=B),Wt=Ht.pin,Wt&&(Wt===d||Wt===f||Wt===kn)&&!Ht.isReverted&&(Yt||(Yt=[]),Yt.unshift(Ht),Ht.revert(!0,!0)),Ht!==be[j]&&(P--,j--);for(si(en)&&(en=en(B)),en=Sv(en,"start",B),N=Lv(en,d,ke,M,V(),vt,$,B,me,xt,J,Ye,T,B._startClamp&&"_startClamp")||(f?-.001:0),si(Le)&&(Le=Le(B)),Gi(Le)&&!Le.indexOf("+=")&&(~Le.indexOf(" ")?Le=(Gi(en)?en.split(" ")[0]:"")+Le:(He=xu(Le.substr(2),ke),Le=Gi(en)?en:(T?Xt.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,N):N)+He,ai=d)),Le=Sv(Le,"end",B),D=Math.max(N,Lv(Le||(ai?"100% 0":Ye),ai,ke,M,V()+He,lt,yt,B,me,xt,J,Ye,T,B._endClamp&&"_endClamp"))||-.001,He=0,j=P;j--;)Ht=be[j]||{},Wt=Ht.pin,Wt&&Ht.start-Ht._pinPush<=N&&!T&&Ht.end>0&&(ht=Ht.end-(B._startClamp?Math.max(0,Ht.start):Ht.start),(Wt===d&&Ht.start-Ht._pinPush<N||Wt===kn)&&isNaN(en)&&(He+=ht*(1-Ht.progress)),Wt===f&&(Ee+=ht));if(N+=He,D+=He,B._startClamp&&(B._startClamp+=He),B._endClamp&&!xi&&(B._endClamp=D||-.001,D=Math.min(D,zs(O,M))),w=D-N||(N-=.01)&&.001,Mn&&(G=Xt.utils.clamp(0,1,Xt.utils.normalize(N,D,Tt))),B._pinPush=Ee,vt&&He&&(ht={},ht[M.a]="+="+He,kn&&(ht[M.p]="-="+V()),Xt.set([vt,lt],ht)),f&&!(wm&&B.end>=zs(O,M)))ht=ls(f),Bt=M===Tn,rt=V(),It=parseFloat(Ct(M.a))+Ee,!Ye&&D>1&&(de=(H?Je.scrollingElement||Wi:O).style,de={style:de,value:de["overflow"+M.a.toUpperCase()]},H&&ls(qe)["overflow"+M.a.toUpperCase()]!=="scroll"&&(de.style["overflow"+M.a.toUpperCase()]="scroll")),Mm(f,ft,ht),ot=gu(f),dt=sr(f,!0),ce=J&&nr(O,Bt?ei:Tn)(),p?(Y=[p+M.os2,w+Ee+Fn],Y.t=ft,j=p===wn?Tu(f,M)+w+Ee:0,j&&(Y.push(M.d,j+Fn),ft.style.flexBasis!=="auto"&&(ft.style.flexBasis=j+Fn)),$a(Y),kn&&be.forEach(function(fn){fn.pin===kn&&fn.vars.pinSpacing!==!1&&(fn._subPinOffset=!0)}),J&&V(Tt)):(j=Tu(f,M),j&&ft.style.flexBasis!=="auto"&&(ft.style.flexBasis=j+Fn)),J&&(kt={top:dt.top+(Bt?rt-N:ce)+Fn,left:dt.left+(Bt?ce:rt-N)+Fn,boxSizing:"border-box",position:"fixed"},kt[Ao]=kt["max"+Za]=Math.ceil(dt.width)+Fn,kt[Ro]=kt["max"+Nm]=Math.ceil(dt.height)+Fn,kt[as]=kt[as+lc]=kt[as+oc]=kt[as+cc]=kt[as+ac]="0",kt[wn]=ht[wn],kt[wn+lc]=ht[wn+lc],kt[wn+oc]=ht[wn+oc],kt[wn+cc]=ht[wn+cc],kt[wn+ac]=ht[wn+ac],Z=ow(S,kt,R),xi&&V(0)),i?(fe=i._initted,_m(1),i.render(i.duration(),!0,!0),Zt=Ct(M.a)-It+w+Ee,tt=Math.abs(w-Zt)>1,J&&tt&&Z.splice(Z.length-2,2),i.render(0,!0,!0),fe||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),_m(0)):Zt=w,de&&(de.value?de.style["overflow"+M.a.toUpperCase()]=de.value:de.style.removeProperty("overflow-"+M.a));else if(d&&V()&&!T)for(dt=d.parentNode;dt&&dt!==qe;)dt._pinOffset&&(N-=dt._pinOffset,D-=dt._pinOffset),dt=dt.parentNode;Yt&&Yt.forEach(function(fn){return fn.revert(!1,!0)}),B.start=N,B.end=D,Lt=ut=xi?Tt:V(),!T&&!xi&&!Hr&&(Lt<Tt&&V(Tt),B.scroll.rec=0),B.revert(!1,!0),k=ii(),pt&&(I=-1,pt.restart(!0)),ni=0,i&&C&&(i._initted||Ft)&&i.progress()!==Ft&&i.progress(Ft||0,!0).render(i.time(),!0,!0),(Mn||G!==B.progress||T||_||i&&!i._initted)&&(i&&!C&&(i._initted||G||i.vars.immediateRender!==!1)&&i.totalProgress(T&&N<-.001&&!G?Xt.utils.normalize(N,D,0):G,!0),B.progress=Mn||(Lt-N)/w===G?0:G),f&&p&&(ft._pinOffset=Math.round(B.progress*Zt)),L&&L.invalidate(),isNaN(Ne)||(Ne-=Xt.getProperty($,M.p),Ve-=Xt.getProperty(yt,M.p),_u($,M,Ne),_u(vt,M,Ne-(te||0)),_u(yt,M,Ve),_u(lt,M,Ve-(te||0))),Mn&&!xi&&B.update(),h&&!xi&&!st&&(st=!0,h(B),st=!1)}},B.getVelocity=function(){return(V()-ut)/(ii()-tc)*1e3||0},B.endAnimation=function(){jl(B.callbackAnimation),i&&(L?L.progress(1):i.paused()?C||jl(i,B.direction<0,1):jl(i,i.reversed()))},B.labelToScroll=function(Ot){return i&&i.labels&&(N||B.refresh()||N)+i.labels[Ot]/i.duration()*w||0},B.getTrailing=function(Ot){var Qt=be.indexOf(B),qt=B.direction>0?be.slice(0,Qt).reverse():be.slice(Qt+1);return(Gi(Ot)?qt.filter(function(te){return te.vars.preventOverlaps===Ot}):qt).filter(function(te){return B.direction>0?te.end<=N:te.start>=D})},B.update=function(Ot,Qt,qt){if(!(T&&!qt&&!Ot)){var te=xi===!0?Tt:B.scroll(),ke=Ot?0:(te-N)/w,me=ke<0?0:ke>1?1:ke||0,Ye=B.progress,Mn,He,Ee,Le,ai,en,kn,P;if(Qt&&(ut=Lt,Lt=T?V():te,v&&(Ut=Pt,Pt=i&&!C?i.totalProgress():me)),m&&f&&!ni&&!hu&&cs&&(!me&&N<te+(te-ut)/(ii()-tc)*m?me=1e-4:me===1&&D>te+(te-ut)/(ii()-tc)*m&&(me=.9999)),me!==Ye&&B.enabled){if(Mn=B.isActive=!!me&&me<1,He=!!Ye&&Ye<1,en=Mn!==He,ai=en||!!me!=!!Ye,B.direction=me>Ye?1:-1,B.progress=me,ai&&!ni&&(Ee=me&&!Ye?0:me===1?1:Ye===1?2:3,C&&(Le=!en&&Q[Ee+1]!=="none"&&Q[Ee+1]||Q[Ee],P=i&&(Le==="complete"||Le==="reset"||Le in i))),b&&(en||P)&&(P||u||!i)&&(si(b)?b(B):B.getTrailing(b).forEach(function(rt){return rt.endAnimation()})),C||(L&&!ni&&!hu?(L._dp._time-L._start!==L._time&&L.render(L._dp._time-L._start),L.resetTo?L.resetTo("totalProgress",me,i._tTime/i._tDur):(L.vars.totalProgress=me,L.invalidate().restart())):i&&i.totalProgress(me,!!(ni&&(k||Ot)))),f){if(Ot&&p&&(ft.style[p+M.os2]=U),!J)Rt(nc(It+Zt*me));else if(ai){if(kn=!Ot&&me>Ye&&D+1>te&&te+1>=zs(O,M),R)if(!Ot&&(Mn||kn)){var j=sr(f,!0),ht=te-N;Dv(f,qe,j.top+(M===Tn?ht:0)+Fn,j.left+(M===Tn?0:ht)+Fn)}else Dv(f,ft);$a(Mn||kn?Z:ot),tt&&me<1&&Mn||Rt(It+(me===1&&!kn?Zt:0))}}v&&!_t.tween&&!ni&&!hu&&pt.restart(!0),a&&(en||x&&me&&(me<1||!vm))&&uc(a.targets).forEach(function(rt){return rt.classList[Mn||x?"add":"remove"](a.className)}),o&&!C&&!Ot&&o(B),ai&&!ni?(C&&(P&&(Le==="complete"?i.pause().totalProgress(1):Le==="reset"?i.restart(!0).pause():Le==="restart"?i.restart(!0):i[Le]()),o&&o(B)),(en||!vm)&&(c&&en&&Va(B,c),W[Ee]&&Va(B,W[Ee]),x&&(me===1?B.kill(!1,1):W[Ee]=0),en||(Ee=me===1?1:3,W[Ee]&&Va(B,W[Ee]))),A&&!Mn&&Math.abs(B.getVelocity())>(ic(A)?A:2500)&&(jl(B.callbackAnimation),L?L.progress(1):jl(i,Le==="reverse"?1:!me,1))):C&&o&&!ni&&o(B)}if(at){var dt=T?te/T.duration()*(T._caScrollDist||0):te;X(dt+($._isFlipped?1:0)),at(dt)}Gt&&Gt(-te/T.duration()*(T._caScrollDist||0))}},B.enable=function(Ot,Qt){B.enabled||(B.enabled=!0,Gn(O,"resize",sc),H||Gn(O,"scroll",Wa),At&&Gn(s,"refreshInit",At),Ot!==!1&&(B.progress=G=0,Lt=ut=I=V()),Qt!==!1&&B.refresh())},B.getTween=function(Ot){return Ot&&_t?_t.tween:L},B.setPositions=function(Ot,Qt,qt,te){if(T){var ke=T.scrollTrigger,me=T.duration(),Ye=ke.end-ke.start;Ot=ke.start+Ye*Ot/me,Qt=ke.start+Ye*Qt/me}B.refresh(!1,!1,{start:Ev(Ot,qt&&!!B._startClamp),end:Ev(Qt,qt&&!!B._endClamp)},te),B.update()},B.adjustPinSpacing=function(Ot){if(Y&&Ot){var Qt=Y.indexOf(M.d)+1;Y[Qt]=parseFloat(Y[Qt])+Ot+Fn,Y[1]=parseFloat(Y[1])+Ot+Fn,$a(Y)}},B.disable=function(Ot,Qt){if(Ot!==!1&&B.revert(!0,!0),B.enabled&&(B.enabled=B.isActive=!1,Qt||L&&L.pause(),Tt=0,mt&&(mt.uncache=1),At&&Vn(s,"refreshInit",At),pt&&(pt.pause(),_t.tween&&_t.tween.kill()&&(_t.tween=0)),!H)){for(var qt=be.length;qt--;)if(be[qt].scroller===O&&be[qt]!==B)return;Vn(O,"resize",sc),H||Vn(O,"scroll",Wa)}},B.kill=function(Ot,Qt){B.disable(Ot,Qt),L&&!Qt&&L.kill(),l&&delete Am[l];var qt=be.indexOf(B);qt>=0&&be.splice(qt,1),qt===vi&&Mu>0&&vi--,qt=0,be.forEach(function(te){return te.scroller===B.scroller&&(qt=1)}),qt||xi||Hr||(B.scroll.rec=0),i&&(i.scrollTrigger=null,Ot&&i.revert({kill:!1}),Qt||i.kill()),vt&&[vt,lt,$,yt].forEach(function(te){return te.parentNode&&te.parentNode.removeChild(te)}),hc===B&&(hc=0),f&&(mt&&(mt.uncache=1),qt=0,be.forEach(function(te){return te.pin===f&&qt++}),qt||(mt.spacer=0)),n.onKill&&n.onKill(B)},be.push(B),B.enable(!1,!1),re&&re(B),i&&i.add&&!w){var $t=B.update;B.update=function(){B.update=$t,xe.cache++,N||D||B.refresh()},Xt.delayedCall(.01,B.update),w=.01,N=D=0}else B.refresh();f&&iw()},s.register=function(n){return Xa||(Xt=n||Gv(),Vv()&&window.document&&s.enable(),Xa=ec),Xa},s.defaults=function(n){if(n)for(var i in n)pu[i]=n[i];return pu},s.disable=function(n,i){ec=0,be.forEach(function(o){return o[i?"kill":"disable"](n)}),Vn(Se,"wheel",Wa),Vn(Je,"scroll",Wa),clearInterval(cu),Vn(Je,"touchcancel",Bs),Vn(qe,"touchstart",Bs),fu(Vn,Je,"pointerdown,touchstart,mousedown",Tv),fu(Vn,Je,"pointerup,touchend,mouseup",wv),Eu.kill(),uu(Vn);for(var r=0;r<xe.length;r+=3)du(Vn,xe[r],xe[r+1]),du(Vn,xe[r],xe[r+2])},s.enable=function(){if(Se=window,Je=document,Wi=Je.documentElement,qe=Je.body,Xt){if(uc=Xt.utils.toArray,rc=Xt.utils.clamp,Tm=Xt.core.context||Bs,_m=Xt.core.suppressOverwrites||Bs,Im=Se.history.scrollRestoration||"auto",Rm=Se.pageYOffset||0,Xt.core.globals("ScrollTrigger",s),qe){ec=1,Ya=document.createElement("div"),Ya.style.height="100vh",Ya.style.position="absolute",jv(),JT(),yn.register(Xt),s.isTouch=yn.isTouch,kr=yn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Em=yn.isTouch===1,Gn(Se,"wheel",Wa),Pm=[Se,Je,Wi,qe],Xt.matchMedia?(s.matchMedia=function(h){var u=Xt.matchMedia(),d;for(d in h)u.add(d,h[d]);return u},Xt.addEventListener("matchMediaInit",function(){Kv(),Fm()}),Xt.addEventListener("matchMediaRevert",function(){return Jv()}),Xt.addEventListener("matchMedia",function(){wo(0,1),Lo("matchMedia")}),Xt.matchMedia().add("(orientation: portrait)",function(){return ym(),ym})):console.warn("Requires GSAP 3.11.0 or later"),ym(),Gn(Je,"scroll",Wa);var n=qe.hasAttribute("style"),i=qe.style,r=i.borderTopStyle,o=Xt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=sr(qe),Tn.m=Math.round(a.top+Tn.sc())||0,ei.m=Math.round(a.left+ei.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(qe.setAttribute("style",""),qe.removeAttribute("style")),cu=setInterval(Cv,250),Xt.delayedCall(.5,function(){return hu=0}),Gn(Je,"touchcancel",Bs),Gn(qe,"touchstart",Bs),fu(Gn,Je,"pointerdown,touchstart,mousedown",Tv),fu(Gn,Je,"pointerup,touchend,mouseup",wv),Sm=Xt.utils.checkPrefix("transform"),bu.push(Sm),Xa=ii(),Eu=Xt.delayedCall(.2,wo).pause(),qa=[Je,"visibilitychange",function(){var h=Se.innerWidth,u=Se.innerHeight;Je.hidden?(Mv=h,bv=u):(Mv!==h||bv!==u)&&sc()},Je,"DOMContentLoaded",wo,Se,"load",wo,Se,"resize",sc],uu(Gn),be.forEach(function(h){return h.enable(0,1)}),l=0;l<xe.length;l+=3)du(Vn,xe[l],xe[l+1]),du(Vn,xe[l],xe[l+2])}else if(Je){var c=function h(){s.enable(),Je.removeEventListener("DOMContentLoaded",h)};Je.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(vm=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(cu)||(cu=i)&&setInterval(Cv,i),"ignoreMobileResize"in n&&(Em=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(uu(Vn)||uu(Gn,n.autoRefreshEvents||"none"),zv=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=gi(n),o=xe.indexOf(r),a=Po(r);~o&&xe.splice(o,a?6:2),i&&(a?Ts.unshift(Se,i,qe,i,Wi,i):Ts.unshift(r,i))},s.clearMatchMedia=function(n){be.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(Gi(n)?gi(n):n).getBoundingClientRect(),a=o[r?Ao:Ro]*i||0;return r?o.right-a>0&&o.left+a<Se.innerWidth:o.bottom-a>0&&o.top+a<Se.innerHeight},s.positionInViewport=function(n,i,r){Gi(n)&&(n=gi(n));var o=n.getBoundingClientRect(),a=o[r?Ao:Ro],l=i==null?a/2:i in wu?wu[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/Se.innerWidth:(o.top+l)/Se.innerHeight},s.killAll=function(n){if(be.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Io.killAll||[];Io={},i.forEach(function(r){return r()})}},s})();ue.version="3.15.1";ue.saveStyles=function(s){return s?uc(s).forEach(function(t){if(t&&t.style){var e=Vi.indexOf(t);e>=0&&Vi.splice(e,5),Vi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Xt.core.getCache(t),Tm())}}):Vi};ue.revert=function(s,t){return Fm(!s,t)};ue.create=function(s,t){return new ue(s,t)};ue.refresh=function(s){return s?sc(!0):(Xa||ue.register())&&wo(!0)};ue.update=function(s){return++xe.cache&&rr(s===!0?2:0)};ue.clearScrollMemory=Qv;ue.maxScroll=function(s,t){return zs(s,t?ei:Tn)};ue.getScrollFunc=function(s,t){return nr(gi(s),t?ei:Tn)};ue.getById=function(s){return Am[s]};ue.getAll=function(){return be.filter(function(s){return s.vars.id!=="ScrollSmoother"})};ue.isScrolling=function(){return!!cs};ue.snapDirectional=Om;ue.addEventListener=function(s,t){var e=Io[s]||(Io[s]=[]);~e.indexOf(t)||e.push(t)};ue.removeEventListener=function(s,t){var e=Io[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ue.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,o=function(c,h){var u=[],d=[],f=Xt.delayedCall(i,function(){h(u,d),u=[],d=[]}).pause();return function(p){u.length||f.restart(!0),u.push(p.trigger),d.push(p),r<=u.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&si(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return si(r)&&(r=r(),Gn(ue,"refresh",function(){return r=t.batchMax()})),uc(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(ue.create(c))}),e};var Nv=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},bm=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(yn.isTouch?" pinch-zoom":""):"none",t===Wi&&s(qe,e)},vu={auto:1,scroll:1},lw=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||Xt.core.getCache(r),a=ii(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==qe&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(vu[(l=ls(r)).overflowY]||vu[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!Po(r)&&(vu[(l=ls(r)).overflowY]||vu[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},e1=function(t,e,n,i){return yn.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&lw,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Gn(Je,yn.eventTypes[0],Fv,!1,!0)},onDisable:function(){return Vn(Je,yn.eventTypes[0],Fv,!0)}})},cw=/(input|label|select|textarea)/i,Ov,Fv=function(t){var e=cw.test(t.target.tagName);(e||Ov)&&(t._gsapAllow=!0,Ov=e)},hw=function(t){To(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,c=gi(t.target)||Wi,h=Xt.core.globals().ScrollSmoother,u=h&&h.get(),d=kr&&(t.content&&gi(t.content)||u&&t.content!==!1&&!u.smooth()&&u.content()),f=nr(c,Tn),p=nr(c,ei),_=1,m=(yn.isTouch&&Se.visualViewport?Se.visualViewport.scale*Se.visualViewport.width:Se.outerWidth)/Se.innerWidth,g=0,y=si(i)?function(){return i(a)}:function(){return i||2.8},x,v,R=e1(c,t.type,!0,r),E=function(){return v=!1},T=Bs,A=Bs,b=function(){l=zs(c,Tn),A=rc(kr?1:0,l),n&&(T=rc(0,zs(c,ei))),x=Co},M=function(){d._gsap.y=nc(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},C=function(){if(v){requestAnimationFrame(E);var K=nc(a.deltaY/2),xt=A(f.v-K);if(d&&xt!==f.v+f.offset){f.offset=xt-f.v;var B=nc((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+B+", 0, 1)",d._gsap.y=B+"px",f.cacheID=xe.cache,rr()}return!0}f.offset&&M(),v=!0},O,F,H,J,W=function(){b(),O.isActive()&&O.vars.scrollY>l&&(f()>l?O.progress(1)&&f(l):O.resetTo("scrollY",l))};return d&&Xt.set(d,{y:"+=0"}),t.ignoreCheck=function(Q){return kr&&Q.type==="touchmove"&&C(Q)||_>1.05&&Q.type!=="touchstart"||a.isGesturing||Q.touches&&Q.touches.length>1},t.onPress=function(){v=!1;var Q=_;_=nc((Se.visualViewport&&Se.visualViewport.scale||1)/m),O.pause(),Q!==_&&bm(c,_>1.01?!0:n?!1:"x"),F=p(),H=f(),b(),x=Co},t.onRelease=t.onGestureStart=function(Q,K){if(f.offset&&M(),!K)J.restart(!0);else{xe.cache++;var xt=y(),B,At;n&&(B=p(),At=B+xt*.05*-Q.velocityX/.227,xt*=Nv(p,B,At,zs(c,ei)),O.vars.scrollX=T(At)),B=f(),At=B+xt*.05*-Q.velocityY/.227,xt*=Nv(f,B,At,zs(c,Tn)),O.vars.scrollY=A(At),O.invalidate().duration(xt).play(.01),(kr&&O.vars.scrollY>=l||B>=l-1)&&Xt.to({},{onUpdate:W,duration:xt})}o&&o(Q)},t.onWheel=function(){O._ts&&O.pause(),ii()-g>1e3&&(x=0,g=ii())},t.onChange=function(Q,K,xt,B,At){if(Co!==x&&b(),K&&n&&p(T(B[2]===K?F+(Q.startX-Q.x):p()+K-B[1])),xt){f.offset&&M();var z=At[2]===xt,et=z?H+Q.startY-Q.y:f()+xt-At[1],I=A(et);z&&et!==I&&(H+=I-et),f(I)}(xt||K)&&rr()},t.onEnable=function(){bm(c,n?!1:"x"),ue.addEventListener("refresh",W),Gn(Se,"resize",W),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=p.smooth=!1),R.enable()},t.onDisable=function(){bm(c,!0),Vn(Se,"resize",W),ue.removeEventListener("refresh",W),R.kill()},t.lockAxis=t.lockAxis!==!1,a=new yn(t),a.iOS=kr,kr&&!f()&&f(1),kr&&Xt.ticker.add(Bs),J=a._dc,O=Xt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:t1(f,f(),function(){return O.pause()})},onUpdate:rr,onComplete:J.vars.onComplete}),a};ue.sort=function(s){if(si(s))return be.sort(s);var t=Se.pageYOffset||0;return ue.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+Se.innerHeight}),be.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ue.observe=function(s){return new yn(s)};ue.normalizeScroll=function(s){if(typeof s>"u")return _i;if(s===!0&&_i)return _i.enable();if(s===!1){_i&&_i.kill(),_i=s;return}var t=s instanceof yn?s:hw(s);return _i&&_i.target===t.target&&_i.kill(),Po(t.target)&&(_i=t),t};ue.core={_getVelocityProp:lu,_inputObserver:e1,_scrollers:xe,_proxies:Ts,bridge:{ss:function(){cs||Lo("scrollStart"),cs=ii()},ref:function(){return ni}}};Gv()&&Xt.registerPlugin(ue);var Ru={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Xi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},uw=new va(-1,1,1,-1,0,1),Bm=class extends Te{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},fw=new Bm,Vr=class{constructor(t){this._mesh=new ee(fw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,uw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Cu=class extends Xi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Rr.clone(t.uniforms),this.material=new Qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Vr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var dc=class extends Xi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Pu=class extends Xi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Iu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new St);this._width=n.width,this._height=n.height,e=new qn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cu(Ru),this.copyPass.material.blending=Is,this.clock=new Ta}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}dc!==void 0&&(o instanceof dc?n=!0:o instanceof Pu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new St);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Lu=class extends Xi{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Kt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var n1={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Kt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ja=class s extends Xi{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new St(t.x,t.y):new St(256,256),this.clearColor=new Kt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qn(r,o,{type:Fi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new qn(r,o,{type:Fi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new qn(r,o,{type:Fi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=n1;this.highPassUniforms=Rr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new St(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ru;this.copyUniforms=Rr.clone(h.uniforms),this.blendMaterial=new Qe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ha,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Kt,this.oldClearAlpha=1,this.basic=new Oe,this.fsQuad=new Vr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new St(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Qe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new St(.5,.5)},direction:{value:new St(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ja.BlurDirectionX=new St(1,0);Ja.BlurDirectionY=new St(0,1);var i1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Du=class extends Xi{constructor(){super();let t=i1;this.uniforms=Rr.clone(t.uniforms),this.material=new Lh({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Vr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ce.getTransfer(this._outputColorSpace)===Xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ul?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===up?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fp&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Uu=class extends ui{constructor(){super();let t=new hn;t.deleteAttribute("uv");let e=new Ze({side:En}),n=new Ze,i=new Nn(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new ee(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ee(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ee(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new ee(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ee(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new ee(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ee(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new ee(t,Ka(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new ee(t,Ka(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new ee(t,Ka(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let _=new ee(t,Ka(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new ee(t,Ka(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new ee(t,Ka(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ka(s){let t=new Oe;return t.color.setScalar(s),t}var we=(()=>{let s=7,t=(e=0,n=1)=>(s=s*16807%2147483647,e+(n-e)*s/2147483647);return t.set=e=>s=e,t})(),Nu=.047,Ou=1.4012,pc=.0298;function s1(s,t,e,n,i){let r=i/.28,o=s.getContext("2d"),a=y=>i/2+y*r,l=y=>(1.56-y)*r,c=y=>y*r,h=e=="y",u=e=="g";we.set(h?11:u?23:17),o.clearRect(0,0,i,i),o.lineCap="round",o.lineJoin="round";let d=h?"#24110d":"#150d0d",f=h?[104,62,40]:u?[34,25,22]:[44,32,30],p=(y,x,v,R,E,T=1,A=1,b=0)=>{o.save(),o.translate(a(y),l(x)),o.rotate(b),o.scale(T,A);let M=o.createRadialGradient(0,0,0,0,0,c(v));M.addColorStop(0,`rgba(${R},${E})`),M.addColorStop(.45,`rgba(${R},${E*.55})`),M.addColorStop(1,`rgba(${R},0)`),o.fillStyle=M,o.fillRect(-c(v),-c(v),c(2*v),c(2*v)),o.restore()};for(let y of[-1,1])u||p(y*.064,1.372,.03,h?"236,112,98":"244,120,136",h?.44:.48,1.35,.72,-y*.35),p(y*.082,1.345,.03,"176,104,84",u?.22:.1,.75,1.5,y*.45),p(y*.052,1.386,.014,"255,236,226",.42,1.6,.7,-y*.3),p(y*.0125,1.4,.013,"184,110,90",u?.2:.12,.5,1.9,y*.05),p(y*.0125,1.3745,.0075,"190,100,84",.2,.75,.95);p(0,1.396,.0075,"255,244,236",.36,.42,2.6),p(0,1.3765,.0058,"255,246,240",.5,1,.8),p(0,1.3655,.01,"170,84,70",.22,1.3,.45);for(let y of[-1,1])o.fillStyle="rgba(120,48,42,.50)",o.beginPath(),o.ellipse(a(y*.006),l(1.3672),c(.0027),c(.00125),y*-.42,0,7),o.fill();p(0,1.3535,.006,"160,84,72",.18,.55,1.3);let _={smile:[1,1,0],laugh:[.84,1.3,.0018],blink:[0,1,0],gaze:[1.1,1,0],sour:[0,1,0],panic:[1.24,.92,0]}[n]||[1,1,0];for(let y of[-1,1]){o.save(),o.translate(a(y*Nu),l(Ou+y*0)),o.scale(y,1),o.rotate(-(h?.055:.045));let x=c(pc),v=x*.455*_[0]*(u?.84:h?.98:1.04),R=x*.235*(n=="laugh"?.55:1),E="rgba(",T=z=>{let et=[-x,x*.115],I=[-x*.62,-v*1.12],k=[x*.42,-v*1.52],G=[x*1.03,-x*.075],V=1-z;return[V*V*V*et[0]+3*V*V*z*I[0]+3*V*z*z*k[0]+z*z*z*G[0],V*V*V*et[1]+3*V*V*z*I[1]+3*V*z*z*k[1]+z*z*z*G[1]]},A=z=>{let et=[-x,x*.115],I=[-x*.55,R*1.15],k=[x*.52,R*1.42],G=[x*1.03,-x*.075],V=1-z;return[V*V*V*et[0]+3*V*V*z*I[0]+3*V*z*z*k[0]+z*z*z*G[0],V*V*V*et[1]+3*V*V*z*I[1]+3*V*z*z*k[1]+z*z*z*G[1]]},b=(z,et=0,I=1,k=0,G=0)=>{for(let V=0;V<=26;V++){let _t=z(et+(I-et)*V/26);V||b.go?o.lineTo(_t[0]+G,_t[1]+k):o.moveTo(_t[0]+G,_t[1]+k)}};b.go=0;let M=(z,et,I,k,G,V=1,_t=1)=>{o.save(),o.translate(z,et),o.scale(V,_t);let mt=o.createRadialGradient(0,0,0,0,0,I);mt.addColorStop(0,`rgba(${k},${G})`),mt.addColorStop(.5,`rgba(${k},${G*.5})`),mt.addColorStop(1,`rgba(${k},0)`),o.fillStyle=mt,o.fillRect(-I,-I,2*I,2*I),o.restore()},C=h?"158,84,58":u?"128,78,58":"176,96,98";M(x*.05,-x*.52,x*1.35,C,u?.2:.34,1,.52),M(x*.92,-x*.1,x*.62,h?"120,54,38":"132,62,66",u?.12:.36,1,.62),M(x*.35,x*.42,x*.95,C,u?.08:.13,1,.36),M(-x*1.08,-x*.16,x*.5,"140,78,60",.2,.8,1.2);{let z=-c(u?.0215:.0262)-(n=="panic"?c(.0045):n=="laugh"?c(.0032):c(.001)),et=n=="sour"?c(.0045):0,I=G=>[-x*.98+G*x*2.16,z-Math.sin(Math.min(1,G*1.18)*Math.PI*.72)*c(u?.0022:.0024)+et*(1-G)*1.4+Math.pow(G,4)*c(.003)],k=G=>c(u?.0052:.004)*(.72+.45*Math.sin(Math.min(1,G*1.6)*1.57))*(1-Math.pow(G,2.6)*.86);o.strokeStyle=`rgba(${f},${u?.34:.26})`;for(let G=0;G<24;G++){let V=G/24,_t=I(V),mt=I(V+1/24);o.lineWidth=k(V)*1.25,o.beginPath(),o.moveTo(..._t),o.lineTo(...mt),o.stroke()}for(let G=0;G<(u?230:170);G++){let V=Math.pow(we(),.92),_t=I(V),mt=we(-.5,.5),wt=k(V),Lt=c(.0052)*we(.7,1.2),ut=-1.18+V*1.12+mt*.9*(V>.2?1:.3);o.strokeStyle=`rgba(${f},${we(.22,u?.74:.52)})`,o.lineWidth=c(we(32e-5,58e-5)),o.beginPath(),o.moveTo(_t[0],_t[1]+mt*wt),o.quadraticCurveTo(_t[0]+Math.cos(ut)*Lt*.5,_t[1]+mt*wt+Math.sin(ut)*Lt*.5,_t[0]+Math.cos(ut+.35)*Lt,_t[1]+mt*wt+Math.sin(ut+.35)*Lt),o.stroke()}}let O=(z,et,I,k,G,V=.95)=>{o.strokeStyle=d,o.globalAlpha=V;let _t=z+Math.cos(I)*k*.55,mt=et+Math.sin(I)*k*.55,wt=z+Math.cos(I-.42)*k,Lt=et+Math.sin(I-.42)*k;for(let ut=0;ut<3;ut++){o.lineWidth=G*(1-ut*.32),o.beginPath(),o.moveTo(z,et);let N=.5+ut*.25;o.quadraticCurveTo(z+(_t-z)*N*1.2,et+(mt-et)*N*1.2,z+(wt-z)*N,et+(Lt-et)*N),o.stroke()}o.globalAlpha=1};if(n=="blink"||n=="sour"){let z=n=="sour",et=I=>[-x+I*x*2.04,x*(z?.1:.16)+Math.sin(I*Math.PI)*x*(z?.06:.19)-I*x*.12];M(0,-x*.12,x*1.02,h?"214,142,112":"226,158,146",.55,1,.42),M(x*.1,-x*.08,x*.6,"255,232,214",.4,1,.35);for(let I=0;I<(z?0:26);I++)o.fillStyle=`rgba(255,244,230,${we(.3,.8)})`,o.beginPath(),o.arc(we(-x*.7,x*.8),we(-x*.28,x*.1),c(we(2e-4,45e-5)),0,7),o.fill();o.strokeStyle=d;for(let I=0;I<26;I++){let k=et(I/26),G=et((I+1)/26);o.lineWidth=c(8e-4+.0015*(I/26)),o.beginPath(),o.moveTo(...k),o.lineTo(...G),o.stroke()}{let I=et(1);o.lineWidth=c(.0015),o.beginPath(),o.moveTo(...I),o.quadraticCurveTo(I[0]+x*.1,I[1]-x*.03,I[0]+x*.22,I[1]-x*.12),o.stroke()}for(let I=0;I<24;I++){let k=.06+I/24*.94,G=et(k);O(G[0],G[1],1.95-k*1.45,c(.004+.0036*k)*we(.85,1.12),c(85e-5))}if(o.strokeStyle="rgba(120,58,46,.42)",o.lineWidth=c(8e-4),o.beginPath(),o.moveTo(-x*.8,-x*.1),o.quadraticCurveTo(x*.1,-x*.42,x*1.02,-x*.12),o.stroke(),z){for(let[I,k,G,V,_t]of[[1.1,0,1.55,-.22,.5],[1.12,.08,1.62,.1,.5],[1.06,.18,1.5,.36,.42],[-1.15,-.1,-1.42,-.62,.45],[-1.05,-.2,-1.22,-.7,.35]])o.strokeStyle=`rgba(136,62,52,${_t})`,o.lineWidth=c(.0011),o.beginPath(),o.moveTo(x*I,x*k),o.quadraticCurveTo(x*(I+G)/2,x*(k+V)/2-x*.05,x*G,x*V),o.stroke();M(0,x*.42,x*.8,"150,74,62",.3,1,.24)}o.restore();continue}b.go=0,o.save(),o.beginPath(),b(T),b.go=1;for(let z=26;z>=0;z--){let et=A(z/26);o.lineTo(...et)}o.closePath();let F=o.createLinearGradient(-x,0,x,0);F.addColorStop(0,"#eccfc6"),F.addColorStop(.16,"#f3ebe7"),F.addColorStop(.5,"#fbf8f6"),F.addColorStop(.86,"#f1e9e6"),F.addColorStop(1,"#e3c6bf"),o.fillStyle=F,o.fill(),o.clip(),o.fillStyle="#d98f86",o.beginPath(),o.ellipse(-x*.965,x*.1,x*.085,x*.055,.3,0,7),o.fill(),o.fillStyle="rgba(255,240,236,.8)",o.beginPath(),o.arc(-x*.95,x*.09,x*.016,0,7),o.fill();let H=x*(n=="panic"?.4:.455),J=n=="gaze"?-x*.03:-x*.005,W=n=="gaze"?-x*.14:-x*.085;F=o.createRadialGradient(J,W+H*.25,H*.12,J,W,H);let Q=h?["#b67a48","#83502c","#54301a","#20100a"]:u?["#7a4f33","#513220","#321d13","#120a07"]:["#8a5a44","#5b382b","#38211a","#140b0a"];F.addColorStop(0,Q[0]),F.addColorStop(.45,Q[1]),F.addColorStop(.8,Q[2]),F.addColorStop(1,Q[3]),o.fillStyle=F,o.beginPath(),o.arc(J,W,H,0,7),o.fill();for(let z=0;z<150;z++){let et=we(0,6.283),I=H*we(.36,.5),k=H*we(.62,.92);o.strokeStyle=we()<.55?`rgba(${h?"232,176,116":"196,140,104"},${we(.1,.34)*(Math.sin(et)>0?1.3:.55)})`:`rgba(18,8,5,${we(.12,.36)})`,o.lineWidth=c(we(16e-5,4e-4)),o.beginPath(),o.moveTo(J+Math.cos(et)*I,W+Math.sin(et)*I),o.lineTo(J+Math.cos(et+we(-.05,.05))*k,W+Math.sin(et)*k),o.stroke()}if(F=o.createRadialGradient(J,W,H*.78,J,W,H*1.06),F.addColorStop(0,"rgba(12,6,5,0)"),F.addColorStop(.75,"rgba(12,6,5,.72)"),F.addColorStop(1,"rgba(12,6,5,0)"),o.fillStyle=F,o.fillRect(J-H*1.1,W-H*1.1,H*2.2,H*2.2),F=o.createRadialGradient(J,W,H*.26,J,W,H*.47),F.addColorStop(0,"#050303"),F.addColorStop(.72,"#080404"),F.addColorStop(1,"rgba(8,4,4,0)"),o.fillStyle=F,o.beginPath(),o.arc(J,W,H*.47,0,7),o.fill(),F=o.createLinearGradient(0,W+H*.1,0,W+H),F.addColorStop(0,"rgba(255,205,150,0)"),F.addColorStop(1,`rgba(255,205,150,${h?.34:.2})`),o.fillStyle=F,o.beginPath(),o.arc(J,W,H*.93,.25,2.9),o.fill(),F=o.createLinearGradient(0,-v*1.12,0,-v*.12),F.addColorStop(0,"rgba(38,14,14,.72)"),F.addColorStop(.45,"rgba(60,26,24,.28)"),F.addColorStop(1,"rgba(60,26,24,0)"),o.fillStyle=F,o.fillRect(-x*1.2,-v*1.7,x*2.5,v*2),o.fillStyle="rgba(255,255,255,.97)",o.save(),o.translate(J-y*H*.27,W-H*.3),o.rotate(-.2*y),o.beginPath(),o.ellipse(0,0,H*.19,H*.23,0,0,7),o.fill(),o.restore(),o.globalAlpha=.75,o.beginPath(),o.arc(J+y*H*.34,W+H*.3,H*.085,0,7),o.fill(),o.globalAlpha=.3,o.beginPath(),o.ellipse(J,W+H*.6,H*.42,H*.1,0,0,7),o.fill(),o.globalAlpha=1,n=="gaze")for(let[z,et,I]of[[.1,.5,.06],[.52,-.22,.07],[-.52,.24,.05],[-.12,-.62,.05],[.38,.58,.04]])o.fillStyle="rgba(255,250,240,.95)",o.beginPath(),o.arc(J+z*H,W+et*H,H*I,0,7),o.fill();o.strokeStyle="rgba(255,255,255,.55)",o.lineWidth=c(5e-4),o.beginPath(),b.go=0,b(A,.12,.88,-c(4e-4)),o.stroke(),o.restore();let K=u?.16:.205;for(let z=0;z<26;z++){let et=.03+z/26*.97,I=T(et),k=T(et+.037),G=-x*K*Math.pow(Math.sin(Math.min(1,et*1.05)*Math.PI*.6+.1),.8);o.strokeStyle=`rgba(${h?"104,48,34":"112,52,48"},${.2+.46*Math.sin(et*2.6)})`,o.lineWidth=c(85e-5+5e-4*et),o.beginPath(),o.moveTo(I[0],I[1]+G),o.lineTo(k[0],k[1]+G*1),o.stroke()}if(M(x*.02,-v*1.12-x*.1,x*.55,"255,230,214",u?.08:.42,1,.17),!u)for(let z=0;z<46;z++){let et=we(.1,.95),I=T(et);o.fillStyle=`rgba(255,${we(232,250)|0},${we(220,245)|0},${we(.25,.9)})`,o.beginPath(),o.arc(I[0]+we(-2,2),I[1]-x*we(.05,K*.9),c(we(16e-5,42e-5)),0,7),o.fill()}o.fillStyle=d;let xt=u?.45:1;o.beginPath(),b.go=0,b(T,0,1),b.go=1,o.lineTo(x*(1.03+.27*xt),-x*(.075+.15*xt));for(let z=26;z>=0;z--){let et=z/26,I=T(et);o.lineTo(I[0]+x*.02*et,I[1]-x*(.03+.06*et)*xt-c(2e-4))}o.closePath(),o.fill(),u||(o.strokeStyle=d,o.globalAlpha=.55,o.lineWidth=c(7e-4),o.beginPath(),b.go=0,b(A,.72,1),o.stroke(),o.globalAlpha=1);let B=u?16:30;for(let z=0;z<B;z++){let et=.05+z/B*.95,I=T(et);O(I[0],I[1]-x*.03,-2.1+et*1.5+we(-.07,.07),c(u?.0026:.004+.0042*Math.pow(et,1.2))*we(.82,1.14),c(u?5e-4:78e-5))}for(let z=0;z<(u?0:15);z++){let et=.22+z/15*.74,I=A(et);o.strokeStyle="rgba(40,18,14,.62)",o.lineWidth=c(42e-5),o.beginPath(),o.moveTo(I[0],I[1]+c(3e-4)),o.quadraticCurveTo(I[0]+(et-.4)*c(.0014),I[1]+c(.0014),I[0]+(et-.35)*c(.004),I[1]+c(we(.0018,.0028))),o.stroke()}let At=R*1.05+(n=="laugh"?x*.1:x*.13);if(M(-x*.02,At,x*.92,"255,236,226",u?.14:.52,1,n=="laugh"?.17:.13),o.strokeStyle=`rgba(150,78,64,${u?.14:n=="laugh"?.2:.15})`,o.lineWidth=c(.0011),o.beginPath(),o.moveTo(-x*.72,At+x*.07),o.quadraticCurveTo(x*.05,At+x*(n=="laugh"?.24:.22),x*.86,At-x*.02),o.stroke(),!u)for(let z=0;z<34;z++)o.fillStyle=`rgba(255,250,240,${we(.3,.95)})`,o.beginPath(),o.arc(we(-x*.8,x*.75),At+we(-x*.06,x*.07),c(we(16e-5,4e-4)),0,7),o.fill();o.restore()}{let y=u?.0205:.02,x=1.3345,v={laugh:.01,panic:.0125,sour:0}[n]||0,R=n=="laugh"?.0088:n=="sour"?-.0022:n=="panic"?-6e-4:.0056,E=c(y*(n=="laugh"?1.46:n=="smile"||n=="gaze"?1.14:n=="sour"?.92:n=="panic"?.86:1)),T=h?"198,88,80":u?"186,112,100":"208,86,104",A=h?"226,132,118":u?"204,140,126":"238,138,150";o.save(),o.translate(a(0),l(x+(v?.0018:0)));let b=-c(R),M=c(v),C=c(u?.0046:.0062),O=c(u?.0062:.0088);if(p(0,1.3215-v,.012,"140,74,60",.24,1.3,.42),v){o.beginPath(),o.moveTo(-E*.9,b),o.quadraticCurveTo(0,-c(2e-4),E*.9,b),o.bezierCurveTo(E*.62,M*1.28,-E*.62,M*1.28,-E*.9,b);let W=o.createLinearGradient(0,0,0,M);W.addColorStop(0,"#4a1016"),W.addColorStop(1,"#7e2630"),o.fillStyle=W,o.fill(),o.save(),o.clip(),o.fillStyle="#fdf9f5",o.beginPath(),o.moveTo(-E*.8,b-c(.001)),o.lineTo(E*.8,b-c(.001)),o.quadraticCurveTo(E*.55,c(.004),0,c(.0046)),o.quadraticCurveTo(-E*.55,c(.004),-E*.8,b),o.fill(),o.strokeStyle="rgba(150,110,104,.30)",o.lineWidth=c(35e-5);for(let Q=-4;Q<=4;Q++)o.beginPath(),o.moveTo(Q*E*.165,b-c(.002)),o.lineTo(Q*E*.16,c(.0045)),o.stroke();o.fillStyle="rgba(222,112,116,.95)",o.beginPath(),o.ellipse(0,M*1.06,E*.46,M*.42,0,0,7),o.fill(),o.restore()}let F=()=>{o.beginPath(),o.moveTo(-E,b),o.bezierCurveTo(-E*.62,-C*.72,-E*.34,-C*1.16,-E*.17,-C*1.1),o.quadraticCurveTo(0,-C*.72,E*.17,-C*1.1),o.bezierCurveTo(E*.34,-C*1.16,E*.62,-C*.72,E,b),o.quadraticCurveTo(E*.45,c(.0012),0,-c(2e-4)),o.quadraticCurveTo(-E*.45,c(.0012),-E,b),o.closePath()},H=()=>{o.beginPath(),o.moveTo(-E,b),v?o.bezierCurveTo(-E*.62,M*1.28,E*.62,M*1.28,E,b):(o.quadraticCurveTo(-E*.45,c(.0012),0,-c(2e-4)),o.quadraticCurveTo(E*.45,c(.0012),E,b)),o.bezierCurveTo(E*.66,M*1.05+O*1.08,-E*.66,M*1.05+O*1.08,-E,b),o.closePath()},J=o.createLinearGradient(0,-C*1.2,0,0);J.addColorStop(0,`rgba(${A},.88)`),J.addColorStop(1,`rgba(${T},1)`),o.fillStyle=J,F(),o.fill(),J=o.createLinearGradient(0,M*.9,0,M+O),J.addColorStop(0,`rgba(${T},1)`),J.addColorStop(.6,`rgba(${A},.98)`),J.addColorStop(1,`rgba(${A},.80)`),o.fillStyle=J,H(),o.fill(),o.save(),H(),o.clip();for(let W=0;W<46;W++){o.strokeStyle=`rgba(${we()<.5?"150,46,52":"255,196,190"},${we(.08,.24)})`,o.lineWidth=c(4e-4);let Q=we(-E,E);o.beginPath(),o.moveTo(Q*.92,M*.8),o.lineTo(Q,M+O),o.stroke()}if(u||(o.fillStyle="rgba(255,255,255,.50)",o.beginPath(),o.ellipse(-E*.1,M+O*.42,E*.3,O*.11,0,0,7),o.fill(),o.fillStyle="rgba(255,255,255,.72)",o.beginPath(),o.ellipse(E*.22,M+O*.4,E*.07,O*.085,0,0,7),o.fill()),o.restore(),!v){if(o.strokeStyle="rgba(104,26,32,.80)",o.lineWidth=c(95e-5),o.beginPath(),o.moveTo(-E*1.02,b),n=="sour")for(let W=0;W<=14;W++)o.lineTo(-E+E*2*W/14,b*(1-Math.sin(W/14*Math.PI))+Math.sin(W*1.9)*c(.001));else o.quadraticCurveTo(-E*.45,c(.0012),0,-c(2e-4)),o.quadraticCurveTo(E*.45,c(.0012),E*1.02,b);o.stroke()}for(let W of[-1,1])o.fillStyle="rgba(120,48,42,.36)",o.beginPath(),o.arc(W*E*1.05,b,c(.0011),0,7),o.fill();if(o.restore(),n=="laugh")for(let W of[-1,1])p(W*.029,1.35,.009,"170,90,76",.22,.4,1.4,-W*.35),p(W*.04,1.362,.014,"255,214,200",.34,1.2,.9)}e=="s"&&(o.fillStyle="rgba(74,38,30,.85)",o.beginPath(),o.arc(a(.062),l(1.362),c(.0011),0,7),o.fill());let m=t.getContext("2d"),g=t.width/i;if(m.fillStyle="#fff",m.fillRect(0,0,t.width,t.width),m.save(),m.scale(g,g),m.filter="blur(1px)",n!="blink"&&n!="sour")for(let y of[-1,1])m.fillStyle="rgb(20,20,20)",m.beginPath(),m.ellipse(a(y*Nu),l(Ou),c(pc*.9),c(pc*.31),-y*.06,0,7),m.fill();m.fillStyle="rgb(110,110,110)",m.beginPath(),m.ellipse(a(0),l(1.333),c(.016),c(.006),0,0,7),m.fill(),m.restore()}var Ae=(s,t,e)=>new q(s,t,e),Hu=1.27,sn={t:{value:0},disco:{value:0},ball:{value:Ae(0,3.4,0)},spin:{value:0}},Vm=`
float h11(float n){return fract(sin(n)*43758.5453);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+17.1;a*=.5;}return s;}`,Gm=`
uniform float uDisco,uSpin;uniform vec3 uBall;
vec3 disco(vec3 p,vec3 n){ if(uDisco<.01)return vec3(0.);
 vec3 d=p-uBall;float L=length(d);d/=L;float s=0.;vec3 c=vec3(0.);
 for(int k=0;k<2;k++){float fk=float(k);float la=asin(clamp(d.y,-1.,1.))*(8.2+fk*3.),row=floor(la);
  float lo=(atan(d.x,d.z)+uSpin*(k==0?1.:-.7))/6.28318*floor(max(4.,(30.+fk*11.)*cos(row/(8.2+fk*3.))));
  vec2 id=vec2(floor(lo),row+fk*31.);float r=h21(id+3.7);if(r>.52)continue;
  vec2 q=abs(vec2(fract(lo),fract(la))-.5);float m=smoothstep(.27,.17,max(q.x*1.15,q.y));
  float hu=h21(id+9.1);vec3 col=hu<.3?vec3(1.,.16,.55):hu<.55?vec3(.25,.75,1.):hu<.75?vec3(1.,.72,.25):vec3(.95,.9,1.);
  c+=col*m*(.6+.4*sin(uSpin*4.+r*60.));}
 return c*uDisco*max(0.,.25+.75*dot(n,-d))*clamp(9./(L*L+3.),0.,1.4);}`;function Re(s,{decl:t="",color:e="",emis:n="",vert:i="",vdecl:r="",uni:o={},hair:a=!1}={}){return s.onBeforeCompile=l=>{Object.assign(l.uniforms,{uT:sn.t,uDisco:sn.disco,uSpin:sn.spin,uBall:sn.ball},o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vR;varying vec3 vW;varying vec3 vNW;uniform float uT;
`+r).replace("#include <begin_vertex>",`vR=position;
#include <begin_vertex>
`+i).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vW=(modelMatrix*w).xyz;vNW=inverseTransformDirection(normalize(transformedNormal),viewMatrix);}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;varying vec3 vW;varying vec3 vNW;uniform float uT;
`+Vm+Gm+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*disco(vW,normalize(vNW))*1.7;
`+n)},s.customProgramCacheKey=()=>t+e+n+i,s}async function a1(s){let t=await(await fetch(s)).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=4+e,r={};for(let o of n){let a=new Te,l=new Int16Array(t,i+o.p,o.nv*3),c=new Float32Array(o.nv*3);for(let h=0;h<c.length;h++)c[h]=l[h]/16e3;a.setAttribute("position",new De(c,3)),a.setAttribute("normal",new De(new Int8Array(t,i+o.n,o.nv*3),3,!0)),o.si!=null&&(a.setAttribute("skinIndex",new De(new Uint8Array(t,i+o.si,o.nv*4),4)),a.setAttribute("skinWeight",new De(new Uint8Array(t,i+o.sw,o.nv*4),4,!0))),a.setIndex(new De(o.u32?new Uint32Array(t,i+o.i,o.ni):new Uint16Array(t,i+o.i,o.ni),1)),r[o.name]=a}return r}var r1=Math.min(innerWidth,innerHeight)<700?768:1024,zm={},Wm=s=>{let t=Math.sin(s*127.1+11.7)*43758.5453;return t-Math.floor(t)},on=Ae(0,1.445-Hu,-.012),ri=Ae(.137,.16,.16);function l1(s){let e=[],n=[],i=[],r=[],o=[],a=0;for(let c of s){let h=new es(c.pts),u=c.sg||16;for(let d=0;d<=u;d++){let f=d/u,p=h.getPoint(f),_=h.getTangent(f),m=c.up?c.up.clone():p.clone().sub(on);c.up||(m.y*=.35);let g=_.clone().cross(m).normalize(),y=g.clone().cross(_).normalize(),x=c.w*(.55+.45*Math.min(1,f*5))*Math.pow(1-Math.pow(f,c.tp||3.2),.7)+6e-4,v=c.t*(.5+.5*Math.min(1,f*4))*Math.pow(1-Math.pow(f,3),.6)+4e-4;for(let R=0;R<6;R++){let E=R/6*Math.PI*2,T=Math.cos(E),A=Math.sin(E),b=p.clone().addScaledVector(g,T*x).addScaledVector(y,A*v),M=g.clone().multiplyScalar(T*.75).addScaledVector(y,A+.25).normalize();e.push(b.x,b.y,b.z),n.push(M.x,M.y,M.z),i.push(_.x,_.y,_.z),r.push(f,Math.min(1,Math.max(0,(f-(c.fx||.42))/(1-(c.fx||.42))))*(c.fk??1),c.r,T)}if(d<u)for(let R=0;R<6;R++){let E=a+d*6+R,T=a+d*6+(R+1)%6;o.push(E,T,E+6,T,T+6,E+6)}}a+=(u+1)*6}let l=new Te;return l.setAttribute("position",new oe(e,3)),l.setAttribute("normal",new oe(n,3)),l.setAttribute("aT",new oe(i,3)),l.setAttribute("aS",new oe(r,4)),l.setIndex(o),l}var Vu=(s,t,e)=>s+(t-s)*e,yi=(s,t,e)=>Ae(on.x+ri.x*e*Math.sin(s)*Math.sin(t),on.y+ri.y*e*Math.cos(s),on.z+ri.z*e*Math.sin(s)*Math.cos(t));function dw(s,t){if(s=="g")return pw();let e=s=="y",n=e?.036:0,i=[],r=e?3:77,o=()=>Wm(r++),a=e?.03:-.155;for(let[l,c,h]of t?[[1,60,.021],[1.05,72,.017],[1.09,72,.013]]:[[1,26,.034],[1.05,30,.03],[1.09,30,.024]])for(let u=0;u<c;u++){let d=(u+o()*.6)/c,p=(.335+d*1.33)*Math.PI*1,_=1-Math.abs(d-.5)*2,m=l+o()*.02,g=.03-_*.055,y=[Ae(n*(1-_*.75)+(p<Math.PI?1:-1)*.004,on.y+ri.y*m*(.995-n*.6),g)];if(t){let T=(d-.5)*2*2.45,A=(e?.12:.27)*(.8+.1*Math.sin(T*5+l*20)+.16*o())*(.42+.62*Math.pow(Math.abs(Math.sin(T*.72)),.8)),b=Ae(Math.sin(T),Math.cos(T),0);y.length=0,y.push(yi(.25,p,m)),y.push(Ae(on.x+b.x*.1,on.y+b.y*.115,-.105)),y.push(Ae(on.x+b.x*.165,on.y+b.y*.175,-.14));let M=(o()-.5)*.03,C=Ae(b.y,-b.x,0);for(let O=1;O<=4;O++){let F=O/4;y.push(Ae(on.x,on.y,-.146-.004*O).addScaledVector(b,.165+A*F).addScaledVector(C,M*F+T*(e?.03:.085)*F*F+(e?.018:.034)*Math.sin(F*5.2+T*1.3+l*6)*Math.min(1,F*1.6)))}i.push({pts:y,w:h*(.8+.5*o()),t:.0035,tp:4,r:o(),up:Ae(0,0,1),fx:.6,fk:0,sg:15});continue}for(let T of[.42,.85,1.22,1.52])y.push(yi(T,p,m));let x=yi(1.57,p,m),v=a+(o()-.5)*(e?.018:.06)+(e?-.012*_:0)+(l==1.09?.012:0),R=x.y-v,E=e?[1.03,1.02,.9]:[1,.96,.9];for(let T=1;T<=3;T++){let A=T/3,b=x.clone();b.y=x.y-R*A;let M=E[T-1]+(o()-.5)*.03;b.x=x.x*M,b.z=on.z+(x.z-on.z)*M*(e?1:1-.05*A)-(e?0:.006*A),y.push(b)}i.push({pts:y,w:h*(.9+.35*o()),t:.0085,r:o(),fx:.45,tp:e?6:3.4})}if(e){let l=(c,h)=>{let u=Math.sqrt(Math.max(.05,1-Math.pow(n/(ri.x*h),2)-Math.pow((c-on.z)/(ri.z*h),2)));return Ae(n,on.y+ri.y*h*u,c)};for(let c of[-1,1]){let h=c<0?30:22;for(let u=0;u<h;u++){let d=(u+o()*.5)/h,f=1.03+.055*(1-d)+o()*.018,p=Vu(.122,.012,d),_=l(p,f),m=Math.atan2(_.x,_.z-on.z),g=Math.acos(Math.min(1,(_.y-on.y)/(ri.y*f))),y=c*Vu(c<0?.93:1,1.52,d)+(o()-.5)*.05,x=[_];for(let E of[.22,.45,.7,.92]){let T=1-Math.pow(1-E,1.75),A=g+(1.52-g)*E,b=yi(A,m+(y-m)*T,f+.03*Math.sin(E*3)*(1-d*.5));x.push(b)}let v=yi(1.56,y,f),R=.02+d*-.004+(o()-.5)*.014;for(let E=1;E<=3;E++){let T=E/3,A=v.clone();A.y=v.y-(v.y-R)*T,A.x*=[1.04,1.05,.95][E-1],A.z+=[.004,.01,.016][E-1]*(1-d),x.push(A)}i.push({pts:x,w:.0135+.006*o(),t:.0055,r:o(),fx:.55,tp:5,sg:18})}}for(let c=0;c<9;c++){let h=c%2?1:-1,u=l(.118-.01*o(),1.05),d=[u],f=h*(.8+.14*o());for(let _ of[.3,.6,.9])d.push(yi(.62+_*.95,n*7*(1-_)+f*(1-Math.pow(1-_,1.8)),1.075));let p=yi(1.6,f,1.06);for(let _=1;_<=2;_++){let m=p.clone();m.y-=.05*_*(1+.3*o()),m.x*=1+.02*_,d.push(m)}i.push({pts:d,w:.0022,t:.0016,r:o(),fx:.5,fk:1.2,sg:16})}}else{for(let l of[-1,1])for(let c=0;c<8;c++){let h=l*(.8+c*.075),u=1.05+c*.008,d=[Ae(l*.004,on.y+ri.y*u*.99,.045)];for(let _ of[.45,.9,1.25,1.5])d.push(yi(_,h*(1-.12*(1-_/1.5)),u));let f=yi(1.55,h,u),p=(c<2?-.02:-.13)+(o()-.5)*.02;for(let _=1;_<=3;_++){let m=_/3,g=f.clone();g.y=f.y-(f.y-p)*m,g.x*=[1.02,1,.93][_-1],g.z+=-.01*m,d.push(g)}i.push({pts:d,w:.0125+.004*o(),t:.006,r:o(),fx:.5,tp:3})}for(let[l,c,h]of[[1.025,30,-.03],[1.05,34,0],[1.07,30,.005]])for(let u=0;u<c;u++){let d=(u+.5+(o()-.5)*.4)/c*2-1,f=d*.9,p=l+o()*.012,_=[Ae(d*.03,on.y+ri.y*p*.992,.046)];for(let m of[.42,.8,1.12,1.38])_.push(yi(m,f*(.7+.22*m),p+.022*Math.sin(m*1.9)));_.push(yi(1.605+.1*d*d+h+(o()-.5)*.022,f,p-.004)),i.push({pts:_,w:.0105+.0035*o(),t:.0034,r:o(),fx:.5,fk:.35,sg:14,tp:9})}}return l1(i)}function pw(){let s=300,t=()=>Wm(s++),e=[];for(let[n,i]of[[1,34],[1.05,38]])for(let r=0;r<i;r++){let o=(.42+(r+t()*.6)/i*1.16)*Math.PI,a=n+t()*.03,l=[Ae(-.02,on.y+ri.y*a,.02)],c=1.62+.42*Math.pow(1-Math.abs((o/Math.PI-1)*1.8),1);for(let h of[.3,.55,.8,1])l.push(yi(.3+(c-.3)*h,o,a*(1-.03*h)));e.push({pts:l,w:.017,t:.007,r:t(),fx:.8,fk:.3,tp:5})}for(let n of[-1,1])for(let i=0;i<8;i++){let r=n*(1.05+i*.06),o=[Ae(-.02,on.y+ri.y*1.04,.03)];for(let a of[.35,.65,1])o.push(yi(.4+1.32*a,r,1.045-.03*a));e.push({pts:o,w:.012,t:.006,r:t(),fx:.8,fk:.3})}for(let n=0;n<34;n++){let i=(n+t()*.6)/34,r=i<.32?-1:1,o=r<0?i/.32:(i-.32)/.68,a=1.09+.07*t(),l=[Ae(-.04,on.y+ri.y*1.05,Vu(.1,0,o*.8))],c=r*Vu(.3,1.1,o),h=.09*(1-o*.5);for(let u of[.28,.55,.8])l.push(yi(.55+u*.72,-.3+(c+.3)*Math.pow(u,.8),a+h*Math.sin(u*3.1)));l.push(yi(1.34+.18*t()+.12*o,c+.06*r,1.075)),e.push({pts:l,w:.0125+.004*t(),t:.0065,r:t(),fx:.6,fk:.4,sg:12,tp:3})}return l1(e)}function mw(s){let t=new Un(1,40,30),e=t.attributes.position,n=[],i=t.index.array,r=a=>{let l=e.getX(a),c=e.getY(a),h=e.getZ(a),u=Math.abs(Math.atan2(l,h));return s=="g"?c>(u<.95?.5:u<1.45?.5-(u-.95)*1.5:-.4):c>(u<.95?s=="y"?.57:.37:u<1.25?(s=="y"?.57:.37)-(u-.95)*3.4:-.55)};for(let a=0;a<i.length;a+=3)r(i[a])&&r(i[a+1])&&r(i[a+2])&&n.push(i[a],i[a+1],i[a+2]);t.setIndex(n),t.scale(ri.x*1.005,ri.y*1,ri.z*1),t.translate(on.x,on.y,on.z);let o=e.count;return t.setAttribute("aT",new oe(new Float32Array(o*3).fill(0).map((a,l)=>l%3==1?-1:0),3)),t.setAttribute("aS",new oe(new Float32Array(o*4).map((a,l)=>[0,0,0,0][l%4]),4)),t}var km={};function gw(s,t){if(km[t])return km[t];let e=s.attributes.position,n=(c,h)=>{let u=0,d=1e9;for(let f=0;f<e.count;f++){let p=(e.getX(f)-c)**2+(e.getY(f)-h)**2;p<d&&(d=p,u=e.getZ(f))}return u},i=[],r=pc,o=r*.455*(t?.98:1.04),a=-(t?.055:.045);for(let c of[-1,1])for(let h=0;h<26;h++){let u=.1+h/26*.9,d=1-u,f=-r*d*d*d+3*d*d*u*(-r*.62)+3*d*u*u*(r*.42)+u*u*u*r*1.03,p=r*.115*d*d*d+3*d*d*u*(-o*1.12)+3*d*u*u*(-o*1.52)+u*u*u*(-r*.075),_=f*Math.cos(a)-p*Math.sin(a),m=f*Math.sin(a)+p*Math.cos(a),g=c*(Nu+_),y=Ou-m+6e-4,x=n(g,y)+4e-4,v=(.0052+.0042*u)*(.88+.24*Wm(h*7+3)),R=c*(-.3+u*1.05),E=36e-5,T=b=>[g+R*v*b*.75,y+v*(-.1*Math.sin(b*2.2)+.8*b*b),x+v*Math.sin(b*1.75)*.8*(1-.35*u)+0],A=T(0);for(let b=1;b<=5;b++){let M=T(b/5),C=E*(1-(b-1)/5.4),O=E*(1-b/5.4);i.push(A[0]-C,A[1],A[2],A[0]+C,A[1],A[2],M[0]-O,M[1],M[2],A[0]+C,A[1],A[2],M[0]+O,M[1],M[2],M[0]-O,M[1],M[2]),A=M}}let l=new Te;return l.setAttribute("position",new oe(i,3)),l.computeVertexNormals(),km[t]=l}var o1=[["hips",-1,0,.78,0],["spine",0,0,.9,0],["chest",1,0,1.02,0],["neck",2,0,1.2,-.012],["head",3,0,Hu,-.008],["uaL",2,.128,1.15,0],["faL",5,.262,.962,-.012],["haL",6,.372,.79,.012],["uaR",2,-.128,1.15,0],["faR",8,-.262,.962,-.012],["haR",9,-.372,.79,.012],["thL",0,.078,.74,0],["shL",11,.079,.42,.006],["ftL",12,.08,.095,-.004],["thR",0,-.078,.74,0],["shR",14,-.079,.42,.006],["ftR",15,-.08,.095,-.004]],Hm=new Si,Fu=new Si,Bu=new pe,zu=new pe,_w=new Qi,ku=(s,t,e)=>{let n=t.clone().normalize(),i=e.clone().addScaledVector(n,-e.dot(n)).normalize(),r=i.clone().cross(n);return s.makeBasis(n,r,i)},ln=()=>({hp:[0,0,0],hr:[0,0,0],sp:[0,0,0],ch:[0,0,0],nk:[0,0,0],hd:[0,0,0],lh:[.3,.8,.1],lp:[.4,-.2,-1],lw:[0,0,0],rh:[-.3,.8,.1],rp:[-.4,-.2,-1],rw:[0,0,0],lf:[.085,.095,0],lr:[0,.12,0],rf:[-.085,.095,0],rr:[0,-.12,0],lk:[.12,0,1],rk:[-.12,0,1]}),Qa=(s,t,e)=>{let n={};for(let i in s)n[i]=s[i].map((r,o)=>r+(t[i][o]-r)*e);return n},vw,Gr=class{constructor(t,e,n,{fan:i=!1}={}){vw=n,this.who=t;let r=t=="y",o=t=="g";this.root=new he,this.b={},this.rest={};let a=[];for(let[E,T,A,b,M]of o1){let C=new wl;C.name=E,this.b[E]=C,this.rest[E]=Ae(A,b,M),a.push(C);let O=T<0?Ae(0,0,0):this.rest[o1[T][0]];C.position.set(A,b,M).sub(O),T<0?this.root.add(C):a[T].add(C)}this.root.updateMatrixWorld(!0);let l=new xh(a),c=new Kt(r?"#f3c5a8":o?"#e0ab88":"#f7d2c2"),u={skin:Re(new Be({color:c,roughness:.52,sheen:.5,sheenRoughness:.5,sheenColor:new Kt("#ff9f88")}),{emis:"{float f=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.6);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.42,.34)*f*.20+diffuseColor.rgb*.07;}"}),cloth:r?Re(new Be({color:"#d3e7ec",roughness:.92,sheen:.6,sheenColor:new Kt("#ffffff")}),{color:"{vec3 q=vR*vec3(1.,1.,1.);float a=n3(vec3(q.x*70.,q.y*430.,q.z*70.)),b=n3(vec3(q.x*420.,q.y*80.,q.z*420.)+9.),c=n3(q*620.);float k=a*.5+b*.35+c*.35;diffuseColor.rgb*=mix(vec3(.66,.80,.86),vec3(1.10,1.09,1.07),smoothstep(.34,.80,k));}"}):Re(new Be({color:"#74767c",roughness:.86,sheen:.35,sheenColor:new Kt("#c9ccd6")}),{color:"{float a=n3(vec3(vR.x*240.,vR.y*900.,vR.z*240.)),b=n3(vR*760.);diffuseColor.rgb*=.80+.34*a*b+.16*a;}"}),pants:Re(new Ze({color:"#24262e",roughness:.8})),belt:Re(new Be({color:"#121114",roughness:.42,clearcoat:.4,clearcoatRoughness:.4})),gold:Re(new Ze({color:r?"#e6b25c":"#dcdfe6",metalness:1,roughness:.24})),boots:Re(new Be(r?{color:"#e9dfc8",roughness:.5,clearcoat:.35,clearcoatRoughness:.35}:{color:"#17161a",roughness:.45,clearcoat:.5,clearcoatRoughness:.35})),sock:Re(new Ze({color:"#fbfaf6",roughness:.95})),scrunch:Re(new Be({color:"#16151a",roughness:.8,sheen:.8,sheenColor:new Kt("#555566")}))};o&&(u.cloth=Re(new Be({color:"#f3f1ee",roughness:.82,sheen:.3}))),this.m={};for(let E in e){let T=new _h(e[E],u[E]);this.m[E]=T,T.bind(l,new pe),T.frustumCulled=!1,this.root.add(T)}let d=this.b.head,f=new he;f.position.copy(this.rest.head).negate(),d.add(f);let p=new ee(n.head,u.skin);if(p.frustumCulled=!1,f.add(p),!n.face.attributes.uv){let E=n.face.attributes.position,T=new Float32Array(E.count*2);for(let A=0;A<E.count;A++)T[A*2]=E.getX(A)/.28+.5,T[A*2+1]=(E.getY(A)-1.28)/.28;n.face.setAttribute("uv",new De(T,2))}let _=Re(new Be({transparent:!0,roughness:.5,envMapIntensity:1.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),{emis:"totalEmissiveRadiance+=diffuseColor.rgb*.10;"});this.fm=_,this.setFace("smile");let m=new ee(n.face,_);if(m.frustumCulled=!1,m.renderOrder=1,f.add(m),o||(this.lash=new ee(gw(n.face,r),new Ze({color:r?"#24110d":"#120b0b",roughness:.6,side:Pe})),this.lash.frustumCulled=!1,f.add(this.lash)),!o)for(let E of[-1,1]){let T=new ee(new Ms(.0085,.0018,8,20),u.gold);T.position.set(E*.1205,1.352,-.004),T.rotation.y=1.2*E,f.add(T)}this.hu={uLag:{value:Ae(0,0,0)},uG:{value:Ae(0,0,0)},uSun:{value:Ae(.3,.9,.5).normalize()}};let g=new Kt(r?"#5f3420":o?"#1d1512":"#17110f"),y=new Kt(r?"#8a4f31":o?"#33241d":"#2b1f1d"),x=Re(new Be({color:"#ffffff",roughness:.46,sheen:.2}),{vdecl:"attribute vec3 aT;attribute vec4 aS;varying vec3 vTg;varying vec4 vS;uniform vec3 uLag;uniform vec3 uG;",vert:`{float fx=pow(aS.y,1.5);vec3 d=(uLag*(.65+.7*aS.z)+uG)*fx;transformed+=d;transformed.y+=dot(d,d)*1.6;
        vec3 c=vec3(0.,${on.y.toFixed(4)},-.012),r=vec3(.137,.160,.160);vec3 q=(transformed-c)/r;float l=length(q);if(l<1.&&aS.y>.0)transformed=c+q/l*r;
        vTg=normalize(normalMatrix*aT);vS=aS;}`,uni:{...this.hu,uA:{value:g},uB:{value:y}},decl:"varying vec3 vTg;varying vec4 vS;uniform vec3 uA,uB,uSun;",color:"{float st=ns(vec2(vS.w*9.+vS.z*90.,vS.x*2.5+vS.z*20.));float s2=ns(vec2(vS.w*26.+vS.z*40.,vS.x*4.));vec3 c=mix(uA*.55,uB,smoothstep(.0,.85,vS.x)*.75+st*.3);c*=.62+.5*s2+.28*st;c*=.75+.5*vS.z*.6+.1;diffuseColor.rgb=c;}",emis:"{vec3 L=normalize((viewMatrix*vec4(uSun,0.)).xyz),Vv=normalize(vViewPosition),Hh=normalize(L+Vv);float sh=(ns(vec2(vS.w*18.+vS.z*50.,vS.x*3.))-.5)*.35;float d=dot(normalize(vTg+normalize(vNormal)*sh),Hh);float sp=pow(sqrt(max(0.,1.-d*d)),46.);float d2=dot(normalize(vTg+normalize(vNormal)*(sh+.22)),Hh);float s2=pow(sqrt(max(0.,1.-d2*d2)),16.);float nl=smoothstep(-.2,.6,dot(normalize(vNormal),L));totalEmissiveRadiance+=(vec3(1.,.93,.86)*sp*.17+uB*s2*.34)*nl;}"}),v=new ee(dw(t,i),x);v.position.set(0,Hu,0),v.frustumCulled=!1,f.add(v);let R=new ee(mw(t),x);R.position.set(0,Hu,0),R.frustumCulled=!1,f.add(R),this.lag=Ae(0,0,0),this.lv=Ae(0,0,0),this.pp=null,this.ex="smile",this.bt=1+Math.random()*3,this.pose(ln())}face(t){let e=this.who+t;if(!zm[e]){let n=document.createElement("canvas"),i=document.createElement("canvas");n.width=n.height=r1,i.width=i.height=256,s1(n,i,this.who,t,r1);let r=new Tr(n),o=new Tr(i);r.colorSpace=Cn,r.anisotropy=8,zm[e]=r,r.userData.r=o}return zm[e]}setFace(t){let e=this.face(t);if(this.fm.map!==e&&(this.fm.map=e,this.fm.roughnessMap=e.userData.r,this.lash)){let n=t=="blink"||t=="sour";this.lash.visible=!n,this.lash.position.y=t=="laugh"?-.0022:t=="panic"?.0018:t=="gaze"?8e-4:0}}_ik(t,e,n,i,r,o,a,l,c){let h=this.rest,u=h[e].clone().sub(h[t]),d=h[n].clone().sub(h[e]),f=u.length(),p=d.length(),_=o.clone().sub(i),m=_.length(),g=(f+p)*.995;m>g&&(_.multiplyScalar(g/m),m=g),m<.08&&(_.setLength(.08),m=.08);let y=_.clone().normalize(),x=a.clone().addScaledVector(y,-a.dot(y)).normalize(),v=Zg.clamp((f*f+m*m-p*p)/(2*f*m),-1,1),R=Math.sqrt(1-v*v),E=i.clone().addScaledVector(y,f*v).addScaledVector(x,f*R),T=x.clone().cross(y),A=i.clone().add(_),b=u.clone().normalize().cross(l);ku(Bu,u,b),ku(zu,E.clone().sub(i),T);let M=new Si().setFromRotationMatrix(zu.multiply(Bu.transpose()));ku(Bu,d,b),ku(zu,A.clone().sub(E),T);let C=new Si().setFromRotationMatrix(zu.multiply(Bu.transpose()));return this.b[t].quaternion.copy(Hm.copy(r).invert().multiply(M)),this.b[e].quaternion.copy(Hm.copy(M).invert().multiply(C)),this.b[n].quaternion.copy(c.abs?Hm.copy(C).invert().multiply(c.q):c.q),E}pose(t){let e=this.b,n=this.rest,i=_=>new Si().setFromEuler(_w.set(_[0],_[1],_[2],"YXZ"));e.hips.position.set(t.hp[0],.78+t.hp[1],t.hp[2]);let r=i(t.hr);e.hips.quaternion.copy(r);let o=i(t.sp),a=i(t.ch);e.spine.quaternion.copy(o),e.chest.quaternion.copy(a),e.neck.quaternion.copy(i(t.nk)),e.head.quaternion.copy(i(t.hd));let l=n.spine.clone().sub(n.hips).applyQuaternion(r).add(e.hips.position),c=r.clone().multiply(o),h=n.chest.clone().sub(n.spine).applyQuaternion(c).add(l),u=c.multiply(a),d=_=>n[_].clone().sub(n.chest).applyQuaternion(u).add(h),f=_=>n[_].clone().sub(n.hips).applyQuaternion(r).add(e.hips.position),p=_=>Ae(_[0],_[1],_[2]);this._ik("uaL","faL","haL",d("uaL"),u,p(t.lh),p(t.lp),Ae(0,0,1),{q:i(t.lw)}),this._ik("uaR","faR","haR",d("uaR"),u,p(t.rh),p(t.rp),Ae(0,0,1),{q:i(t.rw)}),this._ik("thL","shL","ftL",f("thL"),r,p(t.lf),p(t.lk),Ae(0,0,-1),{q:i(t.lr),abs:1}),this._ik("thR","shR","ftR",f("thR"),r,p(t.rf),p(t.rk),Ae(0,0,-1),{q:i(t.rr),abs:1}),this.p=t}expr(t){this.ex=t}update(t,e=!0){this.bt-=t;let n=this.bt<0;if(this.bt<-.13&&(this.bt=1.6+Math.random()*3.2),this.setFace(n&&this.ex!="sour"&&this.ex!="panic"?"blink":this.ex),!e)return;this.root.updateMatrixWorld(!0);let i=this.b.head,r=Ae(0,-.02,0).applyMatrix4(i.matrixWorld);if(i.getWorldQuaternion(Fu),Fu.invert(),t=Math.min(t,.05),!this.pp||t<=0){this.pp=r.clone(),this.vp=Ae(0,0,0);return}let o=r.clone().sub(this.pp).divideScalar(t);this.pp.copy(r);let a=o.clone().sub(this.vp).multiplyScalar(Math.min(1,t*18));this.vp.add(a);let l=3,c=t/l;for(let d=0;d<l;d++){let f=this.lag.clone().multiplyScalar(-90).addScaledVector(this.lv,-7.5).addScaledVector(this.vp,-5.2);this.lv.addScaledVector(f,c),this.lag.addScaledVector(this.lv,c)}let h=this.who=="y"?.05:.085;this.lag.length()>h&&this.lag.setLength(h),this.hu.uLag.value.copy(this.lag).applyQuaternion(Fu);let u=Ae(0,-1,0).applyQuaternion(Fu);this.hu.uG.value.set(u.x,0,u.z).multiplyScalar(this.who=="y"?.09:.2)}};function c1(s){let t=new he,e=Re(new Be({color:"#ffffff",roughness:.88,sheen:.4,sheenRoughness:.5,sheenColor:new Kt("#889")}),{color:`{vec3 q=vR;float n=n3(q*vec3(240.,90.,240.)),n2=n3(q*620.);vec3 w=vec3(.70,.69,.68),s=vec3(.17,.175,.20);
   float bl=smoothstep(.12,-.02,q.z)*.75+.30;float st=smoothstep(.45,.75,.5+.5*sin(q.y*62.+sin(abs(q.x)*30.)*1.4+q.z*18.));float k=bl*(.45+.55*st);
   if(q.y>.30)k=max(k,smoothstep(.315,.36,q.y)*(.35+.5*smoothstep(.3,.8,.5+.5*sin(abs(q.x)*150.+1.6))));
   float tr=length(vec2(q.x,q.z)-vec2(0.,-.02));if(q.y<.075&&tr>.135)k=.25+.75*smoothstep(-.2,.5,sin(atan(q.x,q.z)*15.));
   k=max(k,smoothstep(.028,.02,abs(q.y-.313))*smoothstep(.05,.075,abs(q.x))*.35);
   vec3 c=mix(w,s,clamp(k*.72,0.,1.));float ea=smoothstep(.022,.010,length(vec2(abs(q.x)-.058,(q.y-.383)*.8)))*step(.03,q.z);c=mix(c,vec3(.93,.70,.66),ea);diffuseColor.rgb=c*(.78+.18*n+.16*n2);}`});t.add(new ee(s.coco,e)),t.add(new ee(s.collar,Re(new Ze({color:"#1c2a55",roughness:.6}))));let n=new he;t.add(n),t.userData.eye=n;let i=document.createElement("canvas");i.width=i.height=128;let r=i.getContext("2d"),o=r.createRadialGradient(64,70,6,64,64,60);o.addColorStop(0,"#d6dd62"),o.addColorStop(.7,"#9aa834"),o.addColorStop(1,"#2a2c12"),r.fillStyle=o,r.beginPath(),r.arc(64,64,62,0,7),r.fill(),r.fillStyle="#08090a",r.beginPath(),r.ellipse(64,64,20,42,0,0,7),r.fill(),r.fillStyle="#fff",r.beginPath(),r.arc(48,40,10,0,7),r.fill();let a=new Tr(i);a.colorSpace=Cn;for(let f of[-1,1]){let p=new ee(new ns(.0185,28),new Be({map:a,transparent:!0,roughness:.1,clearcoat:1,emissive:"#fff",emissiveMap:a,emissiveIntensity:.25}));p.position.set(f*.0345,.3245,.1165),p.rotation.set(-.1,f*.42,0),n.add(p)}let l=new ee(new Un(.0075,14,10),new Ze({color:"#c9786a",roughness:.4}));l.scale.set(1.25,.8,.8),l.position.set(0,.3035,.1262),t.add(l);let c=new ya({color:"#6b5550"}),h=f=>t.add(new Al(new Te().setFromPoints(f.map(p=>Ae(...p))),c));for(let f of[-1,1])h([[0,.298,.1285],[0,.291,.129],[f*.008,.285,.1285],[f*.017,.287,.1255]]);let u=new ya({color:"#ffffff",transparent:!0,opacity:.7});for(let f of[-1,1])for(let p=0;p<3;p++)t.add(new Al(new Te().setFromPoints([Ae(f*.03,.292-p*.005,.118),Ae(f*.075,.294-p*.009,.112),Ae(f*.115,.288-p*.014,.09)]),u));let d=new ee(new hn(.018,.018,.003),new Ze({color:"#e9b72c",roughness:.4,metalness:.3}));return d.rotation.z=.78,d.position.set(0,.212,.1),t.add(d),t}var Jt=(s=0,t=0,e=0)=>new q(s,t,e),Ke=s=>new Kt(s),ne=(s,t,e)=>s+(t-s)*e,oi=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),se=(s,t,e)=>(e=oi((e-s)/(t-s)),e*e*(3-2*e)),Gu=9,Wn=s=>Gu=s,bt=(s=0,t=1)=>(Gu=Gu*16807%2147483647,s+(t-s)*(Gu/2147483647)),xw="varying vec2 vUv;varying vec3 vP;varying vec3 vN;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",Bn=(s,t={},e={},n=xw)=>new Qe({uniforms:{uT:sn.t,uDisco:sn.disco,uSpin:sn.spin,uBall:sn.ball,...t},vertexShader:n,fragmentShader:"varying vec2 vUv;varying vec3 vP;varying vec3 vN;uniform float uT;"+Vm+Gm+s,...e});function qi(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new Tr(n);return i.colorSpace=Cn,i.anisotropy=4,i.userData.redraw=()=>{n.getContext("2d").clearRect(0,0,s,t),e(n.getContext("2d"),s,t),i.needsUpdate=!0},Xm.push(i),i}var Xm=[],Nt=(s,t,e=0,n=0,i=0)=>{let r=new ee(s,t);return r.position.set(e,n,i),r},tn=(s,t,e,n,i,r,o)=>Nt(new hn(s,t,e),n,i,r,o),ie=(s,t={})=>Re(new Ze({color:s,roughness:.6,...t}));function ja(s,{font:t="700 120px 'Tilt Neon'",col:e="#ff4fa0",core:n="#fff",w:i=1024,h:r=256,sp:o=0}={}){return qi(i,r,a=>{a.font=t,a.textAlign="center",a.textBaseline="middle";try{a.letterSpacing=o+"px"}catch{}for(let[l,c]of[[46,.9],[20,1],[8,1]])a.shadowColor=e,a.shadowBlur=l,a.globalAlpha=c,a.fillStyle=e,a.fillText(s,i/2,r/2);a.shadowBlur=5,a.fillStyle=n,a.globalAlpha=.92,a.fillText(s,i/2,r/2)})}var ws={transparent:!0,blending:ha,depthWrite:!1},tl=(s="#0d1430",t=.36)=>Re(new Ze({color:s,roughness:.35,metalness:.55}),{vdecl:"varying vec3 vS;flat varying float vId;",vert:`
#ifdef USE_INSTANCING
vS=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vId=fract(instanceMatrix[3].x*3.17+instanceMatrix[3].z*1.73);
#else
vS=vec3(1.);vId=.3;
#endif
`,decl:"varying vec3 vS;flat varying float vId;",emis:`{vec3 p=vR*vS;vec3 an=abs(normalize(cross(dFdx(vR*vS),dFdy(vR*vS))));if(an.y<.6){vec2 q=(an.x>an.z?p.zy:p.xy)*vec2(1.15,.95);vec2 id=floor(q),f=fract(q);float on=step(1.-${t.toFixed(2)}-vId*.12,h21(id+vId*77.));float w=smoothstep(.08,.16,f.x)*smoothstep(.92,.84,f.x)*smoothstep(.16,.24,f.y)*smoothstep(.86,.78,f.y);
   float k=h21(id*1.7+vId*31.);vec3 c=k<.62?vec3(1.,.72,.38):k<.86?vec3(.62,.85,1.):vec3(1.,.42,.72);totalEmissiveRadiance+=c*w*on*(.45+.9*h21(id+5.))*(1.-.55*smoothstep(60.,220.,length(cameraPosition-vW)));}}`}),h1=s=>Bn(`uniform float uN;void main(){vec3 d=normalize(vP-cameraPosition);float y=d.y;
 vec3 a=mix(vec3(1.,.36,.07),vec3(.93,.10,.27),smoothstep(-.02,.15,y));a=mix(a,vec3(.42,.07,.44),smoothstep(.10,.34,y));a=mix(a,vec3(.075,.05,.32),smoothstep(.28,.75,y));
 vec2 q=vec2(atan(d.x,-d.z)*2.2,y*8.);q=mat2(.95,.3,-.3,.95)*q;float c=fbm(q*vec2(1.1,2.2)+uT*.012);float c2=fbm(q*vec2(2.4,6.)+9.);float k=smoothstep(.46,.78,c*.75+c2*.3)*smoothstep(-.02,.1,y);a=mix(a,mix(vec3(1.,.27,.27),vec3(.85,.17,.50),smoothstep(.05,.4,y)),k*.75);
 a+=vec3(1.,.55,.2)*.5*exp(-40.*abs(y-.005))*smoothstep(1.4,.0,abs(atan(d.x,-d.z)+.35));
 vec3 n=mix(vec3(.16,.09,.26),vec3(.018,.020,.075),smoothstep(-.05,.45,y));n+=vec3(.30,.10,.26)*exp(-7.*max(y,0.))*.6;
 vec2 g=vec2(atan(d.x,-d.z)*130.,y*150.);float st=step(.990,h21(floor(g)))*smoothstep(.4,.05,length(fract(g)-.5));n+=st*smoothstep(.1,.3,y)*.8;
 gl_FragColor=vec4(mix(a,n,uN),1.);}`,s,{side:En,depthWrite:!1}),u1=()=>qi(256,256,(s,t)=>{Wn(41);for(let e=0;e<90;e++){let n=bt(0,6.28),i=Math.pow(bt(),.7)*78,r=128+Math.cos(n)*i*1.1,o=134+Math.sin(n)*i*.62,a=bt(16,46)*(1-i/130),l=s.createRadialGradient(r,o-a*.2,0,r,o,a);l.addColorStop(0,"rgba(255,255,255,.20)"),l.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=l,s.fillRect(r-a,o-a,2*a,2*a)}});function Wr(){return qi(128,128,s=>{let t=s.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=t,s.fillRect(0,0,128,128)})}var Xr=(s,t,e)=>{let n=Math.tan(s.fov*Math.PI/360);return Math.max(e/2/n,t/2/(n*s.aspect))};function Do(){let s=new he,t=Re(new Be({color:"#0f3b22",roughness:.08,clearcoat:1,metalness:.2})),e=[[0,0],[.034,0],[.036,.01],[.036,.15],[.03,.185],[.0135,.225],[.0125,.285]].map(r=>new St(...r));s.add(new ee(new Ei(e,28),t));let n=ie("#f2c25a",{metalness:1,roughness:.22});s.add(new ee(new Ei([[.0165,.215],[.0155,.29],[.013,.302],[0,.306]].map(r=>new St(...r)),24),n));let i=new ee(new Fe(.0368,.0368,.062,28,1,!0),ie("#fbe7c0",{emissive:"#a87428",emissiveIntensity:.35}));return i.position.y=.085,s.add(i),s}function yw(){let s=new he,t=ie("#f6f3f5",{roughness:.28,metalness:.15}),e=ie("#e2487f",{roughness:.3}),n=ie("#20242f",{roughness:.2,metalness:.5}),i=[[0,-3.1],[.1,-3],[.26,-2.4],[.36,-1.6],[.38,0],[.38,1.7],[.35,2.2],[.24,2.62],[.1,2.86],[0,2.92]].map(p=>new St(p[0],p[1])),r=Nt(new Ei(i,36),t);r.rotation.x=-Math.PI/2,s.add(r);let o=(p,_,m,g,y,x)=>{let v=new is;v.moveTo(0,0),v.lineTo(_,-y),v.lineTo(_,-y-g),v.lineTo(0,-m);let R=new Ds(v,{depth:x,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2});R.rotateX(Math.PI/2);let E=Nt(R,t);return E.scale.x=p,E};for(let p of[-1,1]){let _=o(p,3.1,1.15,.34,1.25,.05);_.material=_.material.clone(),_.material.side=Pe,_.position.set(0,-.12,-.55),_.scale.z=-1,_.rotation.z=p*.07,s.add(_);let m=o(p,1.15,.55,.22,.45,.03);m.material=_.material,m.scale.z=-1,m.position.set(0,.08,2.1),s.add(m);let g=Nt(new Fe(.15,.12,.62,24),t,p*1.12,-.33,-.45);g.rotation.x=Math.PI/2,s.add(g);let y=Nt(new Ms(.14,.022,10,28),n,p*1.12,-.33,-.77);s.add(y);let x=Nt(new Un(.035,10,8),new Oe({color:p<0?Ke("#ff3040").multiplyScalar(5):Ke("#40ff90").multiplyScalar(4)}),p*3.12,.1,.95);s.add(x)}let a=new is;a.moveTo(0,0),a.lineTo(.95,0),a.lineTo(1.15,1.15),a.lineTo(.75,1.15);let l=Nt(new Ds(a,{depth:.05,bevelEnabled:!1}),e,.025,.26,1.7);l.rotation.y=-Math.PI/2,s.add(l);let c=new Oe({color:Ke("#ffd9a0").multiplyScalar(2.2)}),h=new hn(.012,.075,.05),u=new Dn(h,c,52),d=new Ue;for(let p=0;p<52;p++)d.position.set((p%2?1:-1)*.375,.07,-1.75+Math.floor(p/2)*.145),d.updateMatrix(),u.setMatrixAt(p,d.matrix);s.add(u);let f=Nt(new Fe(.386,.386,4,36,1,!0,Math.PI*.42,Math.PI*.16),e,0,0,.1);return s.add(f),s}function f1(){let s=new ui,t=new rn(52,1,.1,900),e={value:0};s.add(t);let n=Nt(new Un(600,48,32),h1({uN:e}));n.renderOrder=-5,s.add(n);let i=new Ea("#ffb48a",2.6);i.position.set(-3,1.6,-4),s.add(i);let r=new Ss("#c88cff","#4a2a55",1.5);s.add(r),s.fog=new Sr("#a34a80",.0042);let o=new he;s.add(o);let a=Nt(new ve(700,900,1,1).rotateX(-Math.PI/2),Bn(`void main(){vec2 p=vP.xz;float sh0=sin(p.y*.022)*5.+sin(p.y*.06+1.)*1.6;float x=p.x-sh0;vec3 V0=normalize(cameraPosition-vP);float D=length(cameraPosition-vP);
   float e=.35;vec2 q=p*.33;float t=uT*.5;vec3 n=normalize(vec3(fbm(q+vec2(e,0.)+t*.3)-fbm(q-vec2(e,0.)+t*.3),1.1/(1.+D*.0),fbm(q+vec2(0.,e)-t*.2)-fbm(q-vec2(0.,e)-t*.2)));
   float fr=pow(1.-max(dot(n,V0),0.),3.);vec3 deep=vec3(.010,.17,.20),em=vec3(.03,.62,.55);vec3 c=mix(em,deep,smoothstep(0.,46.,x+fbm(p*.05)*14.));vec3 r=reflect(-V0,n);vec3 sk=mix(vec3(.95,.24,.22),vec3(.40,.08,.42),smoothstep(0.,.4,r.y));c=mix(c,sk,clamp(fr*.95+.12,0.,1.));
   float sp=pow(max(dot(r,normalize(vec3(-.35,.10,-.9))),0.),60.);c+=vec3(1.,.62,.34)*sp*1.4;
   for(int i=0;i<5;i++){float fi=float(i);float w=x-(fi*6.2+2.)-mod(uT*.55,6.2)*-1.+fbm(vec2(p.y*.16+fi*7.,uT*.1+fi))*4.2-6.2;float f=smoothstep(2.6,0.,abs(w))*smoothstep(-.6,.6,w+2.);float tx=fbm(p*vec2(1.6,.8)+fi*3.+uT*.1);c=mix(c,vec3(1.,.70,.84),f*smoothstep(.36,.72,tx+f*.25)*(1.-fi*.13));}
   float we=smoothstep(1.4,-.6,x+sin(uT*.6+p.y*.1)*.8+fbm(p*.4)*1.6);vec3 sand=mix(vec3(.62,.30,.26),vec3(.80,.48,.34),fbm(p*.9));sand*=.78+.2*fbm(p*3.);float wet=smoothstep(-7.,0.,x);sand=mix(sand,vec3(.42,.14,.30),wet*.7);c=mix(c,sand,we);c+=we*smoothstep(.9,.0,abs(x+.2+sin(uT*.6+p.y*.1)*.8+fbm(p*.4)*1.6-.6))*.5;
   vec2 g=p*.55;float pr=step(.965,h21(floor(g)))*smoothstep(.22,.1,length(fract(g)-.5));c=mix(c,vec3(.18,.1,.16),pr*we*step(x,-2.));
   float lp=smoothstep(1.8,0.,length(vec2(x+17.5,mod(p.y,9.)-4.5)));c+=vec3(1.,.72,.36)*lp*1.2;float city=smoothstep(-18.,-20.,x);c=mix(c,vec3(.07,.05,.11)+vec3(1.,.55,.25)*.35*step(.8,h21(floor(p*.8)))*fbm(p*.3),city);
   gl_FragColor=vec4(mix(c,vec3(.93,.16,.24),smoothstep(60.,330.,D)*.92),1.);}`));o.add(a),Wn(23);let l=340,c=new Dn(new hn(1,1,1),tl("#1c1b3c",.5),l),h=new Ue,u=C=>Math.sin(C*.022)*5+Math.sin(C*.06+1)*1.6;for(let C=0;C<l;C++){let O=30-Math.pow(bt(),.8)*330,F=bt()<.38,H=u(O)-(F?bt(22,34):bt(30,130)),J=F?bt(12,34)*(bt()<.2?1.5:1):bt(3,15),W=bt(3,6);h.position.set(H,J/2,O),h.scale.set(W,J,bt(3,6)),h.updateMatrix(),c.setMatrixAt(C,h.matrix)}o.add(c);let d=new he,f=new Dn(new hn(1,1,1),tl("#2b5a78",.62),2);h.scale.set(5.2,46,5.2),h.position.set(0,23,0),h.updateMatrix(),f.setMatrixAt(0,h.matrix),h.scale.set(3.6,8,3.6),h.position.set(-.6,49,0),h.updateMatrix(),f.setMatrixAt(1,h.matrix),d.add(f),d.add(Nt(new Fe(.05,.22,18,8),new Oe({color:Ke("#a8fff2").multiplyScalar(2)}),-.6,61,0)),d.position.set(u(-52)-25,0,-52),o.add(d);let p=new Dn(new wr(1.1,2.2,6),ie("#17302b"),120);for(let C=0;C<120;C++){let O=24-bt()*240;h.position.set(u(O)-bt(18.6,21.5),1.2,O),h.scale.setScalar(bt(.6,1.2)),h.rotation.y=bt(0,3),h.updateMatrix(),p.setMatrixAt(C,h.matrix)}o.add(p);let _=u1(),m=new he;s.add(m);let g=[];Wn(77);for(let C=0;C<84;C++){let O=new Oi({map:_,transparent:!0,depthWrite:!1,fog:!1,color:Ke(["#ff6fa6","#a86bf0","#ff8a7a","#cf5fe0","#ffc2dc"][C%5])}),F=new ji(O);g.push(F),F.userData={a:bt(0,6.28),r:bt(11,42),z:-bt(0,170),s:bt(18,44),o:bt(.55,1)},O.rotation=bt(-.3,.3),m.add(F)}let y=yw();s.add(y);let x=new he;t.add(x);{let C=[[-2.6,-1.75,-3.3],[-.55,-1.95,-2.3],[.42,-.72,-7.4],[.66,-.76,-6.9],[.6,-.22,-7.7],[.74,-.24,-7.45]],O=(Q,K)=>[Q[0],Q[1]-K,Q[2]],F=C.map((Q,K)=>O(Q,K<2?.16:.03)),H=[[0,1,3],[0,3,2],[2,3,5],[2,5,4]],J=[];for(let Q of H){for(let K of Q)J.push(...C[K]);for(let K of[Q[0],Q[2],Q[1]])J.push(...F[K])}for(let[Q,K]of[[1,3],[0,2],[3,5]])J.push(...C[Q],...F[Q],...C[K],...C[K],...F[Q],...F[K]);let W=new Te;W.setAttribute("position",new oe(J,3)),W.computeVertexNormals(),x.add(new ee(W,ie("#e9e2ee",{side:Pe,roughness:.35,metalness:.2,emissive:"#7a3a66",emissiveIntensity:.35}))),x.add(Nt(new Un(.03,8,8),new Oe({color:Ke("#ff4050").multiplyScalar(6)}),.68,-.2,-7.5))}let v=new he;v.position.set(0,-400,0),s.add(v);let R=new Dn(new hn(1,1,1),tl("#141833",.55),110);Wn(311);let E=0;for(let C of[-1,1])for(let O=0;O<55;O++){let F=O>=26,H=24-(F?bt(0,150):O*6.2),J=F?bt(8,14):7,W=F?bt(18,44):bt(9,24);h.rotation.set(0,0,0),h.position.set(C*(F?bt(22,42):13.5),W/2,H),h.scale.set(J,W,F?9:5.9),h.updateMatrix(),R.setMatrixAt(E++,h.matrix)}v.add(R),v.add(Nt(new ve(900,900).rotateX(-Math.PI/2),Bn(`void main(){vec2 p=vP.xz;float ax=abs(p.x);vec3 c=ax<4.4?vec3(.045,.042,.07):vec3(.12,.10,.15)*(.7+.4*step(.06,fract(p.x*.8))*step(.06,fract(p.y*.8)));c+=vec3(.9,.62,.2)*smoothstep(.10,.05,abs(ax-.16))*.6;c+=.6*smoothstep(.08,.03,abs(ax-4.4));
   float w=fbm(p*vec2(.5,.16));vec3 g=mix(vec3(1.,.2,.5),vec3(.2,.6,1.),step(0.,sin(p.y*.33+sign(p.x)*2.)));c+=g*smoothstep(11.,2.,abs(ax-9.))*.22*w;for(int i=0;i<2;i++){float s=i==0?1.:-1.;float z=fract((p.y*s+uT*(11.+3.*s))/26.);c+=(s>0.?vec3(1.,.12,.10):vec3(1.,.9,.7))*smoothstep(.55,.0,abs(p.x-s*2.2)-.35)*smoothstep(.0,.05,z)*smoothstep(.34,.05,z)*1.1;}
   gl_FragColor=vec4(mix(vec3(.085,.035,.115),c,smoothstep(150.,30.,length(p))),1.);}`),0,0,-60)),[["\uC2E0\uCD0C","#ff3f7f"],["\uD3EC\uD1A0","#ff7ad1"],["\uB178\uB798\uBC29","#41d8ff"],["CAFE","#ffb13b"],["\uB5A1\uBCF6\uC774","#ff5a3a"],["\uCEEC\uCEF4","#ffd36b"],["BAR","#b46bff"],["\uB124\uCEF7\uC0AC\uC9C4","#ff62b0"],["\uACE0\uAE30","#ff6a3a"],["LP","#6bffd0"],["\uC601\uC5B4\uD68C\uD654","#7db1ff"],["24H","#6bff9a"]].forEach(([C,O],F)=>{for(let H of[0,1]){let J=(F+H)%2?1:-1,W=16-F*5.6-H*46,Q=C.length<4&&F%3!=0,K=ja(C,{w:512,h:256,font:"900 128px 'Tilt Neon','IBM Plex Sans KR',sans-serif",col:O}),xt=Nt(new ve(5,2.5),new Oe({map:K,transparent:!0,side:Pe,depthWrite:!1}),J*(Q?8.6:9.9),4+F*37%5*1.25,W),B=Nt(new ve(4.3,1.8),new Oe({color:"#0c0a18",side:Pe}),xt.position.x,xt.position.y,W-.03*(Q?1:0));Q?(xt.scale.setScalar(.72),B.scale.setScalar(.72)):(xt.rotation.y=-J*Math.PI/2,B.rotation.y=xt.rotation.y,B.position.x+=J*.05),v.add(B,xt)}});let A=Wr(),b=new Dn(new Un(.09,6,5),new Oe({color:Ke("#ffd28a").multiplyScalar(3)}),420);Wn(5);for(let C=0;C<420;C++){let O=C%2?1:-1,F=14-Math.floor(C/30)*8.4,H=bt(0,6.28),J=Math.sqrt(bt())*1.5;h.position.set(O*6.4+Math.cos(H)*J,3.1+bt(-1,1.2),F+Math.sin(H)*J),h.scale.setScalar(bt(.5,1)),h.updateMatrix(),b.setMatrixAt(C,h.matrix)}v.add(b);for(let C=0;C<7;C++)for(let O of[-1,1]){v.add(Nt(new Fe(.07,.12,3,6),ie("#2a1a18"),O*6.4,1.5,14-C*8.4));let F=new ji(new Oi({map:A,color:"#ff9f55",...ws,opacity:.35,fog:!1}));F.scale.setScalar(6),F.position.set(O*6.4,3.2,14-C*8.4),v.add(F)}let M={p:0};return{scene:s,cam:t,bloom:[.55,.6,.82],st:M,exposure:1.05,update(C,O,F,H){let J=M.p,W=t.aspect<1,Q=se(0,.36,J),K=se(.58,.7,J);if(e.value=K,o.visible=J<.55,v.visible=J>.6,i.intensity=ne(2.6,.7,K),i.color.set(K>.5?"#9fb0ff":"#ffb48a"),r.intensity=ne(1.5,.9,K),s.fog.color.set(K>.5?"#1d1235":"#a34a80"),s.fog.density=K>.5?.009:.0042,t.fov=W?64:50,t.updateProjectionMatrix(),n.position.copy(t.position),J<.6)t.position.set(ne(4,-6,Q)+F*2,ne(22,74,Q*Q)-H*1.5,ne(46,-40,Q)),t.lookAt(t.position.x+ne(-12,-4,Q)*(W?.6:1),ne(20,78,Q),t.position.z-60);else{let z=se(.66,1,J);t.position.set(F*1.2,-400+ne(70,4.6,z)-H*.4,ne(74,17+Math.sin(O*.2)*.6,z)),t.lookAt(F*2,-400+ne(28,5.4,z),-34)}let xt=se(.02,.34,J);y.visible=J<.44,y.scale.setScalar(1.7),y.position.set(t.position.x+ne(15,-1,xt)*(W?.6:1),t.position.y+ne(-10,W?7:4.5,Math.sqrt(xt)),t.position.z-ne(20,72,xt*xt)),y.rotation.set(ne(-.02,.3,se(0,.2,J)),ne(.62,.05,xt),ne(-.02,.22,se(.05,.2,J))*(1-xt));let B=se(.38,.46,J)*(1-se(.64,.7,J));x.visible=B>.01,x.position.set(0,ne(-3,0,B)+Math.sin(O*1.3)*.025,0);let At=se(.22,.4,J)*(1-se(.7,.8,J))+0;m.visible=At>.01,m.position.copy(t.position),m.quaternion.copy(t.quaternion);for(let z of g){let et=z.userData,I=(et.z+O*17)%170-168;z.position.set(Math.cos(et.a)*et.r*1.1,Math.sin(et.a)*et.r*.62-5,I),z.scale.set(et.s,et.s*.72,1),z.material.opacity=At*et.o*se(-168,-120,I)*se(-3,-16,I)*.92}}}}var Mw=Re(new Ze({color:"#ffffff",roughness:.88}),{color:"{vec3 an=abs(vNW);vec2 q=(an.x>.5?vW.zy:vW.xy)*vec2(4.3,12.5);float r=floor(q.y);q.x+=mod(r,2.)*.5+h11(r)*.12;vec2 id=floor(q),f=fract(q);float e=ns(q*7.)*.05;float m=smoothstep(.02+e,.06+e,f.x)*smoothstep(.98-e,.94-e,f.x)*smoothstep(.07+e,.15+e,f.y)*smoothstep(.95-e,.87-e,f.y);float k=h21(id);vec3 b=mix(vec3(.60,.22,.12),vec3(.80,.42,.24),k);b=mix(b,vec3(.72,.60,.46),step(.78,h21(id+4.)));b*=.72+.5*fbm(q*3.5);diffuseColor.rgb=mix(vec3(.34,.29,.26),b,m)*(.85+.3*m*h21(id+2.));}"}),d1=(s,t)=>Re(new Be({color:"#fff",roughness:.42,clearcoat:.25}),{decl:"",color:`{float g=fbm(vec2(vW.x*2.2+floor(vW.z*7.)*3.1,vW.z*34.));float g2=ns(vec2(vW.x*9.,vW.z*160.));diffuseColor.rgb=mix(vec3(${s}),vec3(${t}),g*.9+g2*.25);}`});function p1(s,t,e){let n=new ui;n.background=Ke("#170c0a");let i=new rn(34,1,.1,60);n.add(new Ss("#ffcf9e","#3a1c14",.42));let r=new uo("#ffcf98",15,12,.75,.7,1.6);r.position.set(1.7,3,3),r.target.position.set(0,.9,-.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-6e-4,r.shadow.normalBias=.02,r.shadow.radius=5,n.add(r,r.target);let o=new Nn("#ffb066",2.6,5,1.7);o.position.set(.52,2.2,-.1),n.add(o);let a=new Nn("#ff9a55",3,4,1.8);a.position.set(-1.8,1.05,-.9),n.add(a);let l=new Nn("#9db8ff",3,4,1.7);l.position.set(-.9,2,-.75),n.add(l);let c=-.26,h=1.12,u=1.62,d=2.42,f=-1.25,p=(z,et,I,k,G,V=0)=>{let _t=Nt(new ve(z,et),Mw,I,k,G);return _t.rotation.y=V,_t.receiveShadow=!0,n.add(_t),_t};p(6,u,0,u/2,f),p(6,1.2,0,d+.6,f),p(3+c,d-u,(-3+c)/2,(u+d)/2,f),p(3-h,d-u,(3+h)/2,(u+d)/2,f),p(8,3.6,-2.45,1.8,1.5,Math.PI/2);let _=ie("#2b2a2e",{roughness:.7});n.add(tn(6,.17,.12,_,0,2.58,f+.05),tn(.12,.17,8,_,-2.4,2.58,1.5),tn(.2,3.4,.2,_,-2.36,1.6,f+.08));let m=Nt(new ve(9,9).rotateX(-Math.PI/2),d1(".20,.10,.06",".42,.24,.14"));m.receiveShadow=!0,n.add(m),n.add(Nt(new ve(9,9).rotateX(Math.PI/2),ie("#b3a392",{roughness:.95}),0,3.05,0));let g=ie("#5a3118",{roughness:.45}),y=(c+h)/2,x=(u+d)/2;for(let[z,et,I,k]of[[h-c+.14,.08,y,u-.02],[h-c+.14,.08,y,d+.02],[.08,d-u+.1,c-.03,x],[.08,d-u+.1,h+.03,x]])n.add(tn(z,et,.26,g,I,k,f+.02));let v=tn(h-c+.2,.04,.4,g,y,u+0,f+.08);v.receiveShadow=!0,n.add(v),n.add(Nt(new ve(1.7,1.1),Bn("void main(){vec2 q=vUv;vec3 c=mix(vec3(.05,.05,.12),vec3(.10,.09,.24),q.y);for(int i=0;i<22;i++){float f=float(i);vec2 p=vec2(h11(f),.1+.75*h11(f+30.));float r=.02+.045*h11(f+7.);float d=length((q-p)*vec2(1.6,1.));float k=h11(f+11.);vec3 l=k<.4?vec3(1.,.65,.3):k<.65?vec3(1.,.25,.6):k<.85?vec3(.35,.7,1.):vec3(.4,1.,.6);c+=l*(smoothstep(r,r*.82,d)*.26+smoothstep(r*1.05,r*.95,d)*smoothstep(r*.8,r*.95,d)*.2)*(.7+.3*sin(uT*.8+f*2.));}gl_FragColor=vec4(c,1.);}"),y,x,f-.12));let R=Re(new Be({color:"#17161a",roughness:.38,clearcoat:.35,clearcoatRoughness:.4})),E=(z,et,I)=>{let k=new ve(z,et,I*10,14),G=k.attributes.position;for(let V=0;V<G.count;V++){let _t=(G.getX(V)/z+.5)*I,mt=G.getY(V)/et+.5;G.setZ(V,.075*Math.pow(Math.abs(Math.sin(_t*Math.PI)),.42)*Math.pow(Math.sin(Math.min(1,mt*1.02)*Math.PI),.22))}return k.computeVertexNormals(),k},T=Nt(E(4.9,.82,22),R,.1,.92,f+.09);T.receiveShadow=!0,n.add(T);let A=tn(4.9,.13,.62,R,.1,.435,f+.4);A.receiveShadow=!0,n.add(A,tn(4.9,.38,.56,ie("#221713"),.1,.19,f+.38));let b=Nt(E(4,.82,18),R,-2.36,.92,1);b.rotation.y=Math.PI/2,n.add(b),n.add(tn(.6,.5,4,R,-2.1,.25,1));let M=d1(".44,.22,.10",".72,.42,.22"),C=(z,et,I,k)=>{let G=tn(I,.045,k,M,z,.7,et);G.castShadow=G.receiveShadow=!0,n.add(G,Nt(new Fe(.045,.045,.68,14),ie("#151417"),z,.34,et))};C(0,-.2,1.32,.6),C(-1.55,1,1,.6);let O=(z,et,I)=>{let k=new he,G=ie("#7a3d1c",{roughness:.4});for(let V of[-.17,.17])k.add(tn(.035,.9,.035,G,V,.45,.18),tn(.035,.44,.035,G,V,.22,-.18));for(let V of[.62,.73,.85])k.add(tn(.34,.055,.02,G,0,V,.185));k.add(tn(.4,.05,.4,R,0,.46,0)),k.position.set(z,0,et),k.rotation.y=I,k.traverse(V=>V.castShadow=!0),n.add(k)};O(1.55,.35,.5),O(-1,.75,-2.7);let F=(z,et)=>{let I=new he,k=ie("#f4efe6",{roughness:.3});I.add(Nt(new Ei([[0,0],[.033,0],[.042,.012],[.044,.085],[.04,.085],[.038,.02],[0,.016]].map(V=>new St(...V)),28),k));let G=Nt(new Ms(.024,.006,8,20),k,.05,.045,0);I.add(G,Nt(new ns(.039,24).rotateX(-Math.PI/2),ie("#6b3a1f",{roughness:.2}),0,.074,0)),I.position.set(z,.723,et),I.traverse(V=>V.castShadow=!0),n.add(I)};F(-.2,-.12),F(.42,-.16);{let z=new he;z.add(Nt(new Fe(.038,.038,.09,20,1,!0),ie("#1b1a1d",{side:Pe}),0,.045,0)),["#ff5a7a","#ffb13b","#6bb7ff","#fff"].forEach((et,I)=>{let k=Nt(new Fe(.004,.004,.14,8),ie(et),(I-1.5)*.012,.09,(I%2-.5)*.02);k.rotation.z=(I-1.5)*-.12,z.add(k)}),z.position.set(.1,.723,0),n.add(z)}let H=qi(384,512,(z,et,I)=>{Wn(8),z.fillStyle="#cfe0c4",z.fillRect(0,0,et,I);for(let k=0;k<900;k++){z.strokeStyle=`rgba(${bt(190,225)|0},${bt(215,238)|0},${bt(180,215)|0},.5)`,z.lineWidth=bt(2,6);let G=bt(0,et),V=bt(0,I);z.beginPath(),z.moveTo(G,V),z.lineTo(G+bt(-16,16),V+bt(-7,7)),z.stroke()}z.fillStyle="#d99a1f",z.fillRect(0,I*.78,et,I),z.fillStyle="#e8b63a",z.beginPath(),z.ellipse(et*.5,I*.8,78,80,0,0,7),z.fill();for(let[k,G,V]of[[.3,.22,56],[.62,.18,60],[.46,.38,66],[.76,.4,54],[.22,.46,54],[.6,.58,56],[.36,.62,50]]){for(let _t=0;_t<44;_t++){let mt=_t/44*6.28+bt(-.1,.1);z.strokeStyle=["#f0a51c","#e88912","#f7c63b","#c96d10"][_t%4],z.lineWidth=bt(6,11),z.lineCap="round",z.beginPath(),z.moveTo(k*et,G*I),z.lineTo(k*et+Math.cos(mt)*V*bt(.8,1.1),G*I+Math.sin(mt)*V*bt(.8,1.1)),z.stroke()}for(let _t=0;_t<60;_t++){z.fillStyle=["#5b2f12","#7a4317","#3d200e","#8d6a1c"][_t%4];let mt=bt(0,6.3),wt=bt(0,V*.42);z.beginPath(),z.arc(k*et+Math.cos(mt)*wt,G*I+Math.sin(mt)*wt,bt(2,5),0,7),z.fill()}}}),J=qi(320,640,(z,et,I)=>{Wn(3),z.fillStyle="#123a6b",z.fillRect(0,0,et,I);let k=[[.6,.22,90],[.25,.42,60]];for(let G=0;G<3600;G++){let V=bt(0,et),_t=bt(0,I*.76),mt=Math.sin(_t*.012)*.5,wt=["#1c5fa0","#2f86c4","#0d2f66","#7cc0dd"][G%4];for(let[Lt,ut,N]of k){let D=V-Lt*et,vt=_t-ut*I;Math.hypot(D,vt)<N&&(mt=Math.atan2(vt,D)+1.57,wt=["#7cc0dd","#dfe9c0","#2f86c4","#f2dd7a"][G%4])}z.strokeStyle=wt,z.globalAlpha=.8,z.lineWidth=bt(2,5),z.beginPath(),z.moveTo(V,_t),z.lineTo(V+Math.cos(mt)*13,_t+Math.sin(mt)*13),z.stroke()}z.globalAlpha=1;for(let[G,V,_t]of[[.82,.07,26],[.2,.12,13],[.45,.07,11],[.12,.27,12],[.8,.34,13],[.55,.5,10]]){let mt=z.createRadialGradient(G*et,V*I,1,G*et,V*I,_t*2);mt.addColorStop(0,"#fff6b8"),mt.addColorStop(.4,"#f4cf4e"),mt.addColorStop(1,"rgba(244,207,78,0)"),z.fillStyle=mt,z.fillRect(G*et-60,V*I-60,120,120)}z.fillStyle="#0c1c33",z.beginPath(),z.moveTo(0,I*.74),z.quadraticCurveTo(et*.4,I*.64,et,I*.76),z.lineTo(et,I),z.lineTo(0,I),z.fill();for(let G=0;G<46;G++)z.fillStyle=bt()<.5?"#f4b94e":"#e08a3a",z.fillRect(bt(0,et),bt(I*.79,I*.95),5,7)}),W=(z,et,I,k,G,V,_t)=>{let mt=new he;mt.add(tn(et+.05,I+.05,.03,ie("#101013"),0,0,0),Nt(new ve(et,I),Re(new Ze({map:z,roughness:.7,emissive:"#fff",emissiveMap:z,emissiveIntensity:.16})),0,0,.018)),mt.position.set(k,G,V),mt.rotation.y=_t,n.add(mt)};W(H,.72,.96,1.75,2,f+.04,0),W(J,.46,.92,-.82,2.02,f+.04,0),W(J,.5,1,-2.4,1.95,.2,Math.PI/2),W(H,.6,.8,-2.4,1.95,-.6,Math.PI/2);{Wn(12);let z=new is;z.moveTo(0,-.5),z.bezierCurveTo(.5,-.4,.62,.1,.2,.2),z.quadraticCurveTo(.12,.45,0,.6),z.quadraticCurveTo(-.12,.45,-.2,.2),z.bezierCurveTo(-.62,.1,-.5,-.4,0,-.5);let et=new Ih(z,5),I=new Dn(et,ie("#ffffff",{side:Pe,roughness:.55}),560),k=new Ue;for(let G=0;G<560;G++){let V=G>380,_t=bt(),mt=ne(-2.4,2.8,_t),wt=2.7+bt(-.1,.14)-Math.pow(bt(),4)*.55*(Math.sin(_t*19)>.2?1:.25),Lt=f+.09+bt(0,.1);V&&(Lt=ne(-1.1,2.4,_t),mt=-2.34+bt(0,.12)),k.position.set(mt,wt,Lt),k.rotation.set(bt(-.7,.5),bt(-.8,.8)+(V?1.57:0),bt(-2.2,2.2)),k.scale.setScalar(bt(.045,.09)),k.updateMatrix(),I.setMatrixAt(G,k.matrix),I.setColorAt(G,Ke(["#2f6b33","#4a8f3e","#1f4f2b","#76ad4e"][G%4]))}n.add(I)}let Q=new he;{let z=ie("#e8bd68",{metalness:1,roughness:.22}),et=new Be({color:"#fff6e6",roughness:.02,metalness:.1,transparent:!0,opacity:.62,clearcoat:1,emissive:"#ffd9a0",emissiveIntensity:.25}),I=new Oe({color:Ke("#ffd9a0").multiplyScalar(5)}),k=8,G=[],V=new Ue;Q.add(Nt(new Ei([[0,-.22],[.03,-.2],[.05,-.14],[.02,-.08],[.035,0],[.015,.08],[.03,.16],[.008,.2],[.008,.9]].map(wt=>new St(...wt)),20),z));for(let wt=0;wt<k;wt++){let Lt=wt/k*6.283,ut=Math.cos(Lt),N=Math.sin(Lt),D=(lt,$)=>Jt(ut*lt,$,N*lt);Q.add(Nt(new Ar(new es([D(.02,-.05),D(.13,-.13),D(.27,-.09),D(.33,0)]),20,.0065,6),z),Nt(new Ar(new es([D(.02,.12),D(.1,.2),D(.2,.1),D(.31,0)]),16,.004,5),z)),Q.add(Nt(new Fe(.03,.012,.016,12),et,ut*.33,.006,N*.33),Nt(new Fe(.008,.008,.055,8),ie("#fff4dd"),ut*.33,.04,N*.33));let vt=Nt(new Un(.011,10,10),I,ut*.33,.086,N*.33);vt.scale.y=2,Q.add(vt);for(let lt=0;lt<5;lt++)G.push([ut*.33+bt(-.03,.03),-.035-lt*.026,N*.33+bt(-.03,.03),lt==4?.017:.008]);for(let lt=0;lt<7;lt++){let $=(lt+.5)/7,yt=Lt+.785*$;G.push([Math.cos(yt)*.32,-.02-.09*Math.sin($*3.14),Math.sin(yt)*.32,.009])}for(let lt=0;lt<4;lt++)G.push([ut*.1,-.18-lt*.028,N*.1,lt==3?.018:.009])}let _t=new Dn(new Ph(1),et,G.length);G.forEach((wt,Lt)=>{V.position.set(wt[0],wt[1],wt[2]),V.scale.set(wt[3],wt[3]*1.6,wt[3]),V.updateMatrix(),_t.setMatrixAt(Lt,V.matrix)}),Q.add(_t);let mt=new ji(new Oi({map:Wr(),color:"#ffb460",...ws,opacity:.38}));mt.scale.setScalar(1.5),Q.add(mt),Q.position.set(.52,2.28,-.3),Q.scale.setScalar(.86),n.add(Q)}let K=c1(e);K.position.set(.1,u+.02,f+.13),K.rotation.y=.12,K.scale.setScalar(.98),K.traverse(z=>z.castShadow=!0),n.add(K);let xt=K.userData.eye,B=(z,et)=>{let I=z=="y"?1:-1,k=ln(),G=Math.max(0,Math.sin(et*.55+.4)),V=Math.sin(et*9)*.01*G;k.hp=[0,-.245,0],k.hr=[-.1,0,0],k.sp=[.1+V,I*.1,I*-.045],k.ch=[.05+V,I*.12,I*-.05],k.nk=[.02,I*.14,I*-.07+Math.sin(et*1.1)*.02],k.hd=[-.03-V*3-G*.05,I*(.16+.1*Math.sin(et*.45)),I*-.1+Math.sin(et*.8)*.03];let _t=[I*.17,.845,.27],mt=[-I*.19,.845,.3];return z=="s"&&(mt[0]=.12+.02*Math.sin(et*2),mt[1]=1.18+.05*Math.sin(et*2.3),mt[2]=.24),z=="y"?(k.lh=[.15,.8,.33],k.rh=[-.17,.8,.33],k.lp=[.6,-.5,-.6],k.rp=[-.6,-.5,-.6],k.rw=[0,0,.2]):(k.rh=[-.14,.8,.32],k.lh=mt,k.lp=[.7,-.6,-.3],k.rp=[-.6,-.5,-.6],k.lw=[-.2,0,.3]),k.lf=[.09,.095,.4],k.rf=[-.09,.095,.38],k.lk=[.05,1,.4],k.rk=[-.05,1,.4],k},At={scene:n,cam:i,bloom:[.3,.5,.9],exposure:.92,coco:K,p:0,poke:0,enter(){sn.disco.value=0,n.add(s.root,t.root),s.root.position.set(-.235,0,f+.44),t.root.position.set(.235,0,f+.44),s.root.rotation.set(0,.06,0),t.root.rotation.set(0,-.06,0),s.root.scale.setScalar(1),t.root.scale.setScalar(1),s.pp=t.pp=null},update(z,et,I,k){let G=Math.sin(et*.55+.4)>0;s.expr(G?"laugh":"smile"),t.expr(Math.sin(et*.55+.1)>-.2?"laugh":"smile"),s.pose(B("y",et)),t.pose(B("s",et+.3)),s.update(z),t.update(z),Q.rotation.y=Math.sin(et*.3)*.05,o.intensity=2.6+Math.sin(et*7)*.1,xt.scale.y=et%4.3<.12?.1:1,At.poke=Math.max(0,At.poke-z*1.4),K.rotation.z=Math.sin(At.poke*22)*.05*At.poke,K.scale.y=.98*(1+.05*Math.sin(At.poke*18)*At.poke+Math.sin(et*2)*.006);let V=i.aspect<.9,_t=Xr(i,V?1.36:2.9,V?1.6:2.12)*ne(1.16,1,At.p);i.position.set((V?.05:.15)+I*.22+Math.sin(et*.2)*.03,1.45-k*.1,f+.4+_t),i.lookAt(V?.05:.15,V?1.42:1.6,f+.2)}};return At}var bw=104;function m1(s,t,e,n){let i=new ui;i.background=Ke("#06030c"),i.fog=new Sr("#12041c",.05);let r=new rn(42,1,.1,60);i.add(new Ss("#7a55ff","#ff2f7a",.3));let o=new uo("#ffe2ea",70,14,.55,.7,1.7);o.position.set(1.2,4.4,5.2),o.target.position.set(0,.9,0),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.bias=-6e-4,o.shadow.normalBias=.02,o.shadow.radius=4,i.add(o,o.target);let a=new Nn("#ff2f8c",26,9,1.7),l=new Nn("#2fb8ff",26,9,1.7),c=new Nn("#ffae3b",1.6,6,1.8);a.position.set(-2.4,2,-.9),l.position.set(2.4,2,-.9),c.position.set(0,.4,1.8),i.add(a,l,c);let h={value:e},u={value:0},d=Nt(new ve(14,14).rotateX(-Math.PI/2),Bn(`uniform sampler2D uA;uniform float uB;void main(){vec2 q=vP.xz/.82;q.y+=.5;vec2 id=floor(q),f=fract(q);float r=h21(id+11.);float bt=floor(uB);float on=h21(id+bt*1.7);float pul=1.-fract(uB);
    float idx=mod(id.x*7.+id.y*3.+400.,50.);bool ph=mod(id.x+id.y,2.)<.5;vec3 hu=r<.33?vec3(1.,.10,.48):r<.6?vec3(.10,.55,1.):r<.82?vec3(.55,.16,1.):vec3(1.,.55,.12);
    vec2 g=(f-.5);float ed=max(abs(g.x),abs(g.y));float line=smoothstep(.035,.0,abs(ed-.455));vec3 c=vec3(0.);
    if(ph){vec2 u=clamp((f-.075)/.85,0.,1.);vec2 cell=vec2(mod(idx,8.),floor(idx/8.));vec3 t=texture2D(uA,vec2((cell.x+u.x)/8.,1.-(cell.y+u.y)/7.)).rgb;t=pow(t,vec3(1.5))*1.0;c=t*step(ed,.43)*(.55+.5*step(.55,on)*pul);c+=hu*line*1.5;}
    else{float glow=smoothstep(.62,.05,length(g));c=hu*(.05+.85*step(.6,on)*pul*pul)*glow*step(ed,.44);vec2 dg=fract(f*9.)-.5;c*=.55+.75*smoothstep(.42,.2,length(dg));c+=hu*line*.8;}
    vec3 v=normalize(cameraPosition-vP);float fr=pow(1.-max(v.y,0.),4.);c+=vec3(.5,.12,.5)*fr*.25;c+=disco(vP,vec3(0.,1.,0.))*.8;float sd=0.;c*=smoothstep(8.5,2.,length(vP.xz));gl_FragColor=vec4(c,1.);}`,{uA:h,uB:u}));i.add(d);let f=Nt(new ve(14,14).rotateX(-Math.PI/2),new Ma({opacity:.55}),0,.004,0);f.receiveShadow=!0,i.add(f);let p=Bn("uniform float uB;void main(){vec2 q=vP.xy*vec2(1.,1.);if(abs(vN.x)>.5)q=vP.zy;vec2 g=fract(q*vec2(1.6,.8))-.5;vec3 c=vec3(.030,.016,.05)*(1.+.5*fbm(q*3.));c+=vec3(.16,.04,.2)*smoothstep(.49,.5,max(abs(g.x),abs(g.y)));c+=disco(vP,vN)*.42;c+=vec3(.5,.05,.35)*exp(-vP.y*2.4)*.28;gl_FragColor=vec4(c,1.);}",{uB:u},{side:Pe}),_=Nt(new ve(14,6),p,0,3,-3.6);i.add(_);for(let it of[-1,1]){let st=Nt(new ve(9,6),p,it*4.6,3,0);st.rotation.y=-it*Math.PI/2,i.add(st)}let m=[],g=(it,st,w,S,Z,ot,ft)=>{let ct={a:{value:null},b:{value:null},m:{value:0},ra:{value:1},rb:{value:1},as:{value:it/st}},Ct=Nt(new ve(it,st),Bn(`uniform sampler2D a,b;uniform float m,ra,rb,as;
     vec3 smp(sampler2D s,float r,vec2 u){vec2 q=u-.5;if(r>as)q.x*=1.,q.y*=r/as;else q.x*=as/r;vec2 v=q+.5;vec2 c=(u-.5)*(r>as?vec2(as/r,1.):vec2(1.,r/as))*.92+.5;vec3 bg=texture2D(s,c).rgb*.09;return (v.x<0.||v.x>1.||v.y<0.||v.y>1.)?bg:texture2D(s,v).rgb;}
     void main(){vec2 u=vUv;float f=smoothstep(m-.12,m+.12,u.x*.86+.07+(1.-m)*.0);vec3 A=smp(a,ra,u),B=smp(b,rb,u);vec3 c=mix(B,A,m<=0.?1.:m>=1.?0.:f);c*=.62;c+=vec3(1.,.5,.8)*smoothstep(.1,0.,abs(u.x-m))*step(.01,m)*step(m,.99)*.7;float e=smoothstep(0.,.02,min(min(u.x,1.-u.x)*as,min(u.y,1.-u.y)));c*=e*(.94+.06*sin(u.y*420.));c+=disco(vP,vN)*.22;c+=vec3(1.,.2,.6)*(1.-smoothstep(0.,.012,min(min(u.x,1.-u.x)*as,min(u.y,1.-u.y))))*1.4;gl_FragColor=vec4(c,1.);}`,ct,{}),w,S,Z);Ct.rotation.y=ot,i.add(Ct),m.push({m:Ct,u:ct,w:it,h:st,x:w,t:ft,i:0,n:null})};g(2.7,2,0,2.35,-3.5,0,0),g(1.7,2.1,-2.75,2.3,-3.1,.42,1.3),g(1.7,2.1,2.75,2.3,-3.1,-.42,2.6);let y=0,x=it=>{let st=y++%50;n(st,w=>{it.n=st,it.u.b.value=w,it.u.rb.value=w.image.width/w.image.height,it.tw=0})};m.forEach(x);let v=new he;{let st=new hn(1,1,.012),w=[];for(let ot=0;ot<14;ot++){let ft=(ot+.5)/14*Math.PI,ct=Math.max(4,Math.round(28*Math.sin(ft)));for(let Ct=0;Ct<ct;Ct++)w.push([ft,Ct/ct*6.283,.4*Math.PI/14*.93,2*Math.PI*.4*Math.sin(ft)/ct*.93])}let S=new Dn(st,new Ze({color:"#ffffff",metalness:1,roughness:.06,envMapIntensity:2.6}),w.length),Z=new Ue;w.forEach(([ot,ft,ct,Ct],Rt)=>{let It=Jt(Math.sin(ot)*Math.sin(ft),Math.cos(ot),Math.sin(ot)*Math.cos(ft));Z.position.copy(It).multiplyScalar(.4),Z.lookAt(It.clone().multiplyScalar(2)),Z.scale.set(Ct,ct,1),Z.updateMatrix(),S.setMatrixAt(Rt,Z.matrix),S.setColorAt(Rt,Ke(["#fff","#ffd7ee","#cfe9ff","#e6e0ff"][Rt%4]))}),v.add(S,Nt(new Un(.385,24,18),new Oe({color:"#08060c"}))),v.position.set(0,3.2,-1.5),v.scale.setScalar(.84),i.add(v),i.add(Nt(new Fe(.008,.008,2,6),ie("#777"),0,4.4,-1.5))}let R=[],E=new wr(1,1,28,1,!0).translate(0,-.5,0);["#ff2f8c","#2fb8ff","#8b4bff","#ffae3b","#ff2f8c","#2fb8ff","#fff0f8","#8b4bff"].forEach((it,st)=>{let w=Nt(E,Bn("uniform vec3 c;void main(){vec3 v=normalize(cameraPosition-vP);float e=pow(abs(dot(normalize(vN),v)),2.2);float a=e*pow(vUv.y,1.6)*(.65+.5*fbm(vP.xy*1.7+uT*.4));gl_FragColor=vec4(c*a*.13,1.);}",{c:{value:Ke(it)}},{...ws,side:Pe}),(st-3.5)*.95,4.6,-2.2+st%2*1.2);w.scale.set(.55,6.2,.55),i.add(w),R.push(w)});for(let it of[-1,1]){let st=Nt(E,R[2].material.clone(),it*0+it*2.9,3.1,3)}let A=new he,b=.56;{let it=Re(new Be({color:"#180a24",roughness:.12,clearcoat:1,metalness:.3})),st=(ot,ft,ct)=>{let Ct=new is,Rt=ot/2,It=ft/2;return Ct.moveTo(-Rt+ct,-It),Ct.lineTo(Rt-ct,-It),Ct.quadraticCurveTo(Rt,-It,Rt,-It+ct),Ct.lineTo(Rt,It-ct),Ct.quadraticCurveTo(Rt,It,Rt-ct,It),Ct.lineTo(-Rt+ct,It),Ct.quadraticCurveTo(-Rt,It,-Rt,It-ct),Ct.lineTo(-Rt,-It+ct),Ct.quadraticCurveTo(-Rt,-It,-Rt+ct,-It),Ct},w=Nt(new Ds(st(1.9,.95,.16),{depth:.06,bevelEnabled:!1}).rotateX(-Math.PI/2),it,0,b-.06,0);w.receiveShadow=!0,w.castShadow=!0,A.add(w);let S=(ot,ft,ct,Ct,Rt)=>{let It=st(ft,ct,.16).getPoints(20).map(Zt=>Jt(Zt.x,ot,Zt.y));A.add(Nt(new Ar(new es(It,!0),160,.012,6,!0),new Oe({color:Ke(Ct).multiplyScalar(Rt)})))};S(b-.03,1.93,.98,"#ff3fa0",3.2),S(.06,1.5,.7,"#35c9ff",2.6),A.add(Nt(new Ds(st(1.5,.7,.14),{depth:b-.06,bevelEnabled:!1}).rotateX(-Math.PI/2),Re(new Ze({color:"#22092e",roughness:.3,metalness:.4,emissive:"#5a1068",emissiveIntensity:.6}))));let Z=ja("VIP",{w:512,h:256,font:"400 170px 'Tilt Neon'",col:"#ffb23f",core:"#fff3d6"});A.add(Nt(new ve(.72,.36),new Oe({map:Z,transparent:!0,depthWrite:!1}),0,.27,.362))}A.position.set(0,0,-1),i.add(A);let M=Do();M.position.set(-.78,b,-.75),i.add(M);{let it=Nt(new Fe(.1,.08,.17,24,1,!0),ie("#dfe4ee",{metalness:1,roughness:.2,side:Pe}),.78,b+.085,-.78);i.add(it);let st=Do();st.position.set(.79,b+.05,-.78),st.rotation.z=-.25,i.add(st)}for(let it of[-1,1]){let st=new he;st.add(tn(.8,1.7,.6,ie("#0d0b12"),0,.85,0));for(let[w,S]of[[.45,.28],[1.08,.22],[1.5,.1]])st.add(Nt(new Ms(S,.014,8,40),new Oe({color:Ke(it<0?"#ff3fa0":"#35c9ff").multiplyScalar(2)}),0,w,.31),Nt(new ns(S*.92,30),ie("#1b1822",{roughness:.3}),0,w,.305));st.position.set(it*2.35,0,-2.7),st.rotation.y=-it*.35,i.add(st)}let C=260,O=new Float32Array(C*3),F=[],H=new Float32Array(C),J=new Te;J.setAttribute("position",new De(O,3)),J.setAttribute("aL",new De(H,1));for(let it=0;it<C;it++)F.push(Jt());let W=new Er(J,new Qe({uniforms:{s:{value:1}},vertexShader:"attribute float aL;varying float l;uniform float s;void main(){l=aL;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=s*(l>0.?1.:0.)*22./-m.z;}",fragmentShader:"varying float l;void main(){float d=length(gl_PointCoord-.5);if(d>.5||l<=0.)discard;gl_FragColor=vec4(vec3(1.,.86,.58)*1.7,smoothstep(.5,.1,d)*min(1.,l*2.));}",...ws}));W.frustumCulled=!1,i.add(W);let Q=0,K=130,xt=new Dn(new ve(.035,.055),new Ze({side:Pe,metalness:.6,roughness:.3}),K),B=[];Wn(6);for(let it=0;it<K;it++)B.push([bt(-2.6,2.6),bt(0,4),bt(-2.4,1.2),bt(.25,.6),bt(0,6),bt(1,4)]),xt.setColorAt(it,Ke(["#ff4fa0","#ffd36b","#5fd0ff","#fff","#b46bff"][it%5]));i.add(xt);let At=new Ue,z=new he;i.add(z);let et={v:0},I=[];for(let it of[-1,1]){let st={o:{value:0},sd:{value:it}},w=new Be({color:"#6b0418",roughness:.78,sheen:.7,sheenRoughness:.4,sheenColor:Ke("#e0304c"),side:Pe});Re(w,{uni:st,vdecl:"uniform float o,sd;",decl:"uniform float o,sd;",vert:`{float x=uv.x;float w=mix(1.,.15,o);float xx=sd<0.?x*w:1.-(1.-x)*w;float ph=x*3.14159*22.+sin(uv.y*2.2+x*9.)*.25+sin(uT*.7+x*7.)*.10;float am=(.045+.05*o)*(.55+.45*(1.-uv.y)+.25);transformed.x=(xx-.5);transformed.x+=sin(o*3.14159)*.10*sd*-1.*(1.-uv.y)*.6;transformed.z=sin(ph)*am+sin(ph*.5+1.)*am*.35;float dz=cos(ph)*am*3.14159*22./mix(2.4,.6,o);vec3 nn=normalize(vec3(-dz,0.,1.));transformedNormal=normalMatrix*nn;
#ifndef FLAT_SHADED
vNormal=normalize(transformedNormal);
#endif
}`,color:"{float g=n3(vec3(vR.x*900.,vR.y*500.,3.));diffuseColor.rgb*=.8+.35*g;float hem=smoothstep(.075,.07,vR.y+.5);float hl=smoothstep(.004,.0,abs(vR.y+.5-.085));vec3 au=vec3(.92,.62,.20)*(.7+.6*step(.5,fract(vR.x*260.)));diffuseColor.rgb=mix(diffuseColor.rgb,au,max(hem*.95,hl));}"});let S=Nt(new ve(1,1,260,24),w);S.frustumCulled=!1,S.renderOrder=3,z.add(S),I.push([S,st,it])}let k=Nt(new ve(1,1,200,10),(()=>{let it=new Be({color:"#4a0210",roughness:.8,sheen:.6,sheenColor:Ke("#c02040"),side:Pe});return Re(it,{vert:`{float s=abs(sin(uv.x*3.14159*5.));transformed.y=.5-(1.-uv.y)*(.45+.55*pow(s,.6));transformed.z=sin(uv.x*3.14159*46.)*.035;transformedNormal=normalMatrix*normalize(vec3(-cos(uv.x*3.14159*46.)*1.1,0.,1.));
#ifndef FLAT_SHADED
vNormal=normalize(transformedNormal);
#endif
}`,vdecl:"varying float vv;",decl:"",color:"{float s=abs(sin((vR.x+.5)*3.14159*5.));}"})})());k.material.customProgramCacheKey=()=>"val",k.frustumCulled=!1,z.add(k);let G=new Nn("#ffd0a0",0,6,1.4);i.add(G);let V=Do(),_t=Do();for(let[it,st,w]of[[s,V,"haR"],[t,_t,"haL"]])st.position.set(w=="haL"?.045:-.045,-.085,.02),st.rotation.set(.2,0,w=="haL"?-2.3:2.3);let mt=Math.sin,wt=Math.PI,Lt=(it,st=.11,w=0)=>{it.lf=[st,.095,w],it.rf=[-st,.095,w],it.lr=[0,.3,0],it.rr=[0,-.3,0],it.lk=[.35,0,1],it.rk=[-.35,0,1]},ut=(it,st,w=1,S=.05)=>{let Z=mt(st*wt),ot=mt(st*2*wt);it.hp=[.055*Z*w,-S-.022*ot*w,.015*mt(st*wt+.8)*w],it.hr=[.04,.18*mt(st*wt+.6)*w,.17*Z*w],it.sp=[.02,-.1*Z*w,-.1*Z*w],it.ch=[-.03,-.12*mt(st*wt+.6)*w,-.13*Z*w],it.nk=[0,0,.05*Z*w],it.hd=[.05*ot*w,.06*Z,.09*mt(st*wt+.5)*w]},N={back(it,st){let w=it=="y"?1:-1,S=ln();Lt(S,.1),ut(S,st*1+(w<0?1:0),1,.07);let Z=mt(st*2*wt)*.035,ot=it=="y"?"r":"l",ft=it=="y"?"l":"r",ct=it=="y"?-1:1;return S[ot+"h"]=[ct*.24,1.6+Z,.16],S[ot+"p"]=[ct,-.2,.1],S[ft+"h"]=[-ct*.155,.9,.09],S[ft+"p"]=[-ct,0,-.6],S.hd[1]+=w*.55,S.nk[1]=w*.25,S.nk[0]=-.05,[S,-w*.135,0,.55,-w*1.05,mt(st)>-.7?"laugh":"smile"]},hug(it,st){let w=it=="y"?1:-1,S=ln();Lt(S,.1),ut(S,st*.5+0,1.15,.05);let Z=it=="y"?-1:1,ot=it=="y"?"r":"l",ft=it=="y"?"l":"r",ct=mt(st*4*wt)*.03;return S[ot+"h"]=[Z*.2+mt(st*wt*.5)*.06,1.66+ct,.12],S[ot+"p"]=[Z,-.3,.2],S[ft+"h"]=[-Z*.4,.97,-.1],S[ft+"p"]=[-Z*.4,-.6,-.8],S.hd[2]+=w*-.1,S.hd[1]+=w*.18,[S,-w*.205,0,.62,0,"laugh"]},shake(it,st){let w=it=="y"?1:-1,S=ln(),Z=st*2+(w<0?.5:0),ot=mt(Z*2*wt);return Lt(S,.17,.02),S.lr=[0,.55,0],S.rr=[0,-.55,0],S.hp=[.022*mt(Z*wt),-.155+.028*ot,-.07],S.hr=[.52+.24*ot,0,.12*mt(Z*wt)],S.sp=[-.02-.16*ot,0,0],S.ch=[-.12-.08*ot,0,-.05*mt(Z*wt)],S.nk=[-.28,w*.38,0],S.hd=[-.22,w*.55,w*-.06],S.lh=[.165,.5,.2],S.rh=[-.165,.5,.2],S.lp=[.8,.2,-.5],S.rp=[-.8,.2,-.5],[S,-w*.36,0,.45,w*-.85,"laugh"]},spray(it,st){let w=it=="y"?1:-1,S=ln(),Z=mt(st*8*wt)*.035;Lt(S,.13),ut(S,st,.8,.08),S.sp[0]=-.08,S.ch[0]=-.12;let ot=it=="y"?-1:1,ft=it=="y"?"r":"l",ct=it=="y"?"l":"r";return S[ft+"h"]=[ot*.06,1.36+Z,.33],S[ft+"p"]=[ot,-.5,-.2],S[ct+"h"]=[ot*0,1.27+Z,.33],S[ct+"p"]=[-ot,-.5,-.2],S.hd=[-.22,w*.1,.06*mt(st*wt)],[S,-w*.27,0,.7,w*.32,"laugh"]},armsup(it,st){let w=it=="y"?1:-1,S=ln(),Z=Math.abs(mt(st*wt));return Lt(S,.09),ut(S,st+(w<0?0:1),1.2,.09-.055*Z),S.lh=[.2+.1*mt(st*wt),1.68+.04*Z,.08],S.rh=[-.2+.1*mt(st*wt),1.68+.04*Z,.08],S.lp=[1,-.2,-.1],S.rp=[-1,-.2,-.1],S.hd[0]-=.14,[S,-w*.3,b+.06*Z*Z,-.95,w*.18,"laugh"]},hands(it,st){let w=it=="y"?1:-1,S=ln(),Z=st/8*wt*2*0+mt(st*wt*.25)*.55;Lt(S,.1),ut(S,st,1.1,.07);let ot=.05*mt(st*wt);S.lh=[.17,1.12+ot,.33],S.rh=[-.17,1.12-ot,.33],S.lp=[.8,-.8,-.2],S.rp=[-.8,-.8,-.2],S.hd[0]-=.05;let ft=Math.cos(Z)*.33,ct=mt(Z)*.22;return[S,-w*ft,b,-.95+w*ct,w*(wt/2)-Z*w*0-Z+(w>0,0),"laugh"]},tshake(it,st){let w=N.shake(it,st);return w[2]=b,w[3]=-.98,w[1]*=.95,w},thug(it,st){let w=N.hug(it,st);return w[2]=b,w[3]=-.95,w}},D=["back","hug","shake","spray","back","shake","armsup","thug","hands","tshake","armsup","hands"],vt=6,lt=0,$=(it,st,w)=>[Qa(it[0],st[0],w),ne(it[1],st[1],w),ne(it[2],st[2],w),ne(it[3],st[3],w),ne(it[4],st[4],w),w<.5?it[5]:st[5]],yt={scene:i,cam:r,bloom:[.42,.55,.86],exposure:1,open:et,scr:m,floor:d,beat:()=>lt,phase:()=>Math.floor(lt/8)%12<vt?1:2,go(it){let w=Math.floor(lt/96)*96+(it==1?0:vt*8);w<lt-.1&&(w+=96),lt=Math.max(0,w-.9)},onphase:null,lp:0,enter(){sn.disco.value=.85,sn.ball.value.copy(v.position),i.add(s.root,t.root),s.b.haR.add(V),t.b.haL.add(_t),s.root.scale.setScalar(1),t.root.scale.setScalar(1),s.pp=t.pp=null},leave(){V.removeFromParent(),_t.removeFromParent(),sn.disco.value=0},update(it,st,w,S){let Z=et.v>.02;Z&&(lt+=it*bw/60),u.value=lt,sn.spin.value=st*.32,v.rotation.y=st*.32;let ot=Math.floor(lt/8),ft=lt-ot*8,ct=D[ot%12],Ct=D[(ot+1)%12],Rt=ot%12==vt-1||ot%12==11,It=Rt?1.5:.8,Zt=se(8-It,8,ft);for(let[L,Et]of[[s,"y"],[t,"s"]]){let nt=N[ct](Et,lt);if(Zt>0){let pt=N[Ct](Et,lt);if(nt=$(nt,pt,Zt),Rt){let Tt=mt(Zt*wt);nt[2]=ne(N[ct](Et,lt)[2],N[Ct](Et,lt)[2],se(.15,.7,Zt))+Tt*.42;let Ft=.18*Tt;nt[0].lf=nt[0].lf.slice(),nt[0].rf=nt[0].rf.slice(),nt[0].lf[1]+=Ft,nt[0].rf[1]+=Ft*.8}}L.pose(nt[0]),L.root.position.set(nt[1],nt[2],nt[3]),L.root.rotation.y=nt[4],L.expr(nt[5]),L.update(it)}let U=yt.phase();if(U!=yt.lp&&(yt.lp=U,yt.onphase&&yt.onphase(U)),Z&&ct=="spray"&&ft>1.2&&ft<7.4)for(let[L,Et]of[[V,1],[_t,-1]])for(let nt=0;nt<2;nt++){Q=(Q+1)%C;let pt=Jt(0,.31,0).applyMatrix4(L.matrixWorld),Tt=Jt(0,1,0).transformDirection(L.matrixWorld);O.set([pt.x,pt.y,pt.z],Q*3),F[Q].copy(Tt).multiplyScalar(bt(1.8,3)).add(Jt(bt(-.5,.5),bt(.4,1.1),bt(-.4,.4))),H[Q]=1}for(let L=0;L<C;L++)H[L]>0&&(H[L]-=it*.9,F[L].y-=it*5,O[L*3]+=F[L].x*it,O[L*3+1]+=F[L].y*it,O[L*3+2]+=F[L].z*it);J.attributes.position.needsUpdate=J.attributes.aL.needsUpdate=!0,B.forEach((L,Et)=>{let nt=(L[1]-st*L[3])%4;nt<0&&(nt+=4),At.position.set(L[0]+mt(st+L[4])*.2,nt,L[2]),At.rotation.set(st*L[5],L[4]+st,st*.7),At.updateMatrix(),xt.setMatrixAt(Et,At.matrix)}),xt.instanceMatrix.needsUpdate=!0,R.forEach((L,Et)=>{L.rotation.z=mt(st*.7+Et*1.3)*.5,L.rotation.x=mt(st*.5+Et)*.32+.12,L.visible=Z});let Y=1-lt%1;a.intensity=3.5+6*Y,l.intensity=3.5+6*(1-Y),o.intensity=ne(6,15,et.v);for(let L of m)L.t-=it,L.tw!=null?(L.tw=Math.min(1,L.tw+it/.9),L.u.m.value=L.tw,L.tw>=1&&(L.u.a.value=L.u.b.value,L.u.ra.value=L.u.rb.value,L.i=L.n,L.u.m.value=0,L.tw=null,L.t=3.6)):L.t<0&&Z&&(L.t=99,x(L)),!L.u.a.value&&L.u.b.value&&(L.u.a.value=L.u.b.value,L.u.ra.value=L.u.rb.value);let X=r.aspect<.9,tt=U==2?1:0;yt.z=ne(yt.z??0,tt,1-Math.exp(-it*1.6));let at=Xr(r,X?1.55:3.3,X?ne(2.5,2.85,yt.z):ne(2,2.5,yt.z)),Mt=ne(X?1.22:1,X?1.52:1.4,yt.z),Pt=ne(.55,-.95,yt.z),Ut=mt(st*.23)*.24+w*.22;if(r.position.set(Math.sin(Ut)*at,Mt+.22-S*.16,Pt+Math.cos(Ut)*at*ne(1,.95,yt.z)),r.lookAt(0,Mt,Pt),r.position.x=oi(r.position.x,-4.2,4.2),z.visible=et.v<.999,z.visible){let Et=Math.tan(r.fov*wt/360),nt=2*Et*2.4*1.12,pt=nt*r.aspect;z.position.copy(r.position),z.quaternion.copy(r.quaternion),z.updateMatrixWorld(),z.translateZ(-2.4);for(let[Tt,Ft,Gt]of I)Ft.o.value=et.v,Tt.scale.set(pt*.54,nt,1),Tt.position.set(Gt*pt*.265,-nt*0,0);k.scale.set(pt*1.08,nt*.17,1),k.position.set(0,nt*.44+et.v*nt*0,.12),k.visible=et.v<.98,G.intensity=4.5*(1-et.v),G.position.copy(r.position).add(Jt(0,.7,0).applyQuaternion(r.quaternion)),et.v>.9&&(k.position.y+=(et.v-.9)*nt*3)}}};return yt}function g1(s,t,e,n){let i=new ui;i.background=Ke("#06051a");let r=new rn(40,1,.1,90);i.add(new Ss("#b9bdff","#3a2a66",.55));let o=new Ea("#e4e6ff",.95),a=new Nn("#35ffe0",0,5,1.4),l=new Nn("#ffb45a",0,5,1.4);i.add(o,o.target,a,l);let c=Nt(new ve(80,60),Bn(`uniform float uY;void main(){vec2 p=vP.xy*.10;p.y-=uY*.055;float a=fbm(p*1.3+vec2(uT*.004,0.)),b=fbm(p*2.6+a*2.+7.),band=exp(-pow((p.x*.55-p.y*.0+sin(p.y*.8)*.6)*1.1,2.));vec3 c=mix(vec3(.012,.010,.050),vec3(.060,.030,.150),a*1.3);c+=vec3(.42,.12,.46)*pow(b,2.2)*(.30+.75*band);c+=vec3(.10,.30,.52)*pow(fbm(p*2.+19.),2.6)*(.4+band);c+=vec3(1.,.55,.62)*pow(b*a*1.9,3.)*band*.35;
   c=c*c*2.2+c*.16;
   vec2 q=vP.xy*vec2(5.5);q.y-=uY*2.2;for(int i=0;i<3;i++){float s=1.+float(i)*.9;vec2 g=q*s+float(i)*31.;vec2 id=floor(g);float h=h21(id);if(h>.80){vec2 o=vec2(h21(id+3.),h21(id+8.))*.6+.2;float d=length(fract(g)-o);float tw=.55+.45*sin(uT*(1.+h*3.)+h*90.);c+=mix(vec3(.75,.85,1.),vec3(1.,.82,.7),h21(id+5.))*smoothstep(.10+.05*(h-.8),.0,d)*tw*(1.2-float(i)*.3);}}gl_FragColor=vec4(c,1.);}`,{uY:{value:0}}),0,0,-9);i.add(c);let h=new Float32Array(n*3),u=new Float32Array(n),d=new Float32Array(n),f=[],p=[],_=new Te;_.setAttribute("position",new De(h,3)),_.setAttribute("aI",new De(u,1)),_.setAttribute("aL",new De(d,1));let m={uA:{value:e},uS:{value:80},uP:{value:0}},g=new Er(_,new Qe({uniforms:{uT:sn.t,...m},vertexShader:"attribute float aI,aL;varying float vI,vL;uniform float uS,uP,uT;void main(){vI=aI;vL=aL;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=uS*mix(1.,.52,uP)*(1.+aL*.35)*6./-m.z*(1.+.05*sin(uT*1.6+aI*2.));}",fragmentShader:`varying float vI,vL;uniform sampler2D uA;uniform float uT;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);vec3 c=vec3(0.);float al=0.;vec3 hu=mod(vI,3.)<.5?vec3(1.,.55,.80):mod(vI,3.)<1.5?vec3(.55,.80,1.):vec3(1.,.84,.52);
     float r=.235;if(d<r){vec2 u=q/(2.*r)+.5;vec2 cl=vec2(mod(vI,8.),floor(vI/8.+.001));c=texture2D(uA,vec2((cl.x+u.x)/8.,1.-(cl.y+u.y)/7.)).rgb;c=pow(c,vec3(1.35))*(.78+.35*vL);al=smoothstep(r,r-.012,d);}
     float ring=smoothstep(.016,.0,abs(d-r));c=mix(c,hu*1.8,ring);al=max(al,ring);float tw=.6+.4*sin(uT*2.+vI*1.7);float gl=exp(-max(d-r,0.)*17.)*.5*(tw+vL);float fl=(exp(-abs(q.x)*90.)*exp(-abs(q.y)*7.)+exp(-abs(q.y)*90.)*exp(-abs(q.x)*7.))*step(r,d)*(.7*tw+vL*.7);float o=(gl+fl)*smoothstep(.5,.36,d);c+=hu*o*step(r,d);al=max(al,o);gl_FragColor=vec4(c,al);}`,transparent:!0,depthWrite:!1}));g.frustumCulled=!1,g.renderOrder=4,i.add(g);let y=I=>Math.floor(I/6),x=[],v=[];for(let I=0;I<n-1;I++)y(I)==y(I+1)&&x.push([I,I+1]);for(let I=0;I*6+4<n;I++)x.push([I*6+1,I*6+4]);for(let I=0;I<n;I++)u[I]=I;let R=new Float32Array(x.length*18),E=new Float32Array(x.length*6),T=new Float32Array(x.length*6),A=new Te;A.setAttribute("position",new De(R,3)),A.setAttribute("a",new De(E,1)),A.setAttribute("u",new De(T,1)),x.forEach((I,k)=>T.set([-1,1,-1,1,1,-1],k*6));let b=Nt(A,new Qe({vertexShader:"attribute float a,u;varying float va,vu;void main(){va=a;vu=u;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float va,vu;void main(){float e=1.-abs(vu);gl_FragColor=vec4(mix(vec3(.62,.70,1.),vec3(1.,.80,.92),va)*(pow(e,3.)*(.35+1.6*va)),1.);}",...ws,side:Pe}));b.frustumCulled=!1,b.renderOrder=2,i.add(b);let M=new Float32Array(Math.ceil(n/6)+1),C=new Float32Array(M.length),O=new he;i.add(O);let F={uH:{value:Jt(4,2.2,0)},uO:{value:0},uTop:{value:1},uF:{value:new St}},H=Nt(new ve(1,1),Bn(`uniform vec3 uH;uniform float uO,uTop;uniform vec2 uF;varying vec2 q0;void main(){vec2 p=(vUv-.5)*2.*uH.xy;float L=smoothstep(.02,-.02,p.x);
   // \uACE8\uB4DC\uCF54\uC2A4\uD2B8 \uD574\uBCC0
   float n=fbm(p*7.),n2=ns(p*90.),n4=ns(p*210.);vec3 sand=mix(vec3(.46,.37,.44),vec3(.82,.68,.66),n)*(.78+.24*n2+.14*n4);float rp=sin((p.y*1.4+p.x*.5+fbm(p*2.2)*1.1)*38.);sand*=.93+.07*rp;
   float sx=-p.x*.55+p.y*.86-(.50+uH.z)+fbm(vec2(p.x*1.6+p.y,uT*.07))*.34+sin(uT*.55)*.07;
   vec3 sea=mix(vec3(.05,.66,.66),vec3(.02,.30,.46),smoothstep(0.,.42,sx));sea=mix(sea,vec3(.10,.07,.36),smoothstep(.35,1.35,sx));
   float rf=smoothstep(.50,.66,fbm(p*vec2(3.1,3.8)+4.))*smoothstep(.10,.28,sx);vec3 co=mix(vec3(.02,.12,.17),vec3(.16,.09,.25),fbm(p*9.));co+=vec3(.95,.30,.55)*smoothstep(.70,.86,ns(p*34.))*.55+vec3(.25,.95,.80)*smoothstep(.74,.9,ns(p*41.+7.))*.55;sea=mix(sea,co,rf*.72);sea+=vec3(.10,.75,.72)*smoothstep(.06,.0,abs(fbm(p*vec2(3.1,3.8)+4.)-.50))*smoothstep(.1,.3,sx)*.22;float w=fbm(p*vec2(6.,9.)+vec2(uT*.13,-uT*.10));sea+=vec3(.10,.85,.80)*pow(w,3.2)*1.3;sea+=vec3(.55,.25,.95)*pow(fbm(p*5.-uT*.06),3.)*1.0;
   for(int i=0;i<4;i++){float fi=float(i);float d=sx-(fi*.30+.02)+mod(uT*.05,.30)+fbm(p*3.+fi*5.)*.16-.08;float f=smoothstep(.07,0.,abs(d))*smoothstep(.30,.62,fbm(p*15.+fi*9.+uT*.12)+.18);sea+=mix(vec3(.45,1.,.95),vec3(.80,.70,1.),fi/3.)*f*(1.05-fi*.2);}
   float edge=smoothstep(-.03,.03,sx);vec3 bl=mix(sand,sea,edge);
   {float fx=-p.x-uH.x*.70+(fbm(p*2.6+2.)-.5)*.75+uF.x;float fm=smoothstep(.0,.05,fx);if(fm>0.){vec2 q=p*7.5;vec2 bi=floor(q);float md=9.;vec2 mo=vec2(0.);float mh=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 c0=bi+vec2(float(i),float(j));vec2 o2=vec2(h21(c0+1.),h21(c0+5.));vec2 d2=c0+o2-q;float d=length(d2)/(.62+.5*h21(c0+8.));if(d<md){md=d;mo=d2;mh=h21(c0+3.);}}
     float cr=smoothstep(1.05,.1,md);vec3 lf=mix(vec3(.015,.085,.075),vec3(.10,.34,.17),mh*.8+.1);lf=mix(lf,vec3(.34,.40,.14),step(.86,mh)*.6);float li=clamp(dot(normalize(vec3(-mo,.45)),normalize(vec3(.5,.6,.6))),0.,1.);lf*=(.25+1.25*li*cr)*(.35+1.0*ns(p*120.)*(.6+.7*ns(p*47.)));lf+=vec3(.25,.75,.70)*pow(li,8.)*cr*.07*ns(p*170.);bl=mix(bl*mix(1.,.45,smoothstep(-.14,0.,fx)),lf,fm);}}bl+=vec3(.25,1.,.95)*step(-p.x-uH.x*.70,.1)*exp(-abs(sx)*24.)*(.45+.35*sin(uT*.8+p.x*3.));bl=mix(bl,bl*vec3(.60,.52,.66),smoothstep(-.26,-.02,sx)*(1.-edge)*.7);
   // \uD55C\uAC15\uACF5\uC6D0
   vec2 gq=p*vec2(1.,1.);float st=0.;for(int i=0;i<3;i++){float fi=float(i);vec2 r=mat2(cos(fi*1.1+.4),sin(fi*1.1+.4),-sin(fi*1.1+.4),cos(fi*1.1+.4))*gq;st+=ns(r*vec2(130.,17.)+fi*9.)*.5;}float cl=fbm(p*3.4);vec3 gr=mix(vec3(.010,.085,.075),vec3(.10,.36,.20),st*.62*cl*1.7);gr+=vec3(.16,.30,.10)*pow(st*.66,5.)*.9;
   vec2 fg=p*9.;vec2 fi2=floor(fg);if(h21(fi2+2.)>.90){float d=length(fract(fg)-vec2(.3+.4*h21(fi2),.3+.4*h21(fi2+1.)));gr=mix(gr,mix(vec3(1.,.95,.98),vec3(1.,.62,.82),h21(fi2+4.)),smoothstep(.13,.09,d));}
   float rx=p.x*.55+p.y*.86-(.52+uH.z);vec3 rv=vec3(.018,.035,.12)+vec3(.05,.10,.26)*fbm(p*vec2(5.,12.)+uT*.1);
   float along=p.x*.86-p.y*.55;float bd=rx-.62;float lid=floor(along*7.),lf=fract(along*7.)-.5;vec3 lc=mod(lid,4.)<1.?vec3(1.,.35,.65):mod(lid,4.)<2.?vec3(1.,.75,.35):mod(lid,4.)<3.?vec3(.4,.75,1.):vec3(.72,.45,1.);float rip=fbm(vec2(along*18.,rx*22.-uT*.9));
   rv+=lc*exp(-pow(lf*(3.4-rip*2.),2.)*3.)*smoothstep(0.,.55,rx)*step(bd,0.)*(.25+rip)*1.0;rv+=lc*exp(-pow(lf*(3.4-rip*2.),2.)*3.)*exp(-max(bd,0.)*3.)*step(0.,bd)*rip*.9;
   float deck=smoothstep(.055,.050,abs(bd-.03));rv=mix(rv,vec3(.11,.10,.17)+vec3(1.,.8,.5)*.35*smoothstep(.012,.0,abs(bd-.03))*step(.4,fract(along*6.)),deck);rv+=lc*smoothstep(.040,.0,length(vec2(lf/7.,bd+.02)))*3.;
   float re=smoothstep(-.02,.02,rx);vec3 path=vec3(.22,.20,.27)*(.8+.3*n2);vec3 br=mix(gr,path,smoothstep(-.17,-.16,rx));br=mix(br,rv,re);br+=vec3(1.,.72,.40)*exp(-pow(rx+.08,2.)*50.)*(.12+.3*exp(-pow(fract(along*1.3)-.5,2.)*30.));
   vec3 c=mix(br,bl,L);float vg=smoothstep(1.75,.35,length(p/uH.xy*vec2(1.,1.)));c*=.45+.75*vg;
   float sm0=abs(p.x);float lgx=exp(-sm0*70.)*1.7+exp(-sm0*9.)*.22;c+=mix(vec3(1.,.55,.85),vec3(.5,.9,1.),.5+.5*sin(p.y*3.-uT))*lgx;
   float a=smoothstep(uTop+.15,uTop-.75,p.y+fbm(p*2.)*.3)*uO;gl_FragColor=vec4(c,a);}`.replace("varying vec2 q0;",""),F,{transparent:!0}));H.position.z=-.32,O.add(H);let J=Nt(new ve(1,1),Bn(`uniform float uO;uniform vec2 uZ;float rg(float x,float s,float a){return (fbm(vec2(x*s,s*3.1))-.28)*a+.10*sin(x*s*.9+s);}void main(){vec2 p=vec2((vUv.x-.5)*uZ.x,vUv.y*uZ.y);vec4 o=vec4(0.);
     float ed=smoothstep(0.,.55,vUv.x)*0.+1.;for(int i=0;i<3;i++){float f=float(i);float h=(rg(p.x+f*7.3,.75+f*.45,1.15-f*.20)+.42-f*.13)*smoothstep(uZ.x*.5,uZ.x*.02,p.x)*(1.-f*.08);float m=smoothstep(.008,-.008,p.y-h-.030*fbm(vec2(p.x*24.,f*9.))*(1.+f));if(m>0.){float d=h-p.y;float tr=fbm(p*vec2(20.,26.)*(1.+f*.5)+f*4.);float tr2=ns(p*vec2(64.,70.)+f*9.);vec3 c=mix(vec3(.050,.075,.19),vec3(.012,.085,.085),f*.5);c+=vec3(.05,.22,.15)*tr*tr2*(.45+f*.75);c+=vec3(.30,.55,.65)*smoothstep(.06,0.,d)*.20*(.4+tr);c=mix(c,vec3(.28,.24,.52),smoothstep(.12,.55,d)*(.62-.16*f)*(.6+.5*fbm(p*2.+uT*.03)));o=vec4(c,m);}}
     o.a*=uO*smoothstep(0.,.10,vUv.y)*smoothstep(1.,.90,vUv.x+.0);gl_FragColor=o;}`,{uO:F.uO,uZ:{value:new St(3,1.4)}},{transparent:!0,depthWrite:!1}));J.renderOrder=-1,O.add(J);let W=new he;O.add(W);{let I=ie("#8a6247",{roughness:.85}),k=ie("#4a3024",{roughness:.9}),G=new Dn(new hn(.17,.034,.012),I,36),V=new Ue;Wn(4);for(let N=0;N<36;N++)V.position.set(bt(-.004,.004),N*.0375,0),V.rotation.z=bt(-.02,.02),V.updateMatrix(),G.setMatrixAt(N,V.matrix),G.setColorAt(N,Ke(["#ffffff","#e6d3c4","#cdb5a6","#f4e2d0"][N%4]));W.add(G);let _t=new Dn(new hn(.4,.034,.012),I,7);for(let N=0;N<7;N++)V.position.set(0,1.36+N*.0375,0),V.rotation.z=0,V.updateMatrix(),_t.setMatrixAt(N,V.matrix);W.add(_t);let mt=new Oe({color:Ke("#ffcf86").multiplyScalar(3.2)}),wt=Wr();for(let N=0;N<7;N++)for(let D of[-1,1]){let vt=.05+N*.21;if(W.add(Nt(new Fe(.011,.011,.05,8).rotateX(Math.PI/2),k,D*.092,vt,.02)),N%2==0){W.add(Nt(new Un(.011,10,8),mt,D*.092,vt,.055));let lt=new ji(new Oi({map:wt,color:"#ffa850",...ws,opacity:.5}));lt.scale.setScalar(.26),lt.position.set(D*.092,vt,.06),W.add(lt)}}let Lt=new he,ut=new is;ut.moveTo(0,.15),ut.quadraticCurveTo(.055,.06,.045,-.11),ut.lineTo(-.045,-.11),ut.quadraticCurveTo(-.055,.06,0,.15),Lt.add(Nt(new Ds(ut,{depth:.03,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006}),ie("#f4f1f4",{roughness:.4})),Nt(new hn(.055,.09,.02),ie("#7fb7d6",{roughness:.3}),0,-.02,.045)),Lt.position.set(.3,1.3,-.02),Lt.rotation.z=.25,W.add(Lt),W.userData.boat=Lt}let Q=I=>{let k=new he,G=Nt(new ve(1.25,2.15),Bn("void main(){vec2 q=abs(vUv-.5)*vec2(1.25,2.15)-vec2(.40,.86);float d=length(max(q,0.));gl_FragColor=vec4(0.,0.,.02,.55*smoothstep(.22,0.,d));}",{},{transparent:!0,depthWrite:!1}),0,.8,-.19),V=Nt(new ve(.92,1.86,1,1),Re(new Ze({color:"#fff",roughness:.95,transparent:!0,envMapIntensity:.4}),{color:I=="y"?"{vec2 q=vR.xy;vec2 w=q*vec2(62.,62.);float a=sin(w.x*3.14159),b=sin(w.y*3.14159);float ch=mod(floor(w.x)+floor(w.y),2.);vec3 k=mix(vec3(.80,.62,.40),vec3(.96,.82,.58),ch)*(.72+.32*mix(abs(a),abs(b),ch));float s=step(.72,abs(q.y));k=mix(k,vec3(.95,.45,.42),smoothstep(.012,.008,abs(abs(q.y)-.74)));k=mix(k,vec3(.28,.62,.66),smoothstep(.022,.018,abs(abs(q.y)-.80)));float f=max(abs(q.x)-.44,abs(q.y)-.90);diffuseColor.rgb=k;if(abs(q.y)>.895&&fract(q.x*46.)>.6)discard;}":"{vec2 q=vR.xy;vec2 w=q*7.2;float a=step(.5,fract(w.x)),b=step(.5,fract(w.y));vec3 k=mix(vec3(.96,.93,.90),vec3(.86,.34,.44),(a+b)*.5);k*=.86+.2*n3(vec3(q*230.,1.));if(max(abs(q.x)-.44,abs(q.y)-.91)>0.)k=vec3(.98,.95,.92);diffuseColor.rgb=k;}"}),0,.8,-.165);return V.receiveShadow=!0,k.add(G,V),k},K=new he,xt=new he;O.add(K,xt),K.add(Q("y"),s.root),xt.add(Q("s"),t.root);{let I=ie("#ffd9d0",{roughness:.4});for(let[_t,mt,wt]of[[.62,.5,.3],[.66,.2,1.4],[-.62,.9,2]]){let Lt=Nt(new wr(.045,.02,9,1),I,_t,mt,-.17);Lt.rotation.set(1.57,wt,0),K.add(Lt)}let k=Nt(new Fe(.052,.04,.1,24),ie("#fff",{roughness:.5}),-.6,.9,-.12);k.rotation.x=1.57;let G=Nt(new ns(.046,24),ie("#e0622c",{roughness:.3,emissive:"#7a2408",emissiveIntensity:.4}),-.6,.9,-.068),V=Nt(new Fe(.033,.033,.1,24),ie("#e9c25c",{metalness:.9,roughness:.25}),-.62,.72,-.12);V.rotation.x=1.57,xt.add(k,G,V)}let B=(I,k)=>{let G=ln(),V=Math.sin(k*1.1+(I=="y"?0:1))*.008;return G.ch=[-V,0,0],G.sp=[0,0,0],I=="y"?(G.lh=[.1,.98+V,.155],G.lp=[1,-.4,0],G.rh=[-.36,.8,-.05],G.rp=[-.3,-.2,-1],G.lf=[.1,.1,0],G.rf=[-.08,.1,.02],G.lk=[.3,0,1],G.hd=[0,.1,.05]):(G.rh=[-.09,.97+V,.155],G.rp=[-1,-.4,0],G.lh=[.34,.8,-.05],G.lp=[.3,-.2,-1],G.lf=[.1,.16,.09],G.rf=[-.09,.1,0],G.lk=[.3,0,1],G.hd=[0,-.1,-.05]),G.lr=[.55,.25,0],G.rr=[.55,-.25,0],G},At=0,z=0,et={scene:i,cam:r,bloom:[.38,.6,.88],exposure:1,N:n,A:f,p:0,f:0,H:1,layout(I){let k=2.18*I,G=I<.9,V=n;Wn(19),f.length=p.length=0;let _t=G?.88:.62;for(let vt=0;vt<V;vt++){let lt=vt%2?1:-1,$=G?(vt%2?1:-1)*k*bt(.22,.72):ne(-.8,.8,vt*7%9/8)*Math.min(k,3.6)+bt(-.12,.12);f.push(Jt($,-1.6-vt*_t*.62+bt(-.14,.14),G?bt(-.5,.4):bt(-1.6,.6)))}At=f[V-1].y-1.5,z=At-7;let mt=Math.min(k*.92,3.1),wt=G?.68:.8;for(let vt=0;vt<V;vt++){let lt=vt/V,$=vt%3,yt=Math.pow(lt,.62),it=lt*7.2+$*2.094;p.push(Jt(Math.cos(it)*yt*mt,z+(G?1.45:1.42)+Math.sin(it)*yt*wt*(G?.92:.72)+0,.2+bt(-.1,.3)))}v.length=0;for(let vt=0;vt<x.length;vt++){let lt=vt%V,$=(lt+1)%V,yt=1e9;for(let it=0;it<V;it++){if(it==lt||v.some(w=>w[0]==it&&w[1]==lt||w[0]==lt&&w[1]==it))continue;let st=p[lt].distanceToSquared(p[it]);st<yt&&(yt=st,$=it)}v.push([lt,$])}let Lt=G?.98:.22,ut=G?oi(k/.95*.98,.85,1.05):1.32;et.por=G;let N=z+(G?.55:.3);O.position.set(0,0,0);for(let[vt,lt]of[[K,-1],[xt,1]]){let $=lt*(Math.PI/2-Lt);vt.scale.setScalar(ut),vt.rotation.z=$;let yt=Jt(-Math.sin($),Math.cos($),0);vt.position.set(lt*.012,N,0).addScaledVector(yt,-1.605*ut)}let D=G?2.9:3.1;F.uH.value.set(k*1.12+.2,D,G?.22:.36),F.uTop.value=.8,F.uF.value.set(G?-.02:0,0);{let vt=k*1.08+.1;J.material.uniforms.uZ.value.set(G?2:vt,1.5),J.scale.set(vt,G?.92:1.15,1),J.position.set(-vt/2+.06,N+(G?.1:.26)+(G?.46:.575)+(G?.42:.14),-.42),W.position.set(G?-.62:-1.98,N+(G?.17:.24),-.25),W.rotation.z=G?.3:.46,W.scale.setScalar(G?.44:.62)}H.scale.set(2*F.uH.value.x,2*D,1),H.position.set(0,N,-.32),o.position.set(.4,z+2.4,4),o.target.position.set(0,N,0),a.position.set(-k*.7,N+.9,.7),l.position.set(k*.7,N+.9,.7),et.w=k},hit(I,k,G,V){let _t=-1,mt=1e9,wt=Jt();for(let Lt=0;Lt<n;Lt++){wt.fromArray(h,Lt*3).project(r);let ut=Math.hypot((wt.x*.5+.5)*G-I,(.5-wt.y*.5)*V-k);ut<mt&&(mt=ut,_t=Lt)}return mt<(et.f>.02?26:46)?_t:-1},light(I){d[I]=1,C[y(I)]=1},screen(I,k,G){let V=Jt().fromArray(h,I*3).project(r);return[(V.x*.5+.5)*k,(.5-V.y*.5)*G]},enter(){sn.disco.value=0},update(I,k,G,V,_t,mt,wt){let Lt=et.f,ut=se(0,.62,Lt);r.position.set(G*.35*(1-Lt),Lt>0?z:ne(0,At,et.p)-V*.25,6),r.lookAt(r.position.x*.3,r.position.y,0),c.position.y=r.position.y,c.position.x=r.position.x,c.material.uniforms.uY.value=0,m.uS.value=Math.min(_t*.27,132)*wt*(et.por?1:.95),m.uP.value=Lt>0?et.por?1.12:.72:0;for(let vt=0;vt<n;vt++){let lt=Lt>0?null:f[vt],$=p[vt],yt,it,st;if(lt)yt=lt.x+Math.sin(k*.3+vt)*.03,it=lt.y+Math.cos(k*.36+vt*2)*.035,st=lt.z;else{let w=se(vt/n*.42,vt/n*.42+.58,ut),S=k*.02,Z=1-Math.pow(1-w,2.2);yt=ne(f[vt].x*.9+Math.sin(w*5+vt)*.2,$.x,Z),it=ne(z-3.4-vt*13%10*.16,$.y+Math.sin(k*.5+vt)*.02,Z),st=ne(1.2,$.z,Z)}h[vt*3]=yt,h[vt*3+1]=it,h[vt*3+2]=st}_.attributes.position.needsUpdate=_.attributes.aL.needsUpdate=!0;let N=se(.6,.9,Lt);(Lt>0?v:x).forEach((vt,lt)=>{let $=vt[0]*3,yt=vt[1]*3,it=y(vt[0]),st=h[yt]-h[$],w=h[yt+1]-h[$+1],S=Math.hypot(st,w)||1,Z=.018,ot=-w/S*Z,ft=st/S*Z,ct=Math.min(.24,S*.3)*(Lt>0?.4:1),Ct=h[$]+st/S*ct,Rt=h[$+1]+w/S*ct,It=h[yt]-st/S*ct,Zt=h[yt+1]-w/S*ct,U=h[$+2]-.05,Y=h[yt+2]-.05;R.set([Ct-ot,Rt-ft,U,Ct+ot,Rt+ft,U,It-ot,Zt-ft,Y,Ct+ot,Rt+ft,U,It+ot,Zt+ft,Y,It-ot,Zt-ft,Y],lt*18);let X=Lt>0?N*.16:M[it];E.fill(X,lt*6,lt*6+6)});for(let vt=0;vt<M.length;vt++)M[vt]+=(C[vt]-M[vt])*Math.min(1,I*3);if(A.attributes.position.needsUpdate=A.attributes.a.needsUpdate=!0,O.visible=Lt>0,O.visible){let vt=se(.02,.3,Lt);F.uO.value=vt,K.visible=xt.visible=vt>.35,a.intensity=1.5*vt,l.intensity=1.1*vt,s.expr("gaze"),t.expr("gaze"),s.pose(B("y",k)),t.pose(B("s",k)),s.update(I,!1),t.update(I,!1)}else a.intensity=l.intensity=0}};return et}var ae=Math.sin,ye=Math.PI,Sw=104,As=.76,Wu=[["\uBC8C\uCE59 1: \uC18C\uB2C8 \uC601\uD63C\uC758 \uD2B8\uC6D4\uD0B9 \u{1F351}\u{1F525}","\uBC8C\uCE59 1 \uB2F9\uCCA8! \uC5B8\uB2C8\uB97C \uC704\uD574\uC11C\uB77C\uBA74 \uC18C\uB2C8 \uC790\uC874\uC2EC \uB2E4 \uBC84\uB9AC\uACE0 \uD2B8\uC6D4\uD0B9 \uBC1C\uC0AC \u{1F483}\u{1F3FB}\u{1F525}"],["\uBC8C\uCE59 2: \uC54C\uC4F0 \uC18C\uB2C8\uC758 \uB370\uD0AC\uB77C \uC6D0\uC0F7 + \uB808\uBAAC \uC559! \u{1F34B}\u{1F616}","\uBC8C\uCE59 2 \uB2F9\uCCA8! \uD604\uC2E4\uC5D0\uC120 \uC54C\uC4F0\uB77C \uBABB \uB9C8\uC2DC\uC9C0\uB9CC, \uAC00\uC0C1\uC5D0\uC120 \uB370\uD0AC\uB77C \uC6D0\uC0F7 \uB54C\uB9AC\uACE0 \uB808\uBAAC \uC559 \uBB3C\uC5B4\uBC84\uB9AC\uB294 \uD56B\uAC78 \uC18C\uB2C8 \u{1F34B}\u{1F943}"],["\uBC8C\uCE59 3: \uC0E4\uC774\uAC78 \uBD09\uC778 \uD574\uC81C! \uBCA8\uD2B8 \uD480\uACE0 \uD6C8\uB0A8\uC774\uB791 \uB304\uC2A4 \u{1F57A}\u{1F3FB}\u{1F48B}","\uBC8C\uCE59 3 \uB2F9\uCCA8! \uD3C9\uC18C\uC5D4 \uC5EC\uC790\uB4E4\uD55C\uD14C\uB9CC \uD50C\uB7EC\uD305\uD558\uB294 \uC720\uAD50 \uC0E4\uC774\uAC78 \uC18C\uB2C8, \uC624\uB298\uB9CC\uD07C\uC740 \uBCA8\uD2B8 \uD480\uACE0 \uD0A4 \uD070 \uD6C8\uB0A8\uC774\uB791 \uB4F1 \uB300\uACE0 \uD074\uB7FD \uCC22\uB294 \uC911 \u{1F60E}\u{1F525}"],["\uBBF8\uC158 4: \uD3EC\uD1A0\uADF8\uB808\uC774 \uBD80\uC2A4 \uC55E 30\uCD08 \uD765 \uD3ED\uBC1C \uB304\uC2A4 \u{1F4F8}\u{1F3B6}","\uBBF8\uC158 4 \uB2F9\uCCA8! \uC0AC\uC9C4 \uC778\uC1C4 \uAE30\uB2E4\uB9AC\uB294 30\uCD08\uB3C4 \uBABB \uCC38\uACE0 \uB77C\uD2F4 \uBE44\uD2B8\uC5D0 \uBAB8 \uB9E1\uAE30\uB294 \uC6B0\uB9AC \uD150\uC158 \u{1F483}\u{1F3FB}\u2728"],["\uC18C\uC6D0\uAD8C 5: \uC18C\uB2C8 \uBB34\uC870\uAC74 \uD638\uC8FC \uCF00\uC5B8\uC988\uB85C \uB0A0\uC544\uC624\uAE30 \u2708\uFE0F\u{1F1E6}\u{1F1FA}","\uBBF8\uC158 5 \uB2F9\uCCA8! \uCDE8\uBF40\uD558\uC790\uB9C8\uC790 \uC18C\uB2C8 \uBB34\uC870\uAC74 \uD638\uC8FC \uCF00\uC5B8\uC988\uB85C \uC9C1\uD56D \uD0C0\uACE0 \uB0A0\uC544\uC624\uAE30 \uD655\uC815!! \uADF8\uB808\uC774\uD2B8 \uBC30\uB9AC\uC5B4 \uB9AC\uD504\uB791 \uC2A4\uCE74\uC774\uB2E4\uC774\uBE59 \uB2E4 \uAC19\uC774 \uAC00\uC790 \u{1FA82}\u{1F30A}"],["\uD53C\uB0A0\uB808 6: \uC18C\uB2C8\uAC00 \uC0F4\uD398\uC778 \uC3D8\uAE30 & \uC0F4\uD398\uC778 \uBB3C\uCD1D \uC220\uB798\uC7A1\uAE30 \u{1F37E}\u{1F4A6}","\uBE14\uB799\uCE74\uB4DC \uAE01\uACE0 \uC5B8\uB2C8\uD55C\uD14C \uC0F4\uD398\uC778 \uD55C \uBCD1! \uB69C\uAED1 \uB530\uBA74 \uB3C4\uB9DD\uAC00\uB294 \uC18C\uB2C8\uB97C \uC7A1\uC544\uC918 \u{1F942}"]];function _1(s,t,e){let n=new ui;n.fog=new Sr("#2a0c3c",.03);let i=new rn(42,1,.1,120);n.add(new Ss("#a07bff","#ff4f8a",.42));let r=new uo("#ffe9ea",17,14,.6,.7,1.6);r.position.set(1.4,4.6,4.8),r.target.position.set(0,.8,-.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-6e-4,r.shadow.normalBias=.02,r.shadow.radius=4,n.add(r,r.target);let o=new Nn("#ff2f8c",7,8,1.7),a=new Nn("#2fd0ff",7,8,1.7);o.position.set(-2.2,1.8,-1.8),a.position.set(2.2,1.8,-1.8),n.add(o,a);let l=new Nn("#ffffff",0,9,1.5);l.position.set(0,2.4,1.6),n.add(l),n.add(Nt(new Un(60,40,24),Bn("void main(){vec3 d=normalize(vP);float y=d.y;vec3 c=mix(vec3(.62,.07,.17),vec3(.26,.025,.27),smoothstep(-.02,.20,y));c=mix(c,vec3(.03,.014,.12),smoothstep(.16,.52,y));vec2 s=vec2(atan(d.x,-d.z),y-.13);s.y-=.01;float r=length(s*vec2(1.,1.02));float str=step(.30,fract((y+.02)*34.))+step(.17,y);float sun=smoothstep(.122,.119,r)*clamp(str,0.,1.);c=mix(c,mix(vec3(1.,.20,.46),vec3(1.,.60,.16),smoothstep(-.02,.24,y))*.62,sun*.95);c+=vec3(1.,.3,.4)*exp(-r*6.)*.22;vec2 g=vec2(s.x*50.,y*60.);c+=step(.988,h21(floor(g)))*smoothstep(.35,.0,length(fract(g)-.5))*smoothstep(.25,.5,y);gl_FragColor=vec4(c,1.);}",{},{side:En,depthWrite:!1})));{Wn(52);let U=60,Y=new Dn(new hn(1,1,1),tl("#160c34",.5),U),X=new Ue;for(let Mt=0;Mt<U;Mt++){let Pt=Mt%2?1:-1,Ut=Pt*bt(.24,1.15),L=bt(22,34),Et=bt(3,11);X.position.set(Math.sin(Ut)*L,Et/2-1,-Math.cos(Ut)*L),X.scale.set(bt(1.6,3),Et,bt(1.6,3)),X.updateMatrix(),Y.setMatrixAt(Mt,X.matrix)}n.add(Y);let tt=ie("#120720",{roughness:.9}),at=new Ze({color:"#1a0a2c",side:Pe,roughness:.8,emissive:"#ff2f8c",emissiveIntensity:.05});for(let[Mt,Pt,Ut]of[[-2.7,-4.6,3.3],[2.8,-4.2,3],[-4.4,-6.5,4.2],[4.6,-6.8,4.4],[-1.75,-7.5,3.9]]){let L=new he;L.add(Nt(new Ar(new es([Jt(0,0,0),Jt(.12,Ut*.4,0),Jt(.05,Ut*.75,0),Jt(.22,Ut,0)]),16,.07,7),tt));for(let Et=0;Et<11;Et++){let nt=Et/11*6.283,pt=9,Tt=[],Ft=Me=>{let gt=1.35*Me;return Jt(.22+Math.cos(nt)*gt,Ut+.42*ae(Me*2.2)-Me*Me*1,Math.sin(nt)*gt)},Gt=Jt(-Math.sin(nt),0,Math.cos(nt));for(let Me=0;Me<pt;Me++){let gt=Me/pt,Dt=(Me+1)/pt,$t=.17*ae(Math.min(1,gt*1.1+.12)*ye),Ot=Ft(gt),Qt=Ft(Dt);for(let qt of[-1,1]){let te=Ot.clone().addScaledVector(Gt,qt*$t).add(Jt(0,-$t*.55,0));Tt.push(Ot.x,Ot.y,Ot.z,te.x,te.y,te.z,Qt.x,Qt.y,Qt.z)}}let re=new Te;re.setAttribute("position",new oe(Tt,3)),re.computeVertexNormals(),L.add(new ee(re,at))}L.position.set(Mt,0,Pt),n.add(L)}}let c={value:0};n.add(Nt(new ve(40,40).rotateX(-ye/2),Bn("uniform float uB;void main(){vec2 q=vP.xz/.7,f=abs(fract(q)-.5);float ln=smoothstep(.030,.0,abs(max(f.x,f.y)-.5));vec2 id=floor(q);float on=step(.78,h21(id+floor(uB)*1.7))*(1.-fract(uB));vec3 hu=h21(id)<.5?vec3(1.,.12,.5):vec3(.12,.6,1.);vec3 c=vec3(.022,.008,.045)+hu*on*.42+mix(vec3(1.,.15,.55),vec3(.2,.7,1.),.5+.5*sin(vP.x*.6+vP.z*.4))*ln*.75;float fr=pow(1.-max(normalize(cameraPosition-vP).y,0.),3.);c+=vec3(.9,.16,.35)*fr*.30*(.6+.5*fbm(q*.6));c+=disco(vP,vec3(0.,1.,0.))*.7;gl_FragColor=vec4(mix(c,vec3(.40,.045,.17),smoothstep(6.,18.,length(vP.xz))),1.);}",{uB:c})));let h=Nt(new ve(14,14).rotateX(-ye/2),new Ma({opacity:.5}),0,.004,0);h.receiveShadow=!0,n.add(h);let u=new he;n.add(u);{let U=tn(1.02,.05,2.75,Re(new Be({color:"#150925",roughness:.1,clearcoat:1,metalness:.4})),0,As-.025,1.45);U.receiveShadow=!0,u.add(U);let Y=(tt,at,Mt,Pt,Ut)=>u.add(tn(tt,.016,at,new Oe({color:Ke(Ut).multiplyScalar(2.6)}),Mt,As-.02,Pt));Y(.014,2.78,-.515,1.45,"#ff3fa0"),Y(.014,2.78,.515,1.45,"#35c9ff"),Y(1.04,.014,0,.07,"#ff9f45");let X=new Oe({color:Ke("#ff6fc0").multiplyScalar(1.1)});u.add(tn(.008,.002,2.5,X,0,As+.002,1.5),tn(.98,.002,.008,X,0,As+.002,1.55));for(let tt of[-.44,.44])for(let at of[.25,2.6])u.add(Nt(new Fe(.022,.022,.72,10),ie("#d9dce6",{metalness:1,roughness:.2}),tt,.36,at))}let d=[[-.2,.36],[0,.36],[.2,.36],[-.1,.535],[.1,.535],[0,.71]],f=d.map(([U,Y],X)=>{let tt=new he,at=Re(new Be({color:X==5?"#ffb43a":X%2?"#ff2f86":"#ec1536",roughness:.22,clearcoat:1,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessRange:[120,520],emissive:X==5?"#a55a00":"#a8002c",emissiveIntensity:.42}),{emis:"{float f=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.);vec3 h=.5+.5*cos(6.283*(vR.y*5.+uT*.25+vec3(0.,.33,.67)));totalEmissiveRadiance+=h*f*.55;float r=smoothstep(.012,.0,abs(fract(vR.y*15.)-.5)*.066);totalEmissiveRadiance*=1.-.25*r;}"}),Mt=Nt(new Ei([[0,0],[.054,0],[.058,.006],[.064,.07],[.066,.074],[.078,.165],[.083,.19],[.086,.196],[.083,.202],[.08,.198]].map(L=>new St(...L)),40),at);Mt.castShadow=!0,tt.add(Mt,Nt(new Ei([[.08,.198],[.056,.03],[0,.03]].map(L=>new St(...L)),32),ie("#fff2f4",{side:Pe,roughness:.4})),Nt(new ns(.071,28).rotateX(-ye/2),ie("#e9a63a",{roughness:.08,emissive:"#b86a10",emissiveIntensity:.5}),0,.13,0));let Pt=qi(128,128,L=>{L.font="700 92px 'Tilt Neon',sans-serif",L.textAlign="center",L.textBaseline="middle",L.shadowColor=X==5?"#ffb43a":"#ff2f86",L.shadowBlur=16,L.fillStyle="#fff",L.fillText(X+1,64,68),L.fillText(X+1,64,68)}),Ut=new ji(new Oi({map:Pt,depthWrite:!1}));return Ut.scale.setScalar(.115),Ut.position.set(0,.115,.098),tt.add(Ut),tt.position.set(U,As,Y),u.add(tt),{g:tt,x:U,z:Y,done:!1,sp:Ut,red:at}}),p=Nt(new Un(.032,24,18),Re(new Be({color:"#ffffff",roughness:.35,clearcoat:.6,emissive:"#ff8ad0",emissiveIntensity:.35})));p.castShadow=!0,n.add(p);let _=new ji(new Oi({map:Wr(),color:"#ff8ad6",...ws,opacity:.6}));_.scale.setScalar(.24),p.add(_);let m=Jt(0,As+.12,1.98),g=new he;g.add(Nt(new Fe(.021,.016,.055,20,1,!0),new Be({color:"#ffffff",transparent:!0,opacity:.42,roughness:.03,clearcoat:1,side:Pe})));let y=Nt(new Fe(.0185,.015,.034,20),ie("#e8b04a",{roughness:.08,emissive:"#8a5410",emissiveIntensity:.5}),0,-.008,0);g.add(y);let x=new he;{let U=new Fe(.034,.034,.016,28,1,!1,0,ye);x.add(new ee(U,ie("#ffd92e",{roughness:.45,emissive:"#7a5a00",emissiveIntensity:.4})));let Y=qi(128,128,X=>{X.fillStyle="#fff6c4",X.beginPath(),X.arc(64,64,62,0,7),X.fill();for(let tt=0;tt<10;tt++)X.save(),X.translate(64,64),X.rotate(tt*.628),X.fillStyle="#ffe04a",X.beginPath(),X.moveTo(0,7),X.quadraticCurveTo(17,38,8,52),X.lineTo(-8,52),X.quadraticCurveTo(-17,38,0,7),X.fill(),X.restore()});for(let X of[-1,1]){let tt=Nt(new ns(.0325,28,0,ye),new Ze({map:Y,roughness:.3,side:Pe}),0,X*.0085,0);tt.rotation.x=-ye/2,tt.rotation.z=-ye/2,x.add(tt)}}let v=new he;{let U=ie("#141216",{roughness:.4,side:Pe}),Y=new es([Jt(0,0,0),Jt(.02,-.14,.02),Jt(-.02,-.3,-.01),Jt(.02,-.46,.02),Jt(0,-.6,0)]),X=new ve(.036,1,1,30),tt=X.attributes.position;for(let Mt=0;Mt<tt.count;Mt++){let Pt=Y.getPoint(oi(.5-tt.getY(Mt)));tt.setXYZ(Mt,Pt.x+tt.getX(Mt),Pt.y,Pt.z)}X.computeVertexNormals(),v.add(new ee(X,U));let at=Nt(new Ms(.022,.0045,4,4),ie("#e4e7ee",{metalness:1,roughness:.2}),0,-.61,0);at.rotation.z=ye/4,v.add(at)}let R=tn(.085,.054,.0022,Re(new Be({color:"#0a0a0d",metalness:.85,roughness:.22,clearcoat:1})),0,0,0);{let U=qi(340,216,(Y,X,tt)=>{let at=Y.createLinearGradient(0,0,X,tt);at.addColorStop(0,"#1b1b22"),at.addColorStop(.5,"#050507"),at.addColorStop(1,"#26262f"),Y.fillStyle=at,Y.fillRect(0,0,X,tt),Y.fillStyle="#e8c67a",Y.font="700 46px 'Bodoni Moda',serif",Y.fillText("VIP",26,62),Y.font="600 24px 'IBM Plex Sans KR',sans-serif",Y.fillText("SONY",26,190),Y.fillStyle="#d9b25c",Y.fillRect(26,92,50,38)});for(let Y of[-1,1]){let X=Nt(new ve(.083,.052),new Ze({map:U,roughness:.3,metalness:.5,emissive:"#fff",emissiveMap:U,emissiveIntensity:.35}),0,0,Y*.0014);Y<0&&(X.rotation.y=ye),R.add(X)}}let E=()=>{let U=Do();return U.children[0].material=Re(new Be({color:"#e9b545",metalness:1,roughness:.18,clearcoat:1})),U},T=new he;{let U=ie("#e6e9f2",{metalness:1,roughness:.16,side:Pe});T.add(Nt(new Ei([[0,.02],[.1,.02],[.125,.2],[.135,.215]].map(tt=>new St(...tt)),36),U,0,.62,0),Nt(new Fe(.17,.17,.02,30),U,0,.62,0),Nt(new Fe(.018,.018,.6,12),U,0,.31,0),Nt(new Fe(.14,.15,.02,26),U,0,.02,0));let Y=new Be({color:"#dff2ff",roughness:.05,transparent:!0,opacity:.7});Wn(8);for(let tt=0;tt<14;tt++){let at=tn(.04,.04,.04,Y,bt(-.08,.08),.8+bt(0,.03),bt(-.08,.08));at.rotation.set(bt(0,3),bt(0,3),0),T.add(at)}let X=E();X.position.set(.02,.72,0),X.rotation.z=-.18,T.add(X),T.userData.b=X}T.visible=!1,n.add(T);let A=E();A.position.set(0,-.085,.02);let b=Nt(new Fe(.013,.011,.035,12),ie("#d8b07a"));b.visible=!1,n.add(b);let M=Jt(),C=new he;{let U=Re(new Be({color:"#f6c3e2",metalness:.5,roughness:.22,iridescence:1,iridescenceIOR:1.7,clearcoat:1}));C.add(tn(1.7,2.25,.5,U,0,1.125,-.3),tn(.62,1.5,.06,ie("#7a0a3c",{roughness:.9}),-.42,.82,-.04),tn(.52,.4,.03,ie("#0a0610"),0,1.66,-.02));for(let X=0;X<9;X++)C.add(Nt(new Fe(.034,.034,1.48,10),ie("#a31250",{roughness:.85}),-.7+X*.07,.82,-.01));for(let X of[2.24,.02])C.add(tn(1.74,.02,.02,new Oe({color:Ke("#ff4fb0").multiplyScalar(3)}),0,X,-.04));for(let X of[-.86,.86])C.add(tn(.02,2.24,.02,new Oe({color:Ke("#5fd6ff").multiplyScalar(2.6)}),X,1.12,-.04));let Y=ja("PHOTO BOOTH",{w:1024,h:200,font:"400 118px 'Tilt Neon'",col:"#ff4fb0"});C.add(Nt(new ve(1.5,.29),new Oe({map:Y,transparent:!0}),0,2.03,0))}let O=30,F=qi(256,196,(U,Y,X)=>{U.fillStyle="#14030e",U.fillRect(0,0,Y,X),U.font="400 140px 'Tilt Neon',sans-serif",U.textAlign="center",U.textBaseline="middle",U.shadowColor="#ff3f97",U.shadowBlur=22,U.fillStyle="#ffd3ea",U.fillText(O,Y/2,X/2+6)});C.add(Nt(new ve(.48,.37),new Oe({map:F}),0,1.66,0)),C.position.set(0,0,-1.85),C.visible=!1,n.add(C);let H=new he;{let U=qi(1024,440,(tt,at,Mt)=>{let Pt=tt.createLinearGradient(0,0,at,Mt);[["#8a5a12",0],["#f7d987",.22],["#c48a2c",.45],["#fff0b8",.62],["#b87a20",.82],["#f3cf74",1]].forEach(([Ut,L])=>Pt.addColorStop(L,Ut)),tt.fillStyle=Pt,tt.fillRect(0,0,at,Mt),tt.strokeStyle="#5a3606",tt.lineWidth=5,tt.strokeRect(22,22,at-44,Mt-44),tt.setLineDash([4,12]),tt.beginPath(),tt.moveTo(770,30),tt.lineTo(770,Mt-30),tt.stroke(),tt.setLineDash([]),tt.fillStyle="#4a2a04",tt.textAlign="left",tt.font="700 60px 'Bodoni Moda',serif",tt.fillText("GOLDEN TICKET",60,108),tt.font="700 96px 'Bodoni Moda',serif",tt.fillText("ICN",60,250),tt.fillText("CNS",500,250),tt.font="700 80px 'IBM Plex Sans KR',sans-serif",tt.fillText("\u2794",318,246),tt.font="600 36px 'IBM Plex Sans KR',sans-serif",tt.fillText("SEOUL",62,304),tt.fillText("CAIRNS",502,304),tt.fillText("SEOUL ICN \u2794 CAIRNS CNS",60,380),tt.save(),tt.translate(890,Mt/2),tt.rotate(-ye/2),tt.textAlign="center",tt.font="700 52px 'Bodoni Moda',serif",tt.fillText("SONY",0,-10),tt.font="600 34px 'IBM Plex Sans KR',sans-serif",tt.fillText("2027",0,44),tt.restore()});H.add(Nt(new ve(1.24,.533),Bn("uniform sampler2D m;void main(){vec4 t=texture2D(m,vUv);vec3 h=.5+.5*cos(6.283*(vUv.x*1.4+vUv.y*.9-uT*.35+vec3(0.,.33,.67)));float b=smoothstep(.10,.0,abs(fract(vUv.x*.7+vUv.y*.35-uT*.22)-.5));gl_FragColor=vec4(t.rgb*t.rgb*.92+h*.13+vec3(1.,.95,.8)*b*.5,1.);}",{m:{value:U}},{side:Pe})));let Y=qi(640,200,(tt,at,Mt)=>{tt.fillStyle="rgba(255,246,220,.88)",tt.fillRect(12,12,at-24,Mt-24),tt.strokeStyle=tt.fillStyle="#d0103c",tt.lineWidth=12,tt.strokeRect(12,12,at-24,Mt-24),tt.font="700 58px 'Bodoni Moda',serif",tt.textAlign="center",tt.textBaseline="middle",tt.fillText("MANDATORY",at/2,68),tt.fillText("SUMMONS",at/2,134)}),X=Nt(new ve(.52,.1625),new Oe({map:Y,transparent:!0,depthWrite:!1}),.345,-.15,.01);X.rotation.z=.12,H.add(X),H.userData.s=X}H.visible=!1,n.add(H);let J=900,W=new Float32Array(J*3),Q=new Float32Array(J*2),K=[],xt=new Float32Array(J),B=new Te;B.setAttribute("position",new De(W,3)),B.setAttribute("a",new De(Q,2));for(let U=0;U<J;U++)K.push(Jt());let At={s:{value:1}},z=new Er(B,new Qe({uniforms:At,vertexShader:"attribute vec2 a;varying float l;uniform float s;void main(){l=a.x;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=l>0.?s*a.y*(1.6-.6*min(1.,l))/-m.z:0.;}",fragmentShader:"varying float l;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);if(d>.5||l<=0.)discard;float h=smoothstep(.5,.0,length(q+vec2(.12,.14)));gl_FragColor=vec4(mix(vec3(.95,.80,.62),vec3(1.05,1.02,.98),h),smoothstep(.5,.30,d)*min(1.,l*2.4)*.86);}",transparent:!0,depthWrite:!1}));z.frustumCulled=!1,z.renderOrder=5,n.add(z);let et=0,I=(U,Y,X=1,tt=60)=>{et=(et+1)%J,W.set([U.x,U.y,U.z],et*3),K[et].copy(Y),xt[et]=X,Q[et*2+1]=tt},k=[];{let U=ie("#fffaf2",{roughness:.6});Wn(31);for(let Y=0;Y<22;Y++){let X=Nt(new Un(1,12,9),U);if(Y<13){let tt=bt(0,6.28),at=bt(0,.95);X.position.set(Math.sin(tt)*Math.sin(at)*.145,.175+Math.cos(at)*.168,-.012+Math.cos(tt)*Math.sin(at)*.165),X.userData.p="head"}else X.position.set(bt(-.12,.12),bt(.08,.14),bt(-.05,.07)),X.userData.p="chest";X.userData.r=bt(.016,.034),X.scale.setScalar(.001),k.push(X)}}let G=(U,Y=.11,X=0)=>(U.lf=[Y,.095,X],U.rf=[-Y,.095,X],U.lr=[0,.3,0],U.rr=[0,-.3,0],U.lk=[.35,0,1],U.rk=[-.35,0,1],U),V=(U,Y,X=1,tt=.05)=>{let at=ae(Y*ye),Mt=ae(Y*2*ye);return U.hp=[.055*at*X,-tt-.022*Mt*X,.015*ae(Y*ye+.8)*X],U.hr=[.04,.18*ae(Y*ye+.6)*X,.17*at*X],U.sp=[.02,-.1*at*X,-.1*at*X],U.ch=[-.03,-.12*ae(Y*ye+.6)*X,-.13*at*X],U.nk=[0,0,.05*at*X],U.hd=[.05*Mt*X,.06*at,.09*ae(Y*ye+.5)*X],U},_t=U=>{let Y=V(G(ln(),.1),U,.7,.04),X=Math.abs(ae(U*ye));return Y.lh=[.22,1.5+.12*X,.14],Y.rh=[-.22,1.5+.12*X,.14],Y.lp=[1,-.3,-.1],Y.rp=[-1,-.3,-.1],Y},mt=U=>{let Y=V(G(ln(),.1),U,.7,.04),X=.03+.1*Math.abs(ae(U*ye));return Y.lh=[X,1.12,.3],Y.rh=[-X,1.12,.3],Y.lp=[1,-.7,-.2],Y.rp=[-1,-.7,-.2],Y},wt=(U,Y=1)=>{let X=ln(),tt=U*7;for(let[at,Mt,Pt]of[[1,"lf","lr"],[-1,"rf","rr"]]){let Ut=tt+(at<0?ye:0);X[Mt]=[at*.07,.095+Math.max(0,ae(Ut))*.09*Y,Math.cos(Ut)*.17*Y],X[Pt]=[-Math.cos(Ut)*.25*Y,0,0]}return X.hp=[0,-.03+.012*Math.cos(tt*2),0],X.hr=[.03,.1*ae(tt),0],X.ch=[0,-.16*ae(tt),0],X.lh=[.24,.84,.12-.14*Math.cos(tt)*-1],X.rh=[-.24,.84,.12-.14*Math.cos(tt)],X},Lt=U=>{let Y=ln(),X=U*15;for(let[tt,at,Mt]of[[1,"lf","lr"],[-1,"rf","rr"]]){let Pt=X+(tt<0?ye:0);Y[at]=[tt*.07,.1+Math.max(0,ae(Pt))*.26,Math.cos(Pt)*.26-.04],Y[Mt]=[-.2-Math.cos(Pt)*.55+Math.max(0,ae(Pt))*.7,0,0]}return Y.hp=[0,-.07+.035*Math.abs(Math.cos(X)),0],Y.hr=[.16,.16*ae(X),.05*ae(X)],Y.sp=[.05,0,0],Y.ch=[-.1,-.18*ae(X),0],Y.hd=[-.1,.18*ae(U*5),.1*ae(X)],Y.lh=[.24+.05*ae(X*1.3),1.7+.04*ae(X*2),.04],Y.rh=[-.24+.05*ae(X*1.3+1),1.7+.04*Math.cos(X*2),.04],Y.lp=[1,-.2,-.2],Y.rp=[-1,-.2,-.2],Y},ut=(U,Y,X)=>{let tt=V(G(ln(),.1),Y,1,.08),at=U<0?"r":"l",Mt=U<0?"l":"r";return tt[at+"h"]=[U*.24,1.58+.04*ae(Y*2*ye),.16],tt[at+"p"]=[U,-.2,.1],tt[Mt+"h"]=[-U*.16,.86,.1],tt[Mt+"p"]=[-U,0,-.6],tt.hd[1]+=-U*X,tt.nk[1]=-U*.25,tt},N={scene:n,cam:i,bloom:[.4,.55,.88],exposure:1,cups:f,mode:"aim",n:-1,t:0,on:{},left:15,meter:0,hits:0,aim:Jt(0,1,-1),bt:0},D=-.95,vt=[(U,Y)=>{let X=ln(),tt=Y*2,at=ae(tt*2*ye),Mt=Math.floor(Y/4)%3,Pt=Mt==2?.05:0;G(X,.2,.02),X.lr=[0,.62,0],X.rr=[0,-.62,0],X.lk=[.6,0,1],X.rk=[-.6,0,1],X.hp=[.03*ae(Y*ye),-.235-Pt+.04*at,-.09],X.hr=[.6+.36*at,0,.1*ae(Y*ye)],X.sp=[-.02-.26*at,0,0],X.ch=[-.12-.1*at,0,-.04*ae(Y*ye)],X.nk=[-.3,.42,0],X.hd=[-.22,.62,-.05],X.lh=[.2,.44,.2],X.rh=[-.2,.44,.2],X.lp=[.9,.2,-.4],X.rp=[-.9,.2,-.4];let Ut=[2.25,1.62,2.55][Mt];return Mt==1&&(X.nk[1]=-.4,X.hd[1]=-.55),{Z:[X,.16,0,D+.25,Mt==1?1.45:Ut,"laugh"],Y:[mt(Y),-.56,0,D-.15,.55,"laugh"]}},(U,Y)=>{let X=U%7.2,tt=G(ln(),.1),at=(Gt,re)=>se(Gt,re,X),Mt=at(.1,.7)*(1-at(1,1.5)),Pt=at(1,1.5)*(1-at(2.05,2.35)),Ut=at(2.05,2.35),L=at(2.6,3.1)*(1-at(5.6,6)),Et=X>2.2&&X<5.7,nt=(Gt,re,Me)=>Gt.map((gt,Dt)=>ne(gt,re[Dt],Me)),pt=[-.26,.92,.2];pt=nt(pt,[-.16,1.34,.36],Mt),pt=nt(pt,[-.085,1.255,.2],Pt),pt=nt(pt,[-.32,.86,.22],Ut),tt.rh=pt,tt.rp=[-1,-.5,-.1],tt.rw=[0,0,0];let Tt=[.24,.98,.22];Tt=nt(Tt,[.12,1.15,.215],L),tt.lh=Tt,tt.lp=[1,-.6,-.1];let Ft=Et?ae(U*26)*.16:0;return tt.hd=[-.42*Pt+(Et?.1:0),Ft,Et?ae(U*13)*.1:0],tt.nk=[-.2*Pt,0,0],tt.ch=[-.12*Pt+(Et?.1:0),Ft*.3,0],tt.sp=[Et?.1:0,0,0],tt.hp=[0,-.03-(Et?.05+.012*ae(U*22):0),0],Et&&(tt.lk=[-.05,0,1],tt.rk=[.05,0,1]),N.gl=[Pt,X],{Z:[tt,.12,0,D+.75,-.1,Et?"sour":X>5.7?"laugh":Pt>.5?"blink":"smile"],Y:[mt(Y),-.58,0,D-.05,.5,"laugh"]}},(U,Y)=>{let X=se(0,.4,U)*(1-se(1.5,1.8,U)),tt=se(1.5,1.9,U)*(1-se(3.6,4,U)),at=se(4,4.8,U),Mt=V(G(ln(),.1),Y,.9,.05),Pt=(nt,pt,Tt)=>nt.map((Ft,Gt)=>ne(Ft,pt[Gt],Tt));Mt.lh=Pt([.24,1,.24],[.045,.93,.205],X),Mt.rh=Pt([-.24,1,.24],[-.035,.93,.205],X),Mt.lp=[1,-.2,-.1],Mt.rp=[-1,-.2,-.1],Mt.rh=Pt(Mt.rh,[-.22+.1*Math.cos(U*9),1.62,.12+.1*ae(U*9)],tt),Mt.hd[0]+=.18*X,at>0&&(Mt=Qa(Mt,ut(-1,Y,-.55),at));let Ut=ne(2.6,.175,se(2.4,4.4,U)),L=1-se(4.2,4.7,U),Et=Qa(ut(1,Y+1,-.55),wt(U),L);return{Z:[Mt,ne(0,-.15,at),0,D+.55,ne(0,-1.05,at),U<1.5?"smile":"laugh"],Y:[_t(Y),-.8,0,D-.55,.45,"laugh"],G:[Et,Ut,0,D+.52,ne(1.05,-ye/2,L),"smile"]}},(U,Y)=>{let X=tt=>{let at=ln(),Mt=ae(Y*4*ye),Pt=ae(Y*ye),Ut=Math.floor(Y/4)%2;return G(at,.12),at.hp=[.07*Pt,-.075-.02*ae(Y*2*ye),0],at.hr=[.05,.24*ae(Y*ye+.6),.24*Pt],at.sp=[0,-.1*Pt,-.14*Pt],at.ch=[-.05,.2*Mt,.1*Mt-.1*Pt],at.nk=[0,-.08*Mt,0],at.hd=[-.04,.1*Pt,.12*Pt],Ut?(at.lh=[.2+.08*Pt,1.6+.05*Mt,.12],at.rh=[-.2+.08*Pt,1.6-.05*Mt,.12]):(at.lh=[.3,1.1+.05*Mt,.24],at.rh=[-.3,1.1-.05*Mt,.24]),at.lp=[1,-.4,-.3],at.rp=[-1,-.4,-.3],at};return{Y:[X(1),-.31,0,D+.45,.1,"laugh"],Z:[X(-1),.31,0,D+.45,-.1,"laugh"]}},(U,Y)=>{let X=Math.abs(ae(Y*ye)),tt=_t(Y),at=_t(Y+1);return tt.lf=[.09,.095+X*.13,0],tt.rf=[-.09,.095+X*.13,-.03],tt.hp[1]=.02+X*.1,at.rh=[-.1,1.12,.32],at.rp=[-1,-.7,-.2],at.lh=[.3,1.3+.05*X,.28],{Y:[tt,-.34,0,D+.1,.2,"laugh"],Z:[at,.34,0,D+.1,-.2,"laugh"]}},(U,Y)=>{let X=(Tt,Ft,Gt)=>Tt.map((re,Me)=>ne(re,Ft[Me],Gt)),tt=se(.1,.7,U)*(1-se(2.6,2.95,U)),at=se(2.6,2.95,U)*(1-se(3.05,3.35,U)),Mt=se(3.05,3.35,U),Pt=se(3.9,4.4,U),Ut=V(G(ln(),.09),Y*.5,.5,.03),L=[-.24,1,.22];if(L=X(L,[-.105,1.245,.19],tt),L=X(L,[.1,1.22,.36],at),L=X(L,[-.46,1.16,.24],Mt*(1-Pt)),L=X(L,[-.24,1.05,.22],Pt),Ut.rh=L,Ut.rp=[-1,-.7,-.1],Ut.lh=[.2,.93,.1],Ut.lp=[1,0,-.5],Ut.hd=[-.1*tt,.22,-.1],U>7.2){let Tt=se(7.2,7.6,U);Ut.lh=X(Ut.lh,[.24,1.62,.1],Tt),Ut.rh=X(Ut.rh,[-.24,1.62,.1],Tt),Ut.lp=[1,-.3,-.1]}let Et=se(5,5.5,U),nt=se(5.6,5.9,U)*(1-se(7,7.1,U)),pt=U<4.9?mt(Y):G(ln(),.1);if(U>=4.9){let Tt=ae(U*34)*.05*nt;pt.rh=X([-.26,.95,.24],[-.06,1.2+Tt,.32],Et),pt.lh=X([.24,1,.24],[.03,1.3+Tt,.33],Et),pt.rp=[-1,-.5,-.2],pt.lp=[1,-.5,-.2],pt.hd=[-.05,.2,0],pt.hp=[0,-.04,0]}return{Z:[Ut,.36,0,D+.55,-.22,U>7.1?"panic":"smile"],Y:[pt,-.38,0,D+.5,.28,"laugh"]}}],lt={},$=0,yt=Jt(0,0,-1),it=Jt(0,0,-1),st=0,w=0,S=null,Z=(U,Y,X,tt)=>{let at=Y[0],Mt=[Y[1],Y[2],Y[3],Y[4]],Pt=lt[U.who];X<1&&Pt&&(at=Qa(Pt[0],at,X),Mt=Mt.map((Ut,L)=>ne(Pt[1][L],Ut,X))),U.pose(at),U.root.position.set(Mt[0],Mt[1],Mt[2]),U.root.rotation.y=Mt[3],U.expr(Y[5]),U.update(tt),U.now=[at,Mt]},ot=()=>{for(let U of[s,t])U.now&&(lt[U.who]=U.now);lt.g=null,$=0},ft=()=>{for(let U of[g,x,v,R,A])U.removeFromParent();C.visible=H.visible=T.visible=b.visible=!1,t.m.belt.visible=t.m.gold.visible=!0,e.root.visible=!1,l.intensity=0;for(let U of k)U.removeFromParent()};N.reset=()=>{f.forEach(U=>{U.done=!1,U.g.visible=!0}),N.aimMode()},N.left5=()=>f.slice(0,5).filter(U=>!U.done).length,N.aimMode=()=>{ot(),ft(),N.mode="aim",N.n=-1,p.visible=!0,p.position.copy(m),N.fly=null,f.forEach(U=>U.g.visible=!U.done)},N.play=U=>{ot(),ft(),N.mode="scene",N.n=U,N.t=0,p.visible=!1,U==1&&(t.b.haR.add(g),g.position.set(0,-.062,.03),g.rotation.set(0,0,-.5),t.b.haL.add(x),x.position.set(0,-.075,.028),y.visible=!0),U==2&&(e.root.visible=!0,e.root.scale.setScalar(1.17),n.add(e.root)),U==3&&(C.visible=!0,O=30,F.userData.redraw()),U==4&&(H.visible=!0),U==5&&(t.b.haR.add(R),R.position.set(-.012,-.098,.012),R.rotation.set(0,.4,1.1),T.visible=!0,T.userData.b.visible=!0,T.position.set(2.6,0,D+.62),N.popped=!1)},N.chase=()=>{ot(),ft(),N.mode="chase",N.n=5,N.t=0,N.left=15,N.meter=0,N.hits=0,s.b.haR.add(A);for(let U of k)t.b[U.userData.p].add(U),U.scale.setScalar(.001);it.set(.2,0,-1),yt.set(-.4,0,-1.4)},N.throwAt=(U,Y)=>{if(N.mode!="aim"||N.fly)return!1;let X=U!=null?Jt(f[U].x,As+.17,f[U].z):Y;return N.fly={t:0,a:p.position.clone(),b:X,i:U},!0},N.screen=(U,Y,X)=>{let tt=U.clone().project(i);return[(tt.x*.5+.5)*Y,(.5-tt.y*.5)*X]},N.pick=(U,Y,X,tt)=>{let at=-1,Mt=1e9;return f.forEach((Pt,Ut)=>{if(Pt.done)return;let L=N.screen(Jt(Pt.x,As+.12,Pt.z),X,tt),Et=Math.hypot(L[0]-U,L[1]-Y);Et<Mt&&(Mt=Et,at=Ut)}),Mt<Math.max(40,X*.085)?at:-1},N.flick=(U,Y)=>{let X=oi(-Y/2.2,0,1),tt=ne(1.75,.12,Math.pow(X,.75)),at=oi(U/Math.max(.2,-Y)*1.5,-.8,.8),Mt=null,Pt=.27;return f.forEach((Ut,L)=>{if(Ut.done||L==5&&N.left5())return;let Et=Math.hypot(Ut.x-at,(Ut.z-tt)*.45);Et<Pt&&(Pt=Et,Mt=L)}),N.throwAt(Mt,Mt==null?Jt(at,As+.03,tt):null)};let ct=new wa,Ct=new ms;N.point=(U,Y)=>{ct.setFromCamera(new St(U,Y),i),Ct.setFromNormalAndCoplanarPoint(Jt(0,0,1),Jt(0,0,it.z)),ct.ray.intersectPlane(Ct,N.aim)},N.head=(U,Y)=>N.screen(Jt(0,1.72,0).applyMatrix4(t.root.matrixWorld),U,Y);let Rt=Jt(0,1.8,4),It=Jt(0,1,0),Zt=!0;return Object.assign(N,{enter(){sn.disco.value=.55,sn.ball.value.set(0,4.2,-.6),n.add(s.root,t.root),s.root.scale.setScalar(1),t.root.scale.setScalar(1),s.pp=t.pp=null,lt={},Zt=!0,N.mode=="aim"?N.aimMode():N.mode=="scene"&&N.play(N.n)},leave(){ft(),e.root.removeFromParent(),sn.disco.value=0,N.mode=="chase"&&(N.mode="aim",N.on.abort?.())},update(U,Y,X,tt,at,Mt,Pt){N.bt+=U*Sw/60;let Ut=N.bt;c.value=Ut,sn.spin.value=Y*.3,At.s.value=Mt*Pt/900,$+=U,N.t+=U;let L=se(0,.55,$),Et=1-Ut%1;o.intensity=4+4*Et,a.intensity=4+4*(1-Et);let nt,pt=N.mode=="aim";if(u.position.y+=((pt?0:-1.25)-u.position.y)*(1-Math.exp(-U*5)),u.visible=u.position.y>-1.2,pt){if(nt={Y:[_t(Ut*.5),-.42,0,-.75,.18,"laugh"],Z:[mt(Ut),.42,0,-.75,-.18,"smile"]},N.fly){let gt=N.fly;if(gt.t+=U/.82,gt.i==null)if(gt.t<1)p.position.lerpVectors(gt.a,gt.b,gt.t),p.position.y+=ae(gt.t*ye)*.62;else{let Dt=gt.t-1;p.position.set(gt.b.x*(1+Dt),As+.03+Math.abs(ae(Dt*ye*1.6))*.28*(1-Dt*.4)-Math.max(0,Dt-.6)*1.4,gt.b.z-Dt*1.4),gt.t>2&&(N.fly=null,p.position.copy(m),N.on.miss?.())}else if(gt.t<1)p.position.lerpVectors(gt.a,gt.b,gt.t),p.position.y+=ae(gt.t*ye)*.7;else if(gt.hit){let Dt=f[gt.i];if(Dt.g.rotation.z=ae(gt.t*30)*.08*Math.max(0,1.6-gt.t),gt.t>1.95){Dt.done=!0,Dt.g.visible=!1,Dt.g.rotation.z=0;let $t=gt.i;N.fly=null,N.play($t),N.on.scene?.($t),nt=vt[$t](0,Ut)}}else{gt.hit=!0,p.visible=!1;let Dt=f[gt.i],$t=Jt(Dt.x,As+.19,Dt.z);for(let Ot=0;Ot<46;Ot++)I($t,Jt(bt(-.7,.7),bt(1,2.6),bt(-.7,.7)),bt(.5,1),bt(16,42));N.on.splash?.(gt.i)}}else N.drag||p.position.set(0,m.y+.025*ae(Y*3),m.z);f.forEach((gt,Dt)=>{gt.sp.material.opacity=Dt==5&&N.left5()?.45:1})}else if(N.mode=="scene"){if(nt=vt[N.n](N.t,Ut),N.n==1){let[gt,Dt]=N.gl;g.rotation.set(.5-1.9*gt,0,-.5),y.visible=Dt<1.75;let $t=Dt>2.95&&Dt<5.75,Ot=$t?t.b.head:t.b.haL;x.parent!=Ot&&(Ot.add(x),$t?(x.position.set(0,.0635,.1335),x.rotation.set(ye/2,ye/2,0)):(x.position.set(0,-.075,.028),x.rotation.set(1.2,0,-.5)))}if(N.n==2){let gt=N.t>1.55;if(t.m.belt.visible=t.m.gold.visible=!gt,gt&&N.t<3.75)v.parent||t.b.haR.add(v),v.position.set(0,-.08,.02),v.rotation.set(1.9+ae(N.t*9)*.7,0,Math.cos(N.t*9)*.7);else if(gt&&v.parent!=n&&N.t<4.9){let Dt=Jt();v.getWorldPosition(Dt),n.add(v),v.position.copy(Dt),M.set(-1.2,2.6,-.6)}v.parent==n&&(M.y-=U*6,v.position.addScaledVector(M,U),v.rotation.z+=U*9,v.position.y<-.7&&v.removeFromParent())}if(N.n==3){l.intensity=Ut*2%1<.28?16:0;let gt=30-Math.floor(N.t)%31;gt!=O&&(O=gt,F.userData.redraw())}if(N.n==4){let gt=se(0,.9,N.t),Dt=i.aspect<.9;H.position.set(0,ne(2.9,Dt?1.98:1.93,gt)+ae(Y*1.4)*.02,D+.62),H.rotation.set(ae(Y*.9)*.07,(1-gt)*7+ae(Y*.8)*.16,ae(Y*.7)*.03),H.scale.setScalar(Dt?.92:.86);let $t=se(1.25,1.5,N.t);H.userData.s.visible=N.t>1.25,H.userData.s.scale.setScalar(ne(2.8,1,$t)),N.t>1.5&&N.t-U<=1.5&&N.on.stamp?.()}if(N.n==5){if(T.position.x=ne(2.6,-.66,1-Math.pow(1-se(3.6,4.9,N.t),2)),T.rotation.y=N.t,N.t>5.2&&!A.parent&&(T.userData.b.visible=!1,s.b.haR.add(A),A.rotation.set(0,0,0),A.rotation.set(-2.5,0,0)),N.t>5.2&&A.rotation.set(-2.2,0,0),N.t>3.6&&R.removeFromParent(),N.t>7.05&&!N.popped&&(N.popped=!0,b.visible=!0,A.localToWorld(b.position.set(0,.31,0)),M.set(.6,4.4,1.4),N.on.pop?.()),b.visible&&(M.y-=U*7,b.position.addScaledVector(M,U),b.rotation.x+=U*20),N.popped){let gt=A.localToWorld(Jt(0,.31,0)),Dt=Jt(0,1,0).transformDirection(A.matrixWorld);for(let $t=0;$t<7;$t++)I(gt,Dt.clone().multiplyScalar(bt(1.8,3.4)).add(Jt(bt(-.6,.6),bt(.2,1),bt(-.5,.5))),bt(.6,1.1),bt(26,70))}N.t>8.7&&(N.chase(),N.on.chase?.())}}if(N.mode=="chase"||N.mode=="done"){let gt=N.mode=="chase",Dt=i.aspect<.9,$t=Dt?.62:1.75;if(gt&&(N.left=Math.max(0,15-N.t),w-=U,w<0||it.distanceTo(yt)<.12)){w=bt(.45,.95);let Ee=yt.x;yt.set((Ee>0?-1:1)*bt(.25,1)*$t,0,bt(-1.5,-.35))}let Ot=yt.clone().sub(it),Qt=Ot.length(),qt=gt?oi(2+N.t*.05,0,2.9)*(Dt?.74:1):0;Qt>.01&&gt&&it.addScaledVector(Ot.divideScalar(Qt),Math.min(Qt,qt*U));let te=gt?oi(Math.atan2(Ot.x,Ot.z),-1.25,1.25):0;st+=(te-st)*(1-Math.exp(-U*9));let ke=G(ln(),.13),me=Dt?-.3:-.55,Ye=1.15,Mn=Math.atan2(N.aim.x-me,-(it.z-Ye)),He=ae(Y*50)*.008;if(ke.hp=[0,-.06,0],ke.sp=[-.06,0,0],ke.rh=[-.04,1.2+He,.36],ke.lh=[.05,1.27+He,.38],ke.rp=[-1,-.5,-.1],ke.lp=[1,-.5,-.1],ke.hd=[-.02,0,.05*ae(Ut*ye)],nt={Z:gt?[Lt(Y),it.x,0,it.z,st,"panic"]:[(()=>{let Ee=V(G(ln(),.1),Ut*.5,.6);return Ee.lh=[.12,1.36,.2],Ee.rh=[-.24,.95,.16],Ee.lp=[1,-.5,0],Ee})(),it.x,0,it.z,0,"laugh"],Y:[gt?ke:_t(Ut),me,0,Ye,ye-Mn,"laugh"]},A.rotation.set(-1.75,0,0),gt){let Ee=A.localToWorld(Jt(0,.3,0)),Le=.34,ai=5;for(let P=0;P<9;P++){let j=N.aim.clone().add(Jt(bt(-.09,.09),bt(-.09,.09),0)),ht=j.sub(Ee).divideScalar(Le);ht.y+=ai*Le/2,I(Ee.clone().addScaledVector(ht,bt(0,.02)),ht,Le*1.15+bt(0,.12),bt(24,58))}let en=Math.abs(N.aim.x-it.x),kn=N.aim.y;if(en<.3&&kn>.05&&kn<1.95&&(N.meter=Math.min(1,N.meter+U*.135),N.ha=(N.ha||0)+U,N.ha>.11)){N.ha=0,N.hits++;let P=Jt(N.aim.x,N.aim.y,it.z+.12);for(let j=0;j<9;j++)I(P,Jt(bt(-1.3,1.3),bt(-.2,1.8),bt(.2,1.5)),bt(.3,.7),bt(22,60));N.on.hit?.()}k.forEach((P,j)=>{let ht=P.userData.r*se(j/22*.85,j/22*.85+.12,N.meter);P.scale.setScalar(Math.max(5e-4,ht))}),N.left<=0&&(N.mode="done",ot(),N.on.done?.())}}Z(s,nt.Y,L,U),Z(t,nt.Z,L,U),nt.G&&(e.root.visible=!0,Z(e,nt.G,1,U));for(let gt=0;gt<J;gt++)xt[gt]>0&&(xt[gt]-=U*1,K[gt].y-=U*5,W[gt*3]+=K[gt].x*U,W[gt*3+1]=Math.max(.02,W[gt*3+1]+K[gt].y*U),W[gt*3+2]+=K[gt].z*U),Q[gt*2]=xt[gt];B.attributes.position.needsUpdate=B.attributes.a.needsUpdate=!0;let Tt=i.aspect<.9,Ft=Math.tan(i.fov*ye/360),Gt,re;if(pt){let gt=Xr(i,Tt?1.3:2.4,Tt?1.5:2.15);Gt=Jt(X*.22,Tt?2.02:1.95,.55+gt),re=Jt(0,Tt?.88:1.27,.3)}else if(N.mode=="scene"){let gt=N.n==2?1.75:1.62,Dt=Xr(i,Tt?gt:3,Tt?2.6:2.35);if(Gt=Jt(X*.25+ae(Y*.3)*.1,Tt?1.25:1.3,D+.5+Dt),re=Jt(0,Tt?.66:.78,D+.4),(N.n==4||N.n==3)&&(re.y+=Tt?.18:.22),N.n==4&&!Tt&&(re.y+=.2,Gt.z+=.7),N.n==1){let $t=N.t%7.2,Ot=se(2.35,2.7,$t)*(1-se(5.6,6.1,$t));Tt&&(Gt.z-=.7,re.y+=.14);let Qt=Xr(i,.95,Tt?1.75:1.05);Gt.lerp(Jt(.1,1.34,D+.85+Qt),Ot),re.lerp(Jt(.12,Tt?1.04:1.2,D+.75),Ot)}N.n==0&&(Gt.x-=.2)}else{let gt=Xr(i,Tt?1.9:3.8,1.9);Gt=Jt(X*.15,Tt?2.35:2.15,1+gt),re=Jt(0,Tt?.62:.7,-.75)}let Me=Zt?1:1-Math.exp(-U*3.6);Zt=!1,Rt.lerp(Gt,Me),It.lerp(re,Me),i.position.copy(Rt),i.lookAt(It)}}),N}_n.registerPlugin(ue);ue.config({ignoreMobileResize:!0});history.scrollRestoration="manual";scrollTo(0,0);var zt=s=>document.querySelector(s),S1=document.body,gc=103,yc=50,hs=matchMedia("(prefers-reduced-motion:reduce)").matches,vc=s=>String(s+1).padStart(3,"0"),Uo=[["cBaKGjxsZn4","Twilight \u2014 Darci"],["wROPn_SFE5s","Suzuki \u2014 Fuerza Regida"]],zn={p:null,ready:!1,want:-1,cur:0,ok:!1,label(s){zt("#tname").textContent=Uo[s][1],zt("#ytl").href="https://youtu.be/"+Uo[s][0]},play(s){this.note="",zt("#player").classList.remove("note"),this.cur=s,this.want=s,this.ok=!1,this.label(s),zt("#tmsg").textContent="\uC7AC\uC0DD \uC900\uBE44 \uC911",this.ready&&(s==0&&!this.moved?this.p.playVideo():this.p.loadVideoById(Uo[s][0]),this.moved=!0),clearTimeout(this.k),this.k=setTimeout(()=>{!this.ok&&this.want>=0&&(zt("#player").classList.add("big","nudge"),zt("#tmsg").textContent=this.p?"\uC601\uC0C1 \uC18D \u25B6 \uB97C \uD55C \uBC88 \uB20C\uB7EC\uC918":"YouTube\uC5D0\uC11C \uB4E4\uC5B4\uC918")},3800)},state(s){let t=window.YT.PlayerState;s.data==t.PLAYING?(this.ok=!0,clearTimeout(this.k),zt("#player").classList.remove("nudge"),zt("#tmsg").textContent=zn.note||"\uC7AC\uC0DD \uC911",zt("#pp").textContent="\uC77C\uC2DC\uC815\uC9C0"):s.data==t.PAUSED?(zt("#pp").textContent="\uC7AC\uC0DD",zt("#tmsg").textContent="\uC77C\uC2DC\uC815\uC9C0"):s.data==t.ENDED&&(this.p.seekTo(0),this.p.playVideo())},err(){clearTimeout(this.k),zt("#player").classList.remove("nudge"),this.cur==1?(this.cur=0,this.p.loadVideoById(Uo[0][0]),this.label(0),zn.note="Suzuki\uB294 \uC5EC\uAE30\uC11C \uC7AC\uC0DD\uC774 \uB9C9\uD600 \uC788\uC5B4",zt("#player").classList.add("note"),zt("#ytl").href="https://youtu.be/"+Uo[1][0],this.ok=!0):zt("#tmsg").textContent="YouTube\uC5D0\uC11C \uB4E4\uC5B4\uC918"}};window.onYouTubeIframeAPIReady=()=>{zn.p=new YT.Player("yt",{width:"100%",height:"100%",videoId:Uo[0][0],playerVars:{playsinline:1,rel:0,modestbranding:1,controls:1,enablejsapi:1,...location.protocol.startsWith("http")?{origin:location.origin}:{}},events:{onReady(){zn.ready=!0,zn.want>=0&&(zn.moved=!0,zn.p.loadVideoById(Uo[zn.want][0]))},onStateChange:s=>zn.state(s),onError:()=>zn.err()}})};{let s=document.createElement("script");s.src="https://www.youtube.com/iframe_api",s.onerror=()=>{zt("#tmsg").textContent="YouTube\uC5D0\uC11C \uB4E4\uC5B4\uC918"},document.head.append(s)}zt("#pp").onclick=()=>{zn.ready&&(zn.p.getPlayerState()==1?zn.p.pauseVideo():zn.p.playVideo())};var t0=s=>{zt("#player").classList.toggle("big",s),zt("#fold").setAttribute("aria-expanded",!!s)};zt("#fold").onclick=()=>t0(!zt("#player").classList.contains("big"));var Mi=0,qr=zt("#lb"),Yu=zt("#lbi");function lr(s){Mi=(s+gc)%gc,Yu.src=`img/m/${vc(Mi)}.webp`;let t=new Image,e=Mi;t.onload=()=>{e==Mi&&(Yu.src=t.src)},t.src=`img/f/${vc(Mi)}.webp`,new Image().src=`img/f/${vc((Mi+1)%gc)}.webp`,Yu.alt=`\uC720\uB2C8 \uC5B8\uB2C8\uC640 \uC18C\uB2C8\uC758 \uCD94\uC5B5 ${Mi+1}`,zt("#lbc").textContent=`${Mi+1} / ${gc}`,Mi>=yc&&Rn&&Rn.light(Mi-yc),qr.open||qr.showModal(),hs||_n.fromTo(".glass",{scale:.86,opacity:0},{scale:1,opacity:1,duration:.4,ease:"back.out(1.5)"})}zt("#lbx").onclick=()=>qr.close();zt("#lbp").onclick=()=>lr(Mi-1);zt("#lbn").onclick=()=>lr(Mi+1);qr.onclick=s=>{s.target==qr&&qr.close()};addEventListener("keydown",s=>{qr.open&&(s.key=="ArrowRight"&&lr(Mi+1),s.key=="ArrowLeft"&&lr(Mi-1))});{let s=null,t=zt(".glass");t.addEventListener("pointerdown",e=>s=e.clientX),t.addEventListener("pointerup",e=>{if(s==null)return;let n=e.clientX-s;s=null,Math.abs(n)>44&&lr(Mi+(n<0?1:-1))}),Yu.draggable=!1}var E1=Math.min(innerWidth,innerHeight)<700,Xn=1,An=1,No=Math.min(devicePixelRatio||1,E1?1.7:1.6),$i,Yr,$u,xc,Yi=null,$r,Ii,bi,le,Rn,T1=!1,qm=0,Ym=0,Zu=0,e0=0;try{$i=new mh({canvas:zt("#gl"),antialias:!1,powerPreference:"high-performance"})}catch{S1.classList.add("nogl")}var n0=!!$i;n0||($i={shadowMap:{},setPixelRatio(){},setSize(){},initTexture(){},async compileAsync(){}});$i.toneMapping=Ul;$i.shadowMap.enabled=!0;$i.shadowMap.type=ap;var Ew=n0?new xa($i).fromScene(new Uu,.04).texture:null;Yr=n0?new Iu($i,new qn(4,4,{type:Fi,samples:E1?2:4})):{setPixelRatio(){},setSize(){},addPass(){},render(){}};$u=new Lu(new ui,new rn);xc=new Ja(new St(4,4),.6,.6,.7);Yr.addPass($u);Yr.addPass(xc);Yr.addPass(new Du);var _c=(s,t)=>(s.scene.environment=Ew,s.scene.environmentIntensity=t,s.cam.aspect=Xn/An,s.cam.updateProjectionMatrix(),s.scene.traverse(e=>{e.isMesh&&e.castShadow===void 0&&(e.castShadow=!1)}),s);function i0(){let s=zt("#gl");Xn=innerWidth,An=s.clientHeight||innerHeight,$i.setPixelRatio(No),$i.setSize(Xn,An,!1),Yr.setPixelRatio(No),Yr.setSize(Xn,An);for(let t of[$r,Ii,bi,le,Rn])t&&(t.cam.aspect=Xn/An,t.cam.updateProjectionMatrix());Rn&&(Rn.layout(Xn/An),s0())}function s0(){let s=Math.abs(Rn.A[Rn.N-1].y-1.5)/4.367;zt("#stars").style.height=(s+1)*An+"px",ue.refresh()}Xn=innerWidth;An=innerHeight;$r=_c(f1(),.4);i0();addEventListener("resize",()=>{(innerWidth!=Xn||Math.abs(innerHeight-An)>170)&&i0()});var r0=s=>{Yi!==s&&(Yi?.leave?.(),Yi=s,s&&($u.scene=s.scene,$u.camera=s.cam,[xc.strength,xc.radius,xc.threshold]=s.bloom,$i.toneMappingExposure=s.exposure,s.enter?.()))};r0($r);var Tw=new Uh,$m=s=>Tw.loadAsync(s).then(t=>(t.colorSpace=Cn,t.anisotropy=4,t)),Zm={},ww=(async()=>{let[s,t,e,n,i,r,o,a]=await Promise.all([...["y","s","h","c","g","gh"].map(f=>a1(`models/${f}.bin?v=2`)),$m("img/a1.webp"),$m("img/a2.webp")]),l=new Gr("y",s,e),c=new Gr("s",t,e),h=new Gr("y",s,e,{fan:!0}),u=new Gr("s",t,e,{fan:!0}),d=new Gr("g",i,r);for(let f of[l,c,d])f.root.traverse(p=>{p.isMesh&&p.material!==f.fm&&(p.castShadow=!0,p.receiveShadow=!0)});Ii=_c(p1(l,c,n),.42),bi=_c(m1(l,c,o,(f,p)=>{let _=m=>p(m);Zm[f]?_(Zm[f]):$m(`img/m/${vc(f)}.webp`).then(m=>_(Zm[f]=m))}),.17),le=_c(_1(l,c,d),.17),Iw(),Rn=_c(g1(h,u,a,gc-yc),.16),Rn.layout(Xn/An),bi.onphase=f=>document.querySelectorAll("#phases button").forEach(p=>p.setAttribute("aria-pressed",p.dataset.p==f));for(let f of["smile","laugh","blink","sour","panic"])for(let p of[l,c])$i.initTexture(p.face(f));T1=!0;for(let f of[Ii,bi,le,Rn]){f!=Rn&&f.scene.add(l.root,c.root);try{await $i.compileAsync(f.scene,f.cam)}catch{}await new Promise(p=>setTimeout(p,30))}if(Yi===Ii||Yi===bi||Yi===le){let f=Yi;Yi=null,r0(f)}s0()})();document.fonts?.ready.then(()=>Promise.all(["700 40px 'Tilt Neon'","700 40px 'IBM Plex Sans KR'"].map(s=>document.fonts.load(s,"\uC2E0\uCD0C\uCEEC\uCEF4VIP")))).then(()=>Xm.forEach(s=>/./.test("")||s.userData.redraw())).catch(()=>{});var ar={pass:zt("#pass"),culcom:zt("#culcom"),club:zt("#club"),pong:zt("#pong"),stars:zt("#stars"),finale:zt("#finale")},v1=s=>{let t=s.getBoundingClientRect();return oi(-t.top/Math.max(1,t.height-An))},el;function w1(){let s=null,t=0;for(let r in ar){let o=ar[r].getBoundingClientRect();if(!o.height)continue;let a=(Math.min(o.bottom,innerHeight)-Math.max(o.top,0))/innerHeight;a>t&&(t=a,s=r)}if(s==null)return!1;let e={pass:$r,culcom:Ii,club:bi,pong:le,stars:Rn,finale:Rn}[s];if(!e)return!1;r0(e);let n=0,i={pass:"culcom",culcom:"culcom",club:"pong",pong:"pong"}[s];if(i&&ar[i].offsetHeight){let r=ar[i].getBoundingClientRect().top/innerHeight;r>0&&r<1&&(n=1-Math.min(1,Math.abs(r-.5)*3-.12))}return zt("#veil").style.opacity=oi(n),e==Ii&&(Ii.p=v1(ar.culcom)),e==Rn&&(Rn.p=v1(ar.stars),Rn.f=el||0),!0}ue.create({trigger:"#finale",start:"top bottom",end:"bottom bottom",onUpdate:s=>{let t=ar.finale.getBoundingClientRect(),e=innerHeight;el=t.top>e*.35?0:oi((e*.35-t.top)/(t.height-e*.65));let n=se(.6,.8,el);zt("#end").style.opacity=n,document.querySelectorAll(".land").forEach(i=>i.style.opacity=se(.3,.45,el)*(1-se(.55,.66,el)*0))}});ue.create({trigger:"#stars",start:"top top",end:"+=60%",onUpdate:s=>zt(".cons").style.opacity=1-se(.25,1,s.progress)});var Aw=new Ta,Oo=0,Xu=0,qu=0;function A1(){if(requestAnimationFrame(A1),document.hidden)return;let s=Math.min(Aw.getDelta(),.1);qr.open||window.HOLD||(Oo+=s,sn.t.value=Oo,qm+=(Zu-qm)*.05,Ym+=(e0-Ym)*.05,w1()&&(Yi.update(s,Oo,hs?0:qm,hs?0:Ym,Xn,An,No),Yr.render(s),Yi==Ii&&Pw(),Yi==le&&le.tickUI(),qu++,qu>40&&(Xu=Xu*.94+s*.06,Xu>.03&&No>.95&&qu>110&&(No=Math.max(.9,No*.82),qu=0,Xu=0,i0()))))}addEventListener("pointermove",s=>{Zu=(s.clientX/innerWidth-.5)*2,e0=(s.clientY/innerHeight-.5)*2,Km||Rw()},{passive:!0});var Km=!1,Fo=zt(".bp");function Rw(){_n.to(Fo,{rotationY:Zu*9,rotationX:-e0*7,duration:.8,overwrite:"auto"}),Fo.style.setProperty("--sx",50+Zu*50+"%")}{let s=zt("#bar canvas"),t=s.getContext("2d"),e=t.createLinearGradient(0,0,1200,260);[["#d9b36e",0],["#fff3d3",.22],["#e6c27d",.42],["#fff8e4",.6],["#cfa35a",.8],["#f7e2b2",1]].forEach(([r,o])=>e.addColorStop(o,r)),t.fillStyle=e,t.fillRect(0,0,1200,260),t.fillStyle="#2a1608";let n=46,i="YOUNI HWANG OOL ICN 2024 09 2027";for(let r=0;n<1150;r++){let o=i.charCodeAt(r%i.length)*(r+3),a=3+o%4*4,l=4+(o>>3)%3*5;t.fillRect(n,26,a,208),n+=a+l}}var Cw=()=>{let s=zt("#card"),t=innerHeight-(zt("#player").offsetHeight+30)*(innerWidth<760?1:0),e=Fo.offsetHeight,n=Math.min(1,(t-14)/e);_n.set(Fo,{scale:n})},o0=()=>{let s=zt(".tear").offsetTop+1;Fo.style.setProperty("--t",s+"px"),Cw()};o0();document.fonts?.ready.then(o0);addEventListener("resize",o0);var Jm=(s,t,e,n=2.2)=>{e.call(()=>zt("#cap").textContent=s,null,t).fromTo("#cap",{opacity:0,y:16},{opacity:1,y:0,duration:.7},t+.02).to("#cap",{opacity:0,duration:.5},t+n)},or;zt("#bar").onclick=()=>{if(Km)return;Km=!0,zn.play(0),navigator.vibrate?.(30),zt("#bar").style.animation="none";let s=hs?.01:1;or=_n.timeline({onComplete:a0}),or.set(".laser",{opacity:1}).fromTo(".laser",{left:"0%"},{left:"99%",duration:.55*s,ease:"power1.inOut"}).to(".laser",{left:"0%",duration:.45*s,ease:"power1.inOut"}).set(".laser",{opacity:0}).to("#verified",{opacity:1,scale:1,duration:.28,ease:"power4.in"}).to(Fo,{x:4,duration:.05,repeat:5,yoyo:!0}).to("#skip",{opacity:1,pointerEvents:"auto",duration:.3},"+=.2").to(Fo,{y:"-120vh",rotationX:38,rotationZ:-8,duration:1.1,ease:"power3.in"},"+=.55").set("#card",{display:"none"}).addLabel("go","-=.55").to($r.st,{p:1,duration:hs?3:21,ease:"none"},"go").fromTo("#porthole",{opacity:0,scale:2.6},{opacity:1,scale:1,duration:1.7,ease:"power2.out"},"go+=5.7").to("#porthole",{scale:3.4,opacity:0,duration:1.5,ease:"power2.in"},"go+=13.6").add(()=>{zn.ok&&t0(!1)},"go+=3"),Jm("GOLD COAST SUNSET",or.labels.go+1,or,3),Jm("11\uC6D4\uC5D0 \uC654\uB2E4\uAC00 \uB2E4\uC2DC \uB5A0\uB09C \uD558\uB298\uAE38",or.labels.go+8,or,3.6),Jm("Sinchon, Seoul",or.labels.go+15.4,or,3.6)};function a0(){$r.st.p=1,zt("#card").style.display="none",_n.set("#porthole",{opacity:0}),_n.to("#skip",{opacity:0,pointerEvents:"none"}),_n.to("#cap",{opacity:0}),S1.classList.remove("lock"),_n.to("#down",{opacity:1,delay:.2}),zn.ok&&t0(!1),ue.refresh()}zt("#skip").onclick=()=>{or.kill(),_n.to($r.st,{p:1,duration:1.6,ease:"power2.inOut",onComplete:a0}),_n.to("#porthole",{opacity:0,duration:.4})};var mc=new q,Qm=zt("#coco");function Pw(){mc.set(0,.21,0).applyMatrix4(Ii.coco.matrixWorld).project(Ii.cam);let s=(mc.x*.5+.5)*Xn,t=(.5-mc.y*.5)*An;mc.set(0,.46,0).applyMatrix4(Ii.coco.matrixWorld).project(Ii.cam);let e=Math.max(44,(t-(.5-mc.y*.5)*An)*1.9);Qm.style.cssText=`left:${s-e*.45}px;top:${t-e*.55}px;width:${e*.9}px;height:${e*1.1}px`}Qm.onclick=()=>{Ii.poke=1,navigator.vibrate?.(15);let s=Qm.getBoundingClientRect(),t=zt("#cocohit").getBoundingClientRect(),e=document.createElement("div");e.className="meow",e.textContent="\uC57C\uC639~ \u{1F43E}",e.style.left=s.left+s.width/2-t.left+"px",e.style.top=s.top-t.top-4+"px",zt("#cocohit").append(e),_n.timeline({onComplete:()=>e.remove()}).fromTo(e,{scale:0,y:14,xPercent:-50,yPercent:-100},{scale:1,y:0,duration:.45,ease:"back.out(2.4)"}).to(e,{y:-34,opacity:0,duration:.7,delay:.8});for(let n=0;n<7;n++){let i=document.createElement("span");i.className="hrt",i.textContent=["\u{1F497}","\u{1F49B}","\u{1F495}"][n%3],i.style.cssText=`left:${s.left+s.width/2-t.left}px;top:${s.top+20-t.top}px;font-size:${16+n*2}px`,zt("#cocohit").append(i),_n.to(i,{x:(n-3)*24,y:-90-Math.random()*70,opacity:0,rotation:(n-3)*14,duration:1.5,delay:n*.05,ease:"power1.out",onComplete:()=>i.remove()})}};{let s=zt(".bulbs"),t="";for(let e=0;e<13;e++)for(let n of[0,100])t+=`<i style="left:${6+e*7.33}%;top:${n}%"></i>`;for(let e=1;e<9;e++)for(let n of[0,100])t+=`<i style="left:${n}%;top:${e*11.1}%"></i>`;s.innerHTML=t}var x1=!1;zt("#print").onclick=s=>{if(x1)return;x1=!0;let t=zt(".mach"),e=s.currentTarget;e.disabled=!0,t.classList.add("printing"),zt("#lcd").textContent="\uC778\uC1C4 \uC911... \uAE30\uB2E4\uB9AC\uB294 \uB3D9\uC548 \uB460\uCE6B\uB460\uCE6B \uB300\uAE30 \uC911 \u{1F483}\u{1F3FB}";let n=zt("#out"),i=zt("#strip"),r=i.offsetHeight;_n.timeline().to("#prog",{scaleX:1,duration:1.5,ease:"none"}).to(t,{y:-5,rotation:.5,duration:.12,repeat:11,yoyo:!0,ease:"sine.inOut"},0).add(()=>{zt("#lcd").textContent="\uC5B8\uB2C8 \uD3B8\uC9C0 \uB098\uC654\uC5B4 \u{1F497}",e.textContent="LETTER PRINTED \u{1F48C}",_n.set(t,{y:0,rotation:0})}).fromTo(i,{y:-r},{y:0,duration:hs?.1:6.5,ease:"steps(90)"}).fromTo(n,{height:0},{height:r+6,duration:hs?.1:6.5,ease:"steps(90)",onUpdate(){let o=n.getBoundingClientRect();!hs&&o.bottom>innerHeight*.72&&o.bottom<innerHeight*1.02&&!jm&&scrollBy(0,Math.min(9,o.bottom-innerHeight*.72))}},"<").add(()=>{t.classList.remove("printing"),n.style.height="auto",ue.refresh()})};var jm=!1,y1;for(let s of["touchstart","wheel"])addEventListener(s,()=>{jm=!0,clearTimeout(y1),y1=setTimeout(()=>jm=!1,2500)},{passive:!0});zt("#ticket").onclick=()=>{navigator.vibrate?.(40),_n.fromTo("#stamp",{opacity:0,scale:2.6},{opacity:.92,scale:1,duration:.32,ease:"power4.in",onComplete:()=>_n.fromTo("#strip",{x:-3},{x:0,duration:.3,ease:"elastic.out(2,.3)"})})};zt("#pull").onclick=async()=>{let s=zt("#pull");s.disabled||(s.disabled=!0,zn.play(1),ar.club.scrollIntoView({behavior:hs?"auto":"smooth"}),await ww,zt("#after").hidden=!1,s0(),_n.timeline().to("#curt h2",{opacity:0,scale:1.16,duration:.9,ease:"power2.in"},.1).to(s,{opacity:0,y:20,duration:.4},0).to(bi.open,{v:1,duration:hs?.2:3.2,ease:"power2.inOut"},.35).set("#curt",{display:"none"}).set("#phases",{display:"flex"}).fromTo("#phases",{opacity:0},{opacity:1,duration:.5}),ue.refresh())};document.querySelectorAll("#phases button").forEach(s=>s.onclick=()=>bi.go(+s.dataset.p));var M1=new wa,b1=new St,l0=(s,t)=>{let e,n,i;s.addEventListener("pointerdown",r=>{e=r.clientX,n=r.clientY,i=Date.now()}),s.addEventListener("click",r=>{e!=null&&(Math.hypot(r.clientX-e,r.clientY-n)>12||Date.now()-i>700)||t(r.clientX,r.clientY,r)})};l0(zt("#club"),(s,t,e)=>{if(!bi||bi.open.v<1||e.target.closest("button"))return;let n=zt("#gl").getBoundingClientRect();b1.set(s/Xn*2-1,-((t-n.top)/An)*2+1),M1.setFromCamera(b1,bi.cam);let i=M1.intersectObjects([...bi.scr.map(l=>l.m),bi.floor],!1)[0];if(!i)return;let r=bi.scr.find(l=>l.m==i.object);if(r)return lr(r.tw!=null?r.n:r.i??r.n);let o=Math.floor(i.point.x/.82),a=Math.floor(i.point.z/.82+.5);((o+a)%2+2)%2<.5&&lr(((o*7+a*3+400)%50+50)%50)});function Iw(){let s=le.on,t=zt("#cups"),e=zt("#phint"),n=zt("#pcard"),i=zt("#chase"),r=zt("#bub"),o=new Set,a=v=>{e.textContent=v,e.style.opacity=1},l=ar.pong;t.innerHTML=Wu.map((v,R)=>`<button data-i="${R}" aria-label="\uCEF5 ${R+1}">${R+1}</button>`).join("");let c=()=>t.querySelectorAll("button").forEach((v,R)=>{v.classList.toggle("done",le.cups[R].done),v.classList.toggle("now",le.n==R&&le.mode!="aim"),v.classList.toggle("lock",R==5&&!!le.left5()&&!le.cups[5].done)});c();let h=()=>{le.aimMode(),n.hidden=i.hidden=!0,l.classList.remove("play","sc"),r.style.opacity=0,le.cups.every(v=>v.done)&&le.reset(),a(le.left5()?"\uACF5\uC744 \uC704\uB85C \uD719 \uD295\uAE30\uAC70\uB098 \uCEF5\uC744 \uB20C\uB7EC\uC918":"\uB9C8\uC9C0\uB9C9 \uCEF5\uC774 \uC5F4\uB838\uC5B4! 6\uBC88\uC744 \uB178\uB824\uC918 \u{1F37E}"),c()},u=v=>{if(v==5&&le.left5()){a(`\uB9C8\uC9C0\uB9C9 \uCEF5\uC740 \uC55E\uC758 \uCEF5 ${le.left5()}\uAC1C\uB97C \uBA3C\uC800 \uB123\uC73C\uBA74 \uC5F4\uB824 \u{1F512}`);return}le.throwAt(v)&&(e.style.opacity=0)};t.onclick=v=>{let R=v.target.closest("button");if(!R)return;let E=+R.dataset.i;le.mode!="chase"&&(le.cups[E].done?(le.play(E),s.scene(E)):(le.mode!="aim"&&h(),u(E)))},s.splash=()=>navigator.vibrate?.(30),s.miss=()=>a("\uC544\uAE5D\uB2E4! \uD55C \uBC88 \uB354 \uB358\uC838\uC918 \u{1F3D3}"),s.scene=v=>{l.classList.add("sc"),l.classList.remove("play"),i.hidden=!0,n.hidden=!1,zt("#pt").textContent=Wu[v][0],zt("#pc").textContent=Wu[v][1],zt("#pn").textContent=v==5?"\uBC14\uB85C \uAC8C\uC784 \uC2DC\uC791 \u{1F37E}":le.left5()?"\uB2E4\uC74C \uCEF5 \uB358\uC9C0\uAE30 \u{1F3D3}":"\uB9C8\uC9C0\uB9C9 \uCEF5 \uB358\uC9C0\uAE30 \u{1F37E}",e.style.opacity=0,c(),hs||_n.fromTo(n,{y:40,opacity:0},{y:0,opacity:1,duration:.5,ease:"back.out(1.4)"})},s.stamp=()=>{navigator.vibrate?.(40)},s.pop=()=>{navigator.vibrate?.([40,30,60]),_n.timeline().fromTo("#popfx",{opacity:0,scale:.3,rotation:-14},{opacity:1,scale:1,rotation:-6,duration:.28,ease:"back.out(3)"}).to("#popfx",{opacity:0,scale:1.3,duration:.4,delay:.8})};let d=["\uC73C\uC544\u314F\u314F\u314F!! \uC5B8\uB2C8 \uC0B4\uB824\uC918!! \u{1F4A6}\u{1F631}","\uB0B4 \uC637 \uB2E4 \uC816\uC5B4\uC5B4\uC5B4!! \u{1F3C3}\u{1F3FB}\u200D\u2640\uFE0F\u{1F4A8}","\uCDE8\uBF40\uD574\uC11C \uB610 \uC0AC\uC904\uAC8C \uADF8\uB9CC \uC3F4 \u314B\u314B\u314B\u314B \u{1F37E}"],f=0,p=0;s.chase=()=>{n.hidden=!0,i.hidden=!1,l.classList.add("play"),l.scrollIntoView({behavior:"smooth"}),f=0,p=0,zt("#cbar").style.transform="scaleX(0)",c()},s.done=()=>{i.hidden=!0,l.classList.remove("play"),l.classList.add("sc"),r.style.opacity=0;let v=Math.round(le.meter*100);n.hidden=!1,zt("#pt").textContent=`\uC18C\uB2C8 \uC816\uC740 \uAC8C\uC774\uC9C0 ${v}%`,zt("#pc").textContent=v>=90?"\uC644\uC804 \uC0F4\uD398\uC778 \uC0E4\uC6CC \uC644\uB8CC!! \uC5B8\uB2C8 \uC0AC\uACA9 \uC2E4\uB825 \uBB34\uC5C7 \u{1F37E}\u{1F4A6}":v>=45?"\uC18C\uB2C8 \uBC18\uCBE4 \uC816\uC740 \uCC44\uB85C \uC0DD\uC874 \u314B\u314B\u314B\u314B \uD55C \uD310 \uB354?":"\uC18C\uB2C8 \uB3C4\uB9DD \uC131\uACF5!! \uC5B8\uB2C8 \uB2E4\uC2DC \uC7A1\uC73C\uB7EC \uC640\uBD10 \u{1F61D}",zt("#pn").textContent="PLAY AGAIN \u{1F504}",zt("#pn").dataset.again=1},s.abort=()=>{n.hidden=i.hidden=!0,l.classList.remove("play","sc"),r.style.opacity=0},zt("#pn").onclick=()=>{let v=zt("#pn");le.mode=="done"||le.mode=="scene"&&le.n==5?(le.chase(),s.chase()):h()},le.tickUI=()=>{if(le.mode=="chase"){zt("#ctime").textContent=Math.ceil(le.left),zt("#chits").textContent=le.hits,zt("#cbar").style.transform=`scaleX(${le.meter})`,p-=.016;let[v,R]=le.head(Xn,An),E=r.offsetWidth/2+8;r.style.transform=`translate(-50%,-100%) translate(${oi(v,E,Xn-E)}px,${Math.max(150,R)}px)`;let T=Math.floor(le.t/2.4)%3;(r.dataset.n!=T||r.style.opacity!=1)&&(r.dataset.n=T,r.textContent=d[T],r.style.opacity=1)}};let _=zt("#flick"),m=null;_.addEventListener("pointerdown",v=>{le.mode!="aim"||le.fly||(_.setPointerCapture(v.pointerId),m=[[v.clientX,v.clientY,v.timeStamp]],le.drag=!0)}),_.addEventListener("pointermove",v=>{m&&(m.push([v.clientX,v.clientY,v.timeStamp]),m.length>6&&m.shift())});let g=v=>{if(le.drag=!1,!m)return;let R=m[0],E=m.at(-1),T=Math.max(16,E[2]-R[2]);m=null;let A=844/innerHeight,b=(E[0]-R[0])/T*A,M=(E[1]-R[1])/T*A;M<-.18?(e.style.opacity=0,le.flick(b,M)):a("\uACF5\uC744 \uC704\uCABD\uC73C\uB85C \uD719 \uD295\uACA8\uC918 \u261D\uFE0F")};_.addEventListener("pointerup",g),_.addEventListener("pointercancel",()=>{m=null,le.drag=!1});let y=zt("#pz");l0(y,(v,R)=>{if(le.mode!="aim")return;let E=le.pick(v,R,Xn,An);E>=0&&u(E)});let x=v=>{le.mode=="chase"&&le.point(v.clientX/Xn*2-1,-(v.clientY/An)*2+1)};y.addEventListener("pointermove",x),y.addEventListener("pointerdown",x)}zt("#tiles").innerHTML=Array.from({length:yc},(s,t)=>`<button class="t" data-i="${t}" style="--d:${-(t*.37%3.2)}s;--x:${t*37%90}%;--y:${t*53%90}%" aria-label="\uCD94\uC5B5 ${t+1} \uD06C\uAC8C \uBCF4\uAE30"><img loading="lazy" src="img/m/${vc(t)}.webp" alt=""></button>`).join("");zt("#tiles").onclick=s=>{let t=s.target.closest(".t");t&&lr(+t.dataset.i)};for(let s of["#skyhit","#finhit"])l0(zt(s),(t,e)=>{if(Yi!=Rn)return;let n=Rn.hit(t,e,Xn,An);n<0||(Rn.light(n),navigator.vibrate?.(12),setTimeout(()=>lr(yc+n),hs?0:620))});new URLSearchParams(location.search).has("dbg")&&(window.DBG={fl:$r,U:sn,gsap:_n,M:zn,landed:a0,get cu(){return Ii},get cb(){return bi},get sky(){return Rn},get pg(){return le},get ready(){return T1},setT:s=>Oo=s,setEnd:s=>el=s,step(s,t=.05){w1();for(let e=0;e<s;e++)Oo+=t,sn.t.value=Oo,Yi.update(t,Oo,0,0,Xn,An,No);Yr.render(t)}});A1();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
